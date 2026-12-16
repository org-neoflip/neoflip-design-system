import { Popover } from '@base-ui/react/popover'
import { Info } from 'lucide-react'
import type { ReactNode } from 'react'

export interface InfoHintSection {
  /** Rótulo da seção em destaque (ex.: "O que é", "Por que importa", "Se faltar"). */
  label: string
  text: ReactNode
}

export interface InfoHintProps {
  /** Título curto da explicação (também compõe o nome acessível do botão). */
  title?: string
  /**
   * Explicação em texto livre. Aceita texto com quebras de linha.
   * Prefira `sections` quando a explicação tiver estrutura — o padrão NeoFlip é seccional.
   */
  children?: ReactNode
  /**
   * Explicação estruturada em seções rotuladas — o padrão de todas as páginas e painéis NeoFlip.
   * Ex.: [{label:'O que é'},{label:'Por que importa'},{label:'Como ler'}] ou, em controles de
   * segurança, 'O que protege' e 'Se faltar'. Rótulos curtos, texto para usuário final, sem jargão.
   */
  sections?: InfoHintSection[]
  /** Nota de rodapé em tom menor (ressalva, escopo, limitação da explicação). */
  note?: ReactNode
  /** Prefixo do nome acessível do botão. */
  label?: string
}

/**
 * Botão "i" que abre uma janelinha explicando para que serve o item.
 * Padrão obrigatório em títulos de página, painéis, gráficos e métricas não óbvias (norma):
 * toda tela se explica sem treinamento. Use `sections` com rótulos curtos e linguagem de usuário.
 */
export function InfoHint({ title, children, sections, note, label = 'Ajuda' }: InfoHintProps) {
  return (
    <Popover.Root>
      <Popover.Trigger className="nf-hint__btn" aria-label={title ? `${label}: ${title}` : label}>
        <Info size={18} aria-hidden="true" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="start" sideOffset={6} className="nf-hint__positioner">
          <Popover.Popup className="nf-hint">
            {title ? <Popover.Title className="nf-hint__title">{title}</Popover.Title> : null}
            <Popover.Description className="nf-hint__text" render={<div />}>
              {sections?.length ? (
                <div className="nf-hint__sections">
                  {sections.map((s) => (
                    <p key={s.label} className="nf-hint__section">
                      <b className="nf-hint__section-label">{s.label}</b>
                      <span>{s.text}</span>
                    </p>
                  ))}
                </div>
              ) : null}
              {children}
              {note ? <p className="nf-hint__note">{note}</p> : null}
            </Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
