import type { ReactNode } from 'react'
import type { ErroResolvido } from './api-error.js'
import { ErrorMessage } from './error-message.js'

export interface ErrorPageProps {
  /** Erro resolvido pelo mapApiError. */
  error: ErroResolvido
  /** Chamado no "Tentar novamente" (quando retryable). */
  onRetry?: () => void
  /** Ação extra abaixo da mensagem — ex.: link "Voltar ao início". */
  children?: ReactNode
}

/** Erro em página inteira (rota de erro, falha de carregamento da tela): centraliza o ErrorMessage na área de conteúdo. */
export function ErrorPage({ error, onRetry, children }: ErrorPageProps) {
  return (
    <div className="nf-error-page">
      <div className="nf-error-page__box">
        <ErrorMessage error={error} onRetry={onRetry} />
        {children ? <div className="nf-error-page__extra">{children}</div> : null}
      </div>
    </div>
  )
}
