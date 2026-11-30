import { useEffect, useState } from "react"

export interface CurrentUser {
  email: string
  nome: string
  admin: boolean
  criadoEm?: string
}

export function goToLogin() {
  const next = window.location.pathname + window.location.search
  window.location.href = `/login?next=${encodeURIComponent(next)}`
}

export async function authApi<T = unknown>(action: string, payload?: unknown): Promise<T> {
  const res = await fetch(`/api/auth?action=${action}`, {
    method: payload === undefined ? "GET" : "POST",
    headers: payload === undefined ? undefined : { "Content-Type": "application/json" },
    body: payload === undefined ? undefined : JSON.stringify(payload),
    cache: "no-store",
  })
  const data = await res.json().catch(() => ({}))
  if (res.status === 401 && action !== "password") goToLogin()
  if (!res.ok) throw new Error((data as { error?: string }).error || "Não foi possível concluir.")
  return data as T
}

let cached: CurrentUser | null = null
let request: Promise<CurrentUser | null> | null = null

function loadMe() {
  request ??= fetch("/api/auth?action=me", { cache: "no-store" })
    .then((r) => (r.ok ? (r.json() as Promise<CurrentUser>) : null))
    .catch(() => null)
    .then((u) => (cached = u))
  return request
}

/** Usuário logado (null enquanto carrega ou em ambiente local sem API). */
export function useCurrentUser() {
  const [user, setUser] = useState<CurrentUser | null>(cached)
  useEffect(() => {
    let alive = true
    void loadMe().then((u) => alive && setUser(u))
    return () => {
      alive = false
    }
  }, [])
  return user
}

export async function logout() {
  await fetch("/api/auth?action=logout", { method: "POST" }).catch(() => undefined)
  window.location.href = "/login"
}
