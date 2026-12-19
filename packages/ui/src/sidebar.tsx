import { ChevronDown, ChevronUp, IndentDecrease, IndentIncrease, Menu } from 'lucide-react'
import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from 'react'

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
  /** Conteúdo preso ao fim da área de navegação, ACIMA da linha divisória do rodapé (ex.: 'Ajuda e tour'). */
  navFooter?: ReactNode
  labels?: SidebarLabels
  /**
   * Gaveta no mobile (abaixo de 768 px): controlada pelo produto, aberta pelo `SidebarMenuButton`.
   * Aberta, vira sobreposição de largura total (sempre expandida), fecha com Esc, no véu ou ao navegar.
   * Acima de 768 px estas props não têm efeito visual — a barra fica no fluxo, como sempre.
   */
  mobileOpen?: boolean
  onMobileOpenChange?: (open: boolean) => void
  /** Campo de busca no topo do menu (filtra os itens pelo nome). Na gaveta mobile sempre aparece. */
  searchable?: boolean
  searchLabel?: string
  searchPlaceholder?: string
}

function SidebarBranch({ item, forceOpen }: { item: SidebarItem; forceOpen?: boolean }) {
  const childActive = Boolean(item.children?.some((c) => c.active))
  const [manual, setManual] = useState<boolean | undefined>(undefined)
  const open = forceOpen || (manual ?? (childActive || Boolean(item.active)))
  const id = useId()
  const Chevron = open ? ChevronUp : ChevronDown
  const first = item.children?.[0]
  return (
    <>
      <div className="nf-sidebar__row">
        <a
          className="nf-sidebar__link nf-sidebar__branch"
          href={first?.href ?? item.href}
          aria-current={item.active && !childActive ? 'page' : undefined}
          data-has-active={childActive || undefined}
          onClick={first?.onSelect ?? item.onSelect}
        >
          {item.icon}
          <span className="nf-sidebar__text">{item.label}</span>
        </a>
        <button
          type="button"
          className="nf-sidebar__arrow"
          aria-expanded={open}
          aria-controls={id}
          aria-label={`${open ? 'Recolher' : 'Expandir'} ${item.label}`}
          onClick={() => setManual(!open)}
        >
          <Chevron size={14} aria-hidden="true" />
        </button>
      </div>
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
  navFooter,
  labels = DEFAULT_SIDEBAR_LABELS,
  mobileOpen = false,
  onMobileOpenChange,
  searchable = false,
  searchLabel = 'Buscar no menu',
  searchPlaceholder = 'Buscar no menu…',
}: SidebarProps) {
  const toggleLabel = collapsed ? labels.expand : labels.collapse
  const Toggle = collapsed ? IndentIncrease : IndentDecrease
  const asideRef = useRef<HTMLElement>(null)

  const closeMobile = () => onMobileOpenChange?.(false)
  const [query, setQuery] = useState('')
  const matchesQuery = (label: string) => label.toLowerCase().includes(query.trim().toLowerCase())
  // Navegar pela gaveta fecha ela: embrulha o onSelect de cada item e subitem.
  const wrapSelect =
    (fn?: (event: MouseEvent<HTMLAnchorElement>) => void) =>
    (event: MouseEvent<HTMLAnchorElement>) => {
      fn?.(event)
      if (!event.defaultPrevented || mobileOpen) closeMobile()
    }
  const mobileGroups: SidebarGroup[] = groups
    .map((g) => ({
      ...g,
      items: g.items
        .map((it) => ({
          ...it,
          onSelect: wrapSelect(it.onSelect),
          children: it.children?.map((c) => ({ ...c, onSelect: wrapSelect(c.onSelect) })),
        }))
        .filter((it) => !query.trim() || matchesQuery(it.label) || it.children?.some((c) => matchesQuery(c.label))),
    }))
    .filter((g) => g.items.length > 0)

  useEffect(() => {
    if (!mobileOpen) return
    // Esc fecha e o foco entra na navegação: sem isso a gaveta abre "muda" para o teclado.
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMobile()
    }
    window.addEventListener('keydown', onKey)
    asideRef.current?.querySelector<HTMLElement>('a, button')?.focus()
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobileOpen])

  return (
    <>
      {mobileOpen ? <div className="nf-sidebar__scrim" aria-hidden="true" onClick={closeMobile} /> : null}
      <aside
        ref={asideRef}
        className="nf-sidebar"
        data-collapsed={collapsed || undefined}
        data-mobile-open={mobileOpen || undefined}
      >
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
      {(searchable || mobileOpen) && !collapsed ? (
        <div className="nf-sidebar__search">
          <input
            type="search"
            aria-label={searchLabel}
            placeholder={searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      ) : null}
      <nav className="nf-sidebar__nav" aria-label={labels.nav}>
        {mobileGroups.map((g) => (
          <ul key={g.key} className="nf-sidebar__group" aria-label={g.label}>
            <li className="nf-sidebar__label" aria-hidden="true">
              {g.label}
            </li>
            {g.items.map((it) => (
              <li key={it.key}>
                {it.children && it.children.length > 0 && !collapsed ? (
                  <SidebarBranch item={it} forceOpen={query.trim() !== ''} />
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
        {navFooter && <div className="nf-sidebar__navfooter">{navFooter}</div>}
        {footer && <div className="nf-sidebar__footer">{footer}</div>}
      </aside>
    </>
  )
}

/** Botão hambúrguer que abre a gaveta no mobile. Some sozinho acima de 768 px (o menu fica visível). */
export function SidebarMenuButton({ onOpen, label = 'Abrir menu' }: { onOpen: () => void; label?: string }) {
  return (
    <button type="button" className="nf-sidebar__menu-button" aria-label={label} onClick={onOpen}>
      <Menu size={20} aria-hidden="true" />
    </button>
  )
}
