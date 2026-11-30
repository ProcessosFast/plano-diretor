import { useEffect, useState } from "react"
import { NavLink } from "react-router-dom"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FastMark } from "./FastMark"
import { cn } from "@/lib/utils"
import { useSyncStatus } from "@/lib/sharedState"
import { logout, useCurrentUser } from "@/lib/auth"
import { LogOut } from "lucide-react"

function UserBox({ collapsed, onNav }: { collapsed: boolean; onNav: () => void }) {
  const user = useCurrentUser()
  if (!user) return null
  return (
    <div className={cn("flex items-center gap-2 border-t border-white/10 px-3.5 py-2.5 shrink-0", collapsed && "justify-center px-2")}>
      {!collapsed && (
        <NavLink to="/acessos" onClick={onNav} title="Acessos e senha" className="min-w-0 flex-1 group">
          <span className="block text-[11px] font-extrabold text-white truncate group-hover:underline">{user.nome}</span>
          <span className="block text-[10px] text-[#B7C0CC] truncate">{user.admin ? "Administrador · acessos" : "Minha senha"}</span>
        </NavLink>
      )}
      <button
        type="button"
        title="Sair"
        onClick={() => void logout()}
        className="flex h-6.5 w-6.5 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20 shrink-0"
      >
        <LogOut size={13} />
      </button>
    </div>
  )
}

const STORAGE_KEY = "fastPortalSidenavCollapsed"

const NAV_ITEMS = [
  { to: "/implantacao", label: "Painel de Implantação", ic: "%" },
  { to: "/plano-acao", label: "Plano de Ação", ic: "PA" },
  { to: "/reunioes", label: "Reuniões do Comitê", ic: "RC" },
  { to: "/organograma", label: "Organograma", ic: "OR" },
  { to: "/receitas", label: "Mapa de Receitas", ic: "MR" },
  { to: "/politicas", label: "Políticas Internas", ic: "PI" },
  { to: "/alcadas", label: "Matriz de Alçadas", ic: "MA" },
  { to: "/matriz-riscos", label: "Matriz de Riscos", ic: "RI" },
  { to: "/slas", label: "Matriz de SLAs", ic: "SL" },
  { to: "/kpis", label: "Matriz de KPIs", ic: "KP" },
  { to: "/contratos-internos", label: "Contratos Internos", ic: "CI" },
  { to: "/contratos-societarios", label: "Contratos Societários", ic: "CS" },
  { to: "/plano-diretor", label: "Plano Diretor", ic: "PD" },
]

const SYNC_LABEL = {
  carregando: { text: "Sincronizando…", dot: "bg-amber-400" },
  online: { text: "Salvo para todos", dot: "bg-emerald-400" },
  offline: { text: "Sem conexão — salvo só aqui", dot: "bg-red-400" },
}

function SyncIndicator({ collapsed }: { collapsed: boolean }) {
  const { text, dot } = SYNC_LABEL[useSyncStatus()]
  return (
    <div
      title={text}
      className={cn(
        "flex items-center gap-2 border-t border-white/10 px-3.5 py-3 text-[10.5px] font-bold text-[#B7C0CC] whitespace-nowrap shrink-0",
        collapsed && "justify-center"
      )}
    >
      <span className={cn("h-2 w-2 rounded-full shrink-0", dot)} />
      {!collapsed && text}
    </div>
  )
}

export function Sidenav() {
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    let initial = false
    try {
      initial = localStorage.getItem(STORAGE_KEY) === "1"
    } catch {
      /* localStorage indisponível — ignora */
    }
    if (window.innerWidth <= 760) initial = true
    setCollapsed(initial)
  }, [])

  function persist(next: boolean) {
    setCollapsed(next)
    try {
      localStorage.setItem(STORAGE_KEY, next ? "1" : "0")
    } catch {
      /* localStorage indisponível — ignora */
    }
  }

  function handleNavClick() {
    if (window.innerWidth <= 760) persist(true)
  }

  return (
    <nav
      className={cn(
        "flex flex-col bg-ink text-white sticky top-0 h-screen z-50 transition-[width] duration-150 overflow-hidden shrink-0",
        collapsed ? "w-[60px]" : "w-[236px]",
        !collapsed && "max-[760px]:fixed max-[760px]:left-0 max-[760px]:shadow-[0_0_0_2000px_rgba(0,0,0,.35)]"
      )}
    >
      <div className="flex items-center gap-2.5 px-3.5 py-4 border-b border-white/10 shrink-0">
        <FastMark size={26} className="shrink-0" />
        {!collapsed && (
          <div className="text-xs font-extrabold leading-tight whitespace-nowrap overflow-hidden">
            Portal de Governança
            <br />e Compliance
          </div>
        )}
        <Button
          variant="ghost"
          size="icon-sm"
          title="Recolher/expandir menu"
          onClick={() => persist(!collapsed)}
          className={cn(
            "h-6.5 w-6.5 rounded-md bg-white/10 hover:bg-white/20 text-white shrink-0",
            collapsed ? "mx-auto" : "ml-auto"
          )}
        >
          {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
        </Button>
      </div>
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-2 py-2.5">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={handleNavClick}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2.5 w-full text-left rounded-lg px-2 py-2.5 mb-0.5 text-xs font-bold text-[#B7C0CC] whitespace-nowrap",
                "hover:bg-white/10 hover:text-white",
                isActive && "bg-brand-red text-white hover:bg-brand-red"
              )
            }
          >
            <span
              className={cn(
                "flex items-center justify-center h-5.5 w-5.5 shrink-0 rounded-md bg-white/15 text-[9.5px] font-extrabold"
              )}
            >
              {item.ic}
            </span>
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </div>
      <UserBox collapsed={collapsed} onNav={handleNavClick} />
      <SyncIndicator collapsed={collapsed} />
    </nav>
  )
}
