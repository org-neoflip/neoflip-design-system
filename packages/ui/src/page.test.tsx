import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { EmptyState } from './empty-state'
import { InfoHint } from './info-hint'
import { Kpi } from './kpi'
import { PageHeader } from './page-header'
import { Skeleton, Spinner } from './skeleton'

describe('PageHeader', () => {
  it('título é o h1 e mostra subtítulo, ações e relacionados', () => {
    render(
      <PageHeader title="Clientes" subtitle="Base de clientes" actions={<button type="button">Novo</button>} related={<a href="/x">FlipMine</a>} />,
    )
    expect(screen.getByRole('heading', { level: 1, name: 'Clientes' })).toBeInTheDocument()
    expect(screen.getByText('Base de clientes')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Novo' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'FlipMine' })).toBeInTheDocument()
  })

  it('ajuda abre a explicação ao clicar', async () => {
    render(<PageHeader title="Clientes" help="Lista os clientes ativos." />)
    await userEvent.click(screen.getByRole('button', { name: 'Ajuda: Clientes' }))
    expect(await screen.findByText('Lista os clientes ativos.')).toBeInTheDocument()
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(<PageHeader title="Clientes" subtitle="Base" help="Ajuda" actions={<button type="button">Novo</button>} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('InfoHint', () => {
  it('nome acessível inclui o título', () => {
    render(<InfoHint title="Margem">Explicação</InfoHint>)
    expect(screen.getByRole('button', { name: 'Ajuda: Margem' })).toBeInTheDocument()
  })

  it('explicação estruturada mostra seções rotuladas e nota', async () => {
    const user = userEvent.setup()
    render(
      <InfoHint
        title="Score de Cyber"
        sections={[
          { label: 'O que é', text: 'Nota de 0 a 100 da postura de segurança.' },
          { label: 'O que protege', text: 'Os controles listados estando presentes.' },
          { label: 'Se faltar', text: 'Falhas abrem caminho para invasão.' },
        ]}
        note="A verificação automática confirma presença, não ausência de outras falhas."
      />,
    )
    await user.click(screen.getByRole('button', { name: 'Ajuda: Score de Cyber' }))
    expect(await screen.findByText('O que é')).toBeInTheDocument()
    expect(screen.getByText('Nota de 0 a 100 da postura de segurança.')).toBeInTheDocument()
    expect(screen.getByText('Se faltar')).toBeInTheDocument()
    expect(screen.getByText(/verificação automática confirma presença/)).toBeInTheDocument()
  })

  it('sem violações de acessibilidade no padrão estruturado (axe)', async () => {
    const { container } = render(
      <InfoHint title="Painel" sections={[{ label: 'O que é', text: 'Texto.' }]} />,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('Kpi', () => {
  it('mostra rótulo, valor e apoio', () => {
    render(<Kpi label="Receita" value="R$ 1,2 mi" sub="+8% no mês" />)
    expect(screen.getByText('Receita')).toBeInTheDocument()
    expect(screen.getByText('R$ 1,2 mi')).toBeInTheDocument()
    expect(screen.getByText('+8% no mês')).toBeInTheDocument()
  })

  it('hint vira botão de ajuda com o nome do indicador', () => {
    render(<Kpi label="Receita" value="1" hint="Soma do mês" />)
    expect(screen.getByRole('button', { name: 'Ajuda: Receita' })).toBeInTheDocument()
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(<Kpi label="Receita" value="R$ 1,2 mi" sub="+8%" hint="Soma" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('EmptyState', () => {
  it('mostra título, explicação e ação; o ícone é decorativo', () => {
    render(<EmptyState icon={<svg />} title="Nenhum projeto" description="Cadastre o primeiro." action={<button type="button">Novo projeto</button>} />)
    expect(screen.getByText('Nenhum projeto')).toBeInTheDocument()
    expect(screen.getByText('Cadastre o primeiro.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Novo projeto' })).toBeInTheDocument()
    expect(document.querySelector('.nf-empty__icon')).toHaveAttribute('aria-hidden', 'true')
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(<EmptyState title="Vazio" description="Explicação" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('Skeleton e Spinner', () => {
  it('Skeleton é decorativo (aria-hidden)', () => {
    const { container } = render(<Skeleton shape="rect" />)
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true')
  })

  it('Spinner é um status com nome acessível', () => {
    render(<Spinner />)
    expect(screen.getByRole('status', { name: 'Carregando' })).toBeInTheDocument()
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(
      <div>
        <Skeleton />
        <Spinner />
      </div>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('fundo de página (regra 8 revisada)', () => {
  it('nf-page-bg é chapado: sem degradê, só --nf-bg', async () => {
    const { readFileSync } = await import('node:fs')
    const css = readFileSync('src/utilities.css', 'utf-8')
    const bloco = css.match(/\.nf-page-bg\s*\{[^}]*\}/)?.[0] ?? ''
    expect(bloco).toContain('var(--nf-bg)')
    expect(bloco).not.toContain('gradient')
  })
})
