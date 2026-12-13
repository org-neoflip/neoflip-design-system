import { Field } from '@base-ui/react/field'
import { CircleX } from 'lucide-react'
import type { ReactNode } from 'react'

export interface FormFieldProps {
  /** Rótulo visível. Obrigatório: todo campo precisa de nome acessível. */
  label: ReactNode
  /** Texto de ajuda, ligado ao campo por aria-describedby. */
  hint?: ReactNode
  /** Mensagem de erro. Quando presente, o campo fica inválido; o erro nunca depende só da cor (ícone + texto). */
  error?: ReactNode
  /** Mostra o asterisco no rótulo; o `required` do campo em si é do controle filho. */
  required?: boolean
  disabled?: boolean
  /** O nome do campo para formulários nativos e validação. */
  name?: string
  className?: string
  /** O controle: `Input`, `Textarea` ou `Select`. */
  children: ReactNode
}

/**
 * Rótulo + controle + ajuda + erro, ligados por ids (Base UI Field).
 * Uso: <FormField label="Nome" hint="Como aparece no contrato" error={erro}><Input /></FormField>
 */
export function FormField({ label, hint, error, required, disabled, name, className, children }: FormFieldProps) {
  return (
    <Field.Root
      name={name}
      disabled={disabled}
      invalid={Boolean(error)}
      className={['nf-field', className].filter(Boolean).join(' ')}
    >
      <Field.Label className="nf-field__label">
        {label}
        {required ? (
          <span className="nf-field__req" aria-hidden="true">
            {' '}
            *
          </span>
        ) : null}
      </Field.Label>
      {children}
      {hint ? <Field.Description className="nf-field__hint">{hint}</Field.Description> : null}
      {error ? (
        <Field.Error match className="nf-field__error">
          <CircleX size={14} aria-hidden="true" />
          <span>{error}</span>
        </Field.Error>
      ) : null}
    </Field.Root>
  )
}
