import { ArrowRight, Sparkles } from 'lucide-react'
import { useState, type ReactNode } from 'react'

export interface AiPanelProps {
  /** Título do painel (ex.: "Copilot", "Resumo por IA"). */
  title: ReactNode
  /** Conteúdo: resposta, resumo, recomendações — componha com AiText/AiAction. */
  children: ReactNode
  className?: string
}

/**
 * Superfície de IA: todo conteúdo gerado por IA dentro da plataforma vive neste painel,
 * com o selo "Gerado por IA" sempre visível e a ressalva de conferência.
 * Nunca apresente texto de IA como se fosse dado do sistema nem esconda a origem.
 */
export function AiPanel({ title, children, className }: AiPanelProps) {
  return (
    <section className={['nf-ai', className].filter(Boolean).join(' ')} aria-label={typeof title === 'string' ? `${title} — conteúdo gerado por IA` : 'Conteúdo gerado por IA'}>
      <header className="nf-ai__head">
        <Sparkles size={15} aria-hidden="true" className="nf-ai__spark" />
        <h3 className="nf-ai__title">{title}</h3>
        <span className="nf-ai__badge">Gerado por IA</span>
      </header>
      <div className="nf-ai__body">{children}</div>
      <footer className="nf-ai__foot">Conteúdo gerado por IA — confira antes de agir ou repassar ao cliente.</footer>
    </section>
  )
}

/** Bloco de texto da resposta/resumo da IA. */
export function AiText({ children }: { children: ReactNode }) {
  return <div className="nf-ai__text">{children}</div>
}

export interface AiActionProps {
  /** O que a IA recomenda fazer, em uma linha. */
  recommendation: ReactNode
  /** Rótulo do botão que executa a recomendação (ex.: "Assumir atendimento"). */
  actionLabel?: string
  onAction?: () => void
}

/** Próxima ação recomendada pela IA, com botão explícito — a decisão final é sempre humana. */
export function AiAction({ recommendation, actionLabel, onAction }: AiActionProps) {
  return (
    <div className="nf-ai__action">
      <div className="nf-ai__rectext">
        <span className="nf-ai__reclabel">Próxima ação recomendada</span>
        <span className="nf-ai__recvalue">{recommendation}</span>
      </div>
      {actionLabel && onAction ? (
        <button type="button" className="nf-ai__actbtn" onClick={onAction}>
          {actionLabel}
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  )
}

export interface AiPromptProps {
  /** Envia a pergunta; o campo esvazia sozinho. Enter envia. */
  onAsk: (question: string) => void
  placeholder?: string
  disabled?: boolean
  /** Sugestões de pergunta em pílulas — clique preenche e envia. */
  suggestions?: readonly string[]
  className?: string
}

/** Campo de pergunta ao Copilot/IA da tela, com sugestões clicáveis. */
export function AiPrompt({ onAsk, placeholder = 'Pergunte…', disabled, suggestions, className }: AiPromptProps) {
  const [q, setQ] = useState('')
  const ask = (text: string) => {
    const t = text.trim()
    if (!t) return
    onAsk(t)
    setQ('')
  }
  return (
    <div className={['nf-aiprompt', className].filter(Boolean).join(' ')}>
      <div className="nf-aiprompt__row">
        <Sparkles size={16} aria-hidden="true" className="nf-ai__spark" />
        <input
          className="nf-aiprompt__input"
          value={q}
          disabled={disabled}
          placeholder={placeholder}
          aria-label={placeholder}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') ask(q) }}
        />
        <button type="button" className="nf-aiprompt__send" disabled={disabled || !q.trim()} onClick={() => ask(q)}>
          Perguntar
        </button>
      </div>
      {suggestions?.length ? (
        <div className="nf-aiprompt__sugs">
          {suggestions.map((s) => (
            <button key={s} type="button" className="nf-aiprompt__sug" disabled={disabled} onClick={() => ask(s)}>{s}</button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
