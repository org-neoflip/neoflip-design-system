import {
  CircleX,
  ClipboardList,
  Copy,
  Check,
  FileQuestion,
  Hourglass,
  Lock,
  ServerCrash,
  ShieldX,
  TimerOff,
  WifiOff,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { ErroResolvido, VarianteErro } from './api-error.js'
import { Button } from './button.js'

function copyWithFallback(text: string) {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  area.style.pointerEvents = 'none'
  document.body.appendChild(area)
  area.select()
  let copied = false
  try {
    copied = document.execCommand('copy')
  } catch {
    copied = false
  }
  area.remove()
  return copied
}

const ICONES: Record<VarianteErro, typeof CircleX> = {
  unauthorized: Lock,
  forbidden: ShieldX,
  not_found: FileQuestion,
  conflict: Copy,
  validation: ClipboardList,
  rate_limited: Hourglass,
  server: ServerCrash,
  offline: WifiOff,
  timeout: TimerOff,
}

export interface ErrorMessageProps {
  /** Erro resolvido pelo mapApiError — texto sempre do catálogo (ER8). */
  error: ErroResolvido
  /** Chamado no "Tentar novamente". O botão só aparece quando error.retryable e há onRetry. */
  onRetry?: () => void
  retryLabel?: string
  /** Move o foco para o erro ao montar (padrão true). Desligue se houver mais de um na tela. */
  focusOnMount?: boolean
  className?: string
}

/**
 * Erro de API ou de tela com o texto do catálogo: o que houve, o que fazer,
 * "Tentar novamente" quando retryable e o código de referência copiável para o suporte.
 * role="alert" (lido na hora) e foco movido para a mensagem — nunca só cor.
 */
export function ErrorMessage({ error, onRetry, retryLabel = 'Tentar novamente', focusOnMount = true, className }: ErrorMessageProps) {
  const Icone = ICONES[error.variante] ?? CircleX
  const ref = useRef<HTMLDivElement>(null)
  const [copiado, setCopiado] = useState(false)

  useEffect(() => {
    if (focusOnMount) ref.current?.focus()
  }, [focusOnMount])

  async function copiarReferencia() {
    if (!error.requestId) return
    let copied = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(error.requestId)
        copied = true
      }
    } catch {
      copied = false
    }
    if (!copied) copied = copyWithFallback(error.requestId)
    if (copied) {
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    }
  }

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="alert"
      data-variante={error.variante}
      className={['nf-error-message', className].filter(Boolean).join(' ')}
    >
      <div className="nf-error-message__icon" aria-hidden="true">
        <Icone size={28} />
      </div>
      <p className="nf-error-message__title">{error.title}</p>
      <p className="nf-error-message__desc">{error.message}</p>
      {error.fields?.length ? (
        <ul className="nf-error-message__fields">
          {error.fields.map((item) => (
            <li key={item.field}>
              <code>{item.field}</code>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="nf-error-message__action">{error.action}</p>
      <div className="nf-error-message__footer">
        {error.retryable && onRetry ? (
          <Button size="sm" variant="secondary" onClick={onRetry}>
            {retryLabel}
          </Button>
        ) : null}
        {error.requestId ? (
          <p className="nf-error-message__ref">
            Informe este código ao suporte:{' '}
            <code className="nf-error-message__ref-code">{error.requestId}</code>{' '}
            <button
              type="button"
              className="nf-error-message__ref-copy"
              onClick={copiarReferencia}
              aria-label={copiado ? 'Código copiado' : 'Copiar código de referência'}
            >
              {copiado ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copiado ? 'Copiado' : 'Copiar'}
            </button>
          </p>
        ) : null}
      </div>
    </div>
  )
}
