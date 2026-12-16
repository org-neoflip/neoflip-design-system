import { useEffect, useState, type ReactNode } from 'react'

export interface WelcomeStep {
  /** Ícone no selo em degradê (Lucide, decorativo). */
  icon: ReactNode
  title: string
  body: ReactNode
}

export interface WelcomeDialogProps {
  open: boolean
  /** Passos do passeio; o último mostra o rótulo de conclusão no botão. */
  steps: WelcomeStep[]
  /** Chamado ao concluir o último passo ou ao pular — persista a preferência no produto. */
  onClose: () => void
  labels?: { skip: string; next: string; done: string; close: string }
}

const DEFAULT_LABELS = { skip: 'Pular', next: 'Próximo', done: 'Começar', close: 'Fechar' }

/**
 * Passeio de boas-vindas: cartão centrado sobre véu com blur, selo em degradê, passos com
 * indicadores (o ativo alongado), Pular à esquerda e botão de ação em degradê à direita.
 * Teclado: Esc fecha, setas ←/→ navegam entre os passos.
 */
export function WelcomeDialog({ open, steps, onClose, labels = DEFAULT_LABELS }: WelcomeDialogProps) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (open) setIndex(0)
  }, [open])
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') setIndex((i) => Math.min(i + 1, steps.length - 1))
      if (event.key === 'ArrowLeft') setIndex((i) => Math.max(i - 1, 0))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, steps.length, onClose])
  if (!open || steps.length === 0) return null
  const step = steps[Math.min(index, steps.length - 1)]
  const last = index === steps.length - 1
  return (
    <div className="nf-welcome__backdrop" role="presentation">
      <div className="nf-welcome" role="dialog" aria-modal="true" aria-label={step.title} tabIndex={-1} ref={(el) => el?.focus()}>
        <span className="nf-welcome__badge" aria-hidden="true">{step.icon}</span>
        <h3 className="nf-welcome__title">{step.title}</h3>
        <p className="nf-welcome__body">{step.body}</p>
        <div className="nf-welcome__dots" aria-hidden="true">
          {steps.map((_, k) => (
            <i key={k} className="nf-welcome__dot" data-active={k === index || undefined} />
          ))}
        </div>
        <span className="nf-sr-only">
          Passo {index + 1} de {steps.length}
        </span>
        <div className="nf-welcome__actions">
          <button type="button" className="nf-welcome__skip" onClick={onClose}>{labels.skip}</button>
          <button type="button" className="nf-welcome__next" onClick={() => (last ? onClose() : setIndex(index + 1))}>
            {last ? labels.done : labels.next}
          </button>
        </div>
      </div>
    </div>
  )
}
