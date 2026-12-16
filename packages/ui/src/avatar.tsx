import type { ComponentProps } from 'react'

export interface AvatarProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** Nome da pessoa: gera as iniciais e o nome acessível. */
  name: string
  /** URL da foto; sem ela, iniciais. */
  src?: string
  size?: 'sm' | 'md' | 'lg'
}

/** Avatar com foto ou iniciais derivadas do nome (até 2 letras). */
export function Avatar({ name, src, size = 'md', ...rest }: AvatarProps) {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('')
  return (
    <span {...rest} className="nf-avatar" data-size={size} role="img" aria-label={name}>
      {src ? <img src={src} alt="" aria-hidden="true" /> : <span aria-hidden="true">{initials}</span>}
    </span>
  )
}
