import type { ReactNode } from 'react'

export interface FilterChipProps {
  /** Pílula selecionável de filtro. A seleção segue a regra 17 (fundo cinza + peso). */
  active?: boolean
  onClick?: () => void
  /** Contagem em pílula (ex.: quantos itens o filtro alcança). */
  count?: number
  /** Tom da contagem quando há algo pedindo atenção (ex.: itens atrasados no filtro). */
  countTone?: 'neutral' | 'err'
  disabled?: boolean
  title?: string
  children: ReactNode
  className?: string
}

/** Chip de filtro para listas e gráficos: liga/desliga um recorte, com contagem opcional. */
export function FilterChip({ active, onClick, count, countTone = 'neutral', disabled, title, children, className }: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={!!active}
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={['nf-chip', className].filter(Boolean).join(' ')}
      data-active={active || undefined}
    >
      {children}
      {count != null && count > 0 ? (
        <span className="nf-chip__count" data-tone={countTone}>{count}</span>
      ) : null}
    </button>
  )
}
