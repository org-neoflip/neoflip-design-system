import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import type { KeyboardEvent, ReactNode } from 'react'

export type SortDirection = 'asc' | 'desc'
export interface SortState {
  key: string
  direction: SortDirection
}

export interface DataTableColumn<Row> {
  /** Chave da coluna (também o índice padrão para ler o valor da linha). */
  key: string
  header: ReactNode
  /** Renderização própria da célula; sem ela, mostra `row[key]` ou "—". */
  cell?: (row: Row) => ReactNode
  /** Chave de ordenação enviada ao servidor. Sem ela, a coluna não ordena. */
  sortKey?: string
  align?: 'start' | 'end'
}

export interface DataTableProps<Row> {
  /** Nome da tabela para leitores de tela (legenda visualmente oculta). */
  caption: string
  columns: readonly DataTableColumn<Row>[]
  rows: readonly Row[]
  rowKey: (row: Row) => string | number
  sort?: SortState | null
  onSortChange?: (sort: SortState) => void
  /** Torna a linha clicável. Ela vira focável e responde a Enter e Espaço. */
  onRowClick?: (row: Row) => void
  /** Texto quando não há linhas; diga o que falta e como resolver. */
  emptyMessage?: ReactNode
  className?: string
}

/**
 * Tabela de dados controlada: a ordenação (cabeçalho como botão + aria-sort), a busca e a paginação ficam com quem usa
 * (normalmente o servidor). Combine com `Pagination` e `Card flush`.
 */
export function DataTable<Row>({
  caption,
  columns,
  rows,
  rowKey,
  sort,
  onSortChange,
  onRowClick,
  emptyMessage = 'Nenhum registro.',
  className,
}: DataTableProps<Row>) {
  const toggle = (c: DataTableColumn<Row>) => {
    if (!c.sortKey || !onSortChange) return
    const same = sort?.key === c.sortKey
    onSortChange({ key: c.sortKey, direction: same && sort?.direction === 'asc' ? 'desc' : 'asc' })
  }
  const onKey = (e: KeyboardEvent<HTMLTableRowElement>, row: Row) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onRowClick?.(row)
    }
  }
  return (
    <div className={['nf-table__scroll', className].filter(Boolean).join(' ')} role="region" aria-label={caption} tabIndex={0}>
      <table className="nf-table">
        <caption className="nf-sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((c) => {
              const active = c.sortKey && sort?.key === c.sortKey
              const Icon = !active ? ArrowUpDown : sort?.direction === 'asc' ? ArrowUp : ArrowDown
              return (
                <th
                  key={c.key}
                  scope="col"
                  data-align={c.align}
                  aria-sort={active ? (sort?.direction === 'asc' ? 'ascending' : 'descending') : c.sortKey ? 'none' : undefined}
                >
                  {c.sortKey && onSortChange ? (
                    <button type="button" className="nf-table__sort" onClick={() => toggle(c)}>
                      {c.header}
                      <Icon size={14} aria-hidden="true" data-active={active ? '' : undefined} />
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className="nf-table__empty" colSpan={columns.length}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={rowKey(row)}
                data-clickable={onRowClick ? '' : undefined}
                tabIndex={onRowClick ? 0 : undefined}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                onKeyDown={onRowClick ? (e) => onKey(e, row) : undefined}
              >
                {columns.map((c) => (
                  <td key={c.key} data-align={c.align}>
                    {c.cell ? c.cell(row) : ((row as Record<string, unknown>)[c.key] as ReactNode) ?? '—'}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
