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
        component: `DataTable — a tabela corporativa: ordenação, filtros, paginação, seleção em lote e densidade \`compact\`/\`standard\`/\`comfortable\`.

**Use:** densidade compacta em telas operacionais de volume; paginação server-side acima de ~mil linhas.

**Não use:** tabela HTML crua fora dela; coluna de ações não pode ser cortada nem forçar rolagem (use ações fixas).`,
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
