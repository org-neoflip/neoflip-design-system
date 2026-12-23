import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { readFileSync } from 'node:fs'
import { CheckboxCard, CheckboxCards } from './checkbox-card'
import { FormField } from './form-field'

const OPTIONS = [
  { value: 'usage:write', label: 'Enviar uso', description: 'Permite enviar métricas de uso das ferramentas de IA' },
  { value: 'catalog:read', label: 'Ler catálogo', description: 'Permite consultar o catálogo pelo MCP' },
  { value: 'jobs:run', label: 'Rodar jobs', description: 'Permite disparar rotinas administrativas' },
]

describe('CheckboxCard', () => {
  it('alterna ao clicar no cartão e expõe o título como nome acessível', async () => {
    render(<CheckboxCard label="Enviar uso" description="Permite enviar métricas" />)
    await userEvent.click(screen.getByText('Enviar uso'))
    expect(screen.getByRole('checkbox', { name: /Enviar uso/ })).toBeChecked()
    expect(screen.getByText('Permite enviar métricas')).toBeInTheDocument()
  })

  it('alterna por teclado na caixa', async () => {
    render(<CheckboxCard label="Ler catálogo" />)
    const box = screen.getByRole('checkbox', { name: 'Ler catálogo' })
    box.focus()
    await userEvent.keyboard(' ')
    expect(box).toBeChecked()
  })

  it('mostra selo curto ao lado do título', () => {
    render(<CheckboxCard label="Rodar jobs" badge={<span>Executa ações</span>} description="Conceda só se necessário" />)
    expect(screen.getByText('Executa ações')).toBeInTheDocument()
  })

  it('não alterna desabilitado', async () => {
    render(<CheckboxCard label="Rodar jobs" disabled />)
    const box = screen.getByRole('checkbox', { name: 'Rodar jobs' })
    expect(box).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(screen.getByText('Rodar jobs'))
    expect(box).not.toBeChecked()
  })

  it('marca a seleção por fundo, nunca por cor de borda (regras 17 e 41)', () => {
    const css = readFileSync('src/checkbox-card.css', 'utf-8')
    const bloco = css.match(/\.nf-checkbox-card:has\(> \.nf-check__box\[data-checked\]\)\s*\{[^}]*\}/)?.[0] ?? ''
    expect(bloco).toContain('background')
    expect(bloco).toContain('border-color: var(--nf-border-subtle)')
    expect(bloco).not.toContain('border-color: var(--nf-primary')
    expect(css).toContain('forced-colors')
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(<CheckboxCard label="Enviar uso" description="Permite enviar métricas" defaultChecked />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CheckboxCards', () => {
  function Controlado() {
    const [value, setValue] = useState(['usage:write'])
    return <CheckboxCards options={OPTIONS} value={value} onValueChange={setValue} aria-label="Permissões do token" />
  }

  it('agrupa as opções com nome acessível', () => {
    render(<Controlado />)
    expect(screen.getByRole('group', { name: 'Permissões do token' })).toBeInTheDocument()
    expect(screen.getAllByRole('checkbox')).toHaveLength(3)
  })

  it('marca e desmarca mantendo a ordem das opções', async () => {
    render(<Controlado />)
    const uso = screen.getByRole('checkbox', { name: /Enviar uso/ })
    const catalogo = screen.getByRole('checkbox', { name: /Ler catálogo/ })
    const jobs = screen.getByRole('checkbox', { name: /Rodar jobs/ })
    expect(uso).toBeChecked()
    await userEvent.click(jobs)
    expect(jobs).toBeChecked()
    await userEvent.click(catalogo)
    expect(catalogo).toBeChecked()
    await userEvent.click(uso)
    expect(uso).not.toBeChecked()
  })

  it('emite os valores selecionados na ordem das opções', async () => {
    const onValueChange = vi.fn()
    render(
      <CheckboxCards options={OPTIONS} value={['usage:write']} onValueChange={onValueChange} aria-label="Permissões" />,
    )
    await userEvent.click(screen.getByRole('checkbox', { name: /Rodar jobs/ }))
    expect(onValueChange).toHaveBeenCalledWith(['usage:write', 'jobs:run'])
  })

  it('respeita opção desabilitada', async () => {
    const onValueChange = vi.fn()
    render(
      <CheckboxCards
        options={[{ ...OPTIONS[0], disabled: true }, OPTIONS[1]]}
        value={[]}
        onValueChange={onValueChange}
        aria-label="Permissões"
      />,
    )
    expect(screen.getByRole('checkbox', { name: /Enviar uso/ })).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(screen.getByText('Enviar uso'))
    expect(onValueChange).not.toHaveBeenCalled()
  })


  it('desabilita o conjunto inteiro com aviso visual no cartão', async () => {
    const onValueChange = vi.fn()
    render(<CheckboxCards options={OPTIONS} value={[]} onValueChange={onValueChange} aria-label="Permissões" disabled />)
    const boxes = screen.getAllByRole('checkbox')
    expect(boxes).toHaveLength(3)
    for (const box of boxes) expect(box).toHaveAttribute('aria-disabled', 'true')
    expect(document.querySelectorAll('.nf-checkbox-card[data-disabled]')).toHaveLength(3)
    await userEvent.click(screen.getByText('Enviar uso'))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(<Controlado />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('dentro de FormField mantém grupo nomeado e sem violações (axe)', async () => {
    const { container } = render(
      <FormField label="Permissões" hint="Conceda só o necessário" required>
        <CheckboxCards options={OPTIONS} value={['usage:write']} onValueChange={() => {}} aria-label="Permissões" />
      </FormField>,
    )
    expect(screen.getByRole('group', { name: 'Permissões' })).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })
})
