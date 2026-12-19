import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button, Combobox, DateRangePicker, Dialog, FormField, FormSection, Input, Select, TagInput, type DateRange } from '@org-neoflip/ui'

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Combobox, slider, OTP, força de senha e campos avançados de formulário.

**Use:** Combobox quando a lista passa de ~7 opções ou precisa de busca.

**Não use:** Select nativo para lista longa; campo de senha sem medidor de força em cadastro.`,
      },
    },
  }, title: 'Formulários/Avançados' } satisfies Meta
export default meta
type S = StoryObj

const PROJETOS = Array.from({ length: 40 }, (_, i) => ({ value: `p${i}`, label: `Projeto ${String(i + 1).padStart(2, '0')}`, hint: i % 3 === 0 ? 'em andamento' : undefined }))

export const Avancados: S = {
  render: () => {
    const [tags, setTags] = useState<string[]>(['finops', 'azure'])
    const [proj, setProj] = useState<string | null>('p3')
    const [range, setRange] = useState<DateRange>({ start: '2026-11-16', end: '2026-12-16' })
    return (
      <div style={{ display: 'grid', gap: 'var(--nf-s5)', maxWidth: '28rem' }}>
        <TagInput label="Etiquetas" tags={tags} onChange={setTags} placeholder="Digite e pressione Enter" hint="Enter ou vírgula adiciona; Backspace remove a última." />
        <Combobox label="Projeto" options={PROJETOS} value={proj} onChange={setProj} />
        <DateRangePicker label="Período" value={range} onChange={setRange} />
      </div>
    )
  },
}

export const DialogoDeFormulario: S = {
  name: 'Cadastro em diálogo com grade (regra 44)',
  render: function Demo() {
    const [open, setOpen] = useState(false)
    return (
      <div>
        <Button variant="primary" onClick={() => setOpen(true)}>Nova empresa</Button>
        <Dialog
          open={open}
          onOpenChange={setOpen}
          title="Cadastrar empresa"
          variant="form"
          size="lg"
          description="Preencha os dados da empresa."
          requiredNote
          footer={
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
              <Button variant="primary" onClick={() => setOpen(false)}>Salvar</Button>
            </>
          }
        >
          <FormSection title="Identificação" columns={2}>
            <FormField label="Nome" required><Input placeholder="Ex.: Unidade Sul" /></FormField>
            <FormField label="Código" required hint="Usado em relatórios e rateio"><Input placeholder="ex.: sul" /></FormField>
          </FormSection>
          <FormSection title="Responsabilidade" columns={2}>
            <FormField label="Responsável"><Input placeholder="Nome do gestor" /></FormField>
            <FormField label="Centro de custo"><Select options={[{ value: 'cc1', label: 'CC-100 · Operações' }, { value: 'cc2', label: 'CC-200 · TI' }]} /></FormField>
          </FormSection>
          <FormSection title="Complemento">
            <FormField label="Observações"><Input placeholder="Contexto da empresa para o rateio" /></FormField>
          </FormSection>
        </Dialog>
      </div>
    )
  },
}

export const DialogoDeGestao: S = {
  name: 'Diálogo xl de gestão (tabela + formulário)',
  render: function Demo() {
    const [open, setOpen] = useState(false)
    return (
      <div>
        <Button variant="primary" onClick={() => setOpen(true)}>Gestão financeira…</Button>
        <Dialog open={open} onOpenChange={setOpen} title="Gestão financeira — Empresa Alpha" size="xl">
          <p style={{ margin: 0, color: 'var(--nf-text2)', fontSize: 'var(--nf-fs-13)' }}>
            O tamanho <code>xl</code> (largura ampliada, vinte passos de <code>--nf-s12</code>) é o formato dos modais de gestão: tabela de linhas financeiras em cima,
            formulário de nova linha em grade embaixo — tudo visível sem rolagem interna.
          </p>
          <div className="nf-form-grid" style={{ marginTop: 'var(--nf-s3)' }}>
            <FormField label="Competência" required><Input placeholder="Jan/2027" /></FormField>
            <FormField label="Valor (R$)" required><Input placeholder="1.234,56" /></FormField>
            <FormField label="Vencimento"><Input type="date" /></FormField>
          </div>
        </Dialog>
      </div>
    )
  },
}
