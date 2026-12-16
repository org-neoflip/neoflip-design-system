import { LoaderCircle } from 'lucide-react'
// Variantes compostas no fim do arquivo.
import type { ComponentProps, CSSProperties } from 'react'

export interface SkeletonProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Formato: linha de texto, bloco ou círculo. */
  shape?: 'text' | 'rect' | 'circle'
  /** Largura e altura (CSS). Use tokens: "var(--nf-s12)". */
  width?: CSSProperties['width']
  height?: CSSProperties['height']
}

/** Reserva o espaço do conteúdo enquanto carrega. Decorativo (aria-hidden): avise o carregamento com `Spinner` ou aria-busy no contêiner. */
export function Skeleton({ shape = 'text', width, height, className, style, ...rest }: SkeletonProps) {
  return (
    <div
      {...rest}
      aria-hidden="true"
      data-shape={shape}
      className={['nf-skeleton', className].filter(Boolean).join(' ')}
      style={{ width, height, ...style }}
    />
  )
}

export interface SpinnerProps {
  /** Nome acessível do indicador. */
  label?: string
  size?: number
}

/** Indicador de carregamento anunciado por leitores de tela (role status). */
export function Spinner({ label = 'Carregando', size = 24 }: SpinnerProps) {
  return (
    <span role="status" aria-label={label} className="nf-spinner">
      <LoaderCircle size={size} aria-hidden="true" />
    </span>
  )
}


/** Esqueleto de tabela: cabeçalho + linhas, reservando a altura real do conteúdo. */
export function TableSkeleton({ rows = 5, columns = 4 }: { rows?: number; columns?: number }) {
  return (
    <div className="nf-skel-table" aria-hidden="true">
      <Skeleton shape="rect" height="var(--nf-size-control-md)" />
      {Array.from({ length: rows }, (_, r) => (
        <div key={r} className="nf-skel-table__row">
          {Array.from({ length: columns }, (_, c) => (
            <Skeleton key={c} shape="text" width={c === 0 ? '60%' : '80%'} />
          ))}
        </div>
      ))}
    </div>
  )
}

/** Esqueleto de cartão com título e linhas. */
export function CardSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="nf-skel-card" aria-hidden="true">
      <Skeleton shape="text" width="40%" />
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} shape="text" width={i === lines - 1 ? '65%' : '92%'} />
      ))}
    </div>
  )
}

/** Esqueleto de gráfico: área retangular com linha de base. */
export function ChartSkeleton() {
  return (
    <div className="nf-skel-chart" aria-hidden="true">
      <Skeleton shape="text" width="35%" />
      <Skeleton shape="rect" height="var(--nf-s12)" />
    </div>
  )
}

/** Esqueleto de KPI: rótulo curto + número grande. */
export function KpiSkeleton() {
  return (
    <div className="nf-skel-kpi" aria-hidden="true">
      <Skeleton shape="text" width="45%" />
      <Skeleton shape="rect" height="var(--nf-s8)" width="70%" />
      <Skeleton shape="text" width="55%" />
    </div>
  )
}
