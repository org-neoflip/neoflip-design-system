import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Printer } from 'lucide-react'
import { axe } from 'vitest-axe'
import { Button } from './button'

describe('Button', () => {
  it.each(['primary', 'secondary', 'ghost', 'danger', 'success'] as const)('variante %s', (v) => {
    render(<Button variant={v}>Gerar PDF</Button>)
    expect(screen.getByRole('button', { name: 'Gerar PDF' })).toHaveAttribute('data-variant', v)
  })

  it('padrão: secondary, md, type=button', () => {
    render(<Button>Ok</Button>)
    const b = screen.getByRole('button')
    expect(b).toHaveAttribute('data-variant', 'secondary')
    expect(b).toHaveAttribute('data-size', 'md')
    expect(b).toHaveAttribute('type', 'button')
  })

  it('chama onClick e respeita disabled', async () => {
    const fn = vi.fn()
    const { rerender } = render(<Button onClick={fn}>Salvar</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(fn).toHaveBeenCalledTimes(1)
    rerender(<Button onClick={fn} disabled>Salvar</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(fn).toHaveBeenCalledTimes(1)
  })

  it('loading bloqueia o clique, marca aria-busy e continua focável', async () => {
    const fn = vi.fn()
    render(<Button onClick={fn} loading>Extrair</Button>)
    const b = screen.getByRole('button')
    expect(b).toHaveAttribute('aria-busy', 'true')
    await userEvent.click(b)
    expect(fn).not.toHaveBeenCalled()
    b.focus()
    expect(b).toHaveFocus()
  })

  it('ícone entra antes do texto', () => {
    render(<Button icon={<Printer aria-hidden="true" />}>Gerar PDF</Button>)
    const b = screen.getByRole('button')
    expect(b.firstElementChild?.tagName.toLowerCase()).toBe('svg')
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(
      <div>
        <Button variant="primary">Extrair</Button>
        <Button icon={<Printer aria-hidden="true" />}>Gerar PDF</Button>
        <Button variant="danger" size="lg">Excluir</Button>
      </div>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
