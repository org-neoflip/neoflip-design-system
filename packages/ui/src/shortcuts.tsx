import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Dialog } from './dialog.js'

export interface ShortcutRegistration {
  /** Combinação: 'mod+k' (mod = Ctrl/Linux/Windows ou Cmd/macOS), 'ctrl+shift+p', '?' ou letra solta como 'g'. */
  combo: string
  /** O que o atalho faz; aparece no painel "?". Sem descrição, o atalho funciona mas não é listado. */
  description?: string
  /** Agrupa no painel; padrão 'Geral'. */
  group?: string
}

interface Entry extends ShortcutRegistration {
  handler: (event: KeyboardEvent) => void
}

interface ShortcutsContextValue {
  register: (entry: Entry) => () => void
}

const ShortcutsContext = createContext<ShortcutsContextValue | null>(null)

/** Analisa 'mod+shift+k' → { key: 'k', mod, shift, ctrl, alt }. */
export function parseCombo(combo: string) {
  const parts = combo.toLowerCase().split('+').map((p) => p.trim())
  const key = parts[parts.length - 1]
  return {
    key,
    mod: parts.includes('mod'),
    ctrl: parts.includes('ctrl') || parts.includes('control'),
    shift: parts.includes('shift'),
    alt: parts.includes('alt'),
  }
}

function matches(event: KeyboardEvent, combo: string): boolean {
  const c = parseCombo(combo)
  if (event.key.toLowerCase() !== c.key) return false
  // 'mod' aceita Ctrl ou Cmd; a combinação exige exatamente os modificadores declarados
  if ((c.mod || c.ctrl) !== (event.ctrlKey || event.metaKey)) return false
  if (c.alt !== event.altKey) return false
  // símbolos como '?' já carregam o Shift na própria tecla; para letras e números o Shift é comparado
  if (/^[a-z0-9]$/.test(c.key) && c.shift !== event.shiftKey) return false
  return true
}

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    target.isContentEditable
  )
}

export function formatCombo(combo: string): string {
  const isMac = typeof navigator !== 'undefined' && /mac/i.test(navigator.platform)
  return parseCombo(combo) && combo
    .split('+')
    .map((p) => {
      const t = p.trim().toLowerCase()
      if (t === 'mod') return isMac ? '⌘' : 'Ctrl'
      if (t === 'ctrl' || t === 'control') return 'Ctrl'
      if (t === 'shift') return '⇧'
      if (t === 'alt') return isMac ? '⌥' : 'Alt'
      return t.length === 1 ? t.toUpperCase() : t
    })
    .join('+')
}

export interface ShortcutsProviderProps {
  children: ReactNode
  /** Texto do painel; passe para outro idioma. */
  labels?: { title: string; description: string; empty: string; defaultGroup: string }
}

const DEFAULT_LABELS = {
  title: 'Atalhos de teclado',
  description: 'Pressione ? a qualquer momento para rever esta lista. Atalhos com letra não disparam enquanto você digita num campo.',
  empty: 'Nenhum atalho registrado nesta tela.',
  defaultGroup: 'Geral',
}

/**
 * Central de atalhos do produto. Envolva a aplicação uma vez; cada tela registra os seus com `useHotkey`.
 * A tecla "?" abre o painel com todos os atalhos registrados naquele momento (os das telas desmontadas saem).
 */
export function ShortcutsProvider({ children, labels = DEFAULT_LABELS }: ShortcutsProviderProps) {
  const [entries, setEntries] = useState<Entry[]>([])
  const [helpOpen, setHelpOpen] = useState(false)
  const entriesRef = useRef<Entry[]>([])
  entriesRef.current = entries

  const register = useCallback((entry: Entry) => {
    setEntries((list) => [...list, entry])
    return () => setEntries((list) => list.filter((e) => e !== entry))
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const editable = isEditable(event.target)
      for (const entry of entriesRef.current) {
        if (!matches(event, entry.combo)) continue
        const usesMod = /mod|ctrl|control/.test(entry.combo.toLowerCase())
        if (editable && !usesMod) continue
        event.preventDefault()
        entry.handler(event)
        return
      }
      if (!editable && !event.ctrlKey && !event.metaKey && !event.altKey && event.key === '?') {
        event.preventDefault()
        setHelpOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const contextValue = useMemo(() => ({ register }), [register])
  const documented = entries.filter((e) => e.description)
  const groups = new Map<string, Entry[]>()
  for (const e of documented) {
    const g = e.group ?? labels.defaultGroup
    groups.set(g, [...(groups.get(g) ?? []), e])
  }

  return (
    <ShortcutsContext.Provider value={contextValue}>
      {children}
      <Dialog open={helpOpen} onOpenChange={setHelpOpen} title={labels.title} description={labels.description} size="sm">
        {documented.length === 0 ? (
          <p className="nf-shortcuts__empty">{labels.empty}</p>
        ) : (
          [...groups.entries()].map(([group, list]) => (
            <section key={group} className="nf-shortcuts__group">
              <h3 className="nf-shortcuts__heading">{group}</h3>
              <ul className="nf-shortcuts__list">
                {list.map((e, i) => (
                  <li key={`${e.combo}-${i}`} className="nf-shortcuts__item">
                    <span>{e.description}</span>
                    <kbd className="nf-shortcuts__keys">{formatCombo(e.combo)}</kbd>
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </Dialog>
    </ShortcutsContext.Provider>
  )
}

export interface UseHotkeyOptions {
  description?: string
  group?: string
  /** false desliga sem desmontar (padrão true). */
  enabled?: boolean
}

/**
 * Registra um atalho global da tela. Precisa do `ShortcutsProvider` na árvore.
 * `useHotkey('mod+k', abrirPaleta, { description: 'Paleta de comandos' })`
 */
export function useHotkey(combo: string, handler: () => void, options: UseHotkeyOptions = {}) {
  const ctx = useContext(ShortcutsContext)
  const handlerRef = useRef(handler)
  handlerRef.current = handler
  const { description, group, enabled = true } = options
  useEffect(() => {
    if (!ctx || !enabled) return
    return ctx.register({ combo, description, group, handler: () => handlerRef.current() })
  }, [ctx, combo, description, group, enabled])
}
