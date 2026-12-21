import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Rocket, Search, SlidersHorizontal, LayoutGrid } from 'lucide-react'
import { Button, FormField, HeroBanner, Input, LoginFooter, LoginScreen, WelcomeDialog } from '@org-neoflip/ui'
import { Sparkline } from '@org-neoflip/charts'

const meta: Meta = {
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `Momentos de marca do wireframe: boas-vindas, hub de workspaces e busca global (Ctrl K).

**Use como:** referência de momentos de alto polimento.

**Não use:** gradiente de marca em texto corrido ou tabela — gradiente azul é para título de página (regra 8).`,
      },
    },
  }, title: 'Momentos de marca (wireframe)' }
export default meta
type Story = StoryObj

export const Login: Story = {
  name: 'Tela de login (LoginScreen)',
  render: () => (
    <LoginScreen
      logo={<span style={{ font: '800 var(--nf-fs-20) var(--nf-font-display)', color: 'var(--nf-on-dark)' }}>NeoFlip◆</span>}
      headline="Todo o ecossistema NeoFlip no"
      headlineAccent="NeoFlip ONE."
      sub="FlipOps, FlipGuard, FlipMine e NeoFlip Intelligence como workspaces dentro de uma plataforma única — com licenças, auditoria e acessos sob controle."
      bullets={['SSO unificado', 'Licenças transparentes', 'LGPD by design']}
      showcase={
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', font: '600 var(--nf-fs-12) var(--nf-font)', color: 'var(--nf-on-dark-muted)' }}>
            <span>Economia potencial · FlipOps</span>
            <span style={{ color: 'var(--nf-accent)' }}>▲ 12,4%</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 8 }}>
            <b style={{ font: '800 var(--nf-fs-28) var(--nf-font-display)', color: 'var(--nf-on-dark)' }}>R$ 41,9 mil</b>
            <Sparkline data={[3, 5, 4, 7, 6, 9, 8, 12]} label="Tendência de economia" />
          </div>
        </div>
      }
    >
      <div>
        <h1 style={{ margin: 0, font: '800 var(--nf-fs-28) var(--nf-font-display)' }}>Bem-vindo de volta</h1>
        <p style={{ margin: 'var(--nf-s2) 0 0', color: 'var(--nf-text-muted)', fontSize: 'var(--nf-fs-14)' }}>
          Você entrará em <b style={{ color: 'var(--nf-text)' }}>Empresa Alpha — Produção</b>, sua organização padrão.
        </p>
      </div>
      <FormField label="E-mail" required><Input type="email" defaultValue="ana@empresa-alpha.com" /></FormField>
      <FormField label="Senha" required><Input type="password" defaultValue="demo1234" /></FormField>
      <Button variant="primary" size="lg" style={{ width: '100%' }}>Entrar</Button>
      <button type="button" style={{ border: 0, background: 'none', cursor: 'pointer', color: 'var(--nf-text-muted)', font: '500 var(--nf-fs-12) var(--nf-font)' }}>Esqueci minha senha</button>
      <button type="button" style={{ border: 0, background: 'none', cursor: 'pointer', color: 'var(--nf-primary-text)', font: '600 var(--nf-fs-13) var(--nf-font)' }}>Entrar com SSO corporativo</button>
      <p style={{ margin: 0, textAlign: 'center', color: 'var(--nf-text-muted)', font: '400 var(--nf-fs-12) / 1.5 var(--nf-font)' }}>
        Troque de organização a qualquer momento pelo topo da plataforma.
      </p>
    </LoginScreen>
  ),
}

export const LoginComRodape: Story = {
  name: 'Tela de login com rodapé (LoginFooter)',
  parameters: {
    docs: {
      description: {
        story: `Rodapé padrão do cartão: prop \`footer\` do \`LoginScreen\` recebe \`<LoginFooter mark={…}>texto legal</LoginFooter>\` — o produto não escreve CSS de rodapé.

**Logo do produto:** a altura é fixa pelo DS (\`calc(--nf-s12 * 4)\`) aplicada a \`img\`/\`svg\` dentro de \`logo\` — envie o arquivo **sem declarar altura/largura**. Se o logo não funcionar como lockup horizontal nessa altura, entregue um SVG com \`viewBox\` correto em vez de forçar tamanho.`,
      },
    },
  },
  render: () => (
    <LoginScreen
      logo={<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'%3E%3Crect width='96' height='96' rx='20' fill='%231D4ED8'/%3E%3Ctext x='48' y='62' font-size='44' text-anchor='middle' fill='white' font-family='sans-serif' font-weight='800'%3ENF%3C/text%3E%3C/svg%3E" alt="Produto Demo" />}
      headline="Todo o ecossistema NeoFlip no"
      headlineAccent="NeoFlip ONE."
      sub="Workspaces de produto com acesso sob controle."
      bullets={['SSO unificado', 'LGPD by design']}
      footer={
        <LoginFooter
          mark={<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'%3E%3Crect width='96' height='96' rx='20' fill='%230F172A'/%3E%3Ctext x='48' y='62' font-size='44' text-anchor='middle' fill='white' font-family='sans-serif' font-weight='800'%3ENF%3C/text%3E%3C/svg%3E" alt="NeoFlip" />}
        >
          Produto Demo é um produto NeoFlip.<br />© {new Date().getFullYear()} NeoFlip. Todos os direitos reservados.
        </LoginFooter>
      }
    >
      <div>
        <h1 style={{ margin: 0, font: '800 var(--nf-fs-28) var(--nf-font-display)' }}>Bem-vindo de volta</h1>
        <p style={{ margin: 'var(--nf-s2) 0 0', color: 'var(--nf-text-muted)', fontSize: 'var(--nf-fs-14)' }}>Acesse o painel do produto.</p>
      </div>
      <FormField label="E-mail" required><Input type="email" defaultValue="ana@empresa.com" /></FormField>
      <FormField label="Senha" required><Input type="password" defaultValue="demo1234" /></FormField>
      <Button variant="primary" size="lg" style={{ width: '100%' }}>Entrar</Button>
      <button type="button" style={{ border: 0, background: 'none', cursor: 'pointer', color: 'var(--nf-primary-text)', font: '600 var(--nf-fs-13) var(--nf-font)' }}>Entrar com SSO corporativo</button>
    </LoginScreen>
  ),
}

export const BoasVindas: Story = {
  name: 'Passeio de boas-vindas (WelcomeDialog)',
  render: function Demo() {
    const [open, setOpen] = useState(true)
    return (
      <div style={{ padding: 24 }}>
        <Button onClick={() => setOpen(true)}>Reabrir o passeio</Button>
        <WelcomeDialog
          open={open}
          onClose={() => setOpen(false)}
          steps={[
            { icon: <Rocket aria-hidden="true" />, title: 'Bem-vinda ao NeoFlip ONE', body: 'Seus produtos, licenças e acessos em um só lugar. Vamos fazer um passeio de 30 segundos.' },
            { icon: <LayoutGrid aria-hidden="true" />, title: 'Hub e workspaces', body: 'No Hub você abre cada produto licenciado como um workspace — sem novo login.' },
            { icon: <Search aria-hidden="true" />, title: 'Busca em tudo: Ctrl K', body: 'Pule para qualquer tela, produto, pessoa ou ação digitando. Funciona de qualquer lugar.' },
            { icon: <SlidersHorizontal aria-hidden="true" />, title: 'Troque de organização', body: 'Use o seletor no topo e monte a sua própria visão nos workspaces.' },
          ]}
        />
      </div>
    )
  },
}

export const FaixaDeBoasVindas: Story = {
  name: 'HeroBanner (página inicial)',
  render: function Demo() {
    const [q, setQ] = useState('')
    const [cat, setCat] = useState('Todos')
    return (
      <div style={{ padding: 24, maxWidth: 1100 }}>
        <HeroBanner
          title="Bem-vinda ao NeoFlip ONE, Ana 👋"
          sub={<>Conta <b>2 de 3 produtos ativos</b> · próxima renovação em <b>Dez/2026</b></>}
          action={<Button variant="secondary">Ver Licenças & Consumo →</Button>}
          search={{ value: q, onChange: setQ, placeholder: 'Buscar no marketplace… (riscos, inventário, custos)' }}
          pills={['Todos', 'Licenciados', 'Marketplace'].map((c) => ({ key: c, label: c, active: cat === c, onSelect: () => setCat(c) }))}
        />
      </div>
    )
  },
}
