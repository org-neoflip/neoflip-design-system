import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react'

export interface OtpInputProps {
  /** Quantidade de dígitos (padrão 6). */
  length?: number
  value: string
  onChange: (code: string) => void
  /** Nome acessível do grupo. */
  ariaLabel?: string
  disabled?: boolean
  /** Dispara quando o último dígito completa o código. */
  onComplete?: (code: string) => void
  className?: string
}

/**
 * Código de verificação (MFA/e-mail): uma caixa por dígito, avança sozinho,
 * Backspace volta, colar preenche tudo. Só aceita dígitos.
 */
export function OtpInput({ length = 6, value, onChange, ariaLabel = 'Código de verificação', disabled, onComplete, className }: OtpInputProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([])
  const digits = Array.from({ length }, (_, i) => value[i] ?? '')

  const commit = (next: string) => {
    const clean = next.replace(/\D/g, '').slice(0, length)
    onChange(clean)
    if (clean.length === length) onComplete?.(clean)
  }

  const setDigit = (i: number, d: string) => {
    if (!/^\d*$/.test(d)) return
    const arr = digits.slice()
    arr[i] = d.slice(-1)
    commit(arr.join('').slice(0, length))
    if (d && i < length - 1) refs.current[i + 1]?.focus()
  }

  const onKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (!digits[i] && i > 0) {
        refs.current[i - 1]?.focus()
        const arr = digits.slice()
        arr[i - 1] = ''
        commit(arr.join(''))
      }
    } else if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus()
    else if (e.key === 'ArrowRight' && i < length - 1) refs.current[i + 1]?.focus()
  }

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    commit(e.clipboardData.getData('text'))
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').length
    refs.current[Math.min(pasted, length - 1)]?.focus()
  }

  return (
    <div className={['nf-otp', className].filter(Boolean).join(' ')} role="group" aria-label={ariaLabel}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el }}
          className="nf-otp__box"
          value={d}
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          aria-label={`Dígito ${i + 1} de ${length}`}
          maxLength={1}
          disabled={disabled}
          onChange={(e) => setDigit(i, e.target.value)}
          onKeyDown={(e) => onKey(i, e)}
          onPaste={onPaste}
        />
      ))}
    </div>
  )
}
