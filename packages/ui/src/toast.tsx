import { Toast as BaseToast } from '@base-ui/react/toast'
import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { STATUS_ICONS, type FeedbackStatus } from './status-icons.js'

export interface ToastAction {
  /** Rótulo do botão de ação (ex.: "Desfazer"). */
  label: string
  onClick: () => void
}

export interface ToastOptions {
  status?: FeedbackStatus
  title: ReactNode
  description?: ReactNode
  /** ms até sumir; 0 mantém até o usuário fechar. Padrão: 5000 (erros: 0; com ação: 8000). */
  timeout?: number
  /** Ação no toast (ex.: Desfazer) — para o que é reversível; nunca para navegar. */
  action?: ToastAction
}

function Toasts({ closeLabel }: { closeLabel: string }) {
  const manager = BaseToast.useToastManager()
  const { toasts } = manager
  const m_close = (id: string) => manager.close(id)
  return (
    <>
      {toasts.map((t) => {
        const status = (t.type as FeedbackStatus) in STATUS_ICONS ? (t.type as FeedbackStatus) : 'info'
        const Icon = STATUS_ICONS[status]
        return (
          <BaseToast.Root key={t.id} toast={t} className="nf-toast" data-status={status}>
            <BaseToast.Content className="nf-toast__content">
              <Icon className="nf-toast__icon" size={18} aria-hidden="true" />
              <div className="nf-toast__body">
                <BaseToast.Title className="nf-toast__title" />
                <BaseToast.Description className="nf-toast__desc" />
              </div>
              {(t as { action?: ToastAction }).action ? (
                <button
                  type="button"
                  className="nf-toast__action"
                  onClick={() => {
                    ;(t as { action?: ToastAction }).action?.onClick()
                    m_close(t.id)
                  }}
                >
                  {(t as { action?: ToastAction }).action?.label}
                </button>
              ) : null}
              <BaseToast.Close className="nf-toast__close" aria-label={closeLabel}>
                <X size={16} aria-hidden="true" />
              </BaseToast.Close>
            </BaseToast.Content>
          </BaseToast.Root>
        )
      })}
    </>
  )
}

/**
 * Coloque uma vez na raiz do app. Mostra as mensagens de `useToast().show(...)` no canto inferior direito,
 * em região anunciada por leitores de tela (aria-live pelo Base UI).
 */
export function ToastProvider({ children, closeLabel = 'Fechar' }: { children: ReactNode; closeLabel?: string }) {
  return (
    <BaseToast.Provider timeout={5000} limit={4}>
      {children}
      <BaseToast.Portal>
        <BaseToast.Viewport className="nf-toast__viewport">
          <Toasts closeLabel={closeLabel} />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  )
}

/** `const toast = useToast(); toast.show({ status: 'ok', title: 'Salvo' })`. Erros ficam até serem fechados. */
export function useToast() {
  const m = BaseToast.useToastManager()
  return {
    show: ({ status = 'info', title, description, timeout, action }: ToastOptions) =>
      m.add({
        type: status,
        title,
        description,
        timeout: timeout ?? (status === 'err' ? 0 : action ? 8000 : undefined),
        priority: status === 'err' || status === 'warn' ? 'high' : 'low',
        ...(action ? { action } : {}),
      } as Parameters<typeof m.add>[0]),
    close: (id?: string) => m.close(id),
  }
}
