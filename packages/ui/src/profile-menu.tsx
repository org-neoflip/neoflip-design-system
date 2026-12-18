import { Popover } from '@base-ui/react/popover'
import { ChevronsUpDown, LogOut } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { ThemeSwitch, type ThemePreference, type ThemeSwitchProps } from './theme-switch.js'

export interface ProfileMenuAction {
  key: string
  label: string
  /** Ícone do Lucide, decorativo. */
  icon?: ReactNode
  /** Com `href` vira link; sem ele, botão que chama `onSelect`. */
  href?: string
  onSelect?: () => void
}

export interface ProfileMenuLabels {
  /** Nome da janela, lida por leitor de tela. */
  menu: string
  theme: string
  signOut: string
}

/** Textos padrão em PT-BR; passe `labels` para outro idioma. */
export const DEFAULT_PROFILE_LABELS: ProfileMenuLabels = {
  menu: 'Menu da conta',
  theme: 'Tema',
  signOut: 'Sair',
}

export interface ProfileMenuProps {
  name: string
  /** Segunda linha: papel e organização, por exemplo. */
  subtitle?: string
  /** Barra lateral recolhida: mostra só o avatar. */
  collapsed?: boolean
  /** Seletor de tema dentro da janela; omita para não mostrar. */
  theme?: Pick<ThemeSwitchProps, 'value' | 'onValueChange' | 'labels'>
  /** Ações entre o tema e o Sair (ex.: Administração). */
  actions?: ProfileMenuAction[]
  onSignOut: () => void
  labels?: ProfileMenuLabels
  /** Lado em que a janela abre; padrão 'top' (perfil no rodapé). */
  side?: 'top' | 'bottom' | 'left' | 'right'
}

export const initialsOf = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  const first = parts[0][0]
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}

/** Perfil no rodapé da barra lateral com janela sobreposta: conta, tema, ações e Sair. */
export function ProfileMenu({
  name,
  subtitle,
  collapsed = false,
  theme,
  actions = [],
  onSignOut,
  labels = DEFAULT_PROFILE_LABELS,
  side = 'top',
}: ProfileMenuProps) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const avatar = (
    <span className="nf-profile__avatar" aria-hidden="true">
      {initialsOf(name)}
    </span>
  )
  return (
    <div className="nf-profile" data-collapsed={collapsed || undefined}>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger
          className="nf-profile__trigger"
          aria-label={collapsed ? `${initialsOf(name)} ${name}` : undefined}
          title={collapsed ? name : undefined}
        >
          {avatar}
          {!collapsed && (
            <>
              <span className="nf-profile__who">
                <span className="nf-profile__name">{name}</span>
                {subtitle && <span className="nf-profile__sub">{subtitle}</span>}
              </span>
              <ChevronsUpDown size={16} aria-hidden="true" />
            </>
          )}
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner side={side} align="start" sideOffset={8}>
            <Popover.Popup className="nf-profile__popup" aria-label={labels.menu}>
              <div className="nf-profile__head">
                {avatar}
                <span className="nf-profile__who">
                  <span className="nf-profile__name">{name}</span>
                  {subtitle && <span className="nf-profile__sub">{subtitle}</span>}
                </span>
              </div>
              {theme && (
                <div className="nf-profile__row">
                  <span>{labels.theme}</span>
                  <ThemeSwitch
                    aria-label={labels.theme}
                    value={theme.value as ThemePreference}
                    onValueChange={theme.onValueChange}
                    labels={theme.labels}
                  />
                </div>
              )}
              {actions.map((a) => {
                const body = (
                  <>
                    {a.icon}
                    {a.label}
                  </>
                )
                return a.href ? (
                  <a key={a.key} className="nf-profile__item" href={a.href} onClick={() => { a.onSelect?.(); close() }}>
                    {body}
                  </a>
                ) : (
                  <button key={a.key} type="button" className="nf-profile__item" onClick={() => { a.onSelect?.(); close() }}>
                    {body}
                  </button>
                )
              })}
              <hr className="nf-profile__sep" />
              <button type="button" className="nf-profile__item" onClick={() => { close(); onSignOut() }}>
                <LogOut size={16} aria-hidden="true" />
                {labels.signOut}
              </button>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </div>
  )
}
