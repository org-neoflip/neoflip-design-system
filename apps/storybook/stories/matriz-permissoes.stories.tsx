import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button, Card, InfoHint, MatrixEditor, matrixKey } from '@org-neoflip/ui'

/**
 * Padrão: cadastro e edição de perfis e permissões em matriz N×N.
 *
 * Quando a permissão é uma RELAÇÃO BINÁRIA entre duas listas de entidades
 * (perfil de origem × perfil de destino, papel × recurso, usuário × filial),
 * a tela de cadastro/edição é o MatrixEditor: linhas e colunas são as entidades
 * e cada cruzamento tem um interruptor. Nunca uma cascata de dropdowns nem uma
 * tabela de texto sem ação direta.
 *
 * Contrato do padrão:
 * - Tabela de verdade (th com scope): leitor de tela anuncia linha e coluna de cada chave.
 * - Toda chave tem nome acessível com a regra de negócio (cellLabel): "Administrador pode
 *   enviar mensagens para Aluno" — o interruptor não tem texto visível, o nome É a regra.
 * - Cabeçalho e primeira coluna fixos (sticky) quando a matriz é grande.
 * - Texto de orientação acima da matriz (o que linhas e colunas representam) e ajuda
 *   contextual no cabeçalho (regra 16). As legendas dos eixos ficam no rowCaption e nos cabeçalhos.
 * - Edição em lote recomendada: as chaves mudam um rascunho local e o rodapé tem Salvar/Cancelar
 *   com a contagem de mudanças pendentes — permissão errada aplicada na hora derruba acesso.
 *   Aplique na hora só quando o erro for trivial de desfazer.
 * - Somente leitura (papel sem permissão de edição): readOnly — as chaves aparecem desabilitadas,
 *   nunca escondidas (o usuário precisa ver a regra mesmo sem poder mudar).
 */

const PERFIS = ['Administrador', 'Aluno', 'Auxiliar', 'Coordenação', 'Fornecedor', 'Pedagógico', 'Professor', 'Responsável', 'Secretaria']
const axis = PERFIS.map((p) => ({ key: p.toLowerCase().replace(/[^\w]+/g, '-'), label: p }))

function inicial(): Record<string, boolean> {
  // Espelha a configuração da captura de referência (admin alcança auxiliar, coordenação, pedagógico, professor e secretaria…)
  const on: [string, string][] = [
    ['administrador', 'auxiliar'], ['administrador', 'coordena-o'], ['administrador', 'pedag-gico'],
    ['administrador', 'professor'], ['administrador', 'secretaria'], ['aluno', 'auxiliar'],
    ['professor', 'auxiliar'], ['professor', 'pedag-gico'], ['professor', 'secretaria'],
  ]
  return Object.fromEntries(on.map(([r, c]) => [matrixKey(r, c), true]))
}

function RegrasConversas() {
  const [value, setValue] = useState(inicial)
  const [salvo, setSalvo] = useState(inicial)
  const pendentes = Object.keys({ ...value, ...salvo }).filter((k) => Boolean(value[k]) !== Boolean(salvo[k])).length
  return (
    <div style={{ display: 'grid', gap: 'var(--nf-s4)', maxWidth: 1060 }}>
      <Card
        title="Regras para criação de conversas"
        action={<InfoHint title="Regras para criação de conversas" sections={[
          { label: 'O que é', text: 'Quem pode iniciar conversa com quem no chat. Linhas são o perfil de origem; colunas, o perfil de destino.' },
          { label: 'Como usar', text: 'Ligue o interruptor no cruzamento para permitir. As mudanças só valem ao Salvar — enquanto isso ficam como rascunho.' },
        ]} />}
      >
        <p style={{ margin: '0 0 var(--nf-s4)', color: 'var(--nf-text2)', font: '400 var(--nf-fs-14)/1.5 var(--nf-font)' }}>
          Utilize as chaves para gerenciar para quais perfis de destino um perfil de origem pode enviar mensagens.
          As linhas representam os perfis de origem, enquanto as colunas representam os perfis de destino.
        </p>
        <MatrixEditor
          rows={axis}
          columns={axis}
          value={value}
          onChange={(r, c, v) => setValue((old) => ({ ...old, [matrixKey(r, c)]: v }))}
          rowCaption="Perfil de origem"
          caption="Regras para criação de conversas: perfil de origem em linhas, perfil de destino em colunas"
          cellLabel={(r, c) => `${r} pode enviar mensagens para ${c}`}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--nf-s3)', marginTop: 'var(--nf-s4)' }}>
          <Button variant="primary" disabled={!pendentes} onClick={() => setSalvo({ ...value })}>Salvar regras</Button>
          <Button variant="ghost" disabled={!pendentes} onClick={() => setValue({ ...salvo })}>Cancelar</Button>
          <span style={{ color: 'var(--nf-text2)', font: '400 var(--nf-fs-12)/1.4 var(--nf-font)' }} aria-live="polite">
            {pendentes ? `${pendentes} mudança(s) pendente(s)` : 'Nenhuma mudança pendente'}
          </span>
        </div>
      </Card>
    </div>
  )
}

const meta = {
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `MatrixEditor: permissão em relação N×N editada em matriz de interruptores (regra 21) — tabela semântica com \`th\`/\`scope\`, edição em lote.

**Use:** somente leitura mostra a matriz sem esconder.

**Não use:** listas de checkboxes soltas para N×N grande.`,
      },
    },
  }, title: 'Padrões/Matriz de permissões' } satisfies Meta
export default meta
type S = StoryObj

/** Cadastro/edição de permissões N×N com edição em lote: reproduz a tela de referência (chat por perfil). */
export const EdicaoEmLote: S = { render: () => <RegrasConversas />, }

/** Matriz pequena só de leitura: papel × recurso, usuário sem permissão de edição vê a regra, sem poder mudar. */
export const SomenteLeitura: S = {
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <MatrixEditor
        rows={[
          { key: 'gestor', label: 'Gestor' },
          { key: 'colaborador', label: 'Colaborador' },
          { key: 'leitor', label: 'Leitor' },
        ]}
        columns={[
          { key: 'ver', label: 'Ver relatórios' },
          { key: 'editar', label: 'Editar lançamentos' },
          { key: 'aprovar', label: 'Aprovar despesas' },
        ]}
        value={{
          [matrixKey('gestor', 'ver')]: true, [matrixKey('gestor', 'editar')]: true, [matrixKey('gestor', 'aprovar')]: true,
          [matrixKey('colaborador', 'ver')]: true, [matrixKey('colaborador', 'editar')]: true,
          [matrixKey('leitor', 'ver')]: true,
        }}
        readOnly
        rowCaption="Papel"
        caption="Permissões por papel no módulo financeiro"
        cellLabel={(r, c) => `${r}: ${c}`}
      />
    </div>
  ),
}
