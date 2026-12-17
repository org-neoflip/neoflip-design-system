import { AlertDialog as BaseAlertDialog } from '@base-ui/react/alert-dialog'
import { useRef, useState, type ReactNode } from 'react'
import { Button } from './button.js'

export interface ConfirmDialogProps {
  open: boolean
  onOpenChange?: (open: boolean) => void
  /** Pergunta direta que nomeia a janela, ex.: "Excluir cliente?". */
  title: ReactNode
  /** O que vai acontecer: nome do registro, vínculos e se é irreversível. */
  description?: ReactNode
  /** Conteúdo extra (detalhes do registro, avisos). */
  children?: ReactNode
  /** Ação ao confirmar; se devolver promessa, os botões ficam ocupados até ela resolver. */
  onConfirm: () => void | Promise<void>
  confirmLabel?: string
  cancelLabel?: string
  /** `danger` (padrão, ações destrutivas) ou `primary` (confirmações neutras). */
  tone?: 'danger' | 'primary'
}

/**
 * Confirmação obrigatória de ação destrutiva (regra 22): excluir, remover ou revogar nunca
 * acontece no clique — sempre passa por esta janela. role="alertdialog", não fecha no clique
 * fora, foco inicial no Cancelar e foco preso até decidir (Base UI).
 * Uso: <ConfirmDialog open={o} onOpenChange={setO} title="Excluir cliente?" description="…" onConfirm={del} />
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  onConfirm,
  confirmLabel = 'Excluir',
  cancelLabel = 'Cancelar',
  tone = 'danger',
}: ConfirmDialogProps) {
  const [busy, setBusy] = useState(false)
  const cancelRef = useRef<HTMLButtonElement | null>(null)
  const close = () => onOpenChange?.(false)
  const confirm = async () => {
    try {
      setBusy(true)
      await onConfirm()
      close()
    } finally {
      setBusy(false)
    }
  }
  return (
    <BaseAlertDialog.Root open={open} onOpenChange={(o) => onOpenChange?.(o)}>
      <BaseAlertDialog.Portal>
        <BaseAlertDialog.Backdrop className="nf-dialog__backdrop" />
        <BaseAlertDialog.Popup className="nf-dialog nf-confirm" data-size="sm" initialFocus={cancelRef}>
          <BaseAlertDialog.Title className="nf-dialog__title">{title}</BaseAlertDialog.Title>
          {description ? (
            <BaseAlertDialog.Description className="nf-dialog__desc">{description}</BaseAlertDialog.Description>
          ) : null}
          {children ? <div className="nf-dialog__body">{children}</div> : null}
          <div className="nf-dialog__foot">
            <Button ref={cancelRef} variant="secondary" size="sm" disabled={busy} onClick={close}>
              {cancelLabel}
            </Button>
            <Button variant={tone === 'danger' ? 'danger' : 'primary'} size="sm" loading={busy} onClick={confirm}>
              {confirmLabel}
            </Button>
          </div>
        </BaseAlertDialog.Popup>
      </BaseAlertDialog.Portal>
    </BaseAlertDialog.Root>
  )
}
