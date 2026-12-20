import { useState, type FormEvent, type ReactNode } from 'react'
import { KeyRound } from 'lucide-react'
import { Alert } from './alert.js'
import { Badge } from './badge.js'
import { Button } from './button.js'
import { FormField } from './form-field.js'
import { Input } from './input.js'

export interface SsoLoginProps {
  /** Disparado com o slug da organização ao confirmar. O fluxo (chamada de API, redirect para o IdP) fica com quem usa. */
  onStart: (org: string) => void | Promise<unknown>
  /** Erro da última tentativa (ex.: "Organização não encontrada"), exibido acima das ações. */
  error?: ReactNode | null
  /** Renderiza já expandido, sem o botão de alternância. */
  defaultOpen?: boolean
}

/**
 * Acesso via SSO corporativo por slug de organização — padrão das telas de login
 * dos produtos NeoFlip (FlipMine, FlipOps, FlipGuard). Começa recolhido num botão
 * ghost com ícone de chave; ao abrir, pede o slug e dispara `onStart`.
 * Renderize apenas quando o produto estiver em modo SaaS (`deployment_mode !== 'onprem'`).
 */
export function SsoLogin({ onStart, error = null, defaultOpen = false }: SsoLoginProps) {
  const [open, setOpen] = useState(defaultOpen)
  const [org, setOrg] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const slug = org.trim().toLowerCase()
    if (!slug || busy) return
    setBusy(true)
    try {
      await onStart(slug)
    } finally {
      setBusy(false)
    }
  }

  if (!open) {
    return (
      <Button type="button" variant="ghost" size="sm" icon={<KeyRound size={14} aria-hidden />} className="nf-sso__toggle" onClick={() => setOpen(true)}>
        <span>Entrar com SSO corporativo</span>
      </Button>
    )
  }

  return (
    <form className="nf-sso" onSubmit={submit}>
      <FormField label="Organização (slug)" hint="Código da organização informado pelo administrador">
        <Input value={org} onChange={(e) => setOrg(e.target.value)} placeholder="minha-empresa" autoFocus autoComplete="off" />
      </FormField>
      {error ? (
        <Alert status="warn">
          <span className="nf-sso__error"><Badge status="warn">SSO</Badge>{error}</span>
        </Alert>
      ) : null}
      <div className="nf-sso__actions">
        <Button type="submit" variant="secondary" size="sm" loading={busy} disabled={!org.trim()}>Continuar</Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setOpen(false)}>Cancelar</Button>
      </div>
    </form>
  )
}
