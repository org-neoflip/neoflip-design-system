import { Input as BaseInput } from '@base-ui/react/input'
import type { ComponentProps } from 'react'

export type InputSize = 'sm' | 'md'

export interface InputProps extends Omit<ComponentProps<typeof BaseInput>, 'size'> {
  /** Altura: sm 32 px (denso) ou md 40 px (padrão). */
  size?: InputSize
}

/**
 * Campo de texto de uma linha. Dentro de `FormField` herda rótulo, ajuda e erro; fora dele, passe `aria-label`.
 */
export function Input({ size = 'md', className, ...rest }: InputProps) {
  return <BaseInput {...rest} data-size={size} className={['nf-input', className].filter(Boolean).join(' ')} />
}

export interface TextareaProps extends Omit<ComponentProps<'textarea'>, 'size'> {
  size?: InputSize
}

/** Campo de texto de várias linhas, com o mesmo visual do `Input`. */
export function Textarea({ size = 'md', rows = 3, className, ...rest }: TextareaProps) {
  return (
    <BaseInput
      {...(rest as object)}
      render={<textarea rows={rows} />}
      data-size={size}
      className={['nf-input', 'nf-input--area', className].filter(Boolean).join(' ')}
    />
  )
}
