import { useReducedMotion } from './chart.js'

export interface SparklineProps {
  /** Valores na ordem do tempo. */
  data: readonly number[]
  /** Nome acessível do que a linha mostra. */
  label: string
  /** Cor do traço. Padrão: acento (assinatura). */
  color?: string
  width?: number
  height?: number
  /** Preenche a área sob a linha com um gradiente sutil. */
  filled?: boolean
}

/**
 * Minigráfico de tendência para KPIs e tabelas. Decorativo no visual;
 * o valor atual deve estar em texto ao lado (o sparkline sozinho não comunica número).
 */
export function Sparkline({ data, label, color = 'var(--nf-accent-text)', width = 96, height = 28, filled = true }: SparklineProps) {
  useReducedMotion()
  if (!data.length) return null
  const min = Math.min(...data)
  const max = Math.max(...data)
  const span = max - min || 1
  const px = (i: number) => (i / Math.max(1, data.length - 1)) * width
  const py = (v: number) => height - 2 - ((v - min) / span) * (height - 4)
  const pts = data.map((v, i) => `${px(i).toFixed(1)},${py(v).toFixed(1)}`)
  const line = `M${pts.join(' L')}`
  const area = `${line} L${width},${height} L0,${height} Z`
  const gid = `nf-sp-${Math.abs(data.length * 7 + width)}`
  return (
    <svg className="nf-spark" width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${label}: último valor ${data[data.length - 1]}`}>
      {filled ? (
        <>
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.28} />
              <stop offset="100%" stopColor={color} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <path d={area} fill={`url(#${gid})`} stroke="none" />
        </>
      ) : null}
      <path d={line} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={px(data.length - 1)} cy={py(data[data.length - 1] ?? 0)} r={2.5} fill={color} />
    </svg>
  )
}
