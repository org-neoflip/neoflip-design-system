import type { ReactNode } from 'react'
import { devWarnOnce } from './dev-warning.js'
import { Link } from './link.js'

export interface TextLinkRenderProps {
  href: string
  className: string
  children: ReactNode
}

export interface TextLinkProps {
  children?: ReactNode
  /** Destino do link — vira `href` no `<a>` padrão. */
  href?: string
  /** Render customizado do link; padrão é `<a href>`. Passe aqui o `Link` do router. */
  renderLink?: (props: TextLinkRenderProps) => ReactNode
  /** Alinhamento dentro de formulário em coluna (flex): `start`, `center` ou `end`. */
  align?: 'start' | 'center' | 'end'
  className?: string
}

/**
 * @deprecated Use `Link` com `variant="nav"` — mesma anatomia (sem sublinhado em
 * nenhum estado, peso 400, um degrau tipográfico abaixo do corpo) no padrão novo de links. `TextLink` continua funcional por
 * no mínimo 2 minors (política de depreciação) e será removido depois. A prop `align`
 * continua aplicando as classes legadas `nf-textlink--*`; no `Link` novo o alinhamento
 * vem do layout do contêiner. Veja docs/MIGRATION-links.md.
 */
export function TextLink({ children, href = '', renderLink, align, className }: TextLinkProps) {
  devWarnOnce(
    'textlink',
    '[neoflip] TextLink está depreciado: use Link com variant="nav". ' +
      'Veja docs/MIGRATION-links.md. Remoção após 2 minors.',
  )
  const extra = [align ? `nf-textlink--${align}` : null, className].filter(Boolean).join(' ')
  if (renderLink) {
    const cls = ['nf-link', 'nf-link--nav', extra].filter(Boolean).join(' ')
    return <>{renderLink({ href, className: cls, children })}</>
  }
  return (
    <Link variant="nav" href={href} className={extra || undefined}>
      {children}
    </Link>
  )
}
