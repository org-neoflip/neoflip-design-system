import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Card, FilterChip, Segmented } from '@org-neoflip/ui'

/**
 * Padrões de alternância de visão (regra 24) e filtro rápido (regra 25).
 *
 * - `Segmented`: duas a quatro visões mutuamente exclusivas do MESMO conteúdo
 *   (Ativos | Encerrados). Não é navegação — aba navega entre contextos, segmentado
 *   filtra o que está embaixo. Selecionado por fundo, nunca por cor de borda (regra 17).
 * - `FilterChip`: filtro de um clique com a contagem visível ("Em atraso 7").
 *   Combinável com busca e ordenação (regra 19); estado que valha compartilhar vai para a URL.
 *   Zero resultado explica qual filtro limpar — nunca tabela vazia muda.
 */

const meta: Meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Seleção e filtros: FilterChip com contagem (regra 25), controle segmentado (24) e filtros de tabela.

**Use:** chip de filtro em formato pílula — é o lugar certo do raio full.

**Não use:** pílula em botões e inputs (controles são r-md, regra 7).`,
      },
    },
  }, title: 'Padrões/Seleção e filtros' }
export default meta

type Story = StoryObj

function VisoesClientes() {
  const [visao, setVisao] = useState('ativos')
  const [filtros, setFiltros] = useState<string[]>([])
  const alterna = (f: string) => setFiltros((atual) => (atual.includes(f) ? atual.filter((x) => x !== f) : [...atual, f]))
  return (
    <Card title="Clientes">
      <div style={{ display: 'grid', gap: 'var(--nf-s4)' }}>
        <div>
          <Segmented
            ariaLabel="Visão de clientes"
            value={visao}
            onChange={setVisao}
            options={[
              { value: 'ativos', label: 'Ativos', count: 42 },
              { value: 'encerrados', label: 'Encerrados', count: 8 },
            ]}
          />
        </div>
        <div style={{ display: 'flex', gap: 'var(--nf-s2)', flexWrap: 'wrap' }}>
          <FilterChip active={filtros.includes('atraso')} onClick={() => alterna('atraso')} count={7} countTone="err">Em atraso</FilterChip>
          <FilterChip active={filtros.includes('risco')} onClick={() => alterna('risco')} count={12}>Em risco</FilterChip>
          <FilterChip active={filtros.includes('enterprise')} onClick={() => alterna('enterprise')} count={5}>Enterprise</FilterChip>
          <FilterChip active={filtros.includes('novos')} onClick={() => alterna('novos')} count={3}>Novos este mês</FilterChip>
        </div>
        <p style={{ margin: 0, color: 'var(--nf-text2)', fontSize: 'var(--nf-fs-14)' }}>
          Visão: <strong>{visao}</strong> · Filtros ativos: <strong>{filtros.length ? filtros.join(', ') : 'nenhum'}</strong> —
          numa tela real, esta barra fica acima da DataTable e o estado vai para a URL.
        </p>
      </div>
    </Card>
  )
}

export const AlternanciaEFiltro: Story = {
  render: () => <VisoesClientes />,
}

export const ChipEstados: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--nf-s2)', flexWrap: 'wrap', alignItems: 'center' }}>
      <FilterChip count={7}>Neutro</FilterChip>
      <FilterChip active count={7}>Selecionado</FilterChip>
      <FilterChip count={3} countTone="err">Com alerta</FilterChip>
      <FilterChip active count={3} countTone="err">Alerta ativo</FilterChip>
      <FilterChip disabled count={0}>Desabilitado</FilterChip>
    </div>
  ),
}
