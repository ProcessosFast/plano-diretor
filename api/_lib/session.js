// Sessão assinada (HMAC-SHA256) usada pelo middleware e pelas funções da API.
// Roda tanto no Edge (middleware) quanto no Node, só com Web Crypto.

export const COOKIE = 'fp_session'
export const SESSION_DAYS = 14

const enc = new TextEncoder()

// Segredo: AUTH_SECRET, se existir; senão o token do Redis (já é secreto e já está na Vercel).
export function getSecret() {
  const env = process.env
  const direct =
    env.AUTH_SECRET ||
    env.KV_REST_API_TOKEN ||
    env.UPSTASH_REDIS_REST_TOKEN ||
    env.STORAGE_KV_REST_API_TOKEN ||
    env.REDIS_REST_TOKEN
  if (direct) return direct
  try {
    const name = Object.keys(env).find(
      (k) => (k.endsWith('KV_REST_API_TOKEN') || k.endsWith('REDIS_REST_TOKEN')) && !k.includes('READ_ONLY'),
    )
    return name ? env[name] : undefined
  } catch {
    return undefined
  }
}

function toB64url(bytes) {
  let bin = ''
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromB64url(str) {
  const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/'))
  return Uint8Array.from(bin, (c) => c.charCodeAt(0))
}

async function hmac(data, secret) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, [
    'sign',
  ])
  return toB64url(new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(data))))
}

export function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

export async function signSession(email) {
  const secret = getSecret()
  if (!secret) throw new Error('auth secret not configured')
  const payload = toB64url(enc.encode(JSON.stringify({ e: email, x: Date.now() + SESSION_DAYS * 86400_000 })))
  return `${payload}.${await hmac(payload, secret)}`
}

export async function verifySession(token) {
  const secret = getSecret()
  if (!secret || !token || typeof token !== 'string') return null
  const [payload, sig] = token.split('.')
  if (!payload || !sig) return null
  if (!safeEqual(sig, await hmac(payload, secret))) return null
  try {
    const data = JSON.parse(new TextDecoder().decode(fromB64url(payload)))
    if (!data.e || typeof data.x !== 'number' || data.x < Date.now()) return null
    return data
  } catch {
    return null
  }
}

export function readCookie(header, name = COOKIE) {
  if (!header) return undefined
  for (const part of header.split(';')) {
    const i = part.indexOf('=')
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim())
  }
  return undefined
}

export function sessionCookie(token) {
  return `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_DAYS * 86400}`
}

export function clearCookie() {
  return `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`
}
