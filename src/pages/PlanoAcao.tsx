import { FastLogo } from "@/components/shared/FastLogo"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"
import {
  ACOES,
  EMPRESAS_ATUAIS,
  MOVIMENTOS,
  PESSOAS,
  PONTOS_ATENCAO,
  REVISAO_PJ,
  type Movimento,
  type Risco,
  type Situacao,
} from "@/data/planoAcaoContent"
import { useState } from "react"
import {
  CONTRATO_PJ,
  DECISAO_PJ,
  STATUS_ACAO,
  usePlanoAcaoStore,
  type StatusAcao,
} from "@/store/usePlanoAcaoStore"

const FIELD =
  "w-full rounded-md border border-line bg-white px-2 py-1 text-xs text-ink outline-none focus:border-oper focus:ring-2 focus:ring-oper/15"

const STATUS_CLS: Record<StatusAcao, string> = {
  "Não iniciado": "bg-[#FFF8E8] text-warn border-[#EFD9A6]",
  "Em andamento": "bg-[#EAF2FB] text-oper border-[#C3DAF0]",
  Concluído: "bg-[#E9F8F3] text-back border-[#BFE9DA]",
  Bloqueado: "bg-[#FDECEC] text-front border-[#F5C2C2]",
}

function Select<T extends string>({
  value,
  options,
  onChange,
  className,
}: {
  value: T
  options: readonly T[]
  onChange: (v: T) => void
  className?: string
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as T)}
      className={cn(FIELD, "font-bold cursor-pointer", className)}
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  )
}

const SITUACAO: Record<Situacao, { label: string; cls: string; bar: string }> = {
  manter: { label: "Manter", cls: "bg-[#E9F8F3] text-back border-[#BFE9DA]", bar: "border-t-back" },
  sugestao: { label: "Sugestão", cls: "bg-[#EAF2FB] text-oper border-[#C3DAF0]", bar: "border-t-oper" },
  opcoes: { label: "Opções em avaliação", cls: "bg-[#F1ECFB] text-fran border-[#D9CCF5]", bar: "border-t-fran" },
  definir: { label: "A definir", cls: "bg-[#FFF8E8] text-warn border-[#EFD9A6]", bar: "border-t-warn" },
}

const RISCO: Record<Risco, { label: string; cls: string }> = {
  alto: { label: "Alto", cls: "bg-[#FDECEC] text-front border-[#F5C2C2]" },
  medio: { label: "Médio", cls: "bg-[#FFF8E8] text-warn border-[#EFD9A6]" },
  baixo: { label: "Baixo", cls: "bg-[#E9F8F3] text-back border-[#BFE9DA]" },
}

const TIPO_CLS: Record<string, string> = {
  PJ: "bg-[#FDECEC] text-front border-[#F5C2C2]",
  Estágio: "bg-[#F1ECFB] text-fran border-[#D9CCF5]",
  "Pró-labore": "bg-[#FFF8E8] text-warn border-[#EFD9A6]",
  Cotista: "bg-[#FFF8E8] text-warn border-[#EFD9A6]",
}

function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block text-[9.5px] font-extrabold uppercase tracking-wide border rounded-full px-2 py-0.5 whitespace-nowrap",
        className
      )}
    >
      {children}
    </span>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return <b className="block text-[9.5px] font-extrabold uppercase tracking-wide text-muted mb-0.5">{children}</b>
}

function MovimentoCard({ mov }: { mov: Movimento }) {
  const pessoas = PESSOAS.filter(mov.filtro)
  const atual = EMPRESAS_ATUAIS[mov.empresaAtual]
  const deOutraEmpresa = pessoas.filter((p) => p.empresaAtual !== mov.empresaAtual).length
  const s = SITUACAO[mov.situacao]
  const edit = usePlanoAcaoStore((st) => st.movimentos[mov.id])
  const setMovimento = usePlanoAcaoStore((st) => st.setMovimento)

  return (
    <div className={cn("rounded-2xl border border-line bg-white shadow-card overflow-hidden border-t-[3px]", s.bar)}>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <b className="block text-sm font-extrabold text-ink">{mov.titulo}</b>
            <span className="text-xs text-muted">{pessoas.length} pessoas</span>
          </div>
          {edit?.aprovado ? (
            <Pill className="bg-back text-white border-back">Aprovado</Pill>
          ) : (
            <Pill className={s.cls}>{s.label}</Pill>
          )}
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-2 text-xs mb-3 max-[560px]:grid-cols-1">
          <div className="rounded-lg bg-soft border border-line px-3 py-2">
            <Label>Hoje</Label>
            <span className="font-bold text-ink">{atual.razao}</span>
            {deOutraEmpresa > 0 && <span className="text-muted"> (e {deOutraEmpresa} em outra empresa)</span>}
          </div>
          <div className="flex items-center justify-center text-muted font-extrabold max-[560px]:rotate-90">→</div>
          <div className="rounded-lg bg-soft border border-line px-3 py-2">
            <Label>Proposta</Label>
            <span className="font-bold text-ink">{mov.destino}</span>
            {mov.opcoes && (
              <ul className="mt-1 space-y-0.5 text-ink-2">
                {mov.opcoes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {mov.observacao && <p className="text-xs text-ink-2 leading-relaxed mb-3">{mov.observacao}</p>}

        <div className="rounded-lg border border-dashed border-line px-3 py-2 mb-3">
          <div className="flex items-center justify-between gap-2 mb-1">
            <Label>Decisão da reunião</Label>
            <label className="flex items-center gap-1.5 text-[11px] font-bold text-ink-2 cursor-pointer">
              <input
                type="checkbox"
                checked={!!edit?.aprovado}
                onChange={(e) => setMovimento(mov.id, { aprovado: e.target.checked })}
                className="accent-[#0E9C82]"
              />
              Aprovado
            </label>
          </div>
          <textarea
            rows={2}
            value={edit?.decisao ?? ""}
            placeholder="Registre aqui o que foi decidido…"
            onChange={(e) => setMovimento(mov.id, { decisao: e.target.value })}
            className={cn(FIELD, "resize-y leading-relaxed")}
          />
        </div>

        <details className="group">
          <summary className="cursor-pointer text-[11px] font-extrabold text-oper select-none">
            Ver pessoas ({pessoas.length})
          </summary>
          <ul className="mt-2 divide-y divide-line border border-line rounded-lg text-xs">
            {pessoas.map((p) => (
              <li key={p.nome} className="flex items-center justify-between gap-2 px-3 py-1.5">
                <span>
                  <b className="text-ink">{p.nome}</b>
                  <span className="text-muted"> · {p.cargo}</span>
                  {p.empresaAtual !== mov.empresaAtual && (
                    <span className="text-muted"> · {EMPRESAS_ATUAIS[p.empresaAtual].razao}</span>
                  )}
                </span>
                {p.tipo !== "CLT" && <Pill className={TIPO_CLS[p.tipo]}>{p.tipo}</Pill>}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </div>
  )
}

function Section({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="text-base font-extrabold text-ink">{title}</h2>
      {sub && <p className="text-xs text-muted mt-0.5 mb-3 max-w-[80ch]">{sub}</p>}
      {!sub && <div className="mb-3" />}
      {children}
    </section>
  )
}

function EmpresasContratacoes() {
  const total = PESSOAS.length
  const porEmpresa = (k: keyof typeof EMPRESAS_ATUAIS) => PESSOAS.filter((p) => p.empresaAtual === k).length
  const aMover = MOVIMENTOS.filter((m) => m.situacao === "sugestao" || m.situacao === "opcoes").reduce(
    (s, m) => s + PESSOAS.filter(m.filtro).length,
    0
  )
  const pj = PESSOAS.filter((p) => p.tipo === "PJ").length
  const decisoes = ACOES.filter((a) => a.frente === "Decisão").length

  const kpis = [
    { label: "Pessoas na listagem", value: total, cls: "text-ink" },
    { label: "FAST · Park · Ruche", value: `${porEmpresa("FAST")} · ${porEmpresa("PARK")} · ${porEmpresa("RUCHE")}`, cls: "text-ink" },
    { label: "Pessoas a trocar de empresa", value: aMover, cls: "text-oper" },
    { label: "Contratos PJ a revisar", value: pj, cls: "text-front" },
    { label: "Decisões para a reunião", value: decisoes, cls: "text-warn" },
  ]

  return (
    <>
      <div className="rounded-2xl border border-line bg-white shadow-card p-5 mb-8">
        <p className="text-sm text-ink-2 max-w-[80ch] mb-4">
          <b className="text-ink">Objetivo desta etapa:</b> deixar cada colaborador contratado pela empresa do grupo
          que corresponde à atividade dele, com o contrato social dessas empresas regularizado e todos os contratos
          PJ corretos e assinados.
        </p>
        <div className="flex flex-wrap gap-x-8 gap-y-3 pt-3 border-t border-dashed border-line">
          {kpis.map((k) => (
            <div key={k.label}>
              <div className="text-[9.5px] font-extrabold uppercase tracking-wide text-muted">{k.label}</div>
              <div className={cn("text-xl font-extrabold", k.cls)}>{k.value}</div>
            </div>
          ))}
        </div>
      </div>

      <Section
        title="1. Onde cada time fica"
        sub="Situação atual por departamento e a proposta de empresa contratante. Clique em “Ver pessoas” para abrir a lista."
      >
        <div className="grid grid-cols-[repeat(auto-fit,minmax(340px,1fr))] gap-4 max-[420px]:grid-cols-1">
          {MOVIMENTOS.map((m) => (
            <MovimentoCard key={m.id} mov={m} />
          ))}
        </div>
      </Section>

      <Section
        title="2. Revisão dos contratos PJ"
        sub="Todos os PJ precisam ter contrato correto e assinado. Abaixo, uma primeira leitura de quem realmente se encaixa como PJ; a recomendação fica em aberto para a reunião. A decisão final deve passar pelo Jurídico."
      >
        <div className="rounded-2xl border border-line bg-white shadow-card overflow-hidden px-4 py-2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[180px]">Pessoa</TableHead>
                <TableHead>Risco de vínculo</TableHead>
                <TableHead className="min-w-[260px]">Leitura</TableHead>
                <TableHead className="min-w-[220px]">Recomendação</TableHead>
                <TableHead className="min-w-[170px]">Contrato</TableHead>
                <TableHead className="min-w-[150px]">Decisão</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {REVISAO_PJ.map((r) => (
                <PjRow key={r.nome} r={r} />
              ))}
            </TableBody>
          </Table>
        </div>
      </Section>

      <Section title="3. Pontos de atenção" sub="Questões societárias e trabalhistas que aparecem ao cruzar a listagem com os contratos sociais do portal.">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-3">
          {PONTOS_ATENCAO.map((p) => (
            <div key={p.titulo} className="rounded-xl border border-[#EFD9A6] bg-[#FFF8E8] px-4 py-3">
              <b className="block text-[13px] font-extrabold text-ink mb-1">{p.titulo}</b>
              <p className="text-xs text-ink-2 leading-relaxed">{p.texto}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="4. Plano de ação" sub="Preencha responsável, prazo e status direto na tabela. Tudo fica salvo no portal para todos.">
        <AcoesTable />
      </Section>
    </>
  )
}

function PjRow({ r }: { r: (typeof REVISAO_PJ)[number] }) {
  const edit = usePlanoAcaoStore((s) => s.pj[r.nome])
  const setPj = usePlanoAcaoStore((s) => s.setPj)
  return (
    <TableRow>
      <TableCell className="whitespace-normal align-top">
        <b className="text-ink">{r.nome}</b>
        <span className="block text-[11px] text-muted">
          {r.cargo} · {r.area}
        </span>
      </TableCell>
      <TableCell className="align-top">
        <Pill className={RISCO[r.risco].cls}>{RISCO[r.risco].label}</Pill>
      </TableCell>
      <TableCell className="whitespace-normal text-xs text-ink-2 align-top">{r.leitura}</TableCell>
      <TableCell className="align-top">
        <textarea
          rows={2}
          value={edit?.recomendacao ?? ""}
          placeholder="Em aberto"
          onChange={(e) => setPj(r.nome, { recomendacao: e.target.value })}
          className={cn(FIELD, "resize-y leading-relaxed min-w-[200px]")}
        />
      </TableCell>
      <TableCell className="align-top">
        <Select value={edit?.contrato ?? "A verificar"} options={CONTRATO_PJ} onChange={(v) => setPj(r.nome, { contrato: v })} />
      </TableCell>
      <TableCell className="align-top">
        <Select value={edit?.decisao ?? "Em análise"} options={DECISAO_PJ} onChange={(v) => setPj(r.nome, { decisao: v })} />
      </TableCell>
    </TableRow>
  )
}

const FRENTES = ["Societário", "Decisão", "Contratações", "PJ", "Portal"] as const

function AcoesTable() {
  const acoes = usePlanoAcaoStore((s) => s.acoes)
  const novas = usePlanoAcaoStore((s) => s.novasAcoes)
  const setAcao = usePlanoAcaoStore((s) => s.setAcao)
  const setNovaAcao = usePlanoAcaoStore((s) => s.setNovaAcao)
  const removeNovaAcao = usePlanoAcaoStore((s) => s.removeNovaAcao)
  const addAcao = usePlanoAcaoStore((s) => s.addAcao)
  const [frente, setFrente] = useState<string>("Societário")
  const [texto, setTexto] = useState("")

  const extras = Object.values(novas).sort((a, b) => a.criadaEm.localeCompare(b.criadaEm))
  const todas = [
    ...ACOES.map((a, i) => ({ key: String(a.id), n: i + 1, frente: a.frente, acao: a.acao, nova: false, ...acoes[String(a.id)] })),
    ...extras.map((a, i) => ({ ...a, key: a.id, n: ACOES.length + i + 1, nova: true })),
  ]
  const concluidas = todas.filter((a) => a.status === "Concluído").length

  function salvar(key: string, nova: boolean, data: Record<string, string>) {
    if (nova) setNovaAcao(key, data)
    else setAcao(key, data)
  }

  return (
    <div className="rounded-2xl border border-line bg-white shadow-card overflow-hidden">
      <div className="flex items-center gap-3 px-5 pt-4 text-xs text-muted">
        <div className="flex-1 h-2 rounded-full bg-soft overflow-hidden max-w-[260px]">
          <div className="h-full rounded-full bg-back" style={{ width: `${(concluidas / todas.length) * 100}%` }} />
        </div>
        <b className="text-ink">
          {concluidas} de {todas.length}
        </b>{" "}
        ações concluídas
      </div>
      <div className="px-4 py-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">#</TableHead>
              <TableHead>Frente</TableHead>
              <TableHead className="min-w-[300px]">Ação</TableHead>
              <TableHead className="min-w-[150px]">Responsável</TableHead>
              <TableHead className="min-w-[130px]">Prazo</TableHead>
              <TableHead className="min-w-[140px]">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {todas.map((a) => {
              const status = (a.status ?? "Não iniciado") as StatusAcao
              return (
                <TableRow key={a.key} className={cn(status === "Concluído" && "opacity-70")}>
                  <TableCell className="font-extrabold text-muted align-top">{a.n}</TableCell>
                  <TableCell className="align-top">
                    <Pill className="bg-soft text-ink-2 border-line">{a.frente}</Pill>
                  </TableCell>
                  <TableCell className="whitespace-normal text-xs text-ink align-top">
                    {a.nova ? (
                      <div className="flex gap-1.5">
                        <input
                          value={a.acao}
                          onChange={(e) => setNovaAcao(a.key, { acao: e.target.value })}
                          className={FIELD}
                        />
                        <button
                          type="button"
                          title="Excluir ação"
                          onClick={() => {
                            if (window.confirm("Excluir esta ação?")) removeNovaAcao(a.key)
                          }}
                          className="shrink-0 rounded-md border border-line px-2 text-muted hover:text-front hover:border-front"
                        >
                          ×
                        </button>
                      </div>
                    ) : (
                      <span className={cn(status === "Concluído" && "line-through")}>{a.acao}</span>
                    )}
                    <input
                      value={a.obs ?? ""}
                      placeholder="Observação…"
                      onChange={(e) => salvar(a.key, a.nova, { obs: e.target.value })}
                      className={cn(FIELD, "mt-1.5 border-dashed text-ink-2")}
                    />
                  </TableCell>
                  <TableCell className="align-top">
                    <input
                      value={a.responsavel ?? ""}
                      placeholder="A definir"
                      onChange={(e) => salvar(a.key, a.nova, { responsavel: e.target.value })}
                      className={FIELD}
                    />
                  </TableCell>
                  <TableCell className="align-top">
                    <input
                      type="date"
                      value={a.prazo ?? ""}
                      onChange={(e) => salvar(a.key, a.nova, { prazo: e.target.value })}
                      className={FIELD}
                    />
                  </TableCell>
                  <TableCell className="align-top">
                    <Select
                      value={status}
                      options={STATUS_ACAO}
                      onChange={(v) => salvar(a.key, a.nova, { status: v })}
                      className={STATUS_CLS[status]}
                    />
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
      <form
        className="flex flex-wrap items-center gap-2 border-t border-line bg-soft px-5 py-3"
        onSubmit={(e) => {
          e.preventDefault()
          if (!texto.trim()) return
          addAcao(frente, texto.trim())
          setTexto("")
        }}
      >
        <b className="text-xs text-ink">Nova ação:</b>
        <Select value={frente} options={FRENTES as unknown as string[]} onChange={setFrente} className="w-auto" />
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Descreva a ação…"
          className={cn(FIELD, "flex-1 min-w-[220px]")}
        />
        <button
          type="submit"
          className="rounded-md bg-ink px-3 py-1.5 text-xs font-bold text-white hover:bg-ink-2 disabled:opacity-40"
          disabled={!texto.trim()}
        >
          Adicionar
        </button>
      </form>
    </div>
  )
}

export function PlanoAcao() {
  return (
    <div className="max-w-6xl mx-auto my-8 px-4 pb-14">
      <div className="rounded-2xl border border-line bg-white shadow-card overflow-hidden mb-6">
        <div className="h-1.5 bg-gradient-to-r from-brand-red to-[#8f1116]" />
        <div className="p-6">
          <div className="flex items-center gap-3.5">
            <FastLogo height={28} />
            <div className="border-l border-line pl-3.5">
              <div className="text-lg font-extrabold text-ink">Plano de Ação</div>
              <div className="text-xs text-muted">Ações em andamento para regularizar o Ecossistema FAST</div>
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="empresas">
        <TabsList className="mb-4">
          <TabsTrigger value="empresas">Empresas e Contratações</TabsTrigger>
        </TabsList>
        <TabsContent value="empresas">
          <EmpresasContratacoes />
        </TabsContent>
      </Tabs>

      <footer className="text-center text-[11px] text-muted mt-6">
        Grupo FAST · Plano de Ação · Documento interno e confidencial
      </footer>
    </div>
  )
}
