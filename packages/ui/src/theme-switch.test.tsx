import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { axe } from 'vitest-axe'
import tokens from '../../tokens/tokens.json'
import { ThemeSwitch, type ThemePreference } from './theme-switch'

function Demo({ onChange }: { onChange?: (v: ThemePreference) => void }) {
  const [v, setV] = useState<ThemePreference>('auto')
  return (
    <ThemeSwitch
      aria-label="Tema"
      value={v}
      onValueChange={(n) => {
        setV(n)
        onChange?.(n)
      }}
    />
  )
}

describe('ThemeSwitch', () => {
  it('grupo nomeado com três opções em português e a atual marcada', () => {
    render(<Demo />)
    expect(screen.getByRole('radiogroup', { name: 'Tema' })).toBeInTheDocument()
    expect(screen.getAllByRole('radio')).toHaveLength(3)
    expect(screen.getByRole('radio', { name: 'Automático' })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('radio', { name: 'Claro' })).toHaveAttribute('aria-checked', 'false')
  })

  it('clique emite a preferência escolhida', async () => {
    const fn = vi.fn()
    render(<Demo onChange={fn} />)
    await userEvent.click(screen.getByRole('radio', { name: 'Escuro' }))
    expect(fn).toHaveBeenCalledWith('dark')
    expect(screen.getByRole('radio', { name: 'Escuro' })).toHaveAttribute('aria-checked', 'true')
  })

  it('teclado: setas movem e selecionam', async () => {
    const fn = vi.fn()
    render(<Demo onChange={fn} />)
    await userEvent.tab()
    expect(screen.getByRole('radio', { name: 'Automático' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    expect(fn).toHaveBeenLastCalledWith('light')
    expect(screen.getByRole('radio', { name: 'Claro' })).toHaveFocus()
  })

  it('aceita rótulos de outro idioma', () => {
    render(
      <ThemeSwitch aria-label="Theme" value="light" onValueChange={() => {}} labels={{ auto: 'Auto', light: 'Light', dark: 'Dark' }} />,
    )
    expect(screen.getByRole('radio', { name: 'Dark' })).toBeInTheDocument()
  })

  it('ícones são decorativos e o botão tem nome (axe)', async () => {
    const { container } = render(<Demo />)
    container.querySelectorAll('svg').forEach((s) => expect(s).toHaveAttribute('aria-hidden', 'true'))
    expect(await axe(container)).toHaveNoViolations()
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

describe.each(['light', 'dark'] as const)('contraste do ThemeSwitch, tema %s (WCAG 2.2 AA)', (mode) => {
  const c = (tokens.color as Record<string, Tok>)[mode]
  const v = (k: string) => c[k].$value
  it('ícone comum >= 3:1 sobre surface; selecionado >= 3:1 sobre surface2 (seleção por fundo cinza)', () => {
    expect(ratio(v('text2'), v('surface'))).toBeGreaterThanOrEqual(3)
    expect(ratio(v('primary-text'), v('surface2'))).toBeGreaterThanOrEqual(3)
  })
  it('borda do grupo >= 3:1 sobre bg e anel de foco >= 3:1', () => {
    expect(ratio(v('border'), v('bg'))).toBeGreaterThanOrEqual(3)
    expect(ratio(v('focus'), v('bg'))).toBeGreaterThanOrEqual(3)
  })
})
