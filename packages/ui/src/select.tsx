import { Select as BaseSelect } from '@base-ui/react/select'
import { Check, ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

export interface SelectOption {
  value: string
  label: ReactNode
  disabled?: boolean
}

export interface SelectProps {
  /** Lista de opções. O formulário escolhe por lista, nunca por ID digitado. */
  options: readonly SelectOption[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null, details?: unknown) => void
  /** Texto exibido enquanto nada está escolhido. */
  placeholder?: string
  name?: string
  id?: string
  required?: boolean
  disabled?: boolean
  /** Altura: sm 32 px ou md 40 px. */
  size?: 'sm' | 'md'
  /** Em formulário: `fill` acompanha o campo (padrão); `fit` mede pelo conteúdo, para listas curtas. */
  width?: 'fill' | 'fit'
  /** Obrigatório fora de um `FormField` (que já dá o rótulo). */
  'aria-label'?: string
  className?: string
}

/**
 * Lista suspensa com teclado do padrão WAI-ARIA (setas, digitar para buscar, Esc) vindo do Base UI.
 * Uso: <Select options={[{ value: 'a', label: 'A' }]} placeholder="Escolha" aria-label="Tipo" />
 */
export function Select({
  options,
  placeholder,
  size = 'md',
  width = 'fill',
  className,
  'aria-label': ariaLabel,
  ...root
}: SelectProps) {
  return (
    <BaseSelect.Root {...root} items={options as SelectOption[]}>
      <BaseSelect.Trigger
        aria-label={ariaLabel}
        data-size={size}
        data-width={width}
        className={['nf-select', className].filter(Boolean).join(' ')}
      >
        <BaseSelect.Value placeholder={placeholder} className="nf-select__value" />
        <BaseSelect.Icon className="nf-select__icon">
          <ChevronDown size={16} aria-hidden="true" />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner sideOffset={4} className="nf-select__positioner">
          <BaseSelect.Popup className="nf-select__popup">
            <BaseSelect.List className="nf-select__list">
              {options.map((o) => (
                <BaseSelect.Item key={o.value} value={o.value} disabled={o.disabled} className="nf-select__item">
                  <BaseSelect.ItemText>{o.label}</BaseSelect.ItemText>
                  <BaseSelect.ItemIndicator className="nf-select__check">
                    <Check size={14} aria-hidden="true" />
                  </BaseSelect.ItemIndicator>
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  )
}
