import type { ComponentProps, ReactNode } from 'react'
import { devWarnOnce } from './dev-warning.js'
import { Link } from './link.js'

export interface ActionLinkProps extends Omit<ComponentProps<'a'>, 'children'> {
  children?: ReactNode
  /** Mostra a seta à direita (padrão). Desligue só quando o link já vive num contexto de navegação óbvio. */
  arrow?: boolean
}

/**
 * @deprecated Use `Link` com `variant="action"` — o padrão novo de links de ação.
 * Diferenças visuais intencionais: a seta se desloca 3px (antes 2px) no hover em 140ms
 * e o peso passa a 500 com tamanho herdado do contexto. `ActionLink` continua funcional
 * por no mínimo 2 minors (política de depreciação). Veja docs/MIGRATION-links.md.
 */
export function ActionLink({ children, arrow = true, className, ...rest }: ActionLinkProps) {
  devWarnOnce(
    'actionlink',
    '[neoflip] ActionLink está depreciado: use Link com variant="action". ' +
      'Veja docs/MIGRATION-links.md. Remoção após 2 minors.',
  )
  return (
    <Link {...rest} variant="action" className={className} icon={arrow ? undefined : null}>
      {children}
    </Link>
  )
}
