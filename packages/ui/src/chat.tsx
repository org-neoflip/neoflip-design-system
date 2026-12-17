import { SendHorizonal } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

export interface ChatMessageData {
  id: string
  /** Quem fala: a pessoa atendida ou o atendimento/sistema. */
  author: 'customer' | 'agent' | 'system'
  authorName: string
  text: ReactNode
  /** Hora formatada (ex.: "14:32"). */
  at: string
}

/** Uma mensagem: bolha do cliente à esquerda, do atendimento à direita, sistema centrado e neutro. */
export function ChatMessage({ author, authorName, text, at }: ChatMessageData) {
  if (author === 'system') {
    return <p className="nf-chat__system">{text}</p>
  }
  return (
    <div className="nf-chat__msg" data-author={author}>
      <div className="nf-chat__bubble">
        <span className="nf-chat__author">{authorName}</span>
        <span className="nf-chat__text">{text}</span>
        <time className="nf-chat__at">{at}</time>
      </div>
    </div>
  )
}

/** Trilha de mensagens com rolagem automática para a última quando chega mensagem nova. */
export function ChatTranscript({ messages, ariaLabel = 'Conversa' }: { messages: readonly ChatMessageData[]; ariaLabel?: string }) {
  const endRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    endRef.current?.scrollIntoView?.({ block: 'end' })
  }, [messages.length])
  return (
    <div className="nf-chat__transcript" role="log" aria-label={ariaLabel} aria-live="polite">
      {messages.map((m) => <ChatMessage key={m.id} {...m} />)}
      <div ref={endRef} />
    </div>
  )
}

export interface ChatComposerProps {
  /** Envia o texto (já limpo); o campo esvazia sozinho. Enter envia, Shift+Enter quebra linha. */
  onSend: (text: string) => void
  placeholder?: string
  disabled?: boolean
  /** Linha de contexto acima do campo (ex.: "respondendo como NeoFlip"). */
  context?: ReactNode
  className?: string
}

/** Compositor de mensagem: caixa de texto com envio por botão ou Enter. */
export function ChatComposer({ onSend, placeholder = 'Escreva sua mensagem…', disabled, context, className }: ChatComposerProps) {
  const [draft, setDraft] = useState('')
  const send = () => {
    const t = draft.trim()
    if (!t) return
    onSend(t)
    setDraft('')
  }
  return (
    <div className={['nf-chat__composer', className].filter(Boolean).join(' ')}>
      {context ? <span className="nf-chat__context">{context}</span> : null}
      <div className="nf-chat__inputrow">
        <textarea
          className="nf-chat__input"
          rows={2}
          value={draft}
          disabled={disabled}
          placeholder={placeholder}
          aria-label={placeholder}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              send()
            }
          }}
        />
        <button type="button" className="nf-chat__send" aria-label="Enviar mensagem" disabled={disabled || !draft.trim()} onClick={send}>
          <SendHorizonal size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export interface ChatListItemProps {
  /** Nome do cliente/contato em destaque. */
  title: ReactNode
  /** Número ou identificador curto (ex.: "1042"). */
  identifier?: string
  /** Última mensagem em uma linha, com autor embutido (ex.: "NeoFlip: já estou vendo…"). */
  preview?: ReactNode
  /** Tempo relativo ou absoluto (ex.: "há 4min"). */
  time?: string
  /** Quem abriu / atendente em linha pequena. */
  person?: string
  /** Contagem de não lidas — vira pílula de atenção. */
  unread?: number
  /** Selo de estado (Badge) e de fila/tópico. */
  badges?: ReactNode
  /** Tom da lateral esquerda por estado: warn pede atenção, info em curso, neutral encerrado. */
  tone?: 'warn' | 'info' | 'neutral'
  onOpen?: () => void
  className?: string
}

/** Linha da lista de conversas: cliente, estado, última mensagem e tempo — clique ou Enter abre. */
export function ChatListItem({ title, identifier, preview, time, person, unread, badges, tone = 'neutral', onOpen, className }: ChatListItemProps) {
  return (
    <div
      className={['nf-chatitem', className].filter(Boolean).join(' ')}
      data-tone={tone}
      role={onOpen ? 'button' : undefined}
      tabIndex={onOpen ? 0 : undefined}
      onClick={onOpen}
      onKeyDown={onOpen ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen() } } : undefined}
    >
      <div className="nf-chatitem__main">
        <div className="nf-chatitem__head">
          <strong className="nf-chatitem__title">{title}</strong>
          {identifier ? <span className="nf-chatitem__id">{identifier}</span> : null}
          {badges}
          {unread ? <span className="nf-chatitem__unread" aria-label={`${unread} mensagens não lidas`}>{unread}</span> : null}
        </div>
        {preview ? <span className="nf-chatitem__preview">{preview}</span> : null}
      </div>
      <div className="nf-chatitem__side">
        {time ? <span className="nf-chatitem__time" data-tone={tone}>{time}</span> : null}
        {person ? <span className="nf-chatitem__person">{person}</span> : null}
      </div>
    </div>
  )
}
