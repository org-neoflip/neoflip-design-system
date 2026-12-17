import { MoveRight } from 'lucide-react'
import { useState, type ReactNode } from 'react'

export interface KanbanColumnDef {
  key: string
  title: ReactNode
}

export interface KanbanItem {
  id: string
  column: string
  /** Título do cartão, em uma linha. */
  title: ReactNode
  /** Metadado em linha pequena (ex.: valor, responsável, data). */
  meta?: ReactNode
  /** Selo de estado (Badge), quando houver. */
  badge?: ReactNode
}

export interface KanbanProps {
  columns: readonly KanbanColumnDef[]
  items: readonly KanbanItem[]
  /** Chamado quando o cartão muda de coluna — por arrastar OU pela alternativa de teclado. */
  onMove: (itemId: string, targetColumn: string) => void
  /** Conteúdo extra sob os cartões da coluna / rodapé da coluna. */
  columnFooter?: (column: KanbanColumnDef, items: readonly KanbanItem[]) => ReactNode
  /** Texto de coluna vazia. */
  emptyText?: string
  /** Nome acessível do quadro (ex.: "Funil de oportunidades"). */
  ariaLabel: string
  className?: string
}

/**
 * Quadro kanban: cartões arrastáveis entre colunas, com alternativa completa a arrastar (regra 3) —
 * todo cartão tem o botão "Mover" com as colunas de destino, operável por teclado e leitor de tela.
 * Arrastar é atalho, nunca o único caminho.
 */
export function Kanban({ columns, items, onMove, columnFooter, emptyText = 'Nada aqui ainda', ariaLabel, className }: KanbanProps) {
  const [dragId, setDragId] = useState<string | null>(null)
  const [overCol, setOverCol] = useState<string | null>(null)
  const [moveMenu, setMoveMenu] = useState<string | null>(null) // id do cartão com menu de destino aberto

  return (
    <div className={['nf-kanban', className].filter(Boolean).join(' ')} role="region" aria-label={ariaLabel}>
      {columns.map((col) => {
        const cards = items.filter((i) => i.column === col.key)
        return (
          <section
            key={col.key}
            className="nf-kanban__col"
            data-over={overCol === col.key || undefined}
            aria-label={`${typeof col.title === 'string' ? col.title : 'Coluna'}, ${cards.length} cartões`}
            onDragOver={(e) => { e.preventDefault(); setOverCol(col.key) }}
            onDragLeave={() => setOverCol((c) => (c === col.key ? null : c))}
            onDrop={(e) => {
              e.preventDefault()
              setOverCol(null)
              if (dragId) {
                const item = items.find((i) => i.id === dragId)
                if (item && item.column !== col.key) onMove(dragId, col.key)
              }
              setDragId(null)
            }}
          >
            <header className="nf-kanban__head">
              <h3 className="nf-kanban__title">{col.title}</h3>
              <span className="nf-kanban__count" aria-hidden="true">{cards.length}</span>
            </header>
            <div className="nf-kanban__cards">
              {cards.length === 0 ? <p className="nf-kanban__empty">{emptyText}</p> : null}
              {cards.map((item) => (
                <article
                  key={item.id}
                  className="nf-kanban__card"
                  draggable
                  data-dragging={dragId === item.id || undefined}
                  onDragStart={(e) => { setDragId(item.id); e.dataTransfer.effectAllowed = 'move' }}
                  onDragEnd={() => { setDragId(null); setOverCol(null) }}
                >
                  <div className="nf-kanban__cardhead">
                    <span className="nf-kanban__cardtitle">{item.title}</span>
                    <span className="nf-kanban__movewrap">
                      <button
                        type="button"
                        className="nf-kanban__movebtn"
                        aria-label={`Mover ${typeof item.title === 'string' ? item.title : 'cartão'} para outra coluna`}
                        aria-expanded={moveMenu === item.id}
                        aria-haspopup="menu"
                        onClick={() => setMoveMenu(moveMenu === item.id ? null : item.id)}
                      >
                        <MoveRight size={14} aria-hidden="true" />
                      </button>
                      {moveMenu === item.id ? (
                        <>
                          <div className="nf-kanban__veil" onClick={() => setMoveMenu(null)} />
                          <div role="menu" className="nf-kanban__menu">
                            {columns.filter((c) => c.key !== item.column).map((c) => (
                              <button
                                key={c.key}
                                type="button"
                                role="menuitem"
                                className="nf-kanban__menuitem"
                                onClick={() => { setMoveMenu(null); onMove(item.id, c.key) }}
                              >
                                {c.title}
                              </button>
                            ))}
                          </div>
                        </>
                      ) : null}
                    </span>
                  </div>
                  {item.meta ? <span className="nf-kanban__meta">{item.meta}</span> : null}
                  {item.badge ? <span className="nf-kanban__badge">{item.badge}</span> : null}
                </article>
              ))}
            </div>
            {columnFooter ? <footer className="nf-kanban__foot">{columnFooter(col, cards)}</footer> : null}
          </section>
        )
      })}
    </div>
  )
}
