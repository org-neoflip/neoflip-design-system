import type { ReactNode } from 'react'

export interface EmptyStateProps {
  /** Ícone do Lucide (decorativo). */
  icon?: ReactNode
  /** Diga o que falta: "Nenhum projeto ainda". */
  title: string
  /** Explique como resolver, em uma ou duas frases. */
  description?: ReactNode
  /** A ação que resolve (botão ou link). */
  action?: ReactNode
}

/** Tela ou painel vazio: explica o que falta e oferece o próximo passo, em vez de mostrar só "sem dados". */
export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="nf-empty">
      {icon ? (
        <div className="nf-empty__icon" aria-hidden="true">
          {icon}
        </div>
      ) : null}
      <p className="nf-empty__title">{title}</p>
      {description ? <p className="nf-empty__desc">{description}</p> : null}
      {action ? <div className="nf-empty__action">{action}</div> : null}
    </div>
  )
}
