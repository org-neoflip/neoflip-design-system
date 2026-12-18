import { Bell } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

export interface NotificationItem {
  key: string
  /** Ícone Lucide decorativo (opcional). */
  icon?: ReactNode
  text: ReactNode
  /** Cor do selo do ícone (tom de status). */
  tone?: 'ok' | 'warn' | 'err' | 'info' | 'accent' | 'neutral'
  /** Não lida: conta no número do sino. */
  unread?: boolean
  onSelect?: () => void
}

export interface NotificationBellProps {
  items: NotificationItem[]
  labels?: { button: string; heading: string; empty: string }
}

const DEFAULT_LABELS = { button: 'Notificações', heading: 'Notificações', empty: 'Nenhuma notificação no momento.' }

/**
 * Sino de notificações do topo: botão com contador de não lidas e painel suspenso.
 * Esc e clique fora fecham. Marcar como lida/limpar é regra do produto (via onSelect e estado).
 */
export function NotificationBell({ items, labels = DEFAULT_LABELS }: NotificationBellProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const unread = items.filter((i) => i.unread).length

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    const onClick = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onClick)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('mousedown', onClick) }
  }, [open])

  return (
    <div className="nf-bell" ref={rootRef}>
      <button type="button" className="nf-bell__button" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(!open)}>
        <span className="nf-sr-only">{`${labels.button} `}</span>
        <Bell size={17} aria-hidden="true" />
        {unread > 0 ? <span className="nf-bell__count">{unread > 99 ? '99+' : unread}</span> : null}
        {unread > 0 ? <span className="nf-sr-only"> não lidas</span> : null}
      </button>
      {open ? (
        <div className="nf-bell__panel" role="region" aria-label={labels.heading}>
          <div className="nf-bell__heading" aria-hidden="true">{labels.heading}</div>
          {items.length === 0 ? <p className="nf-bell__empty">{labels.empty}</p> : null}
          {items.map((n) => (
            <div key={n.key} className="nf-bell__item" data-tone={n.tone ?? 'accent'} data-unread={n.unread || undefined}
              role={n.onSelect ? 'button' : undefined} tabIndex={n.onSelect ? 0 : undefined}
              onClick={n.onSelect} onKeyDown={n.onSelect ? (e) => { if (e.key === 'Enter') n.onSelect!() } : undefined}>
              {n.icon ? <span className="nf-bell__icon" aria-hidden="true">{n.icon}</span> : null}
              <span className="nf-bell__text">{n.text}</span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
