import { redis, USERS_KEY } from './_lib/redis.js'
import { clearCookie, readCookie, safeEqual, sessionCookie, signSession, verifySession } from './_lib/session.js'

// Login com e-mail e senha. Usuários ficam no hash fp:users (e-mail → JSON).
// Senhas guardadas só como PBKDF2-SHA256 com sal; nunca em texto.

const DOMAIN = '@fastdrywall.com.br'
const ITERATIONS = 210_000
const MAX_FAILS = 8
const LOCK_SECONDS = 15 * 60

const enc = new TextEncoder()

function b64(bytes) {
  return Buffer.from(bytes).toString('base64')
}

async function derive(senha, saltB64, iterations = ITERATIONS) {
  const key = await crypto.subtle.importKey('raw', enc.encode(senha), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: Buffer.from(saltB64, 'base64'), iterations },
    key,
    256,
  )
  return b64(new Uint8Array(bits))
}

async function hashPassword(senha) {
  const salt = b64(crypto.getRandomValues(new Uint8Array(16)))
  return { salt, iter: ITERATIONS, hash: await derive(senha, salt) }
}

async function checkPassword(user, senha) {
  if (!user?.hash) return false
  return safeEqual(await derive(senha, user.salt, user.iter), user.hash)
}

const normEmail = (e) => String(e ?? '').trim().toLowerCase()
const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)

function passwordProblem(senha) {
  if (typeof senha !== 'string' || senha.length < 8) return 'A senha precisa ter pelo menos 8 caracteres.'
  return null
}

async function getUser(email) {
  const raw = await redis.hget(USERS_KEY, email)
  return raw ? JSON.parse(raw) : null
}

async function saveUser(email, user) {
  await redis.hset(USERS_KEY, { [email]: JSON.stringify(user) })
}

const publicUser = (email, u) => ({ email, nome: u.nome, admin: !!u.admin, criadoEm: u.criadoEm })

async function currentUser(req) {
  const session = await verifySession(readCookie(req.headers.cookie))
  if (!session) return null
  const user = await getUser(session.e)
  return user ? { email: session.e, ...user } : null
}

async function startSession(res, email) {
  res.setHeader('Set-Cookie', sessionCookie(await signSession(email)))
}

function body(req) {
  return (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body) ?? {}
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (!redis) return res.status(503).json({ error: 'Banco não configurado.' })

  const action = req.query.action
  try {
    // ---- público ----
    if (action === 'status' && req.method === 'GET') {
      return res.status(200).json({ hasUsers: (await redis.hlen(USERS_KEY)) > 0 })
    }

    if (action === 'setup' && req.method === 'POST') {
      // Primeiro acesso: só existe enquanto não houver nenhum usuário.
      const { nome, email: rawEmail, senha } = body(req)
      const email = normEmail(rawEmail)
      if (!email.endsWith(DOMAIN)) return res.status(400).json({ error: `Use um e-mail ${DOMAIN}.` })
      if (!String(nome ?? '').trim()) return res.status(400).json({ error: 'Informe seu nome.' })
      const problem = passwordProblem(senha)
      if (problem) return res.status(400).json({ error: problem })
      const lock = await redis.set('fp:setup-lock', '1', { nx: true })
      if (!lock || (await redis.hlen(USERS_KEY)) > 0) {
        return res.status(403).json({ error: 'O primeiro acesso já foi criado. Entre com e-mail e senha.' })
      }
      await saveUser(email, { nome: String(nome).trim(), admin: true, criadoEm: new Date().toISOString(), ...(await hashPassword(senha)) })
      await startSession(res, email)
      return res.status(200).json({ ok: true })
    }

    if (action === 'login' && req.method === 'POST') {
      const { email: rawEmail, senha } = body(req)
      const email = normEmail(rawEmail)
      const failKey = `fp:login-fail:${email}`
      const fails = Number((await redis.get(failKey)) ?? 0)
      if (fails >= MAX_FAILS) {
        return res.status(429).json({ error: 'Muitas tentativas. Aguarde 15 minutos e tente de novo.' })
      }
      const user = email ? await getUser(email) : null
      if (!user || !(await checkPassword(user, String(senha ?? '')))) {
        await redis.incr(failKey)
        await redis.expire(failKey, LOCK_SECONDS)
        return res.status(401).json({ error: 'E-mail ou senha incorretos.' })
      }
      await redis.del(failKey)
      await startSession(res, email)
      return res.status(200).json({ ok: true })
    }

    if (action === 'logout' && req.method === 'POST') {
      res.setHeader('Set-Cookie', clearCookie())
      return res.status(200).json({ ok: true })
    }

    // ---- precisa estar logado ----
    const me = await currentUser(req)
    if (!me) {
      res.setHeader('Set-Cookie', clearCookie())
      return res.status(401).json({ error: 'Sessão expirada. Entre de novo.' })
    }

    if (action === 'me' && req.method === 'GET') {
      return res.status(200).json(publicUser(me.email, me))
    }

    if (action === 'password' && req.method === 'POST') {
      const { atual, nova } = body(req)
      if (!(await checkPassword(me, String(atual ?? '')))) return res.status(400).json({ error: 'Senha atual incorreta.' })
      const problem = passwordProblem(nova)
      if (problem) return res.status(400).json({ error: problem })
      const { email, ...rest } = me
      await saveUser(email, { ...rest, ...(await hashPassword(nova)) })
      return res.status(200).json({ ok: true })
    }

    // ---- só administrador ----
    if (!me.admin) return res.status(403).json({ error: 'Apenas administradores.' })

    if (action === 'users' && req.method === 'GET') {
      const raw = await redis.hgetall(USERS_KEY)
      const pairs = Array.isArray(raw)
        ? Array.from({ length: raw.length / 2 }, (_, i) => [raw[2 * i], raw[2 * i + 1]])
        : Object.entries(raw ?? {})
      const users = pairs
        .map(([email, v]) => publicUser(email, JSON.parse(v)))
        .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
      return res.status(200).json({ users })
    }

    if (action === 'user-save' && req.method === 'POST') {
      const { nome, email: rawEmail, senha, admin } = body(req)
      const email = normEmail(rawEmail)
      if (!validEmail(email)) return res.status(400).json({ error: 'E-mail inválido.' })
      if (!String(nome ?? '').trim()) return res.status(400).json({ error: 'Informe o nome.' })
      const existing = await getUser(email)
      if (!existing && !senha) return res.status(400).json({ error: 'Defina uma senha provisória.' })
      if (senha) {
        const problem = passwordProblem(senha)
        if (problem) return res.status(400).json({ error: problem })
      }
      if (email === me.email && !admin) return res.status(400).json({ error: 'Você não pode tirar seu próprio acesso de administrador.' })
      await saveUser(email, {
        ...(existing ?? { criadoEm: new Date().toISOString() }),
        nome: String(nome).trim(),
        admin: !!admin,
        ...(senha ? await hashPassword(senha) : {}),
      })
      return res.status(200).json({ ok: true })
    }

    if (action === 'user-remove' && req.method === 'POST') {
      const email = normEmail(body(req).email)
      if (email === me.email) return res.status(400).json({ error: 'Você não pode remover o próprio acesso.' })
      await redis.hdel(USERS_KEY, email)
      return res.status(200).json({ ok: true })
    }

    return res.status(404).json({ error: 'Ação desconhecida.' })
  } catch (error) {
    return res.status(500).json({ error: String(error?.message ?? error) })
  }
}
