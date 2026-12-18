import type { Meta, StoryObj } from '@storybook/react-vite'
import { FolderOpen } from 'lucide-react'
import { ActionLink, Button, Card, EmptyState, Kpi, PageHeader, Skeleton, Spinner } from '@org-neoflip/ui'

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `PageHeader: título de página em gradiente azul (regra 8, decisão do João Paulo), eyebrow, ações da página.

**Use:** um \`h1\` por página, sempre no PageHeader.

**Não use:** gradiente em qualquer outro texto; mais de uma ação primária no header.`,
      },
    },
  }, title: 'Página', component: PageHeader, args: { title: 'Clientes' } } satisfies Meta<typeof PageHeader>
export default meta
type S = StoryObj<typeof meta>

export const Cabecalho: S = {
  args: {
    title: 'Clientes & Projetos',
    subtitle: 'Carteira ativa, contratos e responsáveis',
    help: 'Lista os clientes ativos e os projetos de cada um.\nUse o botão Novo cliente para cadastrar.',
    related: <a href="#flipmine">FlipMine</a>,
    actions: (
      <>
        <Button variant="secondary">Exportar CSV</Button>
        <Button variant="primary">Novo cliente</Button>
      </>
    ),
  },
}

export const Indicadores: S = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(calc(var(--nf-s12) * 4), 1fr))', gap: 16 }}>
      <Kpi label="Receita do mês" value="R$ 1,2 mi" sub="+8% sobre o mês anterior" hint="Soma das notas emitidas no mês corrente." />
      <Kpi label="Projetos ativos" value="18" sub="3 precisam de atenção" />
      <Kpi label="Margem" value="31%" sub="Meta: 35%" />
      <Kpi label="Clientes" value="42" />
    </div>
  ),
}

export const Vazio: S = {
  render: () => (
    <Card>
      <EmptyState
        icon={<FolderOpen size={24} />}
        title="Nenhum projeto cadastrado ainda"
        description="Cadastre o primeiro projeto para acompanhar prazo, margem e responsáveis."
        action={<Button variant="primary">Novo projeto</Button>}
      />
    </Card>
  ),
}

export const Carregando: S = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, maxWidth: 420 }} aria-busy="true">
      <Spinner />
      <Skeleton shape="text" width="60%" />
      <Skeleton shape="rect" />
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <Skeleton shape="circle" />
        <Skeleton shape="text" />
      </div>
    </div>
  ),
}

export const AjudaEstruturada: S = {
  name: 'Ajuda em seções (padrão de todas as páginas)',
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 'calc(var(--nf-s12) * 14)' }}>
      <PageHeader
        title="Score de Cyber"
        subtitle="Postura de segurança da organização, verificada continuamente"
        help={[
          { label: 'O que é', text: 'Nota de 0 a 100 calculada sobre as verificações automáticas de segurança: cada controle ok vale 1 ponto, alerta vale meio, falha vale zero.' },
          { label: 'Por que importa', text: 'É o resumo executivo da postura de segurança — uma queda no score indica que um controle regrediu e precisa de ação.' },
          { label: 'Como usar', text: 'Abra cada verificação na lista abaixo para ver o que fazer e a evidência. Controles com falha aparecem primeiro.' },
        ]}
        actions={<Button variant="primary">Executar auditoria</Button>}
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(calc(var(--nf-s12) * 4), 1fr))', gap: 16 }}>
        <Kpi
          label="Score de Cyber"
          value="87"
          sub="4 pontos acima do mês anterior"
          hint={[
            { label: 'O que é', text: 'Média ponderada das verificações: ok vale 1, alerta vale 0,5 e falha vale 0. N/A não entra na conta.' },
            { label: 'O que protege', text: 'Score alto indica que os controles essenciais (senhas, sessões, permissões, criptografia) estão presentes e configurados.' },
            { label: 'Se faltar', text: 'Controles ausentes abrem caminho para roubo de sessão, vazamento entre clientes e escalada de privilégio.' },
          ]}
        />
        <Kpi label="Verificações ok" value="31 de 38" hint="Controles que passaram na última auditoria automática." />
      </div>
      <p style={{ color: 'var(--nf-text2)', fontSize: 'var(--nf-fs-13)', margin: 0 }}>
        Padrão NeoFlip: toda página se explica pelo botão “i” no título, e todo indicador não trivial pelo “i” ao lado do rótulo.
        Use seções com rótulos curtos — O que é / Por que importa / Como usar, ou O que protege / Se faltar em segurança —
        em linguagem de usuário final, sem jargão. Texto livre ainda é aceito para explicações simples de uma linha.
      </p>
    </div>
  ),
}

export const LinkDeAcaoNoPainel: S = {
  name: 'Painel com "Ver detalhes" (regra 42)',
  render: () => (
    <div style={{ maxWidth: 560 }}>
      <Card title="Gasto por provedor" action={<ActionLink href="#detalhes">Ver detalhes</ActionLink>}>
        <p style={{ color: 'var(--nf-text2)', fontSize: 'var(--nf-fs-14)', margin: 0 }}>
          Painel resume o essencial; o detalhe completo fica na tela de Custos. O link azul com seta fica no canto
          superior direito do cabeçalho — nunca botão primário, porque é navegação e não ação.
        </p>
      </Card>
    </div>
  ),
}
