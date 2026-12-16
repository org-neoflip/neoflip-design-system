import { Button as BaseButton } from '@base-ui/react/button'
import { Loader2 } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends Omit<ComponentProps<typeof BaseButton>, 'children'> {
  /** Uma única ação primária por tela; as demais são secondary ou ghost. */
  variant?: ButtonVariant
  /** 32, 40 ou 48 px de altura. */
  size?: ButtonSize
  /** Ícone à esquerda (use ícones do Lucide). */
  icon?: ReactNode
  /** Mostra andamento e bloqueia o clique; mantém o foco no botão. */
  loading?: boolean
  /** Botão só de ícone (editar, excluir, fechar): quadrado compacto, ícone de 16 px e traço fino. Detectado sozinho quando há `icon` e não há texto. */
  iconOnly?: boolean
  /** `danger` tinge o hover de vermelho no botão só de ícone (excluir, remover). */
  tone?: 'danger'
  children?: ReactNode
}

export function Button({
  variant = 'secondary',
  size = 'md',
  icon,
  iconOnly,
  tone,
  loading = false,
  disabled,
  className,
  children,
  ...rest
}: ButtonProps) {
  const blocked = Boolean(disabled) || loading
  return (
    <BaseButton
      {...rest}
      type={rest.type ?? 'button'}
      className={['nf-btn', className].filter(Boolean).join(' ')}
      data-variant={variant}
      data-size={size}
      data-icon-only={(iconOnly ?? (Boolean(icon) && !children)) || undefined}
      data-tone={tone}
      data-loading={loading || undefined}
      disabled={blocked}
      focusableWhenDisabled={loading}
      aria-busy={loading || undefined}
    >
      {loading ? <Loader2 className="nf-btn__spinner" size={16} aria-hidden="true" /> : icon}
      {children}
    </BaseButton>
  )
}
