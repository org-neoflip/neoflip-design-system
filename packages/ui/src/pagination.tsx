import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react'
import { Select } from './select.js'

export interface PaginationLabels {
  rowsPerPage: string
  first: string
  previous: string
  next: string
  last: string
  /** Texto do intervalo, ex.: "1–50 de 120 registros". */
  range: (from: number, to: number, total: number) => string
  /** Posicao atual, ex.: "Página 2 de 7". */
  pageOf: (page: number, pages: number) => string
}

export const DEFAULT_PAGINATION_LABELS: PaginationLabels = {
  rowsPerPage: 'por página',
  first: 'Primeira página',
  previous: 'Página anterior',
  next: 'Próxima página',
  last: 'Última página',
  range: (from, to, total) => `${from}–${to} de ${total} registros`,
  pageOf: (page, pages) => `Página ${page} de ${pages}`,
}

export interface PaginationProps {
  /** Página atual, começando em 1. */
  page: number
  pageSize: number
  total: number
  pageSizeOptions?: readonly number[]
  onPageChange: (page: number) => void
  onPageSizeChange?: (size: number) => void
  labels?: PaginationLabels
}

/** Paginação no contrato da regra 20 do design system: padrão 50 por página, seletor 50/100/150,
 * primeira/anterior/próxima/última, intervalo e posição sempre visíveis. Some quando cabe tudo numa página.
 * A busca e a ordenação continuam no servidor. */
export function Pagination({
  page,
  pageSize,
  total,
  pageSizeOptions = [50, 100, 150],
  onPageChange,
  onPageSizeChange,
  labels = DEFAULT_PAGINATION_LABELS,
}: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)
  if (pages <= 1) return null
  return (
    <nav className="nf-pagination" aria-label="Paginação">
      <span className="nf-pagination__range" aria-live="polite">
        {labels.range(from, to, total)}
      </span>
      <span style={{ flex: 1 }} />
      {onPageSizeChange ? (
        <div className="nf-pagination__size">
          <span>{labels.rowsPerPage}</span>
          <Select
            size="sm"
            aria-label={labels.rowsPerPage}
            value={String(pageSize)}
            onValueChange={(v) => v && onPageSizeChange(Number(v))}
            options={pageSizeOptions.map((n) => ({ value: String(n), label: String(n) }))}
          />
        </div>
      ) : null}
      <span className="nf-pagination__page" aria-current="page">{labels.pageOf(page, pages)}</span>
      <div className="nf-pagination__nav">
        <button type="button" className="nf-pagination__btn" aria-label={labels.first} disabled={page <= 1} onClick={() => onPageChange(1)}>
          <ChevronsLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" className="nf-pagination__btn" aria-label={labels.previous} disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" className="nf-pagination__btn" aria-label={labels.next} disabled={page >= pages} onClick={() => onPageChange(page + 1)}>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
        <button type="button" className="nf-pagination__btn" aria-label={labels.last} disabled={page >= pages} onClick={() => onPageChange(pages)}>
          <ChevronsRight size={18} aria-hidden="true" />
        </button>
      </div>
    </nav>
  )
}
