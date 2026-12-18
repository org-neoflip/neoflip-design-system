import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button, Card, FormField, InfoHint, Input, composeValidators, masks, validators } from '@org-neoflip/ui'

/**
 * Padrão: validação de campos obrigatórios e formatos brasileiros.
 *
 * Todo formulário valida por padrão: campo obrigatório marcado com asterisco e
 * erro em texto com ícone (nunca só cor). Os formatos brasileiros do dia a dia
 * — CEP, CNPJ, e-mail e celular — já vêm prontos no @org-neoflip/ui:
 *
 * - validators.required / email / cep / cnpj / celular / telefone: devolvem a
 *   mensagem de erro ou null. CNPJ confere os dois dígitos verificadores de verdade.
 * - composeValidators(required, validators.cnpj): obrigatório E formato válido.
 *   Campo vazio passa em todos menos em required — assim o opcional não reclama.
 * - masks.cep / cnpj / telefone / celular: formatação progressiva enquanto digita;
 *   a máscara nunca bloqueia nem apaga o que o usuário digitou.
 *
 * Contrato do padrão:
 * - Validar no blur (campo tocado) e de novo no submit; nunca a cada tecla.
 * - Erro aparece no próprio campo, com ícone + texto, e o foco vai para o primeiro erro no submit.
 * - Mensagem em linguagem de usuário final ("CNPJ inválido — confira os 14 dígitos"),
 *   nunca código nem regex.
 * - O front ajuda, o backend é a autoridade: o servidor revalida tudo.
 */

function useCampo(validar: (v: string) => string | null, mascara?: (v: string) => string) {
  const [valor, setValor] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  return {
    valor,
    erro,
    onChange: (v: string) => setValor(mascara ? mascara(v) : v),
    onBlur: () => setErro(validar(valor)),
    validarAgora: () => {
      const e = validar(valor)
      setErro(e)
      return !e
    },
  }
}

function CampoTexto({ label, validar, mascara, hint, obrigatorio }: {
  label: string
  validar: (v: string) => string | null
  mascara?: (v: string) => string
  hint?: string
  obrigatorio?: boolean
}) {
  const c = useCampo(validar, mascara)
  return (
    <FormField label={label} hint={hint} error={c.erro} required={obrigatorio}>
      <Input value={c.valor} onChange={(e) => c.onChange(e.target.value)} onBlur={c.onBlur} required={obrigatorio} />
    </FormField>
  )
}

function CadastroCliente() {
  const [enviado, setEnviado] = useState(false)
  return (
    <div style={{ display: 'grid', gap: 'var(--nf-s4)', maxWidth: 560 }}>
      <Card
        title="Cadastro de cliente"
        action={<InfoHint title="Validação de campos" sections={[
          { label: 'O que é', text: 'Todo campo obrigatório tem asterisco e validação: o erro aparece em texto com ícone ao lado do campo, nunca só em vermelho.' },
          { label: 'Como usar', text: 'CEP, CNPJ, e-mail e celular já vêm prontos no design system — máscara formata enquanto digita e o formato é conferido ao sair do campo e ao salvar.' },
          { label: 'Se faltar', text: 'Sem validação, dado errado entra na base e quebra cobrança, integração e relatório. O servidor sempre revalida — o front só ajuda a acertar de primeira.' },
        ]} />}
      >
        <div style={{ display: 'grid', gap: 'var(--nf-s4)' }}>
          <CampoTexto label="CNPJ" obrigatorio hint="Como no cartão da Receita" validar={composeValidators(validators.required, validators.cnpj)} mascara={masks.cnpj} />
          <CampoTexto label="E-mail financeiro" obrigatorio validar={composeValidators(validators.required, validators.email)} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--nf-s4)' }}>
            <CampoTexto label="CEP" validar={validators.cep} mascara={masks.cep} />
            <CampoTexto label="Celular" obrigatorio validar={composeValidators(validators.required, validators.celular)} mascara={masks.celular} />
          </div>
          <div style={{ display: 'flex', gap: 'var(--nf-s3)', alignItems: 'center' }}>
            <Button variant="primary" onClick={() => setEnviado(true)}>Salvar cliente</Button>
            {enviado ? <span style={{ color: 'var(--nf-text2)', font: '400 var(--nf-fs-12)/1.4 var(--nf-font)' }}>Demonstração — experimente sair de um campo obrigatório vazio ou digitar um CNPJ adulterado.</span> : null}
          </div>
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
        component: `Validação em formulário real (CadastroCliente): validadores e máscaras BR — CEP, CNPJ com dígito, e-mail, celular (regra 23).

**Use:** máscara progressiva durante a digitação; validar no blur e no submit.

**Não use:** validação só no submit — o erro tardio frustra; backend sempre revalida.`,
      },
    },
  },
  title: 'Padrões/Validação de campos',
  component: CadastroCliente,
} satisfies Meta<typeof CadastroCliente>
export default meta

type Story = StoryObj<typeof meta>

/** Formulário completo: obrigatórios com asterisco, máscaras progressivas e validação no blur. */
export const FormularioComValidacao: Story = {}
