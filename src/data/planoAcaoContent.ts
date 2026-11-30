// Plano de Ação — aba "Empresas e Contratações"
// Fonte: listagem de colaboradores por empresa/CNPJ enviada pelo DP (nov/2026).

export type TipoFolha = "CLT" | "PJ" | "Estágio" | "Pró-labore" | "Cotista"

export interface Pessoa {
  nome: string
  cargo: string
  tipo: TipoFolha
  empresaAtual: "FAST" | "PARK" | "RUCHE"
  departamento: string
}

export const EMPRESAS_ATUAIS = {
  FAST: { razao: "Fast Drywall Franchising Ltda", cnpj: "40.436.034/0001-48" },
  PARK: { razao: "Park Indústria de Perfilados EIRELI", cnpj: "37.352.075/0001-41" },
  RUCHE: { razao: "Ruche Design Ltda", cnpj: "62.430.439/0001-01" },
} as const

export const PESSOAS: Pessoa[] = [
  // FAST Franchising
  { nome: "Fernanda Barreto Andrade", cargo: "Gerente Steel Conecta", tipo: "CLT", empresaAtual: "FAST", departamento: "Franquias" },
  { nome: "Moises Oliveira Ferreira", cargo: "Closer", tipo: "CLT", empresaAtual: "FAST", departamento: "Franquias" },
  { nome: "Pedro Viana Lima Rodrigues Neto", cargo: "Coordenador de Expansão", tipo: "CLT", empresaAtual: "FAST", departamento: "Franquias" },
  { nome: "Ygor Baioco Nascimento", cargo: "Closer", tipo: "CLT", empresaAtual: "FAST", departamento: "Franquias" },
  // PARK — B2B SP
  { nome: "Diego Bonfatti", cargo: "Executivo de Vendas", tipo: "CLT", empresaAtual: "PARK", departamento: "B2B - SP" },
  { nome: "Nadia Cleci de Araujo Pereira", cargo: "Executivo de Vendas", tipo: "CLT", empresaAtual: "PARK", departamento: "B2B - SP" },
  { nome: "Osmar Oliveira Ramos Júnior", cargo: "Gerente Comercial", tipo: "CLT", empresaAtual: "PARK", departamento: "B2B - SP" },
  { nome: "Ricardo Honorato Faria", cargo: "Executivo de Vendas", tipo: "CLT", empresaAtual: "PARK", departamento: "B2B - SP" },
  { nome: "Weider Fusco", cargo: "Executivo de Vendas", tipo: "CLT", empresaAtual: "PARK", departamento: "B2B - SP" },
  // PARK — B2B RJ
  { nome: "Gabriella de Souza Silva", cargo: "Promotor Interno", tipo: "CLT", empresaAtual: "PARK", departamento: "B2B - RJ" },
  { nome: "Juliana Rodrigues Bezerra", cargo: "Auxiliar de Faturamento", tipo: "CLT", empresaAtual: "PARK", departamento: "B2B - RJ" },
  { nome: "Lidiane Lais Domingues Amaro", cargo: "Analista Administrativo Júnior", tipo: "CLT", empresaAtual: "PARK", departamento: "B2B - RJ" },
  { nome: "Luiz Philipe Ramos Privat", cargo: "Auxiliar de Faturamento", tipo: "CLT", empresaAtual: "PARK", departamento: "B2B - RJ" },
  // PARK — Franquias
  { nome: "Beatriz Madeira Guedes", cargo: "Promotor Interno", tipo: "CLT", empresaAtual: "PARK", departamento: "Franquias" },
  { nome: "Caio Guimaraes Detrano da Silva", cargo: "Auxiliar de Faturamento", tipo: "CLT", empresaAtual: "PARK", departamento: "Franquias" },
  { nome: "Jucier Pereira de Oliveira", cargo: "Promotor Interno", tipo: "CLT", empresaAtual: "PARK", departamento: "Franquias" },
  { nome: "Robert Nascimento Duarte", cargo: "Gerente de Franquias", tipo: "CLT", empresaAtual: "PARK", departamento: "Franquias" },
  { nome: "Leandro Correa Martins", cargo: "Gerente de Franquias", tipo: "Cotista", empresaAtual: "PARK", departamento: "Franquias" },
  // PARK — Fast Homes Comercial
  { nome: "Renata Helena Faria Costa", cargo: "Gerente Regional", tipo: "Pró-labore", empresaAtual: "PARK", departamento: "Fast Homes - Comercial" },
  // RUCHE — Fast Homes Comercial
  { nome: "Erly Amorim Rocha Junior", cargo: "Líder de Vendas", tipo: "CLT", empresaAtual: "RUCHE", departamento: "Fast Homes - Comercial" },
  { nome: "Fabricio Rocha de Oliveira", cargo: "Vendedor", tipo: "CLT", empresaAtual: "RUCHE", departamento: "Fast Homes - Comercial" },
  { nome: "Lays Oliveira da Rocha", cargo: "BDR Júnior", tipo: "CLT", empresaAtual: "RUCHE", departamento: "Fast Homes - Comercial" },
  { nome: "Marcelle Cassimiro da Cunha", cargo: "Assistente Administrativo Jr", tipo: "CLT", empresaAtual: "RUCHE", departamento: "Fast Homes - Comercial" },
  { nome: "Maria Izabel Franco de Oliveira Souza", cargo: "Assistente Administrativo Jr", tipo: "CLT", empresaAtual: "RUCHE", departamento: "Fast Homes - Comercial" },
  { nome: "Thayna Cristina de Souza Nunes", cargo: "Vendedor", tipo: "CLT", empresaAtual: "RUCHE", departamento: "Fast Homes - Comercial" },
  { nome: "Erika Pereira de Matos", cargo: "Executivo de Vendas", tipo: "CLT", empresaAtual: "RUCHE", departamento: "Fast Homes - Comercial" },
  // RUCHE — Fast Homes Obras
  { nome: "Karla Carvalho de Souza", cargo: "Arquiteto Júnior", tipo: "CLT", empresaAtual: "RUCHE", departamento: "Fast Homes - Obras" },
  { nome: "Larysseh Miky Hinata", cargo: "Analista de Projetos", tipo: "CLT", empresaAtual: "RUCHE", departamento: "Fast Homes - Obras" },
  { nome: "Luan da Rosa Pinto", cargo: "Técnico de Edificações", tipo: "CLT", empresaAtual: "RUCHE", departamento: "Fast Homes - Obras" },
  { nome: "Samara Analeide Gonçalves Santos", cargo: "Assistente de Projetos", tipo: "CLT", empresaAtual: "RUCHE", departamento: "Fast Homes - Obras" },
  { nome: "Gilvan da Rocha Assumpção", cargo: "Montador de Drywall", tipo: "CLT", empresaAtual: "RUCHE", departamento: "Fast Homes - Obras" },
  { nome: "Ismara Amaral Costa", cargo: "Assistente Administrativo de Obras Pleno", tipo: "CLT", empresaAtual: "RUCHE", departamento: "Fast Homes - Obras" },
  { nome: "Thayllan de Freitas Almeida", cargo: "Auxiliar de Serviços Gerais", tipo: "CLT", empresaAtual: "RUCHE", departamento: "Fast Homes - Obras" },
  { nome: "Bernardo Dutra Barbosa", cargo: "Estágio em Engenharia Civil", tipo: "Estágio", empresaAtual: "RUCHE", departamento: "Fast Homes - Obras" },
  { nome: "Gabriel Marques dos Santos Silva", cargo: "Estágio em Engenharia Civil", tipo: "Estágio", empresaAtual: "RUCHE", departamento: "Fast Homes - Obras" },
  { nome: "Matheus da Silva Barbosa dos Santos", cargo: "Estágio em Engenharia Civil", tipo: "Estágio", empresaAtual: "RUCHE", departamento: "Fast Homes - Obras" },
  { nome: "Pablo Vitor de Alcantara Medeiros", cargo: "Estágio em Engenharia Civil", tipo: "Estágio", empresaAtual: "RUCHE", departamento: "Fast Homes - Obras" },
  { nome: "Gabriel Prado", cargo: "Gerente de Operações", tipo: "PJ", empresaAtual: "RUCHE", departamento: "Fast Homes - Obras" },
  { nome: "Jhonatan Matheus de Lima Soczek", cargo: "Calculista", tipo: "PJ", empresaAtual: "RUCHE", departamento: "Fast Homes - Obras" },
  { nome: "Milena Tiburi", cargo: "Arquiteto Júnior", tipo: "PJ", empresaAtual: "RUCHE", departamento: "Fast Homes - Obras" },
  { nome: "Walter Gabriel Bareiro", cargo: "Engenheiro", tipo: "PJ", empresaAtual: "RUCHE", departamento: "Fast Homes - Obras" },
  // RUCHE — B2B RS
  { nome: "Douglas Junior Miranda Oliveira", cargo: "Representante Comercial", tipo: "PJ", empresaAtual: "RUCHE", departamento: "B2B - RS" },
]

export type Situacao = "manter" | "sugestao" | "opcoes" | "definir"

export interface Movimento {
  id: string
  titulo: string
  departamentos: string[]
  empresaAtual: keyof typeof EMPRESAS_ATUAIS
  situacao: Situacao
  destino: string
  opcoes?: string[]
  observacao?: string
  filtro: (p: Pessoa) => boolean
}

export const MOVIMENTOS: Movimento[] = [
  {
    id: "b2b",
    titulo: "Atacado B2B (SP, RJ e RS)",
    departamentos: ["B2B - SP", "B2B - RJ", "B2B - RS"],
    empresaAtual: "PARK",
    situacao: "sugestao",
    destino: "Televendas Fast Materiais Ltda (FAST Atacado) · CNPJ 53.460.398/0001-05",
    observacao:
      "Os 9 CLT de SP e RJ estão hoje na Park. O Douglas (B2B RS) é PJ pela Ruche; como representante comercial, o contrato de representação também passaria para a Televendas.",
    filtro: (p) => p.departamento.startsWith("B2B"),
  },
  {
    id: "franquias-park",
    titulo: "Franquias (time hoje na Park)",
    departamentos: ["Franquias"],
    empresaAtual: "PARK",
    situacao: "opcoes",
    destino: "Duas opções em avaliação",
    opcoes: [
      "Opção A: Leandro abre uma empresa comercial e contrata o time.",
      "Opção B: o time passa a ser contratado pela Supply Chain Serviços Ltda (CNPJ 49.737.832/0001-84).",
    ],
    filtro: (p) => p.empresaAtual === "PARK" && p.departamento === "Franquias",
  },
  {
    id: "franquias-fast",
    titulo: "Franquias (time na FAST Franchising)",
    departamentos: ["Franquias"],
    empresaAtual: "FAST",
    situacao: "manter",
    destino: "Permanece na Fast Drywall Franchising Ltda",
    observacao: "Vínculo coerente com a atividade da empresa (venda de franquias). Sem movimentação.",
    filtro: (p) => p.empresaAtual === "FAST",
  },
  {
    id: "obras",
    titulo: "Fast Homes · Obras",
    departamentos: ["Fast Homes - Obras"],
    empresaAtual: "RUCHE",
    situacao: "manter",
    destino: "Permanece na Ruche, com novo nome e sócio(s) a definir",
    observacao:
      "Exige alteração do contrato social da Ruche (nova razão social e quadro societário) registrada na JUCERJA. O sócio da empresa ainda não está definido. Os PJ deste grupo estão na revisão de contratos PJ abaixo.",
    filtro: (p) => p.departamento === "Fast Homes - Obras",
  },
  {
    id: "homes-comercial",
    titulo: "Fast Homes · Comercial",
    departamentos: ["Fast Homes - Comercial"],
    empresaAtual: "RUCHE",
    situacao: "sugestao",
    destino: "Nova empresa comercial Fast Homes (a criar, sócio(s) a definir)",
    observacao:
      "Hoje são 7 CLT na Ruche e a Renata (Gerente Regional) recebendo pró-labore pela Park. É preciso criar a empresa comercial Fast Homes para contratar o time. O sócio da nova empresa ainda não está definido.",
    filtro: (p) => p.departamento === "Fast Homes - Comercial",
  },
]

export type Risco = "baixo" | "medio" | "alto"

export interface RevisaoPJ {
  nome: string
  cargo: string
  area: string
  risco: Risco
  leitura: string
}

export const REVISAO_PJ: RevisaoPJ[] = [
  {
    nome: "Gabriel Prado",
    cargo: "Gerente de Operações",
    area: "Fast Homes · Obras",
    risco: "alto",
    leitura: "Cargo de gestão, com rotina, equipe e subordinação. São os elementos que caracterizam vínculo de emprego.",
  },
  {
    nome: "Milena Tiburi",
    cargo: "Arquiteto Júnior",
    area: "Fast Homes · Obras",
    risco: "alto",
    leitura: "Cargo júnior pressupõe supervisão e jornada. Há outra arquiteta júnior (Karla) na mesma função como CLT.",
  },
  {
    nome: "Jhonatan Matheus de Lima Soczek",
    cargo: "Calculista",
    area: "Fast Homes · Obras",
    risco: "medio",
    leitura: "Pode ser PJ se trabalhar por projeto ou demanda, com autonomia e sem horário fixo.",
  },
  {
    nome: "Walter Gabriel Bareiro",
    cargo: "Engenheiro",
    area: "Fast Homes · Obras",
    risco: "medio",
    leitura: "Pode ser PJ se atuar com autonomia técnica (ART própria, por obra). Se cumpre rotina e responde a gestor, o risco sobe.",
  },
  {
    nome: "Douglas Junior Miranda Oliveira",
    cargo: "Representante Comercial",
    area: "B2B · RS",
    risco: "baixo",
    leitura: "Representação comercial autônoma é um formato previsto em lei (Lei 4.886/65), desde que sem subordinação e com registro no CORE.",
  },
]

export interface PontoAtencao {
  titulo: string
  texto: string
}

export const PONTOS_ATENCAO: PontoAtencao[] = [
  {
    titulo: "Park ainda consta como EIRELI",
    texto:
      "A EIRELI foi extinta pela Lei 14.195/2021 e as existentes viraram Sociedade Limitada Unipessoal. A razão social e o contrato social da Park precisam ser atualizados. O contrato social da Park também não está no portal.",
  },
  {
    titulo: "Quadro societário da Park",
    texto:
      "A listagem mostra a Renata recebendo pró-labore e o Leandro como cotista. Pró-labore só cabe a sócio administrador. É preciso confirmar se os dois constam no contrato social e se isso continua fazendo sentido.",
  },
  {
    titulo: "Sócios ainda não definidos",
    texto:
      "Nem a Ruche (que vai mudar de nome) nem a nova empresa comercial Fast Homes têm sócio definido. Sem essa definição não dá para registrar a alteração da Ruche nem abrir a nova empresa, e as transferências do time Fast Homes ficam paradas.",
  },
  {
    titulo: "Park fica sem funcionários",
    texto:
      "Se as sugestões forem aprovadas, todo o time sai da Park. É preciso decidir o destino da empresa: manter só como indústria, reativar outra atividade ou encerrar.",
  },
  {
    titulo: "Capacidade da Televendas para receber o B2B",
    texto:
      "A Televendas é Microempresa, com capital de R$ 10 mil e sócia única. A contabilidade precisa validar se a empresa comporta a folha (enquadramento no Simples e limite de faturamento) e se os CNAEs cobrem a venda no atacado.",
  },
  {
    titulo: "Supply como contratante do time de Franquias",
    texto:
      "A sede da Supply é em Serra/ES, com filiais na Penha (RJ) e em Balneário Camboriú (SC). Se for a opção escolhida, é preciso conferir o vínculo do time com a filial do local de trabalho e se o objeto social cobre a atividade.",
  },
  {
    titulo: "Forma da transferência",
    texto:
      "Alinhar com o DP se a troca de empresa será feita por rescisão e nova admissão ou por transferência entre empresas do mesmo grupo, mantendo o tempo de serviço. Isso muda custo e prazo.",
  },
  {
    titulo: "Estagiários de engenharia",
    texto:
      "Os 4 estagiários precisam ter termo de compromisso assinado com a instituição de ensino e um supervisor do quadro da própria Ruche, com formação na área (Lei 11.788/2008).",
  },
]

export interface Acao {
  id: number
  acao: string
  frente: string
  responsavel: string
  prazo: string
}

export const ACOES: Acao[] = [
  { id: 1, frente: "Societário", acao: "Levantar o contrato social atualizado da Park e confirmar o quadro societário (Renata e Leandro).", responsavel: "A definir", prazo: "A definir" },
  { id: 2, frente: "Societário", acao: "Atualizar a Park de EIRELI para Sociedade Limitada Unipessoal (ou Ltda, se houver mais sócios).", responsavel: "A definir", prazo: "A definir" },
  { id: 3, frente: "Societário", acao: "Definir o novo nome e o(s) sócio(s) da Ruche e registrar a alteração contratual na JUCERJA.", responsavel: "A definir", prazo: "A definir" },
  { id: 13, frente: "Societário", acao: "Criar a empresa comercial Fast Homes: definir sócio(s), nome, objeto social/CNAE e sede, e registrar o contrato social.", responsavel: "A definir", prazo: "A definir" },
  { id: 4, frente: "Decisão", acao: "Decidir o destino do time de Franquias da Park: empresa comercial do Leandro ou Supply.", responsavel: "A definir", prazo: "A definir" },
  { id: 5, frente: "Decisão", acao: "Definir quem serão os sócios da Ruche (novo nome) e da nova empresa comercial Fast Homes.", responsavel: "A definir", prazo: "A definir" },
  { id: 6, frente: "Decisão", acao: "Decidir o destino da Park depois da saída dos funcionários.", responsavel: "A definir", prazo: "A definir" },
  { id: 7, frente: "Contratações", acao: "Validar com a contabilidade a transferência do B2B para a Televendas (folha, enquadramento e CNAE).", responsavel: "A definir", prazo: "A definir" },
  { id: 8, frente: "Contratações", acao: "Definir com o DP a forma das transferências e montar o cronograma de movimentação.", responsavel: "A definir", prazo: "A definir" },
  { id: 9, frente: "PJ", acao: "Conferir se todos os PJ têm contrato vigente, correto e assinado.", responsavel: "A definir", prazo: "A definir" },
  { id: 10, frente: "PJ", acao: "Avaliar caso a caso quem permanece PJ e quem passa para CLT.", responsavel: "A definir", prazo: "A definir" },
  { id: 11, frente: "Contratações", acao: "Conferir os termos de compromisso e o supervisor dos estagiários.", responsavel: "A definir", prazo: "A definir" },
  { id: 12, frente: "Portal", acao: "Atualizar Organograma e Contratos Societários no portal depois das decisões.", responsavel: "A definir", prazo: "A definir" },
]
