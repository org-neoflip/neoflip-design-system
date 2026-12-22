import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Badge, Button, Card, FilterChip, TablePanel, type SortState } from '@org-neoflip/ui'
import { Download, Plus, Upload } from 'lucide-react'

type Row = { id: number; nome: string; status: 'ok' | 'warn' | 'err'; valor: number }
const TODOS: Row[] = Array.from({ length: 237 }, (_, i) => ({
  id: i + 1,
  nome: `Projeto ${String(i + 1).padStart(2, '0')}`,
  status: (['ok', 'warn', 'err'] as const)[i % 3],
  valor: 1000 + i * 137,
}))
const ROTULO = { ok: 'No prazo', warn: 'Atenção', err: 'Atrasado' } as const

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `TablePanel — **o** painel de tabela dos produtos NeoFlip. Toda tabela operacional é este componente (regra 40 — anatomia canonizada a partir da tela de referência Gestão de Clientes › Relacionamento do wireframe). Não monte Card + DataTable + Pagination à mão: a composição à mão foi o que gerou painéis divergentes nos produtos.

**Anatomia — contrato fechado, variação exige ADR:**

- **Painel:** cartão sem cabeçalho redundante — a toolbar é o topo do painel; linhas recuadas dentro do padding normal do cartão (flush é proibido em tabela)
- **Toolbar:** busca à esquerda com ícone de lupa (altura 34, raio 10, padding \`0 10 px 0 30 px\`, largura 240) → chips de filtro (pill, padding 8/16, ativo em primary com borda sutil inalterada) → espaçador → dropdowns com micro-rótulo → ações à direita
- **Ações da toolbar — ordem e variante são contrato:** utilitários (Exportar, Importar) em \`secondary\` e **todos com a mesma variante**, ação primária (\`+ Novo …\`) por último
- **Cabeçalho:** versalhete \`700 11 px/1\` em \`--nf-muted\`, padding 8/12, ordenação com glifos de texto — \`↕\` inativo a 35% de opacidade, \`↑\`/\`↓\` ativo na cor de marca, 10 px
- **Corpo:** \`400 13 px/1.5\`, célula com padding 12/14 e borda inferior sutil; nenhuma célula quebra linha — trunca com reticências e tooltip (regra 39)
- **Paginação:** fecha o painel — botões 32×32 com \`«‹›»\`, faixa \`primeiro–último de N registros\` à esquerda, seletor \`N por página\`

**Use:** sempre, para qualquer lista de registros — servidor pagina acima de ~mil linhas. **Não use:** tabela HTML crua, composição manual de Card + DataTable, nem variação de anatomia sem ADR.`,
      },
    },
  }, title: 'Dados', component: TablePanel } satisfies Meta<typeof TablePanel>
export default meta
type S = StoryObj

/** A forma de fazer uma tabela: busca, chips, exportar/importar, ação primária e paginação — tudo no painel. */
function Painel({ vazio = false }: { vazio?: boolean }) {
  const [sort, setSort] = useState<SortState | null>({ key: 'nome', direction: 'asc' })
  const [page, setPage] = useState(1)
  const [size, setSize] = useState(50)
  const [q, setQ] = useState('')
  const [chip, setChip] = useState('')
  const filtrado = TODOS.filter((r) => (!q || r.nome.toLowerCase().includes(q.toLowerCase())) && (!chip || r.status === chip))
  const ordenado = [...filtrado].sort((a, b) => {
    const k = (sort?.key ?? 'nome') as 'nome' | 'valor'
    const r = a[k] < b[k] ? -1 : a[k] > b[k] ? 1 : 0
    return sort?.direction === 'desc' ? -r : r
  })
  const rows = vazio ? [] : ordenado.slice((page - 1) * size, page * size)
  const chips: [string, string][] = [['ok', 'No prazo'], ['warn', 'Atenção'], ['err', 'Atrasado']]
  return (
    <TablePanel
      caption="Projetos"
      rows={rows}
      rowKey={(r) => r.id}
      sort={sort}
      onSortChange={setSort}
      onRowClick={() => {}}
      emptyMessage="Nenhum projeto cadastrado ainda. Use “Novo projeto” para começar."
      search={q}
      onSearchChange={(v) => { setQ(v); setPage(1) }}
      searchPlaceholder="Buscar projeto…"
      filters={[{ key: '', label: 'Todos', active: chip === '', onToggle: () => { setChip(''); setPage(1) } },
        ...chips.map(([v, l]) => ({ key: v, label: l, active: chip === v, onToggle: () => { setChip(v); setPage(1) } }))]}
      toolbarActions={<>
        <Button size="sm" variant="secondary" icon={<Download aria-hidden="true" />}><span>Exportar</span></Button>
        <Button size="sm" variant="secondary" icon={<Upload aria-hidden="true" />}><span>Importar CSV</span></Button>
        <Button size="sm" variant="primary" icon={<Plus aria-hidden="true" />}><span>Novo projeto</span></Button>
      </>}
      pagination={{ page, pageSize: size, total: vazio ? 0 : filtrado.length, onPageChange: setPage, onPageSizeChange: (n) => { setSize(n); setPage(1) } }}
      columns={[
        { key: 'nome', header: 'Projeto', sortKey: 'nome' },
        { key: 'status', header: 'Status', cell: (r: Row) => <Badge status={r.status}>{ROTULO[r.status]}</Badge> },
        { key: 'valor', header: 'Valor', sortKey: 'valor', align: 'end', cell: (r: Row) => `R$ ${r.valor.toLocaleString('pt-BR')}` },
      ]}
    />
  )
}

export const PainelDeTabela: S = { name: 'Painel de tabela — a forma canônica', render: () => <Painel /> }
export const TabelaVazia: S = { render: () => <Painel vazio /> }

export const PainelComAcoesNoCabecalho: S = {
  name: 'Ações no cabeçalho do painel (escopo e lote)',
  render: () => {
    const [soOciosos, setSoOciosos] = useState(false)
    const rows = TODOS.slice(0, 8).filter((r) => !soOciosos || r.status !== 'ok')
    return (
      <TablePanel
        caption="Usuários"
        rows={rows}
        rowKey={(r) => r.id}
        actions={<>
          <FilterChip active={soOciosos} onClick={() => setSoOciosos((v) => !v)}>Só ociosas</FilterChip>
          <Button size="sm" variant="secondary">Recuperar 3 ociosas</Button>
        </>}
        pagination={{ page: 1, pageSize: 50, total: rows.length, onPageChange: () => {}, onPageSizeChange: () => {} }}
        columns={[
          { key: 'nome', header: 'Usuário' },
          { key: 'status', header: 'Status', cell: (r: Row) => <Badge status={r.status}>{ROTULO[r.status]}</Badge> },
        ]}
      />
    )
  },
}

export const TabelaComSelecao: S = {
  name: 'Seleção de linhas',
  render: () => {
    const [sort, setSort] = useState<SortState | null>({ key: 'nome', direction: 'asc' })
    const [q, setQ] = useState('')
    const [sel, setSel] = useState<ReadonlySet<string | number>>(new Set())
    const filtrado = TODOS.filter((r) => !q || r.nome.toLowerCase().includes(q.toLowerCase()))
    const ordenado = [...filtrado].sort((a, b) => {
      const k = (sort?.key ?? 'nome') as 'nome' | 'valor'
      const r = a[k] < b[k] ? -1 : a[k] > b[k] ? 1 : 0
      return sort?.direction === 'desc' ? -r : r
    })
    return (
      <TablePanel
        caption="Projetos"
        rows={ordenado.slice(0, 12)}
        rowKey={(r) => r.id}
        sort={sort}
        onSortChange={setSort}
        density="compact"
        search={q}
        onSearchChange={setQ}
        searchPlaceholder="Buscar projeto…"
        selection={{ selected: sel, onChange: (n) => setSel(n) }}
        columns={[
          { key: 'nome', header: 'Projeto', sortKey: 'nome' },
          { key: 'status', header: 'Status', cell: (r: Row) => <Badge status={r.status}>{ROTULO[r.status]}</Badge> },
          { key: 'valor', header: 'Valor', sortKey: 'valor', align: 'end', cell: (r: Row) => `R$ ${r.valor.toLocaleString('pt-BR')}` },
        ]}
      />
    )
  },
}

export const IdentificadoresLongos: StoryObj = {
  name: 'Identificadores longos sem quebra (regra 39)',
  render: () => {
    const recursos = [
      { id: 1, nome: 'payments.payment-instrument:1809cbac-ada4-4d0e-9147-dcdcfb7665fb', custo: 'R$ 1.240' },
      { id: 2, nome: 'arn:aws:ec2:us-east-1:123456789012:instance/i-0abcd1234efgh5678', custo: 'R$ 890' },
      { id: 3, nome: 'instancia-web-prod-01', custo: 'R$ 320' },
    ]
    return (
      <TablePanel
        caption="Recursos encontrados"
        rows={recursos}
        rowKey={(r) => r.id}
        columns={[
          { key: 'nome', header: 'Nome / Recurso' },
          { key: 'custo', header: 'Custo', align: 'end' },
        ]}
      />
    )
  },
}

/** Referência canônica da regra 40: a lista de tickets do Suporte (wireframe NeoFlip ONE).
 *  Anatomia densa: id mono, pessoa em duas linhas, prosa truncada com tooltip, data mono,
 *  status em Badge, chips à esquerda, busca+dropdowns+exportar à direita, linha clicável. */
export const TabelaOperacionalDensa: StoryObj = {
  name: 'Tabela operacional densa — tickets (referência da regra 40)',
  render: () => {
    const [chip, setChip] = useState('todos')
    const [q, setQ] = useState('')
    const [topico, setTopico] = useState('todos')
    const [sort, setSort] = useState<SortState | null>({ key: 'data', direction: 'desc' })
    const T = [
      { id: 1076, cliente: 'Empresa Alpha', assunto: 'Incluir conta de produção da OCI no monitoramento de custos e inventário', produto: 'FlipOps', topico: 'Acesso e permissões', por: 'Bruno Lima', email: 'bruno@empresa-alpha.com', data: '17/12/2026, 15:52', status: 'Em atendimento', tone: 'warn' as const },
      { id: 1061, cliente: 'Grupo Aurora', assunto: 'Dúvida sobre cobrança de excedente no trial', produto: 'FlipMine', topico: 'Dúvidas', por: 'Felipe Arruda', email: 'felipe.arruda@grupoaurora.com.br', data: '17/12/2026, 10:37', status: 'Aberto', tone: 'info' as const },
      { id: 1063, cliente: 'Varejo Prisma', assunto: 'Solicitação de acesso para novo analista no FlipOps com perfil de leitura financeira', produto: 'FlipOps', topico: 'Acesso e permissões', por: 'Patricia Lemos', email: 'patricia.lemos@varejoprisma.com.br', data: '16/12/2026, 16:11', status: 'Aberto', tone: 'info' as const },
      { id: 1048, cliente: 'Banco Vértice', assunto: 'Alertas de conformidade duplicados no FlipGuard', produto: 'FlipGuard', topico: 'Sugestões', por: 'André Nogueira', email: 'andre.nogueira@bancovertice.com.br', data: '15/12/2026, 11:56', status: 'Resolvido', tone: 'ok' as const },
    ]
    const rows = T.filter((r) => chip === 'todos' || r.status === chip).filter((r) => topico === 'todos' || r.topico === topico)
      .filter((r) => !q || String(r.id).includes(q) || r.assunto.toLowerCase().includes(q.toLowerCase()))
    return (
      <TablePanel
        caption="Tickets de suporte"
        rows={rows}
        rowKey={(r) => r.id}
        sort={sort}
        onSortChange={setSort}
        search={q}
        onSearchChange={setQ}
        searchPlaceholder="Nº do ticket ou assunto…"
        filters={['todos', 'Aberto', 'Em atendimento', 'Resolvido'].map((s) => ({ key: s, label: s === 'todos' ? 'Todos' : s, active: chip === s, onToggle: () => setChip(s) }))}
        selects={[{ key: 'topico', label: 'Tópico', value: topico, onChange: setTopico, options: [{ value: 'todos', label: 'Todos os tópicos' }, ...[...new Set(T.map((r) => r.topico))].map((x) => ({ value: x, label: x }))] }]}
        toolbarActions={<>
          <Button size="sm" variant="secondary" icon={<Download aria-hidden="true" />}><span>Exportar</span></Button>
          <Button size="sm" variant="primary" icon={<Plus aria-hidden="true" />}><span>Novo ticket</span></Button>
        </>}
        onRowClick={(r) => alert(`Abrir ticket #${r.id}`)}
        emptyState={{ icon: null, title: 'Nenhum ticket', text: 'Nenhum ticket com os filtros atuais — ajuste os filtros ou aguarde novos chamados.' }}
        columns={[
          { key: 'id', header: 'Ticket', sortKey: 'id', mono: true, cell: (r) => `#${r.id}` },
          { key: 'cliente', header: 'Cliente', sortKey: 'cliente' },
          { key: 'assunto', header: 'Assunto', sortKey: 'assunto', sub: (r) => r.produto },
          { key: 'topico', header: 'Tópico', cell: (r) => <Badge>{r.topico}</Badge> },
          { key: 'por', header: 'Aberto por', sortKey: 'por', sub: (r) => r.email },
          { key: 'data', header: 'Data/hora', sortKey: 'data', mono: true, truncate: false },
          { key: 'status', header: 'Situação', sortKey: 'status', cell: (r) => <Badge status={r.tone}>{r.status}</Badge> },
        ]}
      />
    )
  },
}

export const CartaoSimples: S = {
  name: 'Cartão simples (conteúdo que não é tabela)',
  render: () => (
    <Card title="Resumo" footer="Atualizado há 5 minutos">
      Três projetos precisam de atenção esta semana.
    </Card>
  ),
}

export const ColunaDeTextoLongoFlexivel: S = {
  name: 'Coluna de texto longo flexível (layout fixo)',
  parameters: {
    docs: {
      description: {
        story: 'Coluna com `width` na definição liga o layout fixo da tabela: as colunas estreitas ficam reservadas e a de texto longo — deixada sem largura — usa todo o espaço disponível. As reticências passam a acontecer na borda real da célula (não no teto de 36 ch) e o texto completo continua no tooltip. Redimensione a janela: a descrição acompanha a largura.',
      },
    },
  },
  render: () => {
    const jobs = [
      { name: 'ai-sync', description: 'Sincroniza todas as fontes ativas (GitHub e MCP) do catálogo de IA' },
      { name: 'platform-sync', description: 'Sincroniza o catálogo de plataforma (stacks, ADRs, aderência e ecossistema) do repositório de standards' },
      { name: 'docs-sync', description: 'Registra as ADRs e normas do repositório de standards na Biblioteca Normativa (categorias ADR e Norma)' },
    ]
    return (
      <TablePanel
        caption="Jobs"
        rows={jobs}
        rowKey={(j) => j.name}
        columns={[
          { key: 'name', header: 'Job', width: 'calc(var(--nf-s12) * 3.5)', mono: true },
          { key: 'description', header: 'Descrição' },
          { key: '_run', header: <span className="nf-sr-only">Ações</span>, width: 'calc(var(--nf-s12) * 3.5)', cell: () => <Button size="sm" variant="ghost"><span>Executar agora</span></Button> },
        ]}
      />
    )
  },
}
