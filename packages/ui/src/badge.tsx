import type { ComponentProps, ReactNode } from 'react'

export type BadgeStatus = 'ok' | 'warn' | 'err' | 'info' | 'neutral'

export interface BadgeProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** Estado visual: ok, warn, err, info ou neutral. */
  status?: BadgeStatus
  /** Ícone opcional (Lucide) antes do texto. */
  icon?: ReactNode
  /** O texto é obrigatório: o status nunca depende só da cor. */
  children: ReactNode
}

export function Badge({ status = 'neutral', icon, className, children, ...rest }: BadgeProps) {
  return (
    <span {...rest} className={['nf-badge', className].filter(Boolean).join(' ')} data-status={status}>
      {icon}
      {children}
    </span>
  )
}
