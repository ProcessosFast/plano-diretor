import type { Person } from "@/data/orgdata"
import { useOrgStore } from "./useOrgStore"

// Ajustes de dados que precisam chegar ao banco (onde o organograma vive).
// Cada um roda uma única vez, no primeiro navegador logado que abrir o portal
// depois da publicação; a marca fica em org.migrations, também no banco.

const ESTAGIARIOS_ENGENHARIA = "2026-11-estagiarios-engenharia"

function addEstagiariosEngenharia() {
  const state = useOrgStore.getState()
  if (state.migrations?.[ESTAGIARIOS_ENGENHARIA]) return

  const companies = structuredClone(state.companies)
  const col = companies
    .find((c) => c.id === "engenharia")
    ?.sections.flatMap((s) => s.cols)
    .find((c) => c.k === "OPERAÇÕES FAST HOMES E OBRAS")
  if (!col) return

  const existentes = new Set(
    companies.flatMap((c) => c.sections.flatMap((s) => s.cols.flatMap((k) => k.people.map((p) => p.name?.trim()))))
  )
  const novos: Person[] = [
    "Bernardo Dutra Barbosa",
    "Gabriel Marques dos Santos Silva",
    "Matheus da Silva Barbosa dos Santos",
    "Pablo Vitor de Alcantara Medeiros",
  ]
    .filter((name) => !existentes.has(name))
    .map((name) => ({ role: "Estagiário de engenharia civil", name, emp: "RUCHE DESIGN LTDA" }))

  col.people.push(...novos)
  useOrgStore.setState({ companies, migrations: { ...state.migrations, [ESTAGIARIOS_ENGENHARIA]: true } })
}

const REMOVE_CLAUDIA_APOIO_OPS = "2026-11-remove-claudia-apoio-ops"

function removeClaudiaApoioOperacoes() {
  const state = useOrgStore.getState()
  if (state.migrations?.[REMOVE_CLAUDIA_APOIO_OPS]) return

  const companies = structuredClone(state.companies)
  const col = companies
    .find((c) => c.id === "engenharia")
    ?.sections.flatMap((s) => s.cols)
    .find((c) => c.k === "OPERAÇÕES FAST HOMES E OBRAS")
  if (!col) return

  col.people = col.people.filter((p) => !(p.ref && p.name?.trim() === "Claudia de Menezes Soares da Silva"))
  useOrgStore.setState({ companies, migrations: { ...state.migrations, [REMOVE_CLAUDIA_APOIO_OPS]: true } })
}

export function runMigrations() {
  addEstagiariosEngenharia()
  removeClaudiaApoioOperacoes()
}
