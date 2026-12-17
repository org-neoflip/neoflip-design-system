import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export interface TimelineItem {
  key: string
  /** Ícone Lucide do tipo de evento (um conceito, um ícone — regra 4). */
  icon: LucideIcon
  /** Rótulo do tipo em caixa alta curta (ex.: "Ticket", "Chat", "Licença"). */
  type: string
  /** O que aconteceu, em uma linha. */
  title: ReactNode
  /** Data/hora formatada para exibição (ex.: "12/12/2026 14:32"). */
  at?: string
  /** Selo de estado do evento (Badge), quando houver. */
  badge?: ReactNode
  /** Detalhe opcional em uma linha extra. */
  detail?: ReactNode
}

export interface TimelineProps {
  items: readonly TimelineItem[]
  /** Texto quando não há eventos — explica o que aparece aqui (nunca caixa vazia). */
  emptyText?: ReactNode
  className?: string
}

/**
 * Linha do tempo: feed de eventos de um registro (cliente, ticket, projeto), do mais recente ao mais antigo.
 * Cada evento mostra tipo com ícone, o que aconteceu, quando e o estado — nunca só um log cru.
 */
export function Timeline({ items, emptyText = 'Nenhuma interação ainda.', className }: TimelineProps) {
  if (!items.length) return <p className="nf-timeline__empty">{emptyText}</p>
  return (
    <ol className={['nf-timeline', className].filter(Boolean).join(' ')}>
      {items.map((x) => (
        <li key={x.key} className="nf-timeline__item">
          <span className="nf-timeline__icon" aria-hidden="true"><x.icon size={14} /></span>
          <div className="nf-timeline__body">
            <div className="nf-timeline__head">
              <span className="nf-timeline__type">{x.type}</span>
              {x.at ? <time className="nf-timeline__at">{x.at}</time> : null}
            </div>
            <div className="nf-timeline__main">
              <span className="nf-timeline__title">{x.title}</span>
              {x.badge}
            </div>
            {x.detail ? <span className="nf-timeline__detail">{x.detail}</span> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}
