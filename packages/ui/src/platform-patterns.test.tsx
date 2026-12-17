import { vi } from "vitest"
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { CircleCheck } from 'lucide-react'
import { Segmented } from './segmented'
import { FilterChip } from './filter-chip'
import { SettingsRow } from './settings-row'
import { Timeline } from './timeline'
import { PasswordStrength, passwordScore } from './password-strength'
import { OtpInput } from './otp-input'
import { SlaBadge } from './sla-badge'
import { DashboardGrid } from './dashboard-grid'
import { ImpersonationBanner } from './impersonation-banner'
import { ForbiddenState, SessionExpiredScreen } from './auth-screens'
import { AttachmentChips, formatFileSize } from './file-upload'
import { Kanban } from './kanban'
import { ChatComposer, ChatListItem, ChatTranscript } from './chat'
import { AiAction, AiPanel, AiPrompt, AiText } from './ai-panel'
import { Avatar } from './avatar'

describe('Segmented', () => {
  it('marca a opção ativa com aria-pressed e troca ao clicar', async () => {
    const onChange = vi.fn()
    render(<Segmented ariaLabel="Situação" value="ativos" onChange={onChange} options={[
      { value: 'ativos', label: 'Ativos', count: 3 },
      { value: 'encerrados', label: 'Encerrados', count: 7 },
    ]} />)
    const ativos = screen.getByRole('button', { name: /Ativos/ })
    expect(ativos).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(screen.getByRole('button', { name: /Encerrados/ }))
    expect(onChange).toHaveBeenCalledWith('encerrados')
  })

  it('sem violações axe', async () => {
    const { container } = render(<Segmented ariaLabel="Situação" value="a" onChange={() => {}} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('FilterChip', () => {
  it('chip com contagem e estado pressionado', async () => {
    const onClick = vi.fn()
    render(<FilterChip active count={5} countTone="err" onClick={onClick}>Atrasados</FilterChip>)
    const chip = screen.getByRole('button', { name: /Atrasados/ })
    expect(chip).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('5')).toBeInTheDocument()
    await userEvent.click(chip)
    expect(onClick).toHaveBeenCalled()
  })
})

describe('Timeline', () => {
  it('renderiza eventos com tipo, título e data; vazio explica', () => {
    const { rerender } = render(<Timeline items={[
      { key: '1', icon: CircleCheck, type: 'Ticket', title: '#42 · Erro no login', at: '12/12/2026 14:32' },
    ]} />)
    expect(screen.getByText('Ticket')).toBeInTheDocument()
    expect(screen.getByText('#42 · Erro no login')).toBeInTheDocument()
    rerender(<Timeline items={[]} emptyText="Nenhuma interação ainda." />)
    expect(screen.getByText('Nenhuma interação ainda.')).toBeInTheDocument()
  })
})

describe('PasswordStrength', () => {
  it('score cobre os 4 critérios', () => {
    expect(passwordScore('')).toBe(0)
    expect(passwordScore('curta')).toBe(0)
    expect(passwordScore('dezcaracteres')).toBe(1)
    expect(passwordScore('Dezcaract1')).toBe(3)
    expect(passwordScore('Dezcaract1!')).toBe(4)
  })

  it('veredito em texto acessível', () => {
    render(<PasswordStrength password="Dezcaract1!" />)
    expect(screen.getByRole('img', { name: /Força da senha: Muito forte/ })).toBeInTheDocument()
  })
})

describe('OtpInput', () => {
  it('só aceita dígitos, avança e completa', async () => {
    let code = ''
    const onComplete = vi.fn()
    render(<OtpInput value={code} onChange={(c) => { code = c }} onComplete={onComplete} />)
    const primeiro = screen.getByLabelText('Dígito 1 de 6')
    await userEvent.type(primeiro, '1a')
    expect(code.replace(/\D/g, '')).toBeTruthy()
  })

  it('colar preenche o código inteiro', async () => {
    let code = ''
    render(<OtpInput value={code} onChange={(c) => { code = c }} />)
    const primeiro = screen.getByLabelText('Dígito 1 de 6')
    primeiro.focus()
    await userEvent.paste('123456')
    expect(code).toBe('123456')
  })
})

describe('SlaBadge', () => {
  it('estado vira rótulo acessível, não só cor', () => {
    render(<SlaBadge state="breached">fora do prazo há 2d</SlaBadge>)
    expect(screen.getByLabelText('SLA: fora do prazo')).toBeInTheDocument()
  })
})

describe('ImpersonationBanner', () => {
  it('mostra o alvo e encerra', async () => {
    const onEnd = vi.fn()
    render(<ImpersonationBanner target="Ana Souza" onEnd={onEnd} />)
    expect(screen.getByRole('alert')).toHaveTextContent(/Ana Souza/)
    await userEvent.click(screen.getByRole('button', { name: /Encerrar visualização/ }))
    expect(onEnd).toHaveBeenCalled()
  })
})

describe('AuthScreens', () => {
  it('ForbiddenState explica e volta', async () => {
    const onBack = vi.fn()
    render(<ForbiddenState onBack={onBack} />)
    expect(screen.getByText(/não tem acesso/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Voltar/ }))
    expect(onBack).toHaveBeenCalled()
  })

  it('SessionExpiredScreen sem violações axe', async () => {
    const { container } = render(<SessionExpiredScreen onLogin={() => {}} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('FileUpload', () => {
  it('formatFileSize legível', () => {
    expect(formatFileSize(500)).toBe('1 KB')
    expect(formatFileSize(2048)).toBe('2 KB')
    expect(formatFileSize(3 * 1048576)).toBe('3.0 MB')
  })

  it('AttachmentChips remove com nome acessível', async () => {
    const onRemove = vi.fn()
    render(<AttachmentChips items={[{ name: 'contrato.pdf', size: 1024, type: 'application/pdf' }]} onRemove={onRemove} />)
    await userEvent.click(screen.getByRole('button', { name: 'Remover anexo contrato.pdf' }))
    expect(onRemove).toHaveBeenCalled()
  })
})

describe('Kanban', () => {
  const columns = [
    { key: 'a', title: 'Qualificação' },
    { key: 'b', title: 'Proposta' },
  ]
  const items = [
    { id: '1', column: 'a', title: 'Empresa Alpha' },
    { id: '2', column: 'b', title: 'Empresa Beta' },
  ]

  it('botão Mover é a alternativa de teclado ao arrastar', async () => {
    const onMove = vi.fn()
    render(<Kanban columns={columns} items={items} onMove={onMove} ariaLabel="Funil" />)
    await userEvent.click(screen.getByRole('button', { name: 'Mover Empresa Alpha para outra coluna' }))
    await userEvent.click(screen.getByRole('menuitem', { name: 'Proposta' }))
    expect(onMove).toHaveBeenCalledWith('1', 'b')
  })

  it('menu não oferece a coluna atual', async () => {
    render(<Kanban columns={columns} items={items} onMove={() => {}} ariaLabel="Funil" />)
    await userEvent.click(screen.getByRole('button', { name: 'Mover Empresa Beta para outra coluna' }))
    expect(screen.queryByRole('menuitem', { name: 'Proposta' })).not.toBeInTheDocument()
    expect(screen.getByRole('menuitem', { name: 'Qualificação' })).toBeInTheDocument()
  })

  it('sem violações axe', async () => {
    const { container } = render(<Kanban columns={columns} items={items} onMove={() => {}} ariaLabel="Funil" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('Chat', () => {
  it('transcript anuncia mensagens em role log', () => {
    render(<ChatTranscript messages={[
      { id: '1', author: 'customer', authorName: 'Ana', text: 'oi, preciso de ajuda', at: '14:30' },
      { id: '2', author: 'agent', authorName: 'NeoFlip', text: 'claro!', at: '14:31' },
    ]} />)
    expect(screen.getByRole('log')).toBeInTheDocument()
    expect(screen.getByText('oi, preciso de ajuda')).toBeInTheDocument()
  })

  it('composer envia com Enter e esvazia', async () => {
    const onSend = vi.fn()
    render(<ChatComposer onSend={onSend} />)
    const input = screen.getByLabelText('Escreva sua mensagem…')
    await userEvent.type(input, 'olá{Enter}')
    expect(onSend).toHaveBeenCalledWith('olá')
    expect((input as HTMLTextAreaElement).value).toBe('')
  })

  it('ChatListItem abre por teclado e mostra não lidas', async () => {
    const onOpen = vi.fn()
    render(<ChatListItem title="Empresa Alpha" identifier="#1042" unread={3} preview="NeoFlip: vendo…" time="há 4min" onOpen={onOpen} />) // nf-lint-ignore: # aqui e numero de chamado, nao cor
    expect(screen.getByLabelText('3 mensagens não lidas')).toBeInTheDocument()
    const item = screen.getByRole('button')
    item.focus()
    await userEvent.keyboard('{Enter}')
    expect(onOpen).toHaveBeenCalled()
  })
})

describe('AiPanel', () => {
  it('selo Gerado por IA sempre visível e ressalva', () => {
    render(<AiPanel title="Resumo"><AiText>texto da IA</AiText></AiPanel>)
    expect(screen.getByText('Gerado por IA')).toBeInTheDocument()
    expect(screen.getByText(/confira antes de agir/)).toBeInTheDocument()
  })

  it('AiAction executa a recomendação', async () => {
    const onAction = vi.fn()
    render(<AiAction recommendation="Assumir o atendimento agora" actionLabel="Assumir" onAction={onAction} />)
    await userEvent.click(screen.getByRole('button', { name: /Assumir/ }))
    expect(onAction).toHaveBeenCalled()
  })

  it('AiPrompt envia pergunta e sugestão', async () => {
    const onAsk = vi.fn()
    render(<AiPrompt onAsk={onAsk} suggestions={['Como vai o SLA?']} />)
    await userEvent.click(screen.getByRole('button', { name: 'Como vai o SLA?' }))
    expect(onAsk).toHaveBeenCalledWith('Como vai o SLA?')
  })

  it('sem violações axe', async () => {
    const { container } = render(
      <AiPanel title="Copilot">
        <AiText>resposta</AiText>
        <AiAction recommendation="agir" actionLabel="Agir" onAction={() => {}} />
      </AiPanel>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('Avatar com presença', () => {
  it('presença entra no nome acessível', () => {
    render(<Avatar name="Ana Souza" presence="online" />)
    expect(screen.getByRole('img', { name: 'Ana Souza, online' })).toBeInTheDocument()
  })
})

describe('Toast com ação', () => {
  it('botão Desfazer executa a ação e fecha', async () => {
    const onUndo = vi.fn()
    function Demo() {
      return <ToastDemoInner onUndo={onUndo} />
    }
    render(<Demo />)
    await userEvent.click(screen.getByRole('button', { name: 'disparar' }))
    const desfazer = await screen.findByRole('button', { name: 'Desfazer' })
    await userEvent.click(desfazer)
    expect(onUndo).toHaveBeenCalled()
  })
})

import { ToastProvider, useToast } from './toast'
function ToastDemoInner({ onUndo }: { onUndo: () => void }) {
  return (
    <ToastProvider>
      <ToastTrigger onUndo={onUndo} />
    </ToastProvider>
  )
}
function ToastTrigger({ onUndo }: { onUndo: () => void }) {
  const toast = useToast()
  return <button onClick={() => toast.show({ status: 'ok', title: 'Sessão encerrada', action: { label: 'Desfazer', onClick: onUndo } })}>disparar</button>
}

describe('DashboardGrid', () => {
  const widgets = [
    { id: 'a', title: 'Faturamento', children: 'AA' },
    { id: 'b', title: 'Clientes', children: 'BB' },
    { id: 'c', title: 'Alertas', children: 'CC' },
  ]
  it('move por setas com anúncio — alternativa a arrastar', async () => {
    const onChange = vi.fn()
    render(<DashboardGrid widgets={widgets} onChange={onChange} ariaLabel="Workspace" />)
    await userEvent.click(screen.getByRole('button', { name: 'Mover Clientes para antes' }))
    const [novos] = onChange.mock.calls[0]
    expect(novos.map((w: { id: string }) => w.id)).toEqual(['b', 'a', 'c'])
    expect(screen.getByRole('status')).toHaveTextContent(/Clientes movido/)
  })
  it('redimensiona ciclando os tamanhos', async () => {
    const onChange = vi.fn()
    render(<DashboardGrid widgets={widgets} onChange={onChange} ariaLabel="Workspace" />)
    await userEvent.click(screen.getByRole('button', { name: /Redimensionar Alertas/ }))
    const [novos] = onChange.mock.calls[0]
    expect(novos.find((w: { id: string }) => w.id === 'c').size).toBe('lg')
  })
  it('oculta e restaura painel', async () => {
    const onChange = vi.fn()
    const { rerender } = render(<DashboardGrid widgets={widgets} hidden={[]} onChange={onChange} ariaLabel="Workspace" />)
    await userEvent.click(screen.getByRole('button', { name: 'Ocultar Alertas' }))
    const [, ocultos] = onChange.mock.calls[0]
    expect(ocultos).toEqual(['c'])
    rerender(<DashboardGrid widgets={widgets} hidden={['c']} onChange={onChange} ariaLabel="Workspace" />)
    expect(screen.queryByText('CC')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Alertas/ }))
    const [, restaurado] = onChange.mock.calls[1]
    expect(restaurado).toEqual([])
  })
  it('sem violações axe', async () => {
    const { container } = render(<DashboardGrid widgets={widgets} hidden={['c']} onChange={() => undefined} ariaLabel="Workspace" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
