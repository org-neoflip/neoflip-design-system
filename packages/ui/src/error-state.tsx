import { CircleX } from 'lucide-react'
import type { ReactNode } from 'react'

export interface ErrorStateProps {
  /** O que aconteceu, em linguagem direta: "Não foi possível carregar os custos". */
  title: string
  /** O que o usuário pode fazer (tentar de novo, falar com o admin). Nunca exponha stack trace. */
  description?: ReactNode
  /** Ação de recuperação (botão "Tentar novamente"). */
  action?: ReactNode
}

/** Falha de carregamento ou de operação: diz o que houve e oferece o caminho de recuperação. Par do EmptyState. */
export function ErrorState({ title, description, action }: ErrorStateProps) {
  return (
    <div className="nf-empty nf-empty--error" role="alert">
      <div className="nf-empty__icon" aria-hidden="true">
        <CircleX size={32} />
      </div>
      <p className="nf-empty__title">{title}</p>
      {description ? <p className="nf-empty__desc">{description}</p> : null}
      {action ? <div className="nf-empty__action">{action}</div> : null}
    </div>
  )
}
