import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Select } from './select.js'

export interface PaginationLabels {
  rowsPerPage: string
  previous: string
  next: string
  /** Texto do intervalo, ex.: "1–25 de 120". */
  range: (from: number, to: number, total: number) => string
}

export const DEFAULT_PAGINATION_LABELS: PaginationLabels = {
  rowsPerPage: 'Linhas por página',
  previous: 'Página anterior',
  next: 'Próxima página',
  range: (from, to, total) => `${from}–${to} de ${total}`,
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

/** Paginação com intervalo ("1–25 de 120"), anterior/próxima e linhas por página. A busca e a ordenação continuam no servidor. */
export function Pagination({
  page,
  pageSize,
  total,
  pageSizeOptions = [10, 25, 50],
  onPageChange,
  onPageSizeChange,
  labels = DEFAULT_PAGINATION_LABELS,
}: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)
  return (
    <nav className="nf-pagination" aria-label="Paginação">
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
      <span className="nf-pagination__range" aria-live="polite">
        {labels.range(from, to, total)}
      </span>
      <div className="nf-pagination__nav">
        <button type="button" className="nf-pagination__btn" aria-label={labels.previous} disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" className="nf-pagination__btn" aria-label={labels.next} disabled={page >= pages} onClick={() => onPageChange(page + 1)}>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
    </nav>
  )
}
