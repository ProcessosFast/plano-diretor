import { Redis } from '@upstash/redis'

// A integração da Vercel pode criar as variáveis com prefixo (ex.: STORAGE_KV_REST_API_URL).
function findEnv(suffixes) {
  const name = Object.keys(process.env).find(
    (key) => suffixes.some((suffix) => key.endsWith(suffix)) && !key.includes('READ_ONLY'),
  )
  return name ? process.env[name] : undefined
}

const url = findEnv(['KV_REST_API_URL', 'REDIS_REST_URL'])
const token = findEnv(['KV_REST_API_TOKEN', 'REDIS_REST_TOKEN'])

export const redis = url && token ? new Redis({ url, token, automaticDeserialization: false }) : null

export const USERS_KEY = 'fp:users'
