import { Check, Lock, MailWarning } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from './button.js'

function AuthCard({ icon, tone, title, text, children }: {
  icon: ReactNode
  tone: 'warn' | 'err' | 'ok' | 'primary'
  title: string
  text: ReactNode
  children: ReactNode
}) {
  return (
    <div className="nf-authstate">
      <div className="nf-authstate__card">
        <span className="nf-authstate__icon" data-tone={tone} aria-hidden="true">{icon}</span>
        <h2 className="nf-authstate__title">{title}</h2>
        <p className="nf-authstate__text">{text}</p>
        {children}
      </div>
    </div>
  )
}

/** Tela cheia de sessão expirada: explica por segurança e oferece entrar de novo. */
export function SessionExpiredScreen({ onLogin, reason }: { onLogin: () => void; reason?: ReactNode }) {
  return (
    <AuthCard icon={<Lock size={30} />} tone="warn" title="Sua sessão expirou"
      text={reason ?? 'Por segurança, desconectamos você após um período de inatividade. Entre novamente para continuar de onde parou.'}>
      <Button variant="primary" onClick={onLogin}>Entrar novamente</Button>
    </AuthCard>
  )
}

/** Área sem permissão, dentro do shell: diz o que falta e a quem pedir — nunca tela em branco nem erro técnico. */
export function ForbiddenState({ onBack, backLabel = 'Voltar ao início', whatNeeded }: { onBack: () => void; backLabel?: string; whatNeeded?: ReactNode }) {
  return (
    <div className="nf-forbidden">
      <span className="nf-authstate__icon nf-authstate__icon--inline" data-tone="err" aria-hidden="true"><Lock size={32} /></span>
      <h2 className="nf-authstate__title">Você não tem acesso a esta área</h2>
      <p className="nf-authstate__text">
        {whatNeeded ?? 'Seu perfil atual não inclui esta funcionalidade. Peça a um administrador da organização para ajustar seus perfis ou grupos.'}
      </p>
      <Button variant="secondary" onClick={onBack}>{backLabel}</Button>
    </div>
  )
}

/** Confirmação de e-mail de recuperação enviado — a resposta é sempre a mesma, existindo ou não a conta (segurança). */
export function RecoverySentState({ email, onBack }: { email: string; onBack: () => void }) {
  return (
    <div className="nf-forbidden">
      <span className="nf-authstate__icon nf-authstate__icon--inline" data-tone="ok" aria-hidden="true"><MailWarning size={30} /></span>
      <h2 className="nf-authstate__title">Verifique seu e-mail</h2>
      <p className="nf-authstate__text">
        Se <strong>{email}</strong> estiver cadastrado, enviamos um link para redefinir a senha (válido por 30 minutos).
        Por segurança, a resposta é sempre a mesma.
      </p>
      <Button variant="secondary" onClick={onBack}>Voltar ao login</Button>
    </div>
  )
}

/** Confirmação final de fluxo de convite/primeiro acesso. */
export function InviteDoneState({ orgName, onEnter }: { orgName: string; onEnter: () => void }) {
  return (
    <div className="nf-forbidden">
      <span className="nf-authstate__icon nf-authstate__icon--inline" data-tone="ok" aria-hidden="true"><Check size={34} /></span>
      <h2 className="nf-authstate__title">Tudo pronto!</h2>
      <p className="nf-authstate__text">Sua conta está protegida. Você entra direto em <strong>{orgName}</strong>, sua organização padrão.</p>
      <Button variant="primary" onClick={onEnter}>Entrar na plataforma</Button>
    </div>
  )
}
