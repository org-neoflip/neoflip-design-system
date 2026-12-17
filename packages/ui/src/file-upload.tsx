import { Eye, FileText, UploadCloud, X } from 'lucide-react'
import { useRef, useState, type DragEvent } from 'react'

export interface UploadedFile {
  name: string
  size: number
  type: string
}

export function formatFileSize(bytes: number): string {
  if (bytes > 1048576) return `${(bytes / 1048576).toFixed(1)} MB`
  return `${Math.max(1, Math.round(bytes / 1024))} KB`
}

/** Chips de anexo: nome + tamanho, clique abre (quando há onOpen), X remove (quando há onRemove). */
export function AttachmentChips({ items, onOpen, onRemove }: {
  items: readonly UploadedFile[]
  onOpen?: (file: UploadedFile) => void
  onRemove?: (file: UploadedFile) => void
}) {
  if (!items.length) return null
  return (
    <ul className="nf-attach">
      {items.map((a) => (
        <li key={`${a.name}-${a.size}`} className="nf-attach__chip">
          <button
            type="button"
            className="nf-attach__open"
            onClick={onOpen ? () => onOpen(a) : undefined}
            disabled={!onOpen}
            title={a.name}
          >
            {a.type.startsWith('image') ? <Eye size={12} aria-hidden="true" /> : <FileText size={12} aria-hidden="true" />}
            <span className="nf-attach__name">{a.name}</span>
            <span className="nf-attach__size">{formatFileSize(a.size)}</span>
          </button>
          {onRemove ? (
            <button type="button" className="nf-attach__x" aria-label={`Remover anexo ${a.name}`} onClick={() => onRemove(a)}>
              <X size={12} aria-hidden="true" />
            </button>
          ) : null}
        </li>
      ))}
    </ul>
  )
}

export interface FileUploadProps {
  /** Rótulo visível da área de envio. */
  label?: string
  /** Tipos aceitos no seletor (ex.: ".pdf,.png"). */
  accept?: string
  /** Máximo de arquivos por vez. */
  maxFiles?: number
  /** Tamanho máximo por arquivo, em bytes. Excedente vira erro em texto. */
  maxSize?: number
  multiple?: boolean
  disabled?: boolean
  /** Recebe os arquivos escolhidos (metadados); o envio em si é do produto. */
  onFiles: (files: UploadedFile[]) => void
  /** Erro externo para exibir (ex.: falha de envio no servidor). */
  error?: string
  className?: string
}

/**
 * Área de envio de arquivos: clique abre o seletor, arrastar-e-soltar também vale.
 * Arrastar tem alternativa (o botão sempre existe — regra 3); erros de tamanho/quantidade
 * aparecem em texto no próprio controle.
 */
export function FileUpload({
  label = 'Arraste arquivos aqui ou clique para escolher',
  accept, maxFiles = 5, maxSize, multiple = true, disabled, onFiles, error, className,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)
  const [localError, setLocalError] = useState<string | null>(null)

  const emit = (list: FileList | null) => {
    if (!list?.length) return
    let files = Array.from(list).slice(0, maxFiles)
    if (list.length > maxFiles) setLocalError(`Máximo de ${maxFiles} arquivos por vez — só os ${maxFiles} primeiros entraram.`)
    else setLocalError(null)
    if (maxSize) {
      const grandes = files.filter((f) => f.size > maxSize)
      if (grandes.length) {
        files = files.filter((f) => f.size <= maxSize)
        setLocalError(`${grandes.length === 1 ? 'Um arquivo passa' : `${grandes.length} arquivos passam`} do limite de ${formatFileSize(maxSize)} e ${grandes.length === 1 ? 'ficou' : 'ficaram'} de fora.`)
      }
    }
    if (files.length) onFiles(files.map((f) => ({ name: f.name, size: f.size, type: f.type })))
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setOver(false)
    if (!disabled) emit(e.dataTransfer.files)
  }

  const err = error ?? localError
  return (
    <div className={['nf-upload', className].filter(Boolean).join(' ')}>
      <button
        type="button"
        className="nf-upload__zone"
        data-over={over || undefined}
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={onDrop}
        aria-describedby={err ? 'nf-upload-err' : undefined}
      >
        <UploadCloud size={22} aria-hidden="true" />
        <span className="nf-upload__label">{label}</span>
        <span className="nf-upload__hint">
          {maxSize ? `Até ${formatFileSize(maxSize)} por arquivo · ` : ''}máximo de {maxFiles}
        </span>
      </button>
      <input
        ref={inputRef}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(e) => { emit(e.target.files); e.target.value = '' }}
      />
      {err ? <span id="nf-upload-err" className="nf-upload__err" role="alert">{err}</span> : null}
    </div>
  )
}
