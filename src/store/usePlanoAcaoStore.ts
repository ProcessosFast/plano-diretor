import { create } from "zustand"
import { persist } from "zustand/middleware"

// Edições do Plano de Ação. Fica no banco compartilhado (coleção "planoacao"),
// então o que uma pessoa registra aparece para todos.

export type StatusAcao = "Não iniciado" | "Em andamento" | "Concluído" | "Bloqueado"
export const STATUS_ACAO: StatusAcao[] = ["Não iniciado", "Em andamento", "Concluído", "Bloqueado"]

export type ContratoPJ = "A verificar" | "Assinado" | "Pendente de assinatura" | "Sem contrato"
export const CONTRATO_PJ: ContratoPJ[] = ["A verificar", "Assinado", "Pendente de assinatura", "Sem contrato"]

export type DecisaoPJ = "Em análise" | "Manter PJ" | "Passar para CLT"
export const DECISAO_PJ: DecisaoPJ[] = ["Em análise", "Manter PJ", "Passar para CLT"]

export interface AcaoEdit {
  responsavel?: string
  prazo?: string
  status?: StatusAcao
  obs?: string
}

export interface NovaAcao extends AcaoEdit {
  id: string
  frente: string
  acao: string
  criadaEm: string
}

export interface MovimentoEdit {
  decisao?: string
  aprovado?: boolean
}

export interface PjEdit {
  contrato?: ContratoPJ
  decisao?: DecisaoPJ
  recomendacao?: string
}

interface PlanoAcaoState {
  acoes: Record<string, AcaoEdit>
  novasAcoes: Record<string, NovaAcao>
  movimentos: Record<string, MovimentoEdit>
  pj: Record<string, PjEdit>
  setAcao: (id: string, data: AcaoEdit) => void
  addAcao: (frente: string, acao: string) => void
  setNovaAcao: (id: string, data: Partial<NovaAcao>) => void
  removeNovaAcao: (id: string) => void
  setMovimento: (id: string, data: MovimentoEdit) => void
  setPj: (nome: string, data: PjEdit) => void
}

export const usePlanoAcaoStore = create<PlanoAcaoState>()(
  persist(
    (set) => ({
      acoes: {},
      novasAcoes: {},
      movimentos: {},
      pj: {},
      setAcao: (id, data) => set((s) => ({ acoes: { ...s.acoes, [id]: { ...s.acoes[id], ...data } } })),
      addAcao: (frente, acao) => {
        const id = `n${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
        set((s) => ({
          novasAcoes: {
            ...s.novasAcoes,
            [id]: { id, frente, acao, status: "Não iniciado", criadaEm: new Date().toISOString() },
          },
        }))
      },
      setNovaAcao: (id, data) =>
        set((s) => (s.novasAcoes[id] ? { novasAcoes: { ...s.novasAcoes, [id]: { ...s.novasAcoes[id], ...data } } } : s)),
      removeNovaAcao: (id) =>
        set((s) => {
          const next = { ...s.novasAcoes }
          delete next[id]
          return { novasAcoes: next }
        }),
      setMovimento: (id, data) =>
        set((s) => ({ movimentos: { ...s.movimentos, [id]: { ...s.movimentos[id], ...data } } })),
      setPj: (nome, data) => set((s) => ({ pj: { ...s.pj, [nome]: { ...s.pj[nome], ...data } } })),
    }),
    { name: "fastPortalPlanoAcao" }
  )
)
