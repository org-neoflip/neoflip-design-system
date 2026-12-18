import { Radio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import type { ReactNode } from 'react'

export interface RadioOption {
  value: string
  /** Rótulo visível e nome acessível da opção. */
  label: ReactNode
  /** Texto de apoio sob o rótulo. */
  description?: ReactNode
  disabled?: boolean
}

export interface RadioGroupProps {
  /** Opções do grupo. Obrigatório ao menos uma. */
  options: RadioOption[]
  value: string
  onValueChange: (value: string) => void
  /** Nome acessível do grupo, ex.: "Forma de pagamento". Obrigatório. */
  'aria-label': string
  /** horizontal (padrão) quebra em linha; vertical empilha. */
  orientation?: 'horizontal' | 'vertical'
  disabled?: boolean
  className?: string
}

/**
 * Grupo de opções exclusivas com bolinha e rótulo clicável. Para escolha binária liga/desliga,
 * use `Switch`; para poucas opções de destaque visual, o controle segmentado.
 */
export function RadioGroup({ options, value, onValueChange, 'aria-label': ariaLabel, orientation = 'horizontal', disabled, className }: RadioGroupProps) {
  return (
    <BaseRadioGroup
      value={value}
      onValueChange={(v) => onValueChange(v as string)}
      aria-label={ariaLabel}
      disabled={disabled}
      className={['nf-radio-group', orientation === 'vertical' ? 'nf-radio-group--vertical' : '', className].filter(Boolean).join(' ')}
    >
      {options.map((opt) => (
        <label key={opt.value} className="nf-radio" data-disabled={opt.disabled || disabled || undefined}>
          <Radio.Root value={opt.value} disabled={opt.disabled} className="nf-radio__circle">
            <Radio.Indicator className="nf-radio__dot" />
          </Radio.Root>
          <span className="nf-radio__texts">
            <span className="nf-radio__label">{opt.label}</span>
            {opt.description ? <span className="nf-radio__description">{opt.description}</span> : null}
          </span>
        </label>
      ))}
    </BaseRadioGroup>
  )
}
