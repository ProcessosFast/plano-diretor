import { useEffect, useState } from "react"
import { FastLogo } from "@/components/shared/FastLogo"
import { authApi, useCurrentUser, type CurrentUser } from "@/lib/auth"
import { cn } from "@/lib/utils"

const FIELD =
  "w-full rounded-md border border-line bg-white px-2.5 py-1.5 text-sm text-ink outline-none focus:border-oper focus:ring-2 focus:ring-oper/15"
const BTN = "rounded-md bg-ink px-3.5 py-1.5 text-xs font-bold text-white hover:bg-ink-2 disabled:opacity-40"

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[9.5px] font-extrabold uppercase tracking-wide text-muted mb-1">{label}</span>
      {children}
    </label>
  )
}

function Msg({ msg }: { msg: { ok: boolean; text: string } | null }) {
  if (!msg) return null
  return (
    <div
      className={cn(
        "text-xs rounded-lg px-3 py-2 border mt-3",
        msg.ok ? "bg-[#E9F8F3] text-back border-[#BFE9DA]" : "bg-[#FDECEC] text-front border-[#F5C2C2]"
      )}
    >
      {msg.text}
    </div>
  )
}

function Card({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-white shadow-card p-5 mb-6">
      <h2 className="text-base font-extrabold text-ink">{title}</h2>
      {sub && <p className="text-xs text-muted mt-0.5">{sub}</p>}
      <div className="mt-4">{children}</div>
    </div>
  )
}

function MinhaSenha() {
  const [atual, setAtual] = useState("")
  const [nova, setNova] = useState("")
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setMsg(null)
    try {
      await authApi("password", { atual, nova })
      setAtual("")
      setNova("")
      setMsg({ ok: true, text: "Senha alterada." })
    } catch (err) {
      setMsg({ ok: false, text: (err as Error).message })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card title="Minha senha">
      <form onSubmit={submit} className="grid grid-cols-[1fr_1fr_auto] items-end gap-3 max-[640px]:grid-cols-1">
        <Field label="Senha atual">
          <input type="password" autoComplete="current-password" value={atual} onChange={(e) => setAtual(e.target.value)} className={FIELD} required />
        </Field>
        <Field label="Nova senha (mín. 8)">
          <input type="password" autoComplete="new-password" minLength={8} value={nova} onChange={(e) => setNova(e.target.value)} className={FIELD} required />
        </Field>
        <button className={cn(BTN, "h-[34px]")} disabled={busy}>
          Alterar senha
        </button>
      </form>
      <Msg msg={msg} />
    </Card>
  )
}

function GestaoUsuarios({ me }: { me: CurrentUser }) {
  const [users, setUsers] = useState<CurrentUser[] | null>(null)
  const [form, setForm] = useState({ nome: "", email: "", senha: "", admin: false })
  const [editando, setEditando] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)

  async function load() {
    try {
      const d = await authApi<{ users: CurrentUser[] }>("users")
      setUsers(d.users)
    } catch (err) {
      setMsg({ ok: false, text: (err as Error).message })
    }
  }

  useEffect(() => {
    void load()
  }, [])

  function limpar() {
    setForm({ nome: "", email: "", senha: "", admin: false })
    setEditando(null)
  }

  async function salvar(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setMsg(null)
    try {
      await authApi("user-save", form)
      setMsg({
        ok: true,
        text: editando
          ? `Acesso de ${form.nome} atualizado.${form.senha ? " Nova senha definida." : ""}`
          : `Acesso criado. Envie a ${form.nome} o e-mail e a senha provisória por um canal seguro.`,
      })
      limpar()
      await load()
    } catch (err) {
      setMsg({ ok: false, text: (err as Error).message })
    } finally {
      setBusy(false)
    }
  }

  async function remover(u: CurrentUser) {
    if (!window.confirm(`Remover o acesso de ${u.nome} (${u.email})?`)) return
    try {
      await authApi("user-remove", { email: u.email })
      setMsg({ ok: true, text: `Acesso de ${u.nome} removido.` })
      await load()
    } catch (err) {
      setMsg({ ok: false, text: (err as Error).message })
    }
  }

  return (
    <Card
      title="Usuários com acesso"
      sub="Cadastre quem pode entrar no portal. A senha provisória deve ser trocada pela pessoa em “Minha senha”."
    >
      <form onSubmit={salvar} className="rounded-xl border border-dashed border-line bg-soft p-4 mb-4">
        <b className="block text-xs text-ink mb-3">{editando ? `Editando ${editando}` : "Novo usuário"}</b>
        <div className="grid grid-cols-[1fr_1fr_1fr] gap-3 max-[760px]:grid-cols-1">
          <Field label="Nome">
            <input value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} className={FIELD} required />
          </Field>
          <Field label="E-mail">
            <input
              type="email"
              value={form.email}
              disabled={!!editando}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={cn(FIELD, editando && "bg-soft text-muted")}
              required
            />
          </Field>
          <Field label={editando ? "Nova senha (opcional)" : "Senha provisória (mín. 8)"}>
            <input
              type="text"
              autoComplete="off"
              value={form.senha}
              minLength={8}
              onChange={(e) => setForm({ ...form, senha: e.target.value })}
              className={FIELD}
              required={!editando}
            />
          </Field>
        </div>
        <div className="flex flex-wrap items-center gap-3 mt-3">
          <label className="flex items-center gap-1.5 text-xs font-bold text-ink-2 cursor-pointer">
            <input type="checkbox" checked={form.admin} onChange={(e) => setForm({ ...form, admin: e.target.checked })} />
            Administrador (pode cadastrar e remover usuários)
          </label>
          <div className="ml-auto flex gap-2">
            {editando && (
              <button type="button" onClick={limpar} className="rounded-md border border-line px-3 py-1.5 text-xs font-bold text-ink-2">
                Cancelar
              </button>
            )}
            <button className={BTN} disabled={busy}>
              {editando ? "Salvar" : "Criar acesso"}
            </button>
          </div>
        </div>
      </form>
      <Msg msg={msg} />

      <div className="mt-4 divide-y divide-line border border-line rounded-xl">
        {users === null && <div className="px-4 py-3 text-xs text-muted">Carregando…</div>}
        {users?.map((u) => (
          <div key={u.email} className="flex flex-wrap items-center gap-2 px-4 py-2.5 text-sm">
            <div className="min-w-0 flex-1">
              <b className="text-ink">{u.nome}</b>
              {u.email === me.email && <span className="text-muted text-xs"> (você)</span>}
              <span className="block text-xs text-muted truncate">{u.email}</span>
            </div>
            {u.admin && (
              <span className="text-[9.5px] font-extrabold uppercase tracking-wide bg-ink text-white rounded-full px-2 py-0.5">
                Admin
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                setEditando(u.email)
                setForm({ nome: u.nome, email: u.email, senha: "", admin: u.admin })
                setMsg(null)
              }}
              className="rounded-md border border-line px-2.5 py-1 text-xs font-bold text-ink-2 hover:border-oper hover:text-oper"
            >
              Editar / redefinir senha
            </button>
            {u.email !== me.email && (
              <button
                type="button"
                onClick={() => void remover(u)}
                className="rounded-md border border-line px-2.5 py-1 text-xs font-bold text-muted hover:border-front hover:text-front"
              >
                Remover
              </button>
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}

export function Usuarios() {
  const me = useCurrentUser()

  return (
    <div className="max-w-4xl mx-auto my-8 px-4 pb-14">
      <div className="rounded-2xl border border-line bg-white shadow-card overflow-hidden mb-6">
        <div className="h-1.5 bg-gradient-to-r from-brand-red to-[#8f1116]" />
        <div className="p-6 flex items-center gap-3.5">
          <FastLogo height={28} />
          <div className="border-l border-line pl-3.5">
            <div className="text-lg font-extrabold text-ink">Acessos</div>
            <div className="text-xs text-muted">{me ? `${me.nome} · ${me.email}` : "Carregando…"}</div>
          </div>
        </div>
      </div>
      {me && <MinhaSenha />}
      {me?.admin && <GestaoUsuarios me={me} />}
    </div>
  )
}
