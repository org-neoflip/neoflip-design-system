import { render, screen } from '@testing-library/react'
import { axe } from 'vitest-axe'
import tokens from '../../tokens/tokens.json'
import { Progress } from './progress'

describe('Progress', () => {
  it('é uma progressbar com nome, valor e texto', () => {
    render(<Progress label="Aderência ISO 27001" value={75} tone="ok" />)
    const bar = screen.getByRole('progressbar', { name: 'Aderência ISO 27001' })
    expect(bar).toHaveAttribute('aria-valuenow', '75')
    expect(bar).toHaveAttribute('aria-valuetext', '75%')
    expect(screen.getByText('75%')).toBeInTheDocument()
  })
  it('aceita intervalo e formatação próprios', () => {
    render(<Progress label="Controles" value={30} max={60} formatValue={(v, _m, max) => `${v} de ${max}`} />)
    const bar = screen.getByRole('progressbar', { name: 'Controles' })
    expect(bar).toHaveAttribute('aria-valuemax', '60')
    expect(bar).toHaveAttribute('aria-valuetext', '30 de 60')
  })
  it('sem valor é indeterminada, sem texto de valor', () => {
    render(<Progress label="Sincronizando" value={null} />)
    const bar = screen.getByRole('progressbar', { name: 'Sincronizando' })
    expect(bar).not.toHaveAttribute('aria-valuenow')
    expect(bar).toHaveAttribute('data-indeterminate')
  })
  it('compact mantém o nome acessível e o valor visível', () => {
    render(<Progress label="Aderência" value={40} compact />)
    expect(screen.getByRole('progressbar', { name: 'Aderência' })).toBeInTheDocument()
    expect(screen.getByText('40%')).toBeVisible()
  })
  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(<div><Progress label="A" value={10} /><Progress label="B" value={null} tone="warn" /></div>)
    expect(await axe(container)).toHaveNoViolations()
  })
})

const lum = (hex: string) => {
  const h = hex.replace('#', '')
  const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  const [r, g, b] = c.map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
type Tok = Record<string, { $value: string }>

describe.each(['light', 'dark'] as const)('contraste do Progress, tema %s (WCAG 1.4.11)', (mode) => {
  const c = (tokens.color as Record<string, Tok>)[mode]
  it.each(['primary', 'ok', 'warn', 'err', 'info'])('preenchimento %s sobre a trilha (surface2) >= 3:1', (t) => {
    expect(ratio(c[t].$value, c.surface2.$value)).toBeGreaterThanOrEqual(3)
  })
})
