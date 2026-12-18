import { Card } from './card.js'
import { DataTable, type DataTableProps } from './data-table.js'
import { Pagination } from './pagination.js'

export interface TablePanelPagination {
  page: number
  pageSize: number
  total: number
  pageSizeOptions?: readonly number[]
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
}

export interface TablePanelProps<Row> extends DataTableProps<Row> {
  /** Paginação controlada — normalmente resolvida no servidor. Omita só em tabela pequena e fechada
   *  (poucos itens conhecidos, sem crescimento). */
  pagination?: TablePanelPagination
}

/**
 * O painel de tabela canônico dos produtos NeoFlip (regra 40): cartão sem cabeçalho redundante,
 * a barra de ferramentas vive dentro da tabela (busca à esquerda, chips, ações no fim) e a
 * paginação fecha o painel. Toda tabela operacional usa este componente — não monte Card +
 * DataTable + Pagination à mão: a composição à mão é o que gera painéis divergentes.
 *
 * A ordem das ações da toolbar é contrato: Exportar e utilitários antes, ação primária por último,
 * e utilitários de mesma natureza com a mesma variante.
 */
export function TablePanel<Row>({ pagination, ...table }: TablePanelProps<Row>) {
  return (
    <Card>
      <DataTable<Row> {...table} />
      {pagination ? <Pagination {...pagination} /> : null}
    </Card>
  )
}
