import { ChevronDown, ChevronRight, IndentDecrease, IndentIncrease } from 'lucide-react'
import { useId, useState, type MouseEvent, type ReactNode } from 'react'

export interface SidebarSubItem {
  key: string
  label: string
  href: string
  /** Página atual: aplica `aria-current="page"` e o destaque. */
  active?: boolean
  onSelect?: (event: MouseEvent<HTMLAnchorElement>) => void
}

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
  /**
   * Submenu de um nível. Aberta, a barra mostra um botão que expande a lista (aria-expanded);
   * recolhida, o item vira link para o primeiro submenu. Abre sozinho se algum filho está ativo.
   */
  children?: SidebarSubItem[]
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

function SidebarBranch({ item }: { item: SidebarItem }) {
  const childActive = Boolean(item.children?.some((c) => c.active))
  const [manual, setManual] = useState<boolean | undefined>(undefined)
  const open = manual ?? (childActive || Boolean(item.active))
  const id = useId()
  const Chevron = open ? ChevronDown : ChevronRight
  return (
    <>
      <button
        type="button"
        className="nf-sidebar__link nf-sidebar__branch"
        aria-expanded={open}
        aria-controls={id}
        data-has-active={childActive || undefined}
        onClick={() => setManual(!open)}
      >
        {item.icon}
        <span className="nf-sidebar__text">{item.label}</span>
        <Chevron size={16} aria-hidden="true" className="nf-sidebar__chevron" />
      </button>
      <ul id={id} className="nf-sidebar__sub" hidden={!open} aria-label={item.label}>
        {item.children?.map((c) => (
          <li key={c.key}>
            <a
              className="nf-sidebar__link nf-sidebar__sublink"
              href={c.href}
              aria-current={c.active ? 'page' : undefined}
              onClick={c.onSelect}
            >
              <span className="nf-sidebar__text">{c.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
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
                {it.children && it.children.length > 0 && !collapsed ? (
                  <SidebarBranch item={it} />
                ) : (
                  <a
                    className="nf-sidebar__link"
                    href={it.children?.length ? it.children[0].href : it.href}
                    aria-current={it.active ? 'page' : undefined}
                    aria-label={collapsed ? it.label : undefined}
                    title={collapsed ? it.label : undefined}
                    onClick={it.children?.length ? it.children[0].onSelect : it.onSelect}
                    data-has-active={it.children?.some((c) => c.active) || undefined}
                  >
                    {it.icon}
                    <span className="nf-sidebar__text">{it.label}</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        ))}
      </nav>
      {footer && <div className="nf-sidebar__footer">{footer}</div>}
    </aside>
  )
}
