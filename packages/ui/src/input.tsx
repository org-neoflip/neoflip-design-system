import { Input as BaseInput } from '@base-ui/react/input'
import { Eye, EyeOff } from 'lucide-react'
import { useState, type ComponentProps } from 'react'

export type InputSize = 'sm' | 'md'

export interface InputProps extends Omit<ComponentProps<typeof BaseInput>, 'size'> {
  /** Altura: sm 32 px (denso) ou md 40 px (padrão). */
  size?: InputSize
  /** Em `type="password"`, mostra o botão de olho para revelar/ocultar o texto. Padrão: true. */
  passwordVisibilityToggle?: boolean
}

/**
 * Campo de texto de uma linha. Dentro de `FormField` herda rótulo, ajuda e erro; fora dele, passe `aria-label`.
 */
export function Input({ size = 'md', className, type, passwordVisibilityToggle = true, ...rest }: InputProps) {
  const [passwordVisible, setPasswordVisible] = useState(false)
  const password = type === 'password'
  const input = (
    <BaseInput
      {...rest}
      type={password && passwordVisible ? 'text' : type}
      data-size={size}
      className={['nf-input', password && passwordVisibilityToggle ? 'nf-input--password' : null, className].filter(Boolean).join(' ')}
    />
  )
  if (!password || !passwordVisibilityToggle) return input
  return (
    <div className="nf-input-shell">
      {input}
      <button
        type="button"
        className="nf-input__password-toggle"
        aria-label={passwordVisible ? 'Ocultar senha' : 'Mostrar senha'}
        aria-pressed={passwordVisible}
        disabled={rest.disabled}
        onClick={() => setPasswordVisible((visible) => !visible)}
      >
        {passwordVisible ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
      </button>
    </div>
  )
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
