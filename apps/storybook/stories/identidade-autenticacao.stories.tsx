import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button, Card, FormField, ForbiddenState, ImpersonationBanner, Input, InviteDoneState, Link, OtpInput, PasswordStrength, RecoverySentState, SessionExpiredScreen } from '@org-neoflip/ui'

/**
 * Padrões do ciclo de identidade (regras 28, 33 e 34).
 *
 * - Regra 33: todo estado de autenticação é tela desenhada — 403 explica o que falta e para
 *   quem pedir; sessão expirada oferece voltar sem perder contexto; esqueci a senha tem
 *   resposta neutra (nunca confirma se o e-mail existe); convite é passeio próprio.
 * - Regra 28: senha nova com medidor de força em texto; código de verificação em OtpInput
 *   de dígitos separados (colar preenche tudo, autoComplete one-time-code).
 * - Regra 34: representar outro usuário é faixa persistente no topo com saída sempre à mão.
 */

const meta: Meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Telas de estado de autenticação (regra 33): 403, sessão expirada, convite, esqueci a senha — cada uma com próximo passo claro.

**Não use:** erro cru do backend nessas telas.`,
      },
    },
  }, title: 'Padrões/Identidade e autenticação' }
export default meta

type Story = StoryObj

function TrocaDeSenha() {
  const [pw, setPw] = useState('')
  const [code, setCode] = useState('')
  return (
    <Card title="Defina sua nova senha" style={{ maxWidth: 480 }}>
      <div style={{ display: 'grid', gap: 'var(--nf-s4)' }}>
        <FormField label="Nova senha" required>
          <Input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" />
        </FormField>
        <PasswordStrength password={pw} />
        <FormField label="Código enviado ao seu celular" hint="Digite os 6 dígitos — colar o código funciona.">
          <OtpInput value={code} onChange={setCode} />
        </FormField>
        <div><Button>Confirmar</Button></div>
      </div>
    </Card>
  )
}

export const SenhaECodigo: Story = { render: () => <TrocaDeSenha /> }

export const AcessoNegado: Story = {
  render: () => (
    <ForbiddenState
      onBack={() => alert('voltar')}
      whatNeeded="Esta área é restrita a gestores. Se precisa dela para o seu trabalho, peça ao administrador da sua organização."
    />
  ),
}

export const SessaoExpirada: Story = {
  render: () => (
    <SessionExpiredScreen
      onLogin={() => alert('entrar de novo')}
      reason="Sua sessão ficou inativa por 12 horas. Entre de novo — nada do que você estava vendo foi perdido."
    />
  ),
}

export const RecuperacaoEnviada: Story = {
  render: () => <RecoverySentState email="ana@empresa.com.br" onBack={() => alert('voltar ao login')} />,
}

export const ConvitePronto: Story = {
  render: () => <InviteDoneState orgName="NeoFlip" onEnter={() => alert('entrar')} />,
}

function FormularioLogin() {
  return (
    <Card title="Acesse sua conta" style={{ maxWidth: 420 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--nf-s4)' }}>
        <FormField label="E-mail" required>
          <Input type="email" autoComplete="username" />
        </FormField>
        <FormField label="Senha" required>
          <Input type="password" autoComplete="current-password" />
        </FormField>
        <Link href="/recuperar-senha" variant="nav" className="nf-link-align--end">Esqueci minha senha</Link>
        <Button variant="primary" size="lg">Entrar</Button>
      </div>
    </Card>
  )
}

export const LinksDeAuth: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--nf-s6)', justifyItems: 'start' }}>
      <FormularioLogin />
      <Link href="/" variant="nav" className="nf-link-align--center">Voltar ao login</Link>
      <Link href="/cadastro" variant="nav">Não tem conta? Cadastre-se</Link>
    </div>
  ),
}

function Representacao() {
  const [ativo, setAtivo] = useState(true)
  return (
    <div>
      {ativo ? <ImpersonationBanner target={<>Marcos Silva — <strong>Empresa Exemplo Ltda</strong></>} onEnd={() => setAtivo(false)} /> : null}
      <div style={{ padding: 'var(--nf-s4)', color: 'var(--nf-text2)' }}>
        {ativo
          ? 'A faixa acima fica fixa no topo durante TODA a representação — não some em rolagem nem em navegação. Toda escrita feita aqui é marcada na auditoria como representação.'
          : 'Representação encerrada — numa tela real, você voltaria à sua própria visão com um aviso de confirmação.'}
      </div>
    </div>
  )
}

export const Impersonacao: Story = { render: () => <Representacao /> }
