import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'
import { ErrorMessage, ErrorPage, mapApiError } from '@org-neoflip/ui'
import { useState } from 'react'

const meta: Meta<typeof ErrorMessage> = {
  title: 'Feedback/ErrorMessage',
  component: ErrorMessage,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Erro de API ou de tela com o **texto do catálogo de mensagens** (regra 50): o que houve, o que fazer em seguida, botão **Tentar novamente** quando o erro é transitório e o **código de referência** (request_id) visível e copiável para o suporte.

Use sempre com \`mapApiError()\`, que converte a resposta de erro da API (RFC 9457) no texto curado do catálogo — **nunca** \`error.message\` de exceção JavaScript nem texto cru do servidor na tela.

\`\`\`tsx
import { ErrorMessage, mapApiError } from '@org-neoflip/ui'

catch (e) {
  const erro = mapApiError({ status: resposta.status, body: await resposta.clone().json() })
  // erro.kind 'offline' quando o fetch falha sem resposta, 'timeout' no abort por tempo
}
\`\`\`

Acessibilidade: \`role="alert"\` (o leitor de tela anuncia na hora), foco movido para a mensagem ao aparecer, ícone sempre acompanhado de texto — a cor nunca é a única pista (WCAG 2.2 AA).
`,
      },
    },
  },
  argTypes: {
    onRetry: { action: 'retry' },
  },
}
export default meta
type Story = StoryObj<typeof ErrorMessage>

const REQ = '7f3c9a2b4e1d4c8fa6b0d2e9c1f05a37'

function problema(status: number) {
  return mapApiError({
    status,
    body: { status, request_id: REQ },
  })
}

export const Servidor: Story = {
  args: { error: problema(500) },
  parameters: { docs: { description: { story: '5xx: transitório, com "Tentar novamente" e código de referência para o suporte.' } } },
  render: (args) => <ErrorMessage {...args} onRetry={() => {}} />,
}

export const NaoEncontrado: Story = {
  args: {
    error: mapApiError({
      status: 404,
      body: { code: 'resource.not_found', status: 404, detail: 'Não encontramos o relatório que você procurou.', request_id: REQ },
    }),
  },
  parameters: { docs: { description: { story: '404: permanente, sem botão de retry; a ação sugere o caminho.' } } },
}

export const SemPermissao: Story = {
  args: { error: problema(403) },
  parameters: { docs: { description: { story: '403: texto curado do catálogo, sem detalhe técnico do servidor.' } } },
}

export const SessaoExpirada: Story = {
  args: { error: problema(401) },
}

export const Validacao: Story = {
  args: {
    error: mapApiError({
      status: 422,
      body: {
        code: 'validation.invalid_input',
        status: 422,
        detail: 'Revise os campos marcados e envie de novo.',
        request_id: REQ,
        errors: [
          { field: 'cnpj', code: 'field.invalid_format' },
          { field: 'email', code: 'field.required' },
        ],
      },
    }),
  },
  parameters: { docs: { description: { story: '422: os itens listam os **campos**, nunca os valores digitados.' } } },
}

export const LimiteAtingido: Story = {
  args: { error: problema(429) },
  render: (args) => <ErrorMessage {...args} onRetry={() => {}} />,
}

export const Offline: Story = {
  args: { error: mapApiError({ kind: 'offline' }) },
  render: (args) => <ErrorMessage {...args} onRetry={() => {}} />,
  parameters: { docs: { description: { story: 'Falha de rede detectada pelo cliente, sem resposta da API.' } } },
}

export const Timeout: Story = {
  args: { error: mapApiError({ kind: 'timeout' }) },
  render: (args) => <ErrorMessage {...args} onRetry={() => {}} />,
}

export const Conflito: Story = {
  args: { error: problema(409) },
}

export const InteracaoTentarNovamente: Story = {
  name: 'Interação: tentar novamente',
  render: function Render() {
    const [tentativas, setTentativas] = useState(0)
    return (
      <div>
        <ErrorMessage error={problema(503)} onRetry={() => setTentativas((n) => n + 1)} />
        <p data-testid="tentativas">Tentativas: {tentativas}</p>
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const botao = canvas.getByRole('button', { name: 'Tentar novamente' })
    await userEvent.click(botao)
    await expect(canvas.getByTestId('tentativas')).toHaveTextContent('Tentativas: 1')
  },
}

export const InteracaoCopiarReferencia: Story = {
  name: 'Interação: copiar código de referência',
  args: { error: problema(500) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText(REQ)).toBeInTheDocument()
    const clipboard = navigator.clipboard
    const writeText = clipboard?.writeText
    if (clipboard) clipboard.writeText = () => Promise.resolve()
    try {
      const copiar = canvas.getByRole('button', { name: 'Copiar código de referência' })
      await userEvent.click(copiar)
      await expect(await canvas.findByRole('button', { name: 'Código copiado' })).toBeInTheDocument()
    } finally {
      if (clipboard && writeText) clipboard.writeText = writeText
    }
  },
}

export const PaginaInteira: Story = {
  name: 'ErrorPage (página inteira)',
  render: () => (
    <div style={{ height: '28rem' }}>
      <ErrorPage error={problema(500)} onRetry={() => {}}>
        <a href="#">Voltar ao início</a>
      </ErrorPage>
    </div>
  ),
  parameters: { docs: { description: { story: '`ErrorPage` centraliza o erro na área de conteúdo — uso em rota de erro ou falha de carregamento da tela inteira.' } } },
}
