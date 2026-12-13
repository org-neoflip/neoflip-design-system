import { X } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { STATUS_ICONS, type FeedbackStatus } from './status-icons.js'

export interface AlertProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** ok, warn, err ou info. Sempre vem com ícone e texto, nunca só cor. */
  status?: FeedbackStatus
  /** Título curto (opcional). A mensagem vai em `children`. */
  title?: ReactNode
  /** Quando presente, mostra o botão de dispensar. */
  onDismiss?: () => void
  /** Nome acessível do botão de dispensar. */
  dismissLabel?: string
  children: ReactNode
}

/**
 * Aviso dentro da página. `err` e `warn` usam role="alert" (lido na hora); `ok` e `info`, role="status" (lido sem interromper).
 */
export function Alert({
  status = 'info',
  title,
  onDismiss,
  dismissLabel = 'Dispensar',
  className,
  children,
  ...rest
}: AlertProps) {
  const Icon = STATUS_ICONS[status]
  return (
    <div
      {...rest}
      role={status === 'err' || status === 'warn' ? 'alert' : 'status'}
      data-status={status}
      className={['nf-alert', className].filter(Boolean).join(' ')}
    >
      <Icon className="nf-alert__icon" size={18} aria-hidden="true" />
      <div className="nf-alert__body">
        {title ? <p className="nf-alert__title">{title}</p> : null}
        <div className="nf-alert__text">{children}</div>
      </div>
      {onDismiss ? (
        <button type="button" className="nf-alert__close" aria-label={dismissLabel} onClick={onDismiss}>
          <X size={16} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  )
}
