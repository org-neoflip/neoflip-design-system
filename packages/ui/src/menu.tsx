import { Menu as BaseMenu } from '@base-ui/react/menu'
import type React from 'react'
import type { ReactNode } from 'react'

export interface MenuItem {
  key: string
  /** Rótulo visível e nome acessível da ação. */
  label: ReactNode
  icon?: ReactNode
  /** Ação destrutiva: vermelha e sempre por último visualmente quando agrupada pelo produto. */
  danger?: boolean
  disabled?: boolean
  onSelect?: () => void
}

export interface MenuProps {
  /** Elemento que abre o menu (geralmente um botão). */
  trigger: ReactNode
  items: MenuItem[]
  /** Nome acessível do menu. Obrigatório: o gatilho nem sempre descreve o conteúdo. */
  'aria-label': string
  side?: 'top' | 'bottom' | 'left' | 'right'
  align?: 'start' | 'center' | 'end'
  className?: string
}

/**
 * Menu suspenso de ações (não de navegação). Cada item dispara uma ação e o menu fecha.
 * Navegação entre páginas usa links/`Tabs`; seleção de valor usa `Select` ou `RadioGroup`.
 */
export function Menu({ trigger, items, 'aria-label': ariaLabel, side = 'bottom', align = 'end', className }: MenuProps) {
  return (
    <BaseMenu.Root>
      <BaseMenu.Trigger render={trigger as React.ReactElement} />
      <BaseMenu.Portal>
        <BaseMenu.Positioner side={side} align={align} sideOffset={6} className="nf-menu__positioner">
          <BaseMenu.Popup className={['nf-menu', className].filter(Boolean).join(' ')} aria-label={ariaLabel}>
            {items.map((item) => (
              <BaseMenu.Item
                key={item.key}
                className="nf-menu__item"
                data-danger={item.danger || undefined}
                disabled={item.disabled}
                onClick={() => item.onSelect?.()}
              >
                {item.icon ? <span className="nf-menu__icon" aria-hidden="true">{item.icon}</span> : null}
                {item.label}
              </BaseMenu.Item>
            ))}
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  )
}
