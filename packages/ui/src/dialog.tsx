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
  /** Largura: sm, md (padrão), lg ou xl. */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** `form`: painel limpo (filete de marca, cabeçalho claro, rodapé tingido) — o padrão dos CRUDs.
   *  Cadastro longo ou que precisa da lista ao lado: use o `Drawer`. */
  variant?: 'default' | 'form'
  /** Slot à esquerda do rodapé (ação destrutiva, texto auxiliar). Só em `form`. */
  footerStart?: ReactNode
  /** Mostra a legenda "* campos obrigatórios" à esquerda do rodapé. Só em `form`. */
  requiredNote?: boolean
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
  footerStart,
  requiredNote,
  closeLabel = 'Fechar',
  trigger,
  ...root
}: DialogProps) {
  const panel = variant === 'form'
  const closeBtn = (
    <BaseDialog.Close className="nf-dialog__close" aria-label={closeLabel}>
      <X size={18} aria-hidden="true" />
    </BaseDialog.Close>
  )
  return (
    <BaseDialog.Root {...root}>
      {trigger ? <BaseDialog.Trigger render={trigger as React.ReactElement} /> : null}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="nf-dialog__backdrop" />
        <BaseDialog.Popup className="nf-dialog" data-size={size} data-variant={variant}>
          {panel ? (
            <>
              <div className="nf-dialog__head">
                <div className="nf-dialog__titles">
                  <BaseDialog.Title className="nf-dialog__title">{title}</BaseDialog.Title>
                  {description ? (
                    <BaseDialog.Description className="nf-dialog__desc">{description}</BaseDialog.Description>
                  ) : null}
                </div>
                {closeBtn}
              </div>
              {children ? <div className="nf-dialog__body">{children}</div> : null}
              {footer || footerStart || requiredNote ? (
                <div className="nf-dialog__foot">
                  {footerStart || requiredNote ? (
                    <div className="nf-dialog__foot-start">
                      {footerStart}
                      {requiredNote ? <span className="nf-dialog__required-note">* campos obrigatórios</span> : null}
                    </div>
                  ) : null}
                  {footer ? <div className="nf-dialog__foot-actions">{footer}</div> : null}
                </div>
              ) : null}
            </>
          ) : (
            <>
              <div className="nf-dialog__head">
                <BaseDialog.Title className="nf-dialog__title">{title}</BaseDialog.Title>
                {closeBtn}
              </div>
              {description ? (
                <BaseDialog.Description className="nf-dialog__desc">{description}</BaseDialog.Description>
              ) : null}
              {children ? <div className="nf-dialog__body">{children}</div> : null}
              {footer ? <div className="nf-dialog__foot">{footer}</div> : null}
            </>
          )}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}
