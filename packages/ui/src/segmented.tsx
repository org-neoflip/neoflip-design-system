import type { ReactNode } from 'react'

export interface SegmentedOption {
  value: string
  label: ReactNode
  /** Contagem em pílula dentro da opção (ex.: quantos itens aquela visão tem). */
  count?: number
  disabled?: boolean
}

export interface SegmentedProps {
  options: readonly SegmentedOption[]
  value: string
  onChange: (value: string) => void
  /** Nome acessível do grupo (ex.: "Situação dos chats"). */
  ariaLabel: string
  size?: 'sm' | 'md'
  className?: string
}

/**
 * Controle segmentado: alterna entre visões mutuamente exclusivas da mesma lista
 * (Ativos | Encerrados). A seleção segue a regra 17 — fundo cinza e peso, nunca cor de borda.
 */
export function Segmented({ options, value, onChange, ariaLabel, size = 'md', className }: SegmentedProps) {
  return (
    <div role="group" aria-label={ariaLabel} data-size={size} className={['nf-segmented', className].filter(Boolean).join(' ')}>
      {options.map((o) => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            disabled={o.disabled}
            onClick={() => onChange(o.value)}
            className="nf-segmented__btn"
            data-active={on || undefined}
          >
            {o.label}
            {o.count != null ? <span className="nf-segmented__count">{o.count}</span> : null}
          </button>
        )
      })}
    </div>
  )
}
