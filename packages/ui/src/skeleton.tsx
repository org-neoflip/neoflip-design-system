import { LoaderCircle } from 'lucide-react'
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
