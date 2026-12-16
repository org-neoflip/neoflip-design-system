import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'

export interface BreadcrumbItem {
  label: ReactNode
  /** Link (href ou componente de rota renderizado por quem usa). Sem ele, é a página atual. */
  href?: string
}

export interface BreadcrumbProps {
  items: readonly BreadcrumbItem[]
  /** Como renderizar o link; padrão: <a href>. Passe aqui o Link do router. */
  renderLink?: (item: BreadcrumbItem, children: ReactNode) => ReactNode
  label?: string
}

/** Trilha de navegação: o item final é a página atual (aria-current), sem link. */
export function Breadcrumb({ items, renderLink, label = 'Caminho' }: BreadcrumbProps) {
  return (
    <nav aria-label={label} className="nf-crumb">
      <ol className="nf-crumb__list">
        {items.map((item, i) => {
          const last = i === items.length - 1
          const content = item.href && !last ? (
            renderLink ? renderLink(item, item.label) : <a href={item.href} className="nf-crumb__link">{item.label}</a>
          ) : (
            <span className="nf-crumb__current" aria-current={last ? 'page' : undefined}>{item.label}</span>
          )
          return (
            <li key={i} className="nf-crumb__item">
              {i > 0 ? <ChevronRight size={14} aria-hidden="true" className="nf-crumb__sep" /> : null}
              {content}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
