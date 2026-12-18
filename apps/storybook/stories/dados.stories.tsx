import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Badge, Button, Card, DataTable, Pagination, type SortState } from '@org-neoflip/ui'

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
        component: `DataTable — a tabela corporativa. **Toda tabela dos produtos NeoFlip é desta forma** (regra 40 — anatomia canonizada a partir da tela de referência Gestão de Clientes › Relacionamento do wireframe):

- **Toolbar:** busca à esquerda com ícone de lupa (altura 34, raio 10, padding \`0 10 px 0 30 px\`), chips de filtro em seguida (pill, padding 8/16, ativo em \\\`primary\\\` com borda sutil inalterada), espaçador, ações à direita (Exportar secundário, ação primária por último)
- **Cabeçalho:** versalhete \\\`700 11 px/1\\\` em \\\`--nf-muted\\\`, padding 8/12, ordenação com glifos de texto — \\\`↕\\\` inativo a 35% de opacidade, \\\`↑\\\`/\\\`↓\\\` ativo na cor de marca, 10 px
- **Corpo:** \\\`400 13 px/1.5\\\`, célula com padding 12/14 e borda inferior sutil; nenhuma célula quebra linha — trunca com reticências e tooltip (regra 39)
- **Paginação:** botões 32×32 com \\\`«‹›»\\\`, faixa \\\`primeiro–último de N registros\\\` à esquerda, seletor \\\`N por página\\\`

**Use:** densidade compacta em telas operacionais de volume; paginação server-side acima de ~mil linhas.

**Não use:** tabela HTML crua fora dela; não mude a anatomia — variação exige ADR.`,
      },
    },
  }, title: 'Dados', component: DataTable } satisfies Meta<typeof DataTable>
export default meta
type S = StoryObj

function Tabela({ vazio = false }: { vazio?: boolean }) {
  const [sort, setSort] = useState<SortState | null>({ key: 'nome', direction: 'asc' })
  const [page, setPage] = useState(1)
  const [size, setSize] = useState(50)
  const ordenado = [...TODOS].sort((a, b) => {
    const k = (sort?.key ?? 'nome') as 'nome' | 'valor'
    const r = a[k] < b[k] ? -1 : a[k] > b[k] ? 1 : 0
    return sort?.direction === 'desc' ? -r : r
  })
  const rows = vazio ? [] : ordenado.slice((page - 1) * size, page * size)
  return (
    <Card title="Projetos" action={<Button size="sm" variant="secondary">Exportar CSV</Button>} flush>
      <DataTable
        caption="Projetos"
        rows={rows}
        rowKey={(r) => r.id}
        sort={sort}
        onSortChange={setSort}
        onRowClick={() => {}}
        emptyMessage="Nenhum projeto cadastrado ainda. Use “Novo projeto” para começar."
        columns={[
          { key: 'nome', header: 'Projeto', sortKey: 'nome' },
          { key: 'status', header: 'Status', cell: (r: Row) => <Badge status={r.status}>{ROTULO[r.status]}</Badge> },
          { key: 'valor', header: 'Valor', sortKey: 'valor', align: 'end', cell: (r: Row) => `R$ ${r.valor.toLocaleString('pt-BR')}` },
        ]}
      />
      <Pagination page={page} pageSize={size} total={vazio ? 0 : TODOS.length} onPageChange={setPage} onPageSizeChange={(n) => { setSize(n); setPage(1) }} />
    </Card>
  )
}

export const TabelaComPaginacao: S = { render: () => <Tabela /> }
export const TabelaVazia: S = { render: () => <Tabela vazio /> }
export const CartaoSimples: S = {
  render: () => (
    <Card title="Resumo" footer="Atualizado há 5 minutos">
      Três projetos precisam de atenção esta semana.
    </Card>
  ),
}

export const TabelaOperacional: S = {
  render: () => {
    const [sort, setSort] = useState<SortState | null>({ key: 'nome', direction: 'asc' })
    const [q, setQ] = useState('')
    const [sel, setSel] = useState<ReadonlySet<string | number>>(new Set())
    const [soAtencao, setSoAtencao] = useState(false)
    const filtrado = TODOS.filter((r) => (!q || r.nome.toLowerCase().includes(q.toLowerCase())) && (!soAtencao || r.status !== 'ok'))
    const ordenado = [...filtrado].sort((a, b) => {
      const k = (sort?.key ?? 'nome') as 'nome' | 'valor'
      const r = a[k] < b[k] ? -1 : a[k] > b[k] ? 1 : 0
      return sort?.direction === 'desc' ? -r : r
    })
    return (
      <Card title={`Projetos (${sel.size} selecionados)`} flush>
        <DataTable
          caption="Projetos"
          rows={ordenado.slice(0, 12)}
          rowKey={(r) => r.id}
          sort={sort}
          onSortChange={setSort}
          density="compact"
          search={q}
          onSearchChange={setQ}
          searchPlaceholder="Buscar projeto…"
          filters={[{ key: 'atencao', label: 'Só com atenção', active: soAtencao, onToggle: () => setSoAtencao((v) => !v) }]}
          selection={{ selected: sel, onChange: (n) => setSel(n) }}
          columns={[
            { key: 'nome', header: 'Projeto', sortKey: 'nome' },
            { key: 'status', header: 'Status', cell: (r: Row) => <Badge status={r.status}>{ROTULO[r.status]}</Badge> },
            { key: 'valor', header: 'Valor', sortKey: 'valor', align: 'end', cell: (r: Row) => `R$ ${r.valor.toLocaleString('pt-BR')}` },
          ]}
        />
      </Card>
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
      <Card title="Achados do Discovery" flush>
        <DataTable
          caption="Recursos encontrados"
          rows={recursos}
          rowKey={(r) => r.id}
          columns={[
            { key: 'nome', header: 'Nome / Recurso' },
            { key: 'custo', header: 'Custo', align: 'end' },
          ]}
        />
      </Card>
    )
  },
}

/** Referência canônica da regra 40: a lista de tickets do Suporte (wireframe NeoFlip ONE).
 *  Anatomia densa: id mono, pessoa em duas linhas, prosa truncada com tooltip, data mono,
 *  status em Badge, chips à esquerda, busca+dropdowns+exportar à direita, linha clicável. */
export const TabelaOperacionalDensa: StoryObj = {
  name: 'Tabela operacional densa — tickets (regra 40)',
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
      <Card title="Suporte — tickets" flush>
        <DataTable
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
          toolbarActions={<Button size="sm" variant="secondary">Exportar CSV</Button>}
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
      </Card>
    )
  },
}
