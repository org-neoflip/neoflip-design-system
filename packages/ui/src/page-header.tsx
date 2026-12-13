import type { ReactNode } from 'react'
import { InfoHint } from './info-hint.js'

export interface PageHeaderProps {
  /** Título da página: é o único h1. */
  title: string
  subtitle?: string
  /** Explicação da página, aberta pelo botão "i" ao lado do título. */
  help?: ReactNode
  /** Ações da página à direita (no máximo uma primária). */
  actions?: ReactNode
  /** Links relacionados abaixo do subtítulo (o roteamento é de quem usa). */
  related?: ReactNode
}

/** Cabeçalho de página: título (h1), subtítulo, ajuda, relacionados e ações. A headline vem antes do detalhe. */
export function PageHeader({ title, subtitle, help, actions, related }: PageHeaderProps) {
  return (
    <header className="nf-page-header">
      <div className="nf-page-header__main">
        <div className="nf-page-header__row">
          <h1 className="nf-page-header__title">{title}</h1>
          {help ? <InfoHint>{help}</InfoHint> : null}
        </div>
        {subtitle ? <p className="nf-page-header__subtitle">{subtitle}</p> : null}
        {related ? <div className="nf-page-header__related">{related}</div> : null}
      </div>
      {actions ? <div className="nf-page-header__actions">{actions}</div> : null}
    </header>
  )
}
