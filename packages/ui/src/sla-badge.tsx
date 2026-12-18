import { Clock } from 'lucide-react'
import type { ReactNode } from 'react'

export type SlaState = 'ok' | 'risk' | 'breached' | 'met'

const TEXT: Record<SlaState, string> = {
  ok: 'dentro do prazo',
  risk: 'perto de estourar',
  breached: 'fora do prazo',
  met: 'cumprido no prazo',
}

export interface SlaBadgeProps {
  /** Estado do prazo: ok (no prazo), risk (perto de estourar), breached (estourado), met (cumprido). */
  state: SlaState
  /** O prazo em linguagem humana (ex.: "resposta em até 4h", "fora do prazo há 2d"). */
  children: ReactNode
  className?: string
}

/**
 * Selo de SLA: relógio + prazo em texto, com tom por estado.
 * O estado nunca vai só na cor — o texto do prazo é obrigatório e o tom vira também o rótulo acessível.
 */
export function SlaBadge({ state, children, className }: SlaBadgeProps) {
  return (
    <span className={['nf-sla', className].filter(Boolean).join(' ')} data-state={state} role="img" aria-label={`SLA: ${TEXT[state]}`}>
      <Clock size={12} aria-hidden="true" />
      <span aria-hidden="true">{children}</span>
    </span>
  )
}
