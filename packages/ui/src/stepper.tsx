import { Check } from 'lucide-react'
import type { ReactNode } from 'react'

export interface StepperStep {
  label: ReactNode
  description?: ReactNode
}

export interface StepperProps {
  steps: readonly StepperStep[]
  /** Índice do passo atual (0-based). Anteriores aparecem concluídos. */
  current: number
  label?: string
}

/** Progresso de um fluxo em etapas (onboarding, wizard). O passo atual tem aria-current="step". */
export function Stepper({ steps, current, label = 'Etapas' }: StepperProps) {
  return (
    <ol className="nf-stepper" aria-label={label}>
      {steps.map((s, i) => {
        const state = i < current ? 'done' : i === current ? 'current' : 'todo'
        return (
          <li key={i} className="nf-stepper__step" data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
            <span className="nf-stepper__dot" aria-hidden="true">
              {state === 'done' ? <Check size={14} /> : i + 1}
            </span>
            <span className="nf-stepper__text">
              <span className="nf-stepper__label">{s.label}</span>
              {s.description ? <span className="nf-stepper__desc">{s.description}</span> : null}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
