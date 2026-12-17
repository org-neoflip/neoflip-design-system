export type PasswordLevel = 0 | 1 | 2 | 3 | 4

/**
 * Força da senha de 0 a 4: comprimento (10+), maiúscula, número e símbolo.
 * Espelha a política mínima dos produtos NeoFlip.
 */
export function passwordScore(pw: string): PasswordLevel {
  return [/.{10,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((r) => r.test(pw)).length as PasswordLevel
}

const LABEL: Record<PasswordLevel, string> = {
  0: 'Muito fraca',
  1: 'Fraca',
  2: 'Razoável',
  3: 'Forte',
  4: 'Muito forte',
}

export interface PasswordStrengthProps {
  password: string
  /** Texto da política abaixo das barras. */
  hint?: string
  className?: string
}

/**
 * Medidor de força de senha: 4 barras com tom progressivo e o veredito em texto
 * (nunca só cor — regra 3). Anunciado a leitores de tela como imagem nomeada.
 */
export function PasswordStrength({ password, hint = 'Mínimo 10 caracteres, com maiúscula, número e símbolo.', className }: PasswordStrengthProps) {
  const score = passwordScore(password)
  return (
    <div className={['nf-pw', className].filter(Boolean).join(' ')}>
      <div className="nf-pw__bars" role="img" aria-label={`Força da senha: ${LABEL[score]} (${score} de 4)`}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="nf-pw__bar" data-on={i < score || undefined} data-level={i < score ? score : undefined} />
        ))}
      </div>
      <div className="nf-pw__row">
        <span className="nf-pw__label" data-level={score} aria-live="polite">{password ? LABEL[score] : ''}</span>
        <span className="nf-pw__hint">{hint}</span>
      </div>
    </div>
  )
}
