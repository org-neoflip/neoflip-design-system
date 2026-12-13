import { CircleCheck, CircleX, Info, TriangleAlert } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'

export type BadgeStatus = 'ok' | 'warn' | 'err' | 'info' | 'neutral'

const STATUS_ICON = {
  ok: CircleCheck,
  warn: TriangleAlert,
  err: CircleX,
  info: Info,
} as const

export interface BadgeProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** Estado visual: ok, warn, err, info ou neutral. Os quatro primeiros trazem ícone próprio. */
  status?: BadgeStatus
  /** Ícone opcional para o status neutral (use ícones do Lucide). */
  icon?: ReactNode
  /** O texto é obrigatório: o status nunca depende só da cor. */
  children: ReactNode
}

export function Badge({ status = 'neutral', icon, className, children, ...rest }: BadgeProps) {
  const Auto = status === 'neutral' ? null : STATUS_ICON[status]
  return (
    <span {...rest} className={['nf-badge', className].filter(Boolean).join(' ')} data-status={status}>
      {Auto ? <Auto size={14} aria-hidden="true" /> : icon}
      {children}
    </span>
  )
}
