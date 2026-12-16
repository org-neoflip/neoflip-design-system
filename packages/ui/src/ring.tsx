import { useId, type ReactNode } from 'react'

export interface RingProps {
  /** 0 a 100. */
  value: number
  /** Rótulo acessível do que o anel mede. */
  label: string
  size?: number
  /** Conteúdo no centro (ex.: "72%"). */
  children?: ReactNode
  tone?: 'accent' | 'ok' | 'warn' | 'err' | 'info' | 'neutral'
}

/** Anel de progresso para um único indicador (cota, cobertura, meta). Decorativo no visual; o valor vai em texto acessível. */
export function Ring({ value, label, size = 96, children, tone = 'accent' }: RingProps) {
  const clamped = Math.max(0, Math.min(100, value))
  const r = 42
  const c = 2 * Math.PI * r
  const gid = useId().replace(/[^a-zA-Z0-9]/g, '')
  return (
    <div className="nf-ring" data-tone={tone} role="img" aria-label={`${label}: ${Math.round(clamped)}%`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" className="nf-ring__grad-start" />
            <stop offset="100%" className="nf-ring__grad-end" />
          </linearGradient>
        </defs>
        <circle className="nf-ring__track" cx="50" cy="50" r={r} />
        <circle
          className="nf-ring__fill"
          cx="50" cy="50" r={r}
          stroke={`url(#${gid})`}
          strokeDasharray={c}
          strokeDashoffset={c - (c * clamped) / 100}
        />
      </svg>
      {children ? <div className="nf-ring__center" aria-hidden="true">{children}</div> : null}
    </div>
  )
}

export interface QuotaMeterProps {
  label: string
  /** Em uso. */
  used: number
  /** Total disponível. */
  total: number
  /** Texto de apoio (ex.: "renova em 12 dias"). */
  sub?: ReactNode
  /** Com ajuste, mostra os botões +/− à direita (ex.: simulador de consumo). delta = +1 ou −1. */
  onAdjust?: (delta: 1 | -1) => void
  /** Unidade para o nome acessível dos botões (ex.: "contas"). */
  unit?: string
  /** 'panel': caixa tingida com anel maior e selo de estado em texto (80% = atenção, 100% = esgotada). */
  variant?: 'inline' | 'panel'
}

/** Medidor de cota: anel + números tabulares. Tons por limiar: ok ate 70%, warn ate 90%, err acima. */
export function QuotaMeter({ label, used, total, sub, onAdjust, unit, variant = 'inline' }: QuotaMeterProps) {
  const pct = total > 0 ? (used / total) * 100 : 0
  const panel = variant === 'panel'
  const tone = panel ? (pct >= 100 ? 'err' : pct >= 80 ? 'warn' : 'accent') : pct > 90 ? 'err' : pct > 70 ? 'warn' : 'ok'
  const status = panel ? (pct >= 100 ? { text: 'Cota esgotada', tone: 'err' } : pct >= 80 ? { text: 'Atenção: acima de 80%', tone: 'warn' } : null) : null
  return (
    <div className="nf-quota" data-variant={variant}>
      <Ring value={pct} label={label} size={panel ? 80 : 72} tone={tone}>
        <span className="nf-quota__pct">{Math.round(pct)}%</span>
        {panel ? <span className="nf-quota__cap">da cota</span> : null}
      </Ring>
      <div className="nf-quota__info">
        <span className="nf-quota__label">{label}</span>
        <span className="nf-quota__numbers nf-num">
          {used.toLocaleString('pt-BR')} de {total.toLocaleString('pt-BR')}
        </span>
        {status ? <span className="nf-quota__status" data-tone={status.tone}>{status.text}</span> : null}
        {sub ? <span className="nf-quota__sub">{sub}</span> : null}
      </div>
      {onAdjust ? (
        <span className="nf-quota__stepper">
          {([['−', -1], ['+', 1]] as const).map(([sign, delta]) => (
            <button
              key={sign}
              type="button"
              className="nf-quota__step"
              aria-label={`${delta === 1 ? 'Aumentar' : 'Diminuir'} ${label}${unit ? ` (${unit})` : ''}`}
              onClick={() => onAdjust(delta)}
            >
              {sign}
            </button>
          ))}
        </span>
      ) : null}
    </div>
  )
}
