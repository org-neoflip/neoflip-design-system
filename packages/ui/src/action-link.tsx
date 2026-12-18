import { ArrowRight } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'

export interface ActionLinkProps extends Omit<ComponentProps<'a'>, 'children'> {
  children?: ReactNode
  /** Mostra a seta à direita (padrão). Desligue só quando o link já vive num contexto de navegação óbvio. */
  arrow?: boolean
}

/**
 * Link de ação no cabeçalho de painéis e cartões — o padrão "Ver detalhes →":
 * quando um painel tem mais informação além do que cabe nele, o link fica no canto
 * superior direito do cabeçalho e leva ao detalhe. Nunca botão primário — é navegação, não ação.
 */
export function ActionLink({ children, arrow = true, className, ...rest }: ActionLinkProps) {
  return (
    <a {...rest} className={['nf-actionlink', className].filter(Boolean).join(' ')}>
      {children}
      {arrow ? <ArrowRight size={14} aria-hidden="true" /> : null}
    </a>
  )
}
