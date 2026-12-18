import { Popover as BasePopover } from '@base-ui/react/popover'
import type React from 'react'
import type { ReactNode } from 'react'

export interface PopoverProps {
  /** Elemento que abre o painel (botão, chip, etc.). */
  trigger: ReactNode
  /** Conteúdo do painel flutuante. */
  children: ReactNode
  /** Título visível no topo do painel (também nome acessível). */
  title?: ReactNode
  /** Lado preferido em relação ao gatilho. */
  side?: 'top' | 'bottom' | 'left' | 'right'
  /** Alinhamento ao longo do lado. */
  align?: 'start' | 'center' | 'end'
  /** Abertura controlada; sem `open`, o popover se autogerencia. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
}

/**
 * Painel flutuante ancorado a um gatilho, para conteúdo denso sob demanda
 * (detalhe de um item, mini formulário). Para dica curta de texto, use `InfoHint`/`Tooltip`;
 * para lista de ações, use `Menu`.
 */
export function Popover({ trigger, children, title, side = 'bottom', align = 'start', open, onOpenChange, className }: PopoverProps) {
  return (
    <BasePopover.Root open={open} onOpenChange={onOpenChange}>
      <BasePopover.Trigger render={trigger as React.ReactElement} />
      <BasePopover.Portal>
        <BasePopover.Positioner side={side} align={align} sideOffset={6} className="nf-popover__positioner">
          <BasePopover.Popup className={['nf-popover', className].filter(Boolean).join(' ')}>
            {title ? <BasePopover.Title className="nf-popover__title">{title}</BasePopover.Title> : null}
            <div className="nf-popover__body">{children}</div>
            <BasePopover.Close className="nf-popover__close" aria-label="Fechar painel">
              ×
            </BasePopover.Close>
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  )
}
