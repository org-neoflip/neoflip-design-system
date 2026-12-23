import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group'
import { Check } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'

export interface CheckboxCardProps extends Omit<ComponentProps<typeof BaseCheckbox.Root>, 'children'> {
  /** Título da opção. Obrigatório: o cartão inteiro vira o rótulo clicável. */
  label: ReactNode
  /** Explicação curta do efeito da opção. */
  description?: ReactNode
  /** Selo curto ao lado do título, ex.: o risco ou a restrição da opção. */
  badge?: ReactNode
  /** Classe aplicada ao cartão (não à caixa interna). */
  className?: string
}

/**
 * Opção de múltipla escolha em cartão, para decisões que precisam de descrição —
 * permissões, recursos e configurações. O cartão inteiro é clicável; a seleção é
 * marcada por fundo, nunca por cor de borda (regras 17 e 41).
 */
export function CheckboxCard({ label, description, badge, className, ...rest }: CheckboxCardProps) {
  return (
    <label className={['nf-checkbox-card', className].filter(Boolean).join(' ')} data-disabled={rest.disabled || undefined}>
      <BaseCheckbox.Root {...rest} className="nf-check__box">
        <BaseCheckbox.Indicator className="nf-check__mark" keepMounted={false}>
          <Check size={14} aria-hidden="true" />
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      <span className="nf-checkbox-card__texts">
        <span className="nf-checkbox-card__heading">
          <span className="nf-checkbox-card__label">{label}</span>
          {badge}
        </span>
        {description ? <span className="nf-checkbox-card__description">{description}</span> : null}
      </span>
    </label>
  )
}

export interface CheckboxCardOption {
  value: string
  /** Título visível da opção. */
  label: ReactNode
  /** Explicação curta do efeito da opção. */
  description?: ReactNode
  /** Selo curto ao lado do título, ex.: o risco ou a restrição da opção. */
  badge?: ReactNode
  disabled?: boolean
}

export interface CheckboxCardsProps {
  /** Opções do conjunto. Obrigatório ao menos uma. */
  options: CheckboxCardOption[]
  /** Valores selecionados, na ordem das opções. */
  value: string[]
  onValueChange: (value: string[]) => void
  /** Nome acessível do conjunto, ex.: "Permissões do token". Obrigatório. */
  'aria-label': string
  /** Uma coluna empilhada (padrão) ou duas colunas em tela larga. */
  columns?: 1 | 2
  disabled?: boolean
  className?: string
}

/**
 * Conjunto controlado de `CheckboxCard`. Use quando cada opção precisa explicar
 * a consequência da escolha; para alternativas simples sem descrição, use `Checkbox`.
 */
export function CheckboxCards({
  options,
  value,
  onValueChange,
  'aria-label': ariaLabel,
  columns = 1,
  disabled,
  className,
}: CheckboxCardsProps) {
  const inOptionOrder = (next: string[]) => {
    const selected = new Set(next)
    return options.map((opt) => opt.value).filter((v) => selected.has(v))
  }
  return (
    <BaseCheckboxGroup
      value={value}
      onValueChange={(next) => onValueChange(inOptionOrder(next))}
      aria-label={ariaLabel}
      disabled={disabled}
      className={['nf-checkbox-cards', className].filter(Boolean).join(' ')}
      data-columns={columns}
    >
      {options.map((opt) => (
        <CheckboxCard
          key={opt.value}
          value={opt.value}
          label={opt.label}
          description={opt.description}
          badge={opt.badge}
          disabled={disabled || opt.disabled}
        />
      ))}
    </BaseCheckboxGroup>
  )
}
