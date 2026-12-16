import type { ReactNode } from 'react'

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
  return (
    <div className="nf-ring" data-tone={tone} role="img" aria-label={`${label}: ${Math.round(clamped)}%`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
        <circle className="nf-ring__track" cx="50" cy="50" r={r} />
        <circle
          className="nf-ring__fill"
          cx="50" cy="50" r={r}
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
}

/** Medidor de cota: anel + números tabulares. Tons por limiar: ok ate 70%, warn ate 90%, err acima. */
export function QuotaMeter({ label, used, total, sub }: QuotaMeterProps) {
  const pct = total > 0 ? (used / total) * 100 : 0
  const tone = pct > 90 ? 'err' : pct > 70 ? 'warn' : 'ok'
  return (
    <div className="nf-quota">
      <Ring value={pct} label={label} size={72} tone={tone}>
        <span className="nf-quota__pct">{Math.round(pct)}%</span>
      </Ring>
      <div className="nf-quota__info">
        <span className="nf-quota__label">{label}</span>
        <span className="nf-quota__numbers nf-num">
          {used.toLocaleString('pt-BR')} de {total.toLocaleString('pt-BR')}
        </span>
        {sub ? <span className="nf-quota__sub">{sub}</span> : null}
      </div>
    </div>
  )
}
