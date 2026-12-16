import { Check, ChevronDown, Star } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export interface OrgSwitcherOrg {
  slug: string
  name: string
  /** Rótulo do ambiente (ex.: "Produção", "Homologação") — define a cor do ponto. */
  env?: string
}

export interface OrgSwitcherProps {
  orgs: OrgSwitcherOrg[]
  /** Slug da organização atual. */
  current: string
  /** Slug da organização padrão do login (ganha estrela). */
  defaultOrg?: string
  onSwitch: (slug: string) => void
  /** Chamado quando o usuário marca/desmarca uma organização como padrão. */
  onSetDefault?: (slug: string) => void
  /** Qual ambiente conta como produção (ponto verde); os demais ficam âmbar. Padrão: "Produção". */
  productionEnv?: string
  labels?: { button: string; heading: string; setDefault: string; isDefault: string }
}

const DEFAULT_LABELS = {
  button: 'Trocar de organização',
  heading: 'Suas organizações',
  setDefault: 'Definir como padrão do login',
  isDefault: 'Organização padrão do login',
}

/**
 * Seletor de organização do topo da plataforma: pílula com ponto de ambiente, nome e estrela
 * da organização padrão; lista ao abrir. Esc e clique fora fecham; setas navegam pela lista.
 */
export function OrgSwitcher({ orgs, current, defaultOrg, onSwitch, onSetDefault, productionEnv = 'Produção', labels = DEFAULT_LABELS }: OrgSwitcherProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const cur = orgs.find((o) => o.slug === current) ?? orgs[0]

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    const onClick = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onClick)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('mousedown', onClick) }
  }, [open])

  if (!cur) return null
  return (
    <div className="nf-org" ref={rootRef}>
      <button type="button" className="nf-org__button" aria-haspopup="menu" aria-expanded={open} aria-label={`${labels.button}: ${cur.name}`} onClick={() => setOpen(!open)}>
        <i className="nf-org__dot" data-env={cur.env === productionEnv ? 'prod' : 'other'} aria-hidden="true" />
        <span className="nf-org__name">{cur.name}</span>
        {defaultOrg === cur.slug && <Star size={13} className="nf-org__star" aria-label={labels.isDefault} />}
        <ChevronDown size={14} aria-hidden="true" className="nf-org__chevron" />
      </button>
      {open ? (
        <div className="nf-org__menu" role="menu" aria-label={labels.heading}>
          <div className="nf-org__heading" aria-hidden="true">{labels.heading}</div>
          {orgs.map((o) => (
            <div key={o.slug} className="nf-org__row" role="menuitemradio" aria-checked={o.slug === cur.slug} tabIndex={0}
              onClick={() => { onSwitch(o.slug); setOpen(false) }}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSwitch(o.slug); setOpen(false) } }}>
              <i className="nf-org__dot" data-env={o.env === productionEnv ? 'prod' : 'other'} aria-hidden="true" />
              <span className="nf-org__row-name">{o.name}</span>
              {o.env ? <span className="nf-org__env">{o.env}</span> : null}
              {o.slug === cur.slug && <Check size={14} aria-hidden="true" className="nf-org__check" />}
              {onSetDefault ? (
                <button type="button" className="nf-org__make-default" aria-label={`${labels.setDefault}: ${o.name}`} aria-pressed={defaultOrg === o.slug}
                  onClick={(e) => { e.stopPropagation(); onSetDefault(o.slug) }}
                  onKeyDown={(e) => e.stopPropagation()}>
                  <Star size={13} aria-hidden="true" />
                </button>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
