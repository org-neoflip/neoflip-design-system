import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Alert, Button, Card, Dialog, FormField, Input, Tab, Tabs, TabsList, ToastProvider, Tooltip, useToast } from '@org-neoflip/ui'

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Alert e Toast: feedback inline persistente (Alert) e notificação transitória (Toast, com ação e desfazer).

**Use:** Alert para contexto que não some; Toast para confirmação de ação concluída.

**Não use:** Toast para erro importante — some rápido demais; empilhar mais de um alerta por bloco.`,
      },
    },
  }, title: 'Feedback', component: Alert, args: { children: 'Mensagem' } } satisfies Meta<typeof Alert>
export default meta
type S = StoryObj<typeof meta>

export const AvisoInfo: S = { args: { status: 'info', title: 'Sincronização agendada', children: 'A próxima execução é às 08:00.' } }
export const AvisoSucesso: S = { args: { status: 'ok', children: 'Cliente salvo.' } }
export const AvisoAtencao: S = { args: { status: 'warn', title: 'Revise antes de continuar', children: 'Três ativos estão sem responsável.' } }
export const AvisoErro: S = { args: { status: 'err', title: 'Não foi possível salvar', children: 'Verifique sua conexão e tente de novo.', onDismiss: () => {} } }

export const AlertaNoFluxoDaPagina: S = {
  name: 'Alerta no fluxo da página',
  render: () => (
    <div>
      <Tabs defaultValue="geral">
        <TabsList aria-label="Seções de exemplo">
          <Tab value="geral">Visão geral</Tab>
          <Tab value="detalhe">Detalhe</Tab>
        </TabsList>
      </Tabs>
      <Alert status="ok">36 execuções em 30 dias, dentro do custo estimado.</Alert>
      <Card title="Indicadores">O aviso fica separado das abas e do próximo bloco pelo ritmo vertical do design system.</Card>
    </div>
  ),
}

export const DicaDeFerramenta: S = {
  render: () => (
    <div style={{ padding: 48 }}>
      <Tooltip content="Exporta a lista atual em CSV">
        <Button variant="secondary">Exportar</Button>
      </Tooltip>
    </div>
  ),
}

export const Janela: S = {
  render: () => {
    const [open, setOpen] = useState(true)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Novo ativo</Button>
        <Dialog
          open={open}
          onOpenChange={setOpen}
          title="Novo ativo"
          description="Cadastre manualmente um ativo do catálogo."
          footer={
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
              <Button variant="primary" onClick={() => setOpen(false)}>Salvar</Button>
            </>
          }
        >
          <FormField label="Nome" required>
            <Input />
          </FormField>
        </Dialog>
      </>
    )
  },
}

function ToastButtons() {
  const toast = useToast()
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button variant="secondary" onClick={() => toast.show({ status: 'ok', title: 'Salvo', description: 'Cliente atualizado.' })}>Sucesso</Button>
      <Button variant="secondary" onClick={() => toast.show({ status: 'warn', title: 'Atenção', description: 'Três ativos sem responsável.' })}>Atenção</Button>
      <Button variant="secondary" onClick={() => toast.show({ status: 'err', title: 'Falhou', description: 'Tente de novo.' })}>Erro (fica até fechar)</Button>
    </div>
  )
}
export const Mensagens: S = {
  render: () => (
    <ToastProvider>
      <ToastButtons />
    </ToastProvider>
  ),
}
