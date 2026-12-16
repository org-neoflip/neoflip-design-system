import { Check, ChevronDown, Search } from 'lucide-react'
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'

export interface ComboboxOption {
  value: string
  label: string
  hint?: string
}

export interface ComboboxProps {
  label: string
  options: readonly ComboboxOption[]
  value: string | null
  onChange: (value: string) => void
  placeholder?: string
  /** Texto quando a busca não encontra nada. */
  emptyMessage?: string
  id?: string
}

/**
 * Seleção única com busca (muitas opções: projetos, clientes, contas).
 * Teclado: setas navegam, Enter escolhe, Esc fecha. Lista com role listbox e opção ativa por aria-activedescendant.
 */
export function Combobox({ label, options, value, onChange, placeholder = 'Buscar…', emptyMessage = 'Nada encontrado.', id }: ComboboxProps) {
  const uid = useId()
  const inputId = id ?? `nf-combo-${uid}`
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = `${inputId}-list`
  const selected = options.find((o) => o.value === value)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? options.filter((o) => o.label.toLowerCase().includes(q)) : [...options]
  }, [options, query])

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  useEffect(() => setActive(0), [query])

  const choose = (o: ComboboxOption) => {
    onChange(o.value)
    setQuery('')
    setOpen(false)
  }

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
      setActive((a) => Math.min(a + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (open && filtered[active]) choose(filtered[active])
      else setOpen(true)
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  return (
    <div className="nf-combo" ref={rootRef}>
      <label className="nf-combo__label" htmlFor={inputId}>{label}</label>
      <div className="nf-combo__control">
        <Search size={16} aria-hidden="true" className="nf-combo__icon" />
        <input
          id={inputId}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && filtered[active] ? `${listId}-${filtered[active].value}` : undefined}
          aria-autocomplete="list"
          className="nf-combo__input"
          value={open ? query : selected?.label ?? query}
          placeholder={selected && !open ? undefined : placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => { setQuery(e.target.value); setOpen(true) }}
          onKeyDown={onKey}
        />
        <ChevronDown size={16} aria-hidden="true" className="nf-combo__chev" />
      </div>
      {open ? (
        <ul className="nf-combo__list" role="listbox" id={listId} aria-label={label}>
          {filtered.length === 0 ? <li className="nf-combo__empty">{emptyMessage}</li> : null}
          {filtered.slice(0, 100).map((o, i) => (
            <li
              key={o.value}
              id={`${listId}-${o.value}`}
              role="option"
              aria-selected={o.value === value}
              data-active={i === active ? '' : undefined}
              className="nf-combo__option"
              onMouseDown={(e) => { e.preventDefault(); choose(o) }}
              onMouseEnter={() => setActive(i)}
            >
              <span className="nf-combo__text">
                {o.label}
                {o.hint ? <span className="nf-combo__hint">{o.hint}</span> : null}
              </span>
              {o.value === value ? <Check size={16} aria-hidden="true" /> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
