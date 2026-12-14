import { Progress as BaseProgress } from '@base-ui/react/progress'
import type { ReactNode } from 'react'

export type ProgressTone = 'accent' | 'ok' | 'warn' | 'err' | 'info'

export interface ProgressProps {
  /** Nome da medida ("Aderência à ISO 27001"). Obrigatório: é o nome acessível da barra. */
  label: ReactNode
  /** Valor atual entre `min` e `max`. `null` = em andamento sem porcentagem (indeterminada). */
  value: number | null
  min?: number
  max?: number
  /** Cor do preenchimento: decorativa; o valor em texto sempre acompanha a barra. */
  tone?: ProgressTone
  /** Texto do valor. Padrão: porcentagem inteira (ex.: "75%"). */
  formatValue?: (value: number, min: number, max: number) => string
  /** Esconde o texto do rótulo e do valor (só a barra, com o nome acessível mantido). Use em células de tabela cuja coluna já diz o que é. */
  compact?: boolean
  className?: string
}

const pct = (v: number, min: number, max: number) => `${Math.round(((v - min) / (max - min)) * 100)}%`

/** Barra de progresso ou de medida (role progressbar): rótulo, valor em texto e barra com preenchimento. */
export function Progress({ label, value, min = 0, max = 100, tone = 'accent', formatValue = pct, compact, className }: ProgressProps) {
  const text = (v: number | null) => (v === null ? '' : formatValue(v, min, max))
  return (
    <BaseProgress.Root value={value} min={min} max={max} getAriaValueText={(_f, v) => text(v)}
      className={['nf-progress', className].filter(Boolean).join(' ')} data-tone={tone} data-compact={compact ? '' : undefined}>
      <div className="nf-progress__head">
        <BaseProgress.Label className="nf-progress__label">{label}</BaseProgress.Label>
        <BaseProgress.Value className="nf-progress__value">{(_f, v) => text(v)}</BaseProgress.Value>
      </div>
      <BaseProgress.Track className="nf-progress__track">
        <BaseProgress.Indicator className="nf-progress__fill" />
      </BaseProgress.Track>
    </BaseProgress.Root>
  )
}
