import type { ComponentProps } from 'react'

export interface AvatarProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** Nome da pessoa: gera as iniciais e o nome acessível. */
  name: string
  /** URL da foto; sem ela, iniciais. */
  src?: string
  size?: 'sm' | 'md' | 'lg'
  /** Presença em tempo real: bolinha no canto com tom e texto acessível. */
  presence?: 'online' | 'away' | 'offline'
  /** Rótulo da presença para leitores de tela (ex.: "online agora"). */
  presenceLabel?: string
}

/** Avatar com foto ou iniciais derivadas do nome (até 2 letras). */
export function Avatar({ name, src, size = 'md', presence, presenceLabel, ...rest }: AvatarProps) {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('')
  const PRESENCE_TEXT = { online: 'online', away: 'ausente', offline: 'offline' } as const
  return (
    <span {...rest} className="nf-avatar" data-size={size} role="img" aria-label={presence ? `${name}, ${presenceLabel ?? PRESENCE_TEXT[presence]}` : name}>
      {src ? <img src={src} alt="" aria-hidden="true" /> : <span aria-hidden="true">{initials}</span>}
      {presence ? <span className="nf-avatar__presence" data-presence={presence} aria-hidden="true" /> : null}
    </span>
  )
}
