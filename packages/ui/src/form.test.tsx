import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { Checkbox } from './checkbox'
import { FormField } from './form-field'
import { Input, Textarea } from './input'
import { Select } from './select'
import { Switch } from './switch'

const OPTIONS = [
  { value: 'a', label: 'Alfa' },
  { value: 'b', label: 'Beta' },
]

describe('FormField + Input', () => {
  it('liga rótulo, ajuda e campo', () => {
    render(
      <FormField label="Nome" hint="Como no contrato">
        <Input />
      </FormField>,
    )
    const input = screen.getByLabelText('Nome')
    expect(input).toBeInTheDocument()
    expect(input).toHaveAccessibleDescription('Como no contrato')
  })

  it('erro tem ícone e texto e marca o campo como inválido', () => {
    render(
      <FormField label="E-mail" error="Informe um e-mail válido">
        <Input />
      </FormField>,
    )
    const input = screen.getByLabelText('E-mail')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    const err = screen.getByText('Informe um e-mail válido')
    expect(err.parentElement?.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('obrigatório mostra asterisco só visual', () => {
    render(
      <FormField label="Nome" required>
        <Input required />
      </FormField>,
    )
    expect(screen.getByLabelText(/Nome/)).toBeRequired()
  })

  it('campo de senha revela e volta a ocultar o texto pelo botão de olho', async () => {
    render(
      <FormField label="Senha">
        <Input type="password" defaultValue="segredo" />
      </FormField>,
    )
    const input = screen.getByLabelText('Senha')
    expect(input).toHaveAttribute('type', 'password')
    const show = screen.getByRole('button', { name: 'Mostrar senha' })
    expect(show).toHaveAttribute('type', 'button')
    expect(show).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(show)
    expect(input).toHaveAttribute('type', 'text')
    const hide = screen.getByRole('button', { name: 'Ocultar senha' })
    expect(hide).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(hide)
    expect(input).toHaveAttribute('type', 'password')
  })

  it('desliga o botão de olho quando o campo de senha está desabilitado', () => {
    render(
      <FormField label="Senha">
        <Input type="password" disabled />
      </FormField>,
    )
    expect(screen.getByLabelText('Senha')).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Mostrar senha' })).toBeDisabled()
  })

  it('não adiciona botão de olho fora de type password ou quando desligado', () => {
    render(
      <div>
        <Input aria-label="Texto" />
        <Input aria-label="Senha sem toggle" type="password" passwordVisibilityToggle={false} />
      </div>,
    )
    expect(screen.queryByRole('button', { name: /senha/ })).not.toBeInTheDocument()
  })

  it('Textarea tem o mesmo rótulo e é uma textarea', () => {
    render(
      <FormField label="Observações">
        <Textarea />
      </FormField>,
    )
    expect(screen.getByLabelText('Observações').tagName).toBe('TEXTAREA')
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(
      <div>
        <FormField label="Nome" hint="Ajuda" error="Erro">
          <Input />
        </FormField>
        <FormField label="Obs">
          <Textarea />
        </FormField>
        <FormField label="Senha">
          <Input type="password" defaultValue="segredo" />
        </FormField>
      </div>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('Select', () => {
  it('mostra o placeholder e escolhe por teclado', async () => {
    const onChange = vi.fn()
    render(<Select options={OPTIONS} placeholder="Escolha" aria-label="Letra" onValueChange={onChange} />)
    const trigger = screen.getByRole('combobox', { name: 'Letra' })
    expect(trigger).toHaveTextContent('Escolha')
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole('option', { name: 'Beta' }))
    expect(onChange).toHaveBeenCalledWith('b', expect.anything())
    expect(trigger).toHaveTextContent('Beta')
  })

  it('aceita largura ajustada ao conteúdo em formulário', () => {
    render(
      <FormField label="Expira em">
        <Select options={OPTIONS} defaultValue="a" width="fit" />
      </FormField>,
    )
    expect(screen.getByRole('combobox')).toHaveAttribute('data-width', 'fit')
  })

  it('dentro de FormField herda o rótulo', () => {
    render(
      <FormField label="Tipo">
        <Select options={OPTIONS} defaultValue="a" />
      </FormField>,
    )
    expect(screen.getByRole('combobox')).toHaveTextContent('Alfa')
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(<Select options={OPTIONS} aria-label="Letra" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('Checkbox e Switch', () => {
  it('Checkbox alterna ao clicar no rótulo', async () => {
    const onChange = vi.fn()
    render(<Checkbox label="Aceito" onCheckedChange={onChange} />)
    await userEvent.click(screen.getByText('Aceito'))
    expect(onChange).toHaveBeenCalledWith(true, expect.anything())
    expect(screen.getByRole('checkbox', { name: 'Aceito' })).toBeChecked()
  })

  it('Checkbox indeterminado fica mixed', () => {
    render(<Checkbox label="Todos" indeterminate />)
    expect(screen.getByRole('checkbox', { name: 'Todos' })).toHaveAttribute('aria-checked', 'mixed')
  })

  it('Switch alterna por teclado', async () => {
    render(<Switch label="Notificações" />)
    const sw = screen.getByRole('switch', { name: 'Notificações' })
    sw.focus()
    await userEvent.keyboard(' ')
    expect(sw).toBeChecked()
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(
      <div>
        <Checkbox label="Aceito" />
        <Switch label="Notificações" />
      </div>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
