import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import {
  Button, Card, Kpi, StatDelta, useCountUp,
} from '@org-neoflip/ui'

const meta: Meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Linguagem visual da identidade: superfícies, raios, sombras, vidro e gradientes de marca.

**Use como:** referência de linguagem visual.

**Não use:** vidro (backdrop-filter) em tabela, formulário, KPI ou gráfico — vidro é só para navegação e camadas flutuantes (regra 5).\n\n**Scrollbars:** o trilho visual da barra de rolagem é invisível em toda a plataforma (janela e containers internos) — a rolagem continua por rodinha, teclado, gesto e arrasto. O conteúdo usa a largura toda e não há pulo lateral quando uma tela passa a ter rolagem. Decisão validada em produto (12/2026).`,
      },
    },
  }, title: 'Identidade/Linguagem visual' }
export default meta
type Story = StoryObj

const box: React.CSSProperties = { display: 'grid', gap: 24, padding: 24, maxWidth: 960 }

function KpiHeroDemo() {
  const n = useCountUp(482500)
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 16 }}>
      <Kpi size="lg" label="Economia capturada no ano" value={n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })} sub={<StatDelta value={12.4} goodWhen="up" period="vs. ano anterior" />} />
      <Kpi label="Recursos ociosos" value="134" sub="12% do inventário" />
      <Kpi label="Conformidade" value="94%" sub="políticas atendidas" />
    </div>
  )
}

export const VisaoGeral: Story = {
  name: 'Tudo junto (valide aqui)',
  render: () => (
    <div style={box}>
      <section>
        <h2 style={{ margin: '0 0 var(--nf-s1)', font: '600 var(--nf-fs-20) var(--nf-font-display)' }}>Linguagem visual — valide aqui nos dois temas</h2>
        <p style={{ margin: 0, color: 'var(--nf-text-muted)', fontSize: 'var(--nf-fs-14)' }}>
          Esta história reúne num só lugar a identidade visual vigente. Troque o tema no seletor acima para validar nos dois.
        </p>
      </section>

      <section className="nf-hero--brand" style={{ borderRadius: 'var(--nf-r-xl)', padding: 24 }}>
        <div style={{ font: '600 var(--nf-fs-11) var(--nf-font)', letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.8 }}>gradient-brand</div>
        <div style={{ font: '600 var(--nf-fs-28) var(--nf-font-display)', marginTop: 4 }}>Momento de marca: login, capa, onboarding</div>
      </section>

      <section className="nf-hero" style={{ padding: 24 }}>
        <div style={{ font: '600 var(--nf-fs-11) var(--nf-font)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--nf-text-muted)' }}>nf-hero + KPI com count-up e número tabular</div>
        <div style={{ marginTop: 12 }}><KpiHeroDemo /></div>
      </section>

      <section>
        <div style={{ font: '600 var(--nf-fs-11) var(--nf-font)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--nf-text-muted)', marginBottom: 8 }}>
          Entrada escalonada (nf-rise) — recarregue a história para ver de novo
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {['FinOps', 'GRC', 'Mineração'].map((t, i) => (
            <div key={t} className="nf-rise" style={{ '--i': i } as React.CSSProperties}>
              <Card title={t}><span style={{ color: 'var(--nf-text-muted)', fontSize: 'var(--nf-fs-14)' }}>Card interativo: passe o mouse — a elevação em hover é da evolução.</span></Card>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div style={{ font: '600 var(--nf-fs-11) var(--nf-font)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--nf-text-muted)', marginBottom: 8 }}>Acento verde-água, brilho e botão primário com gradiente</div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Button variant="primary">Ação principal</Button>
          <Button variant="secondary">Secundária</Button>
          <span className="nf-glow-accent" style={{ display: 'inline-block', width: 40, height: 40, borderRadius: 'var(--nf-r-full)', background: 'var(--nf-accent)' }} />
          <span style={{ color: 'var(--nf-text-muted)', fontSize: 'var(--nf-fs-13)' }}>← glow-accent (assinatura em momentos-chave)</span>
        </div>
      </section>

      <section>
        <div style={{ font: '600 var(--nf-fs-11) var(--nf-font)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--nf-text-muted)', marginBottom: 8 }}>Scrollbars invisíveis</div>
        <p style={{ margin: 0, color: 'var(--nf-text-muted)', fontSize: 'var(--nf-fs-14)', maxWidth: 640 }}>
          O trilho visual da barra de rolagem não aparece em nenhuma superfície da plataforma — nem nesta documentação.
          A rolagem continua por rodinha, teclado, gesto e arrasto. Sem o trilho, o conteúdo usa a largura toda e
          não há pulo lateral quando uma tela passa a ter rolagem.
        </p>
      </section>

      <section className="nf-glass" style={{ borderRadius: 'var(--nf-r-lg)', padding: 16 }}>
        <div style={{ font: '600 var(--nf-fs-11) var(--nf-font)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--nf-text-muted)' }}>nf-glass</div>
        <div style={{ marginTop: 4, fontSize: 'var(--nf-fs-14)' }}>Vidro para header fixo, paleta de comandos e popovers — com blur de verdade sobre o conteúdo.</div>
      </section>
    </div>
  ),
}
