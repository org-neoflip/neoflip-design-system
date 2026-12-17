import { ArrowLeft, ArrowRight, Eye, EyeOff, Maximize2 } from 'lucide-react'
import { useState, type ReactNode } from 'react'

export interface DashboardWidget {
  id: string
  /** Nome do painel — usado no nome acessível de cada ação. */
  title: string
  /** Largura em colunas da grade: sm 4, md 6, lg 12. */
  size?: 'sm' | 'md' | 'lg'
  /** Conteúdo do painel (Kpi, gráfico, lista). */
  children: ReactNode
}

export interface DashboardGridProps {
  widgets: readonly DashboardWidget[]
  /** ids ocultos pelo usuário. */
  hidden?: readonly string[]
  /** Toda mudança de ordem, tamanho ou visibilidade passa por aqui — o produto persiste por usuário. */
  onChange: (widgets: readonly DashboardWidget[], hidden: readonly string[]) => void
  /** Nome acessível do painel (ex.: "Workspace"). */
  ariaLabel: string
  className?: string
}

const SIZE_LABEL: Record<string, string> = { sm: 'pequeno', md: 'médio', lg: 'grande' }
const NEXT_SIZE: Record<string, 'sm' | 'md' | 'lg'> = { sm: 'md', md: 'lg', lg: 'sm' }

/**
 * Grade de painéis personalizável (regra 38): reordenar arrastando ou pelas setas (alternativa
 * completa a arrastar, regra 3), redimensionar em três larguras e ocultar/exibir — tudo com
 * nome acessível e anúncio em região viva. O produto persiste o resultado por usuário.
 */
export function DashboardGrid({ widgets, hidden = [], onChange, ariaLabel, className }: DashboardGridProps) {
  const [dragId, setDragId] = useState<string | null>(null)
  const [overId, setOverId] = useState<string | null>(null)
  const [announce, setAnnounce] = useState('')

  const visible = widgets.filter((w) => !hidden.includes(w.id))
  const hiddenList = widgets.filter((w) => hidden.includes(w.id))

  const commit = (next: readonly DashboardWidget[], nextHidden: readonly string[], msg: string) => {
    onChange(next, nextHidden)
    setAnnounce(msg)
  }

  const move = (id: string, dir: -1 | 1) => {
    const ids = widgets.map((w) => w.id)
    const from = ids.indexOf(id)
    const visibleIds = widgets.filter((w) => !hidden.includes(w.id)).map((w) => w.id)
    const vFrom = visibleIds.indexOf(id)
    const vTo = vFrom + dir
    if (vTo < 0 || vTo >= visibleIds.length) return
    const other = visibleIds[vTo]
    const to = ids.indexOf(other)
    const next = [...widgets]
    const [w] = next.splice(from, 1)
    next.splice(to, 0, w)
    commit(next, [...hidden], `${w.title} movido para a posição ${vTo + 1} de ${visibleIds.length}`)
  }

  const resize = (id: string) => {
    const next = widgets.map((w) => (w.id === id ? { ...w, size: NEXT_SIZE[w.size ?? 'md'] } : w))
    const w = next.find((x) => x.id === id)!
    commit(next, [...hidden], `${w.title} agora está ${SIZE_LABEL[w.size ?? 'md']}`)
  }

  const hide = (id: string) => {
    const w = widgets.find((x) => x.id === id)!
    commit(widgets, [...hidden, id], `${w.title} ocultado — restaure em "Painéis ocultos"`)
  }

  const show = (id: string) => {
    const w = widgets.find((x) => x.id === id)!
    commit(widgets, hidden.filter((h) => h !== id), `${w.title} exibido de novo`)
  }

  const drop = (targetId: string) => {
    if (!dragId || dragId === targetId) { setDragId(null); setOverId(null); return }
    const next = [...widgets]
    const from = next.findIndex((w) => w.id === dragId)
    const to = next.findIndex((w) => w.id === targetId)
    const [w] = next.splice(from, 1)
    next.splice(to, 0, w)
    const pos = next.filter((x) => !hidden.includes(x.id)).findIndex((x) => x.id === dragId) + 1
    commit(next, [...hidden], `${w.title} movido para a posição ${pos}`)
    setDragId(null)
    setOverId(null)
  }

  return (
    <div className={['nf-dash', className].filter(Boolean).join(' ')}>
      <span className="nf-sr-only" role="status" aria-live="polite">{announce}</span>
      <div className="nf-dash__grid" role="region" aria-label={ariaLabel}>
        {visible.map((w, i) => (
          <section
            key={w.id}
            className="nf-dash__widget"
            data-size={w.size ?? 'md'}
            data-over={overId === w.id || undefined}
            data-dragging={dragId === w.id || undefined}
            draggable
            aria-label={`${w.title}, painel ${i + 1} de ${visible.length}, ${SIZE_LABEL[w.size ?? 'md']}`}
            onDragStart={(e) => { setDragId(w.id); e.dataTransfer.effectAllowed = 'move' }}
            onDragEnd={() => { setDragId(null); setOverId(null) }}
            onDragOver={(e) => { e.preventDefault(); setOverId(w.id) }}
            onDragLeave={() => setOverId((c) => (c === w.id ? null : c))}
            onDrop={(e) => { e.preventDefault(); drop(w.id) }}
          >
            <header className="nf-dash__head">
              <h3 className="nf-dash__title">{w.title}</h3>
              <div className="nf-dash__actions">
                <button type="button" className="nf-dash__btn" aria-label={`Mover ${w.title} para antes`} disabled={i === 0} onClick={() => move(w.id, -1)}>
                  <ArrowLeft size={14} aria-hidden="true" />
                </button>
                <button type="button" className="nf-dash__btn" aria-label={`Mover ${w.title} para depois`} disabled={i === visible.length - 1} onClick={() => move(w.id, 1)}>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
                <button type="button" className="nf-dash__btn" aria-label={`Redimensionar ${w.title} (agora ${SIZE_LABEL[w.size ?? 'md']})`} onClick={() => resize(w.id)}>
                  <Maximize2 size={14} aria-hidden="true" />
                </button>
                <button type="button" className="nf-dash__btn" aria-label={`Ocultar ${w.title}`} onClick={() => hide(w.id)}>
                  <EyeOff size={14} aria-hidden="true" />
                </button>
              </div>
            </header>
            <div className="nf-dash__body">{w.children}</div>
          </section>
        ))}
      </div>
      {hiddenList.length ? (
        <div className="nf-dash__hidden">
          <span className="nf-dash__hiddenlabel">Painéis ocultos:</span>
          {hiddenList.map((w) => (
            <button key={w.id} type="button" className="nf-dash__restore" onClick={() => show(w.id)}>
              <Eye size={13} aria-hidden="true" /> {w.title}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
