import { Switch as BaseSwitch } from '@base-ui/react/switch'
import type { ComponentProps, ReactNode } from 'react'

export interface SwitchProps extends Omit<ComponentProps<typeof BaseSwitch.Root>, 'children'> {
  /** Texto do rótulo. Descreva o estado ligado ("Notificações por e-mail"), não a ação. */
  label: ReactNode
}

/** Interruptor liga/desliga com rótulo clicável (role switch, teclado por Base UI). */
export function Switch({ label, className, ...rest }: SwitchProps) {
  return (
    <label className={['nf-switch', className].filter(Boolean).join(' ')}>
      <BaseSwitch.Root {...rest} className="nf-switch__track">
        <BaseSwitch.Thumb className="nf-switch__thumb" />
      </BaseSwitch.Root>
      <span className="nf-switch__label">{label}</span>
    </label>
  )
}
