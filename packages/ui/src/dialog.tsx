import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { X } from 'lucide-react'
import type { ReactNode } from 'react'

export interface DialogProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Título: obrigatório, nomeia a janela para leitores de tela. */
  title: ReactNode
  description?: ReactNode
  /** Conteúdo (por exemplo, um formulário). */
  children?: ReactNode
  /** Rodapé com as ações; a primária fica por último. */
  footer?: ReactNode
  /** Largura: sm 400, md 560 (padrão) ou lg 720. */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** `form`: cabeçalho em faixa azul-marinho chapada com título branco — o padrão dos CRUDs. */
  variant?: 'default' | 'form'
  closeLabel?: string
  /** Elemento que abre o diálogo (opcional; também dá para controlar por `open`). */
  trigger?: ReactNode
}

/**
 * Janela modal. Foco preso dentro dela, Esc fecha, o foco volta ao gatilho (Base UI).
 * Uso: <Dialog open={o} onOpenChange={setO} title="Novo ativo" footer={<Button>Salvar</Button>}>…</Dialog>
 */
export function Dialog({
  title,
  description,
  children,
  footer,
  size = 'md',
  variant = 'default',
  closeLabel = 'Fechar',
  trigger,
  ...root
}: DialogProps) {
  return (
    <BaseDialog.Root {...root}>
      {trigger ? <BaseDialog.Trigger render={trigger as React.ReactElement} /> : null}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="nf-dialog__backdrop" />
        <BaseDialog.Popup className="nf-dialog" data-size={size} data-variant={variant}>
          <div className="nf-dialog__head">
            <BaseDialog.Title className="nf-dialog__title">{title}</BaseDialog.Title>
            <BaseDialog.Close className="nf-dialog__close" aria-label={closeLabel}>
              <X size={18} aria-hidden="true" />
            </BaseDialog.Close>
          </div>
          {description ? (
            <BaseDialog.Description className="nf-dialog__desc">{description}</BaseDialog.Description>
          ) : null}
          {children ? <div className="nf-dialog__body">{children}</div> : null}
          {footer ? <div className="nf-dialog__foot">{footer}</div> : null}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}
