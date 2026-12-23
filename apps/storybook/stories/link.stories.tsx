import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { GitBranch, Layers, LayoutGrid } from 'lucide-react'
import { Alert, DataTable, Link, Sidebar } from '@org-neoflip/ui'

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Navegação, nunca ação — ação é \`Button\`. Variantes: \`inline\` (texto corrido, sempre sublinhado — não depende só de cor), \`nav\` (menus, listas e cabeçalhos), \`action\` (chamadas tipo "Ver detalhes", com seta), \`external\` (destino fora do produto: nova aba, ícone e aviso para leitor de tela), \`subtle\` (tabelas e listas densas).

**Quando usar link e quando usar botão:** link navega (muda de página, de rota ou abre destino externo — dá para abrir em nova aba, copiar o endereço, voltar com o histórico); botão executa ação (salvar, excluir, enviar, abrir diálogo). Se não há destino, não é link.

**Não faça:** \`href="#"\` ou \`onClick\` sem \`href\` para ações (use \`Button\`); estilo próprio em \`<a>\` fora do design system; link sem sublinhado dentro de texto corrido; remover o outline de foco sem substituto; depender só de cor; usar o \`Link\` padrão dentro da sidebar escura — lá a navegação usa os tokens on-dark próprios (\`nf-sidebar__link\`, contraste 12,58:1 medido).

**Roteadores:** composição estilo Base UI pela prop \`render\` — \`<Link variant="nav" render={<RouterLink to="/x" />}>Menu</Link>\`. O aviso de nova aba do link externo é configurável por \`newTabLabel\`.`,
      },
    },
  },
  title: 'Link',
  component: Link,
  args: { children: 'Documentação', href: '/docs' },
} satisfies Meta<typeof Link>
export default meta
type S = StoryObj<typeof meta>

export const Inline: S = { args: { variant: 'inline' } }
export const Nav: S = { args: { variant: 'nav' } }
export const Action: S = { args: { variant: 'action', children: 'Ver detalhes' } }
export const External: S = { args: { variant: 'external', href: 'https://exemplo.com' } }
export const Subtle: S = { args: { variant: 'subtle' } }
export const Desabilitado: S = { args: { disabled: true } }

export const EmParagrafo: S = {
  name: 'Inline em parágrafo (contexto real)',
  render: () => (
    <p style={{ maxWidth: '34rem', color: 'var(--nf-text)', font: '400 var(--nf-fs-14) / 1.6 var(--nf-font)' }}>
      A aderência dos produtos ao catálogo é verificada em cada sincronização. Leia a{' '}
      <Link href="/plataforma/stacks" variant="inline">matriz de conformidade por domínio</Link> para
      entender o que está conforme, o que tem exceção aprovada e o que ainda precisa migrar antes do
      fim do ciclo.
    </p>
  ),
}

export const EmTabela: S = {
  name: 'Subtle em tabela densa',
  render: () => (
    <DataTable
      caption="Aderência por produto"
      rowKey={(r) => r.produto}
      columns={[
        { key: 'produto', header: 'Produto', cell: (r) => <Link href="/x" variant="subtle">{r.produto}</Link> },
        { key: 'status', header: 'Situação' },
      ]}
      rows={[
        { produto: 'FlipOps', status: 'Conforme' },
        { produto: 'FlipGuard', status: 'A migrar' },
        { produto: 'NeoFlip ONE', status: 'Exceção' },
      ]}
    />
  ),
}

export const EmBanner: S = {
  name: 'Inline dentro de banner',
  render: () => (
    <Alert status="info">
      O catálogo de indicadores mudou. <Link href="/docs" variant="inline">Veja o que muda na verificação</Link> antes de sincronizar.
    </Alert>
  ),
}

export const EmCardClicavel: S = {
  name: 'Dentro de card clicável (sem conflito de hover)',
  render: () => (
    <div
      style={{
        maxWidth: '22rem',
        padding: 'var(--nf-s4)',
        border: '1px solid var(--nf-border)',
        borderRadius: 'var(--nf-r-md)',
        background: 'var(--nf-surface)',
      }}
    >
      <strong style={{ color: 'var(--nf-text)' }}>D3 — Dados</strong>
      <p style={{ color: 'var(--nf-text2)', font: '400 var(--nf-fs-13) / 1.5 var(--nf-font)' }}>
        Card com área clicável própria: o link mantém sublinhado e foco visíveis mesmo com o hover do card.
      </p>
      <Link href="/d3" variant="action">Ver detalhes</Link>
    </div>
  ),
}

export const EmMenuLateralEscuro: S = {
  name: 'Menu lateral escuro — use os tokens da sidebar',
  render: () => (
    <div style={{ height: '20rem', display: 'flex' }}>
      <Sidebar
        collapsed={false}
        onCollapsedChange={() => {}}
        labels={{ nav: 'Navegação principal', collapse: 'Recolher menu', expand: 'Expandir menu' }}
        groups={[
          {
            key: 'g1',
            label: 'Plataforma',
            items: [
              { key: 'dash', label: 'Visão geral', href: '/', icon: <LayoutGrid size={16} aria-hidden="true" /> },
              { key: 'stacks', label: 'Stacks e decisões', href: '/stacks', icon: <Layers size={16} aria-hidden="true" />, active: true },
              { key: 'esteira', label: 'Esteira de mudanças', href: '/esteira', icon: <GitBranch size={16} aria-hidden="true" /> },
            ],
          },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'O azul `--nf-link` mede 3,00:1 sobre a sidebar escura no tema claro — abaixo do mínimo. Por isso a navegação da sidebar usa os tokens on-dark próprios (`sidebar-text` 12,58:1). O `Link` padrão **não** entra nesse contexto.',
      },
    },
  },
}

export const ComRoteador: S = {
  name: 'Composição com roteador (render)',
  render: () => (
    // Simula o Link do react-router: um elemento próprio que recebe a composição.
    <Link
      variant="nav"
      render={<a href="/rota-interna" data-router="react-router" aria-label={undefined} />}
    >
      Rota interna do produto
    </Link>
  ),
}

export const InteracaoTeclado: S = {
  name: 'Interação: Tab alcança e Enter ativa',
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--nf-s3)', justifyItems: 'start' }}>
      <Link href="#primeiro" variant="inline">Primeiro link</Link>
      <Link href="#segundo" variant="action">Segundo link</Link>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: 'Primeiro link' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: 'Segundo link' })).toHaveFocus()
    // Enter dispara a ativação nativa da âncora; o listener cancela a navegação
    // para não derrubar a sessão do browser de teste, mas registra que o click ocorreu.
    const segundo = canvas.getByRole('link', { name: 'Segundo link' })
    let ativacoes = 0
    segundo.addEventListener('click', (e) => { e.preventDefault(); ativacoes += 1 })
    await userEvent.keyboard('{Enter}')
    await expect(ativacoes).toBe(1)
  },
}

export const InteracaoNomeExterno: S = {
  name: 'Interação: nome acessível do link externo',
  args: { variant: 'external', href: 'https://exemplo.com', children: 'Ajuda do produto' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const a = canvas.getByRole('link', { name: 'Ajuda do produto (abre em nova aba)' })
    await expect(a).toHaveAttribute('target', '_blank')
    await expect(a).toHaveAttribute('rel', expect.stringContaining('noopener'))
  },
}
