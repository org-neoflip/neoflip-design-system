import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { Check, Minus } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'

export interface CheckboxProps extends Omit<ComponentProps<typeof BaseCheckbox.Root>, 'children'> {
  /** Texto do rótulo. Obrigatório: a caixa sozinha não tem nome acessível. */
  label: ReactNode
}

/** Caixa de seleção com rótulo clicável. Aceita `indeterminate` (traço) além de marcada e desmarcada. */
export function Checkbox({ label, className, ...rest }: CheckboxProps) {
  return (
    <label className={['nf-check', className].filter(Boolean).join(' ')}>
      <BaseCheckbox.Root {...rest} className="nf-check__box">
        <BaseCheckbox.Indicator className="nf-check__mark" keepMounted={false}>
          {rest.indeterminate ? <Minus size={14} aria-hidden="true" /> : <Check size={14} aria-hidden="true" />}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      <span className="nf-check__label">{label}</span>
    </label>
  )
}
