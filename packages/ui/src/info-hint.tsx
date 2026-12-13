import { Popover } from '@base-ui/react/popover'
import { Info } from 'lucide-react'
import type { ReactNode } from 'react'

export interface InfoHintProps {
  /** Título curto da explicação (também compõe o nome acessível do botão). */
  title?: string
  /** Explicação. Aceita texto com quebras de linha. */
  children: ReactNode
  /** Prefixo do nome acessível do botão. */
  label?: string
}

/** Botão "i" que abre uma janelinha explicando para que serve o item. Use ao lado de títulos de página e de painel. */
export function InfoHint({ title, children, label = 'Ajuda' }: InfoHintProps) {
  return (
    <Popover.Root>
      <Popover.Trigger className="nf-hint__btn" aria-label={title ? `${label}: ${title}` : label}>
        <Info size={18} aria-hidden="true" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="start" sideOffset={6} className="nf-hint__positioner">
          <Popover.Popup className="nf-hint">
            {title ? <Popover.Title className="nf-hint__title">{title}</Popover.Title> : null}
            <Popover.Description className="nf-hint__text" render={<div />}>
              {children}
            </Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
