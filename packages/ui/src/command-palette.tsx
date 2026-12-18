import { Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

export interface CommandItem {
  id: string
  label: string
  /** Grupo no menu ("Páginas", "Ações"). */
  group?: string
  hint?: string
  icon?: ReactNode
  /** Tecla de atalho exibida (informativa). */
  shortcut?: string
  run: () => void
}

export interface CommandPaletteProps {
  items: readonly CommandItem[]
  open: boolean
  onOpenChange: (open: boolean) => void
  placeholder?: string
  emptyMessage?: string
  label?: string
}

/**
 * Paleta de comandos (Ctrl+K / Cmd+K): navegação e ações por teclado.
 * Quem usa registra os itens (páginas, ações) e controla `open`; este componente cuida da busca e da navegação.
 */
export function CommandPalette({ items, open, onOpenChange, placeholder = 'Buscar páginas e ações…', emptyMessage = 'Nada encontrado.', label = 'Paleta de comandos' }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onOpenChange])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActive(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? items.filter((i) => i.label.toLowerCase().includes(q) || i.group?.toLowerCase().includes(q)) : [...items]
  }, [items, query])

  useEffect(() => setActive(0), [query])

  if (!open) return null

  const run = (item: CommandItem) => {
    onOpenChange(false)
    item.run()
  }

  let lastGroup: string | undefined
  return (
    <div className="nf-palette__backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onOpenChange(false) }}>
      <div className="nf-palette nf-glass" role="dialog" aria-modal="true" aria-label={label}>
        <div className="nf-palette__inputrow">
          <Search size={18} aria-hidden="true" />
          <input
            ref={inputRef}
            className="nf-palette__input"
            value={query}
            placeholder={placeholder}
            aria-label={label}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, filtered.length - 1)) }
              else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
              else if (e.key === 'Enter') { e.preventDefault(); if (filtered[active]) run(filtered[active]) }
              else if (e.key === 'Escape') onOpenChange(false)
            }}
          />
          <kbd className="nf-palette__kbd">esc</kbd>
        </div>
        <ul className="nf-palette__list" role="listbox" aria-label={label}>
          {filtered.length === 0 ? <li className="nf-palette__empty" role="presentation">{emptyMessage}</li> : null}
          {filtered.slice(0, 50).map((item, i) => {
            const header = item.group !== lastGroup ? item.group : undefined
            lastGroup = item.group
            return (
              <li key={item.id} role="presentation">
                {header ? <div className="nf-palette__group" aria-hidden="true">{header}</div> : null}
                <button
                  type="button"
                  role="option"
                  aria-selected={i === active}
                  className="nf-palette__item"
                  data-active={i === active ? '' : undefined}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => run(item)}
                >
                  {item.icon ? <span className="nf-palette__icon" aria-hidden="true">{item.icon}</span> : null}
                  <span className="nf-palette__text">
                    {item.label}
                    {item.hint ? <span className="nf-palette__hint">{item.hint}</span> : null}
                  </span>
                  {item.shortcut ? <kbd className="nf-palette__kbd">{item.shortcut}</kbd> : null}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
