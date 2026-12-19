import { vi } from "vitest"
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { readFileSync } from 'node:fs'
import { ActionLink } from './action-link'
import { HelpCenter } from './help-center'
import { Card } from './card'
import { Dialog } from './dialog'

const css = (f: string) => readFileSync(`src/${f}`, 'utf-8')
const bloco = (fonte: string, seletor: string) => fonte.match(new RegExp(seletor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\{[^}]*\\}'))?.[0] ?? ''

describe('hero banner chapado (ajuste 1)', () => {
  it('sem degrade nem glow: so --nf-hero-bg', () => {
    const c = css('hero-banner.css')
    const b = bloco(c, '.nf-hero-banner')
    expect(b).toContain('var(--nf-hero-bg)')
    expect(b).not.toContain('gradient')
    expect(c).not.toContain('__glow')
  })
})

describe('kpi e cartoes sem lavagem colorida (ajuste 2)', () => {
  it('kpi chapado, banda unica em --nf-primary, sem overrides de tom nem hero', () => {
    const c = css('kpi.css')
    const b = bloco(c, '.nf-kpi')
    expect(b).not.toContain('gradient')
    expect(c).not.toContain('data-tone')
    expect(c).not.toContain('data-hero')
    expect(c).toContain('--nf-primary')
  })
  it('banda do cartao em cor unica', () => {
    const c = css('card.css')
    const b = bloco(c, '.nf-card__band')
    expect(b).toContain('var(--nf-primary)')
    expect(b).not.toContain('gradient')
  })
  it('cartao selecionado: marcado por fundo, nunca por cor de borda (regra 17)', () => {
    render(<Card title="T" selected>corpo</Card>)
    expect(document.querySelector('.nf-card[data-selected]')).toBeInTheDocument()
    const c = bloco(css('card.css'), '.nf-card[data-selected]')
    expect(c).toContain('background')
    expect(c).not.toContain('border-color: var(--nf-primary')
  })
})

describe('ActionLink "Ver detalhes" (ajuste 3)', () => {
  it('link com seta e nome acessivel', () => {
    render(<ActionLink href="/detalhe">Ver detalhes</ActionLink>)
    const a = screen.getByRole('link', { name: 'Ver detalhes' })
    expect(a).toHaveAttribute('href', '/detalhe')
    expect(a.querySelector('svg')).toBeInTheDocument()
  })
})

describe('HelpCenter "Ajuda e tour" (ajuste 4)', () => {
  it('abre o guia com topicos e rever passeio chama o produto', async () => {
    const user = userEvent.setup()
    const onTour = vi.fn()
    render(<HelpCenter topics={[{ title: 'Como ler custos', body: 'Texto de ajuda.' }]} onRestartTour={onTour} />)
    await user.click(screen.getByRole('button', { name: 'Ajuda e tour' }))
    expect(await screen.findByText('Como ler custos')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /rever passeio/i }))
    expect(onTour).toHaveBeenCalledTimes(1)
  })
})

describe('InfoHint estruturado (ajuste 5)', () => {
  it('micro-rotulos de secao em azul primario', () => {
    expect(bloco(css('info-hint.css'), '.nf-hint__section-label')).toContain('var(--nf-primary-text)')
  })
})

describe('formularios CRUD (ajuste 6)', () => {
  it('dialog variante form: painel limpo com filete de marca, cabeçalho claro e rodapé tingido', () => {
    const c = css('dialog.css')
    expect(c).toContain("[data-variant='form']")
    expect(c).toContain('var(--nf-gradient-action)')
    expect(bloco(c, ".nf-dialog[data-variant='form'] .nf-dialog__head")).toContain('border-bottom')
    expect(bloco(c, ".nf-dialog[data-variant='form'] .nf-dialog__foot")).toContain('var(--nf-surface2)')
    expect(c).not.toContain('var(--nf-hero-bg)')
  })
  it('grade de formulario em 2 colunas com variante full', () => {
    const c = bloco(css('utilities.css'), '.nf-form-grid')
    expect(c).toContain('repeat(2')
    expect(css('utilities.css')).toContain('.nf-form-grid__full')
  })
  it('dialog aceita variant form', () => {
    render(<Dialog open title="Novo registro" variant="form">corpo</Dialog>)
    expect(document.querySelector(".nf-dialog[data-variant='form']")).toBeInTheDocument()
  })
})

describe('shell de rolagem (regra 47)', () => {
  it('sidebar e sticky no topo com altura de viewport', () => {
    const b = bloco(css('sidebar.css'), '.nf-sidebar')
    expect(b).toContain('position: sticky')
    expect(b).toContain('top: 0')
    expect(b).toContain('100vh')
  })

  it('o proprio elemento sticky nunca tem overflow — a rolagem interna fica na nav', () => {
    const b = bloco(css('sidebar.css'), '.nf-sidebar')
    expect(b).not.toContain('overflow')
    expect(css('sidebar.css')).toMatch(/\.nf-sidebar__nav\s*\{[^}]*overflow-y: auto/)
  })
})
