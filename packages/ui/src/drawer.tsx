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
  /** Largura: md 440 (padrão) ou lg 620. */
  size?: 'md' | 'lg'
  closeLabel?: string
  trigger?: ReactNode
}

/**
 * Folha lateral: detalhe de um item sem sair da lista (usuário, risco, ativo).
 * Mesma acessibilidade do Dialog (foco preso, Esc fecha). Use para leitura e ações rápidas;
 * formulários longos ou decisões destrutivas continuam no Dialog/página própria.
 */
export function Drawer({ title, description, children, footer, size = 'md', closeLabel = 'Fechar', trigger, ...root }: DrawerProps) {
  return (
    <BaseDialog.Root {...root}>
      {trigger ? <BaseDialog.Trigger render={trigger as React.ReactElement} /> : null}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="nf-drawer__backdrop" />
        <BaseDialog.Popup className="nf-drawer" data-size={size}>
          <div className="nf-drawer__head">
            <BaseDialog.Title className="nf-drawer__title">{title}</BaseDialog.Title>
            <BaseDialog.Close className="nf-drawer__close" aria-label={closeLabel}>
              <X size={18} aria-hidden="true" />
            </BaseDialog.Close>
          </div>
          {description ? <BaseDialog.Description className="nf-drawer__desc">{description}</BaseDialog.Description> : null}
          {children ? <div className="nf-drawer__body">{children}</div> : null}
          {footer ? <div className="nf-drawer__foot">{footer}</div> : null}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}
