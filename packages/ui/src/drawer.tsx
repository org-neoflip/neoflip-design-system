import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { X } from 'lucide-react'
import type { ReactNode } from 'react'

export interface DrawerProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Título: obrigatório, nomeia a folha para leitores de tela. */
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
  footer?: ReactNode
  /** Slot à esquerda do rodapé (ação destrutiva, texto auxiliar). */
  footerStart?: ReactNode
  /** Mostra a legenda "* campos obrigatórios" à esquerda do rodapé. */
  requiredNote?: boolean
  /** Largura: sm 400, md 480 (padrão) ou lg 720. */
  size?: 'sm' | 'md' | 'lg'
  closeLabel?: string
  trigger?: ReactNode
}

/**
 * Folha lateral: detalhe ou cadastro sem sair da lista (usuário, risco, ativo) — também o formulário
 * longo de CRUD (3+ campos, agrupados em `FormSection`). Mesma acessibilidade do Dialog (foco preso, Esc fecha).
 * Decisão destrutiva continua no ConfirmDialog.
 */
export function Drawer({
  title, description, children, footer, footerStart, requiredNote, size = 'md', closeLabel = 'Fechar', trigger, ...root
}: DrawerProps) {
  const hasStart = Boolean(footerStart) || Boolean(requiredNote)
  return (
    <BaseDialog.Root {...root}>
      {trigger ? <BaseDialog.Trigger render={trigger as React.ReactElement} /> : null}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="nf-drawer__backdrop" />
        <BaseDialog.Popup className="nf-drawer" data-size={size}>
          <div className="nf-drawer__head">
            <div className="nf-drawer__titles">
              <BaseDialog.Title className="nf-drawer__title">{title}</BaseDialog.Title>
              {description ? <BaseDialog.Description className="nf-drawer__desc">{description}</BaseDialog.Description> : null}
            </div>
            <BaseDialog.Close className="nf-drawer__close" aria-label={closeLabel}>
              <X size={18} aria-hidden="true" />
            </BaseDialog.Close>
          </div>
          {children ? <div className="nf-drawer__body">{children}</div> : null}
          {footer || hasStart ? (
            <div className="nf-drawer__foot">
              {hasStart ? (
                <div className="nf-drawer__foot-start">
                  {footerStart}
                  {requiredNote ? <span className="nf-drawer__required-note">* campos obrigatórios</span> : null}
                </div>
              ) : null}
              {footer ? <div className="nf-drawer__foot-actions">{footer}</div> : null}
            </div>
          ) : null}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}
