import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import type { ReactElement, ReactNode } from 'react'

export interface TooltipProps {
  /** Texto curto de apoio. Não coloque nada essencial aqui: no toque e no teclado ele pode não aparecer. */
  content: ReactNode
  /** Um único elemento focável (botão, link, ícone com role). */
  children: ReactElement
  side?: 'top' | 'right' | 'bottom' | 'left'
  /** Atraso em ms antes de abrir ao passar o mouse. */
  delay?: number
}

/**
 * Dica ao passar o mouse ou focar com o teclado (Base UI liga o aria-describedby).
 * Uso: <Tooltip content="Exportar CSV"><Button variant="ghost" aria-label="Exportar">…</Button></Tooltip>
 */
export function Tooltip({ content, children, side = 'top', delay = 400 }: TooltipProps) {
  return (
    <BaseTooltip.Provider delay={delay}>
      <BaseTooltip.Root>
        <BaseTooltip.Trigger render={children} />
        <BaseTooltip.Portal>
          <BaseTooltip.Positioner side={side} sideOffset={6} className="nf-tooltip__positioner">
            <BaseTooltip.Popup className="nf-tooltip">{content}</BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </BaseTooltip.Provider>
  )
}
