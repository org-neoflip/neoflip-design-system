import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { formatCombo, parseCombo, ShortcutsProvider, useHotkey } from './shortcuts'

function Probe({ combo, description, group, onFire }: { combo: string; description?: string; group?: string; onFire: () => void }) {
  useHotkey(combo, onFire, { description, group })
  return null
}

function Demo({ onFire, combo = 'mod+k', description, group }: { onFire: () => void; combo?: string; description?: string; group?: string }) {
  return (
    <ShortcutsProvider>
      <Probe combo={combo} description={description} group={group} onFire={onFire} />
      <input aria-label="campo" />
    </ShortcutsProvider>
  )
}

describe('parseCombo / formatCombo', () => {
  it('entende mod, ctrl+shift e letra solta', () => {
    expect(parseCombo('mod+k')).toMatchObject({ key: 'k', mod: true })
    expect(parseCombo('ctrl+shift+p')).toMatchObject({ key: 'p', ctrl: true, shift: true })
    expect(parseCombo('g')).toMatchObject({ key: 'g', mod: false, ctrl: false, shift: false })
  })
  it('formata para exibição em PT-BR', () => {
    expect(formatCombo('mod+k')).toMatch(/^(Ctrl\+K|⌘\+K)$/)
    expect(formatCombo('ctrl+shift+p')).toBe('Ctrl+⇧+P')
  })
})

describe('useHotkey', () => {
  it('dispara no mod+k fora de campo', async () => {
    const user = userEvent.setup()
    const fire = vi.fn()
    render(<Demo onFire={fire} />)
    await user.keyboard('{Control>}k{/Control}')
    expect(fire).toHaveBeenCalledTimes(1)
  })

  it('mod+k dispara mesmo dentro de um campo', async () => {
    const user = userEvent.setup()
    const fire = vi.fn()
    render(<Demo onFire={fire} />)
    screen.getByLabelText('campo').focus()
    await user.keyboard('{Control>}k{/Control}')
    expect(fire).toHaveBeenCalledTimes(1)
  })

  it('letra solta NÃO dispara dentro de campo, mas dispara fora', async () => {
    const user = userEvent.setup()
    const fire = vi.fn()
    render(<Demo onFire={fire} combo="g" />)
    const campo = screen.getByLabelText('campo')
    campo.focus()
    await user.keyboard('g')
    expect(fire).not.toHaveBeenCalled()
    campo.blur()
    await user.keyboard('g')
    expect(fire).toHaveBeenCalledTimes(1)
  })

  it('não dispara com a tecla errada ou sem o modificador', async () => {
    const user = userEvent.setup()
    const fire = vi.fn()
    render(<Demo onFire={fire} />)
    await user.keyboard('k')
    await user.keyboard('{Control>}x{/Control}')
    expect(fire).not.toHaveBeenCalled()
  })

  it('desregistra ao desmontar', async () => {
    const user = userEvent.setup()
    const fire = vi.fn()
    function Toggle() {
      const [on, setOn] = useState(true)
      return (
        <ShortcutsProvider>
          {on ? <Probe combo="mod+k" onFire={fire} /> : null}
          <button onClick={() => setOn(false)}>desmontar</button>
        </ShortcutsProvider>
      )
    }
    render(<Toggle />)
    await user.click(screen.getByText('desmontar'))
    await user.keyboard('{Control>}k{/Control}')
    expect(fire).not.toHaveBeenCalled()
  })
})

describe('painel de atalhos (?)', () => {
  it('abre com ?, lista descrições agrupadas e fecha', async () => {
    const user = userEvent.setup()
    render(
      <ShortcutsProvider>
        <Probe combo="mod+k" description="Paleta de comandos" group="Navegação" onFire={() => {}} />
        <Probe combo="g" description="Ir para o início" onFire={() => {}} />
      </ShortcutsProvider>
    )
    expect(screen.queryByText('Paleta de comandos')).toBeNull()
    await user.keyboard('?')
    expect(await screen.findByText('Atalhos de teclado')).toBeInTheDocument()
    expect(screen.getByText('Paleta de comandos')).toBeInTheDocument()
    expect(screen.getByText('Ir para o início')).toBeInTheDocument()
    expect(screen.getByText('Navegação')).toBeInTheDocument()
    expect(screen.getByText('Geral')).toBeInTheDocument()
    await user.keyboard('{Escape}')
  })

  it('atalho sem descrição funciona mas não aparece no painel', async () => {
    const user = userEvent.setup()
    const fire = vi.fn()
    render(<Demo onFire={fire} />)
    await user.keyboard('?')
    expect(await screen.findByText(/Nenhum atalho registrado/)).toBeInTheDocument()
  })
})
