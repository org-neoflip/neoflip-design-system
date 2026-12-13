import { Radio } from '@base-ui/react/radio'
import { RadioGroup } from '@base-ui/react/radio-group'
import { Monitor, Moon, Sun } from 'lucide-react'

export type ThemePreference = 'auto' | 'light' | 'dark'

export interface ThemeSwitchLabels {
  auto: string
  light: string
  dark: string
}

/** Textos padrão em PT-BR; passe `labels` para outro idioma (nada de texto fixo no produto). */
export const DEFAULT_THEME_LABELS: ThemeSwitchLabels = {
  auto: 'Automático',
  light: 'Claro',
  dark: 'Escuro',
}

export interface ThemeSwitchProps {
  /** Preferência atual (controlado). */
  value: ThemePreference
  onValueChange: (value: ThemePreference) => void
  /** Nome acessível do grupo, ex.: "Tema". Obrigatório. */
  'aria-label': string
  labels?: ThemeSwitchLabels
  disabled?: boolean
  className?: string
}

const OPTIONS = [
  { value: 'auto', Icon: Monitor },
  { value: 'light', Icon: Sun },
  { value: 'dark', Icon: Moon },
] as const

/**
 * Seletor de tema em três ícones. Só emite a preferência escolhida: persistir e aplicar o tema
 * (por exemplo `data-theme` no `<html>`; no automático, remover o atributo) é do produto.
 */
export function ThemeSwitch({
  value,
  onValueChange,
  'aria-label': ariaLabel,
  labels = DEFAULT_THEME_LABELS,
  disabled,
  className,
}: ThemeSwitchProps) {
  return (
    <RadioGroup
      value={value}
      onValueChange={(v) => onValueChange(v as ThemePreference)}
      aria-label={ariaLabel}
      disabled={disabled}
      className={['nf-theme-switch', className].filter(Boolean).join(' ')}
    >
      {OPTIONS.map(({ value: v, Icon }) => (
        <Radio.Root
          key={v}
          value={v}
          aria-label={labels[v]}
          title={labels[v]}
          className="nf-theme-switch__opt"
        >
          <Icon size={16} aria-hidden="true" />
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}
