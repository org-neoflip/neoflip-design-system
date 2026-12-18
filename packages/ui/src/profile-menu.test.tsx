import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Shield } from 'lucide-react'
import { useState } from 'react'
import { axe } from 'vitest-axe'
import tokens from '../../tokens/tokens.json'
import { ProfileMenu, initialsOf } from './profile-menu'
import type { ThemePreference } from './theme-switch'

function Demo(p: { onSignOut?: () => void; onAdmin?: () => void; collapsed?: boolean }) {
  const [t, setT] = useState<ThemePreference>('auto')
  return (
    <ProfileMenu
      name="Adriano Dias"
      subtitle="Administrador · NeoFlip"
      collapsed={p.collapsed}
      theme={{ value: t, onValueChange: setT }}
      actions={[{ key: 'admin', label: 'Administração', icon: <Shield size={16} aria-hidden="true" />, onSelect: p.onAdmin }]}
      onSignOut={p.onSignOut ?? (() => {})}
    />
  )
}

describe('initialsOf', () => {
  it.each([
    ['Adriano Dias', 'AD'],
    ['João Paulo da Silva', 'JS'],
    ['neoflip', 'N'],
    ['  ', '?'],
  ])('%s -> %s', (n, i) => expect(initialsOf(n)).toBe(i))
})

describe('ProfileMenu', () => {
  it('mostra nome e subtítulo fechado; janela só depois de abrir', async () => {
    render(<Demo />)
    expect(screen.getByRole('button', { name: /Adriano Dias/ })).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(screen.getByRole('button', { name: /Adriano Dias/ }))
    expect(await screen.findByRole('dialog', { name: 'Menu da conta' })).toBeInTheDocument()
    expect(screen.getByRole('radiogroup', { name: 'Tema' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Administração' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sair' })).toBeInTheDocument()
  })

  it('Sair chama onSignOut e fecha a janela', async () => {
    const fn = vi.fn()
    render(<Demo onSignOut={fn} />)
    await userEvent.click(screen.getByRole('button', { name: /Adriano Dias/ }))
    await userEvent.click(await screen.findByRole('button', { name: 'Sair' }))
    expect(fn).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('ação chama onSelect e fecha', async () => {
    const fn = vi.fn()
    render(<Demo onAdmin={fn} />)
    await userEvent.click(screen.getByRole('button', { name: /Adriano Dias/ }))
    await userEvent.click(await screen.findByRole('button', { name: 'Administração' }))
    expect(fn).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('tema muda dentro da janela sem fechá-la', async () => {
    render(<Demo />)
    await userEvent.click(screen.getByRole('button', { name: /Adriano Dias/ }))
    await userEvent.click(await screen.findByRole('radio', { name: 'Escuro' }))
    expect(screen.getByRole('radio', { name: 'Escuro' })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('Esc fecha e devolve o foco ao botão do perfil', async () => {
    render(<Demo />)
    const trigger = screen.getByRole('button', { name: /Adriano Dias/ })
    await userEvent.click(trigger)
    await screen.findByRole('dialog')
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(trigger).toHaveFocus()
  })

  it('recolhido: só o avatar, com nome acessível', () => {
    render(<Demo collapsed />)
    const b = screen.getByRole('button', { name: 'AD Adriano Dias' })
    expect(b).toHaveTextContent('AD')
    expect(b).not.toHaveTextContent('Administrador')
  })

  it('sem violações de acessibilidade (axe), fechado e aberto', async () => {
    const { container, baseElement } = render(<Demo />)
    expect(await axe(container)).toHaveNoViolations()
    await userEvent.click(screen.getByRole('button', { name: /Adriano Dias/ }))
    await screen.findByRole('dialog')
    expect(await axe(baseElement)).toHaveNoViolations()
  })
})

type Tok = Record<string, { $value: string }>
const lum = (hex: string) => {
  const h = hex.replace('#', '')
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe.each(['light', 'dark'] as const)('contraste do ProfileMenu, tema %s (WCAG 2.2 AA)', (mode) => {
  const c = (tokens.color as Record<string, Tok>)[mode]
  const v = (k: string) => c[k].$value
  it('gatilho na barra lateral: texto sobre sidebar-bg e sobre sidebar-active (hover) >= 4,5:1', () => {
    expect(ratio(v('sidebar-text'), v('sidebar-bg'))).toBeGreaterThanOrEqual(4.5)
    expect(ratio(v('sidebar-text'), v('sidebar-active'))).toBeGreaterThanOrEqual(4.5)
  })
  it('avatar: on-primary sobre primary >= 4,5:1', () => {
    expect(ratio(v('on-primary'), v('primary'))).toBeGreaterThanOrEqual(4.5)
  })
  it('janela: text e text2 sobre surface >= 4,5:1; hover do item (text sobre surface2) >= 4,5:1', () => {
    expect(ratio(v('text'), v('surface'))).toBeGreaterThanOrEqual(4.5)
    expect(ratio(v('text2'), v('surface'))).toBeGreaterThanOrEqual(4.5)
    expect(ratio(v('text'), v('surface2'))).toBeGreaterThanOrEqual(4.5)
  })
  it('anel de foco >= 3:1 sobre sidebar-bg e sobre surface', () => {
    expect(ratio(v('focus'), v('sidebar-bg'))).toBeGreaterThanOrEqual(3)
    expect(ratio(v('focus'), v('surface'))).toBeGreaterThanOrEqual(3)
  })
})
