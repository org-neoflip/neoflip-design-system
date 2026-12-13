import { IndentDecrease, IndentIncrease } from 'lucide-react'
import type { MouseEvent, ReactNode } from 'react'

export interface SidebarItem {
  key: string
  label: string
  /** Ícone do Lucide, decorativo (o nome vem do `label`). */
  icon: ReactNode
  href: string
  /** Página atual: aplica `aria-current="page"` e o destaque. */
  active?: boolean
  /** Para navegação sem recarregar (SPA): chame `event.preventDefault()` e use o seu roteador. */
  onSelect?: (event: MouseEvent<HTMLAnchorElement>) => void
}

export interface SidebarGroup {
  key: string
  label: string
  items: SidebarItem[]
}

export interface SidebarLabels {
  /** Nome do landmark de navegação. */
  nav: string
  collapse: string
  expand: string
}

/** Textos padrão em PT-BR; passe `labels` para outro idioma. */
export const DEFAULT_SIDEBAR_LABELS: SidebarLabels = {
  nav: 'Navegação principal',
  collapse: 'Recolher menu',
  expand: 'Expandir menu',
}

export interface SidebarProps {
  groups: SidebarGroup[]
  collapsed: boolean
  onCollapsedChange: (collapsed: boolean) => void
  /** Marca no topo (logo e nome); some o texto quando recolhida, passe o que couber. */
  brand?: ReactNode
  /** Rodapé fixo, normalmente o ProfileMenu (passe `collapsed` a ele). */
  footer?: ReactNode
  labels?: SidebarLabels
}

/**
 * Barra lateral: 256 px aberta, 72 px recolhida. Persistir a preferência de recolher é do produto.
 * Recolhida, cada item mostra só o ícone, com o nome em `title` e acessível.
 */
export function Sidebar({
  groups,
  collapsed,
  onCollapsedChange,
  brand,
  footer,
  labels = DEFAULT_SIDEBAR_LABELS,
}: SidebarProps) {
  const toggleLabel = collapsed ? labels.expand : labels.collapse
  const Toggle = collapsed ? IndentIncrease : IndentDecrease
  return (
    <aside className="nf-sidebar" data-collapsed={collapsed || undefined}>
      <div className="nf-sidebar__top">
        {brand && <div className="nf-sidebar__brand">{brand}</div>}
        <button
          type="button"
          className="nf-sidebar__toggle"
          aria-label={toggleLabel}
          aria-expanded={!collapsed}
          title={toggleLabel}
          onClick={() => onCollapsedChange(!collapsed)}
        >
          <Toggle size={18} aria-hidden="true" />
        </button>
      </div>
      <nav className="nf-sidebar__nav" aria-label={labels.nav}>
        {groups.map((g) => (
          <ul key={g.key} className="nf-sidebar__group" aria-label={g.label}>
            <li className="nf-sidebar__label" aria-hidden="true">
              {g.label}
            </li>
            {g.items.map((it) => (
              <li key={it.key}>
                <a
                  className="nf-sidebar__link"
                  href={it.href}
                  aria-current={it.active ? 'page' : undefined}
                  aria-label={collapsed ? it.label : undefined}
                  title={collapsed ? it.label : undefined}
                  onClick={it.onSelect}
                >
                  {it.icon}
                  <span className="nf-sidebar__text">{it.label}</span>
                </a>
              </li>
            ))}
          </ul>
        ))}
      </nav>
      {footer && <div className="nf-sidebar__footer">{footer}</div>}
    </aside>
  )
}
