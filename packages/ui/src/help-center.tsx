import { LifeBuoy, PlayCircle } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Dialog } from './dialog.js'
import { Button } from './button.js'

export interface HelpTopic {
  /** Título curto do tópico (ex.: "Como ler a tela de custos"). */
  title: string
  /** Explicação para o usuário final, em linguagem simples. Aceita quebras de linha. */
  body: ReactNode
}

export interface HelpCenterProps {
  /** Tópicos do guia de ajuda do produto — escritos para o usuário final, sem jargão. */
  topics: HelpTopic[]
  /** Reinicia o passeio guiado de boas-vindas (o produto reabre o WelcomeDialog/tour). */
  onRestartTour?: () => void
  /** Texto do botão na barra lateral. */
  label?: string
  collapsed?: boolean
}

/**
 * "Ajuda e tour" — item obrigatório no rodapé da barra lateral de todo produto (norma).
 * Abre o guia de ajuda do usuário final e permite rever o passeio guiado a qualquer momento.
 * O conteúdo dos tópicos e o tour são do produto; o componente garante o padrão único.
 */
export function HelpCenter({ topics, onRestartTour, label = 'Ajuda e tour', collapsed }: HelpCenterProps) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        className="nf-help__trigger"
        aria-label={label}
        title={collapsed ? label : undefined}
        onClick={() => setOpen(true)}
      >
        <LifeBuoy size={18} aria-hidden="true" />
        {!collapsed ? <span className="nf-sidebar__text">{label}</span> : null}
      </button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title={label}
        size="lg"
        footer={onRestartTour ? (
          <Button
            variant="secondary"
            icon={<PlayCircle size={16} aria-hidden="true" />}
            onClick={() => { setOpen(false); onRestartTour() }}
          >
            Rever passeio guiado
          </Button>
        ) : undefined}
      >
        <div className="nf-help__topics">
          {topics.map((t) => (
            <details key={t.title} className="nf-help__topic">
              <summary className="nf-help__topic-title">{t.title}</summary>
              <div className="nf-help__topic-body">{t.body}</div>
            </details>
          ))}
        </div>
      </Dialog>
    </>
  )
}
