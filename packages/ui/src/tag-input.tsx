import { X } from 'lucide-react'
import { useState, type KeyboardEvent } from 'react'

export interface TagInputProps {
  /** Rótulo visível do campo. */
  label: string
  tags: readonly string[]
  onChange: (tags: string[]) => void
  placeholder?: string
  /** Texto de ajuda abaixo do campo. */
  hint?: string
  id?: string
}

/** Campo de etiquetas: Enter ou vírgula adiciona, Backspace no vazio remove a última, X remove uma a uma. */
export function TagInput({ label, tags, onChange, placeholder, hint, id }: TagInputProps) {
  const [text, setText] = useState('')
  const inputId = id ?? `nf-tags-${label.replace(/\W+/g, '-').toLowerCase()}`
  const add = () => {
    const v = text.trim().replace(/,$/, '')
    if (v && !tags.includes(v)) onChange([...tags, v])
    setText('')
  }
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      add()
    } else if (e.key === 'Backspace' && !text && tags.length) {
      onChange(tags.slice(0, -1))
    }
  }
  return (
    <div className="nf-taginput">
      <label className="nf-taginput__label" htmlFor={inputId}>{label}</label>
      <div className="nf-taginput__box" onClick={(e) => (e.currentTarget.querySelector('input') as HTMLInputElement | null)?.focus()}>
        {tags.map((t) => (
          <span key={t} className="nf-taginput__tag">
            {t}
            <button type="button" className="nf-taginput__x" aria-label={`Remover ${t}`} onClick={() => onChange(tags.filter((x) => x !== t))}>
              <X size={12} aria-hidden="true" />
            </button>
          </span>
        ))}
        <input
          id={inputId}
          className="nf-taginput__input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKey}
          onBlur={add}
          placeholder={tags.length ? undefined : placeholder}
        />
      </div>
      {hint ? <p className="nf-taginput__hint">{hint}</p> : null}
    </div>
  )
}
