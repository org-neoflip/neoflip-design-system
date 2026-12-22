import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { mapApiError } from './api-error'
import { ErrorMessage } from './error-message'
import { ErrorPage } from './error-page'

const PROBLEMA_404 = {
  type: 'tag:neoflip.com.br,2026:problem:resource.not_found',
  title: 'Não encontrado',
  status: 404,
  code: 'resource.not_found',
  detail: 'Não encontramos o que você procurou. O endereço pode estar errado ou o registro foi removido.',
  request_id: '7f3c9a2b4e1d4c8fa6b0d2e9c1f05a37',
  retryable: false,
}

describe('mapApiError', () => {
  it('code conhecido usa o texto do corpo e o request_id', () => {
    const erro = mapApiError({ status: 404, body: PROBLEMA_404 })
    expect(erro.code).toBe('resource.not_found')
    expect(erro.variante).toBe('not_found')
    expect(erro.message).toBe(PROBLEMA_404.detail)
    expect(erro.requestId).toBe(PROBLEMA_404.request_id)
    expect(erro.retryable).toBe(false)
  })

  it('code desconhecido cai no padrão do status e nunca mostra o detail cru (ER8)', () => {
    const erro = mapApiError({ status: 403, body: { code: 'codigo.inventado', detail: 'unable to parse sql column xy' } })
    expect(erro.code).toBe('auth.forbidden')
    expect(erro.message).not.toContain('unable to parse')
    expect(erro.title).toBeTruthy()
  })

  it('sem code, usa o padrao_por_status; desconhecido usa padrao 4xx/5xx', () => {
    expect(mapApiError({ status: 429 }).code).toBe('rate.limited')
    expect(mapApiError({ status: 418 }).code).toBe('request.invalid')
    expect(mapApiError({ status: 599 }).code).toBe('server.internal')
  })

  it('offline e timeout do cliente', () => {
    expect(mapApiError({ kind: 'offline' }).variante).toBe('offline')
    expect(mapApiError({ kind: 'timeout' }).variante).toBe('timeout')
    expect(mapApiError({ kind: 'offline' }).retryable).toBe(true)
  })

  it('sem nada cai no padrao_cliente', () => {
    expect(mapApiError(null).code).toBe('client.unexpected')
    expect(mapApiError({}).code).toBe('client.unexpected')
  })

  it('validação traz fields sem valores', () => {
    const erro = mapApiError({
      status: 422,
      body: { code: 'validation.invalid_input', request_id: 'r1', errors: [{ field: 'cnpj', code: 'field.invalid_format' }] },
    })
    expect(erro.fields).toEqual([{ field: 'cnpj', code: 'field.invalid_format' }])
  })

  it('as nove variantes do catálogo resolvem', () => {
    const variantes = new Set<string>()
    for (const status of [400, 401, 403, 404, 409, 422, 429, 500, 502, 503, 504]) {
      variantes.add(mapApiError({ status }).variante)
    }
    variantes.add(mapApiError({ kind: 'offline' }).variante)
    variantes.add(mapApiError({ kind: 'timeout' }).variante)
    for (const esperada of ['unauthorized', 'forbidden', 'not_found', 'conflict', 'validation', 'rate_limited', 'server', 'offline', 'timeout']) {
      expect(variantes).toContain(esperada)
    }
  })
})

describe('ErrorMessage', () => {
  const erro = mapApiError({ status: 404, body: PROBLEMA_404 })

  it('mostra título, mensagem, ação e código de referência com role alert', () => {
    render(<ErrorMessage error={erro} />)
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText('Não encontrado')).toBeInTheDocument()
    expect(screen.getByText(/O endereço pode estar errado/)).toBeInTheDocument()
    expect(screen.getByText(PROBLEMA_404.request_id)).toBeInTheDocument()
  })

  it('cada variante tem ícone decorativo e texto (nunca só cor)', () => {
    const offline = mapApiError({ kind: 'offline' })
    const { container } = render(<ErrorMessage error={offline} />)
    expect(container.querySelector('svg')).toBeInTheDocument()
    expect(screen.getByText(offline.title)).toBeInTheDocument()
    expect(container.querySelector('[data-variante="offline"]')).toBeInTheDocument()
  })

  it('Tentar novamente só quando retryable e com onRetry; chama o callback', async () => {
    const servidor = mapApiError({ status: 500 }) // retryable true no catálogo
    const onRetry = vi.fn()
    const { rerender } = render(<ErrorMessage error={servidor} onRetry={onRetry} />)
    await userEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }))
    expect(onRetry).toHaveBeenCalledOnce()

    rerender(<ErrorMessage error={erro} onRetry={onRetry} />) // 404: retryable false
    expect(screen.queryByRole('button', { name: 'Tentar novamente' })).not.toBeInTheDocument()

    rerender(<ErrorMessage error={servidor} />) // sem handler, sem botão
    expect(screen.queryByRole('button', { name: 'Tentar novamente' })).not.toBeInTheDocument()
  })

  it('foco é movido para o erro ao montar', () => {
    render(<ErrorMessage error={erro} />)
    expect(screen.getByRole('alert')).toHaveFocus()
  })

  it('com requestId a instrução aparece junto ao código', () => {
    render(<ErrorMessage error={erro} />)
    expect(screen.getByText(/Informe este código ao suporte/)).toBeInTheDocument()
    expect(screen.getByText(PROBLEMA_404.request_id)).toBeInTheDocument()
  })

  it('sem requestId nada promete código de referência — texto honesto', () => {
    const semRef = mapApiError({ status: 500 })
    expect(semRef.requestId).toBeUndefined()
    const { container } = render(<ErrorMessage error={semRef} />)
    expect(container.textContent).not.toMatch(/código de referência/i)
    expect(container.textContent).not.toMatch(/informe este código/i)
    expect(screen.queryByRole('button', { name: /copiar/i })).not.toBeInTheDocument()
  })

  it('botão de copiar o código de referência', async () => {
    const escrito: string[] = []
    Object.assign(navigator, { clipboard: { writeText: (t: string) => (escrito.push(t), Promise.resolve()) } })
    render(<ErrorMessage error={erro} />)
    await userEvent.click(screen.getByRole('button', { name: 'Copiar código de referência' }))
    expect(escrito).toEqual([PROBLEMA_404.request_id])
    expect(await screen.findByRole('button', { name: 'Código copiado' })).toBeInTheDocument()
  })

  it('copia por fallback quando a Clipboard API é negada', async () => {
    Object.assign(navigator, { clipboard: { writeText: () => Promise.reject(new DOMException('negado', 'NotAllowedError')) } })
    const original = document.execCommand
    const exec = vi.fn().mockReturnValue(true)
    Object.assign(document, { execCommand: exec })
    render(<ErrorMessage error={erro} />)
    await userEvent.click(screen.getByRole('button', { name: 'Copiar código de referência' }))
    expect(exec).toHaveBeenCalledWith('copy')
    expect(await screen.findByRole('button', { name: 'Código copiado' })).toBeInTheDocument()
    Object.assign(document, { execCommand: original })
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(<ErrorMessage error={mapApiError({ status: 500, body: PROBLEMA_404 })} onRetry={() => {}} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('ErrorPage', () => {
  it('centraliza o erro e mostra a ação extra', () => {
    render(
      <ErrorPage error={mapApiError({ status: 403 })}>
        <a href="/">Voltar ao início</a>
      </ErrorPage>,
    )
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Voltar ao início' })).toBeInTheDocument()
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(<ErrorPage error={mapApiError({ kind: 'offline' })} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
