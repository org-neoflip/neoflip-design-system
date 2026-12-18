import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { AttachmentChips, Button, Card, FileUpload, ToastProvider, useToast } from '@org-neoflip/ui'
import type { UploadedFile } from '@org-neoflip/ui'

/**
 * Padrões de reversibilidade (regra 32) e anexos (regra 37).
 *
 * - Regra 32: o reversível executa na hora e oferece Desfazer no próprio aviso — janela de
 *   confirmação é só para o irreversível (regra 22). Restauração de excluído é um clique.
 * - Regra 37: arquivo se escolhe em área de soltar, nunca input cru; o anexo vira chip com
 *   nome, tamanho e remover ANTES de enviar; erro de validação aparece no arquivo.
 */

const meta: Meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Desfazer no próprio aviso e lixeira restaurável (regra 32) + anexos \`FileUpload\`/\`AttachmentChips\` (regra 37).

**Use:** toast com ação Desfazer em vez de confirmação para ações reversíveis.

**Não use:** modal de confirmação para ação reversível — confirmação é só para destrutiva irreversível.`,
      },
    },
  }, title: 'Padrões/Desfazer e anexos' }
export default meta

type Story = StoryObj

function ArquivarComDesfazer() {
  const toast = useToast()
  const [arquivado, setArquivado] = useState(false)
  return (
    <Card title="Pedido de demissão de cliente" style={{ maxWidth: 560 }}>
      <p style={{ color: 'var(--nf-text2)', margin: '0 0 var(--nf-s4)' }}>
        Arquivar é reversível: executa na hora e o aviso oferece Desfazer. Nada de "tem certeza?" no que dá para voltar.
      </p>
      <Button
        variant="secondary"
        onClick={() => {
          setArquivado(true)
          toast.show({
            status: 'ok',
            title: 'Cliente arquivado',
            description: 'Ele sai da visão Ativos e continua acessível em Encerrados.',
            action: { label: 'Desfazer', onClick: () => setArquivado(false) },
          })
        }}
      >
        Arquivar cliente
      </Button>
      <p style={{ margin: 'var(--nf-s3) 0 0', fontSize: 'var(--nf-fs-14)' }}>
        Estado: <strong>{arquivado ? 'arquivado' : 'ativo'}</strong>
      </p>
    </Card>
  )
}

export const DesfazerNoAviso: Story = {
  render: () => (
    <ToastProvider>
      <ArquivarComDesfazer />
    </ToastProvider>
  ),
}

function AnexosDoChamado() {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [erro, setErro] = useState<string>()
  return (
    <Card title="Anexos do chamado" style={{ maxWidth: 620 }}>
      <div style={{ display: 'grid', gap: 'var(--nf-s4)' }}>
        <FileUpload
          label="Arraste arquivos aqui ou escolha no computador — PDF, PNG ou XLSX até 10 MB"
          accept=".pdf,.png,.xlsx"
          maxFiles={5}
          maxSize={10 * 1024 * 1024}
          error={erro}
          onFiles={(novos) => {
            setErro(undefined)
            setFiles((atual) => [...atual, ...novos])
          }}
        />
        {files.length ? (
          <AttachmentChips
            items={files}
            onOpen={(f) => alert(`baixar ${f.name}`)}
            onRemove={(f) => setFiles((atual) => atual.filter((x) => x !== f))}
          />
        ) : (
          <p style={{ margin: 0, color: 'var(--nf-text2)', fontSize: 'var(--nf-fs-14)' }}>
            Nenhum anexo ainda — o arquivo vira chip com nome, tamanho e remover antes de qualquer envio.
          </p>
        )}
      </div>
    </Card>
  )
}

export const UploadComChips: Story = { render: () => <AnexosDoChamado /> }

export const AnexosGravados: Story = {
  render: () => (
    <AttachmentChips
      items={[
        { name: 'contrato-assinado.pdf', size: 482_000, type: 'application/pdf' },
        { name: 'print-do-erro.png', size: 1_240_000, type: 'image/png' },
        { name: 'planilha-de-ativos.xlsx', size: 88_400, type: 'application/vnd.ms-excel' },
      ]}
      onOpen={(f) => alert(`baixar ${f.name}`)}
      onRemove={(f) => alert(`remover ${f.name} — se já estava salvo, confirma pela regra 22`)}
    />
  ),
}
