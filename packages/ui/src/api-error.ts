import { ERROR_MESSAGES } from './error-messages.data.js'

export type VarianteErro =
  | 'unauthorized'
  | 'forbidden'
  | 'not_found'
  | 'conflict'
  | 'validation'
  | 'rate_limited'
  | 'server'
  | 'offline'
  | 'timeout'

export interface CampoErro {
  field: string
  code: string
  detail?: string
}

/** Erro resolvido, pronto para o ErrorMessage: texto do catálogo, nunca erro cru (ER8). */
export interface ErroResolvido {
  code: string
  variante: VarianteErro
  /** Título curto (catálogo). */
  title: string
  /** O que aconteceu, em linguagem de pessoa. */
  message: string
  /** O que fazer em seguida. */
  action: string
  retryable: boolean
  /** Código de referência para o suporte (vem do corpo RFC 9457). */
  requestId?: string
  /** Itens de validação 422: campos, nunca valores (ER6). */
  fields?: CampoErro[]
}

type MensagemCatalogo = {
  code: string
  origem: string
  status: number | null
  variante: VarianteErro
  titulo: string
  mensagem: string
  acao: string
  retryable: boolean
}

const POR_CODE = new Map<string, MensagemCatalogo>(
  (ERROR_MESSAGES.mensagens as readonly MensagemCatalogo[]).map((m) => [m.code, m]),
)

const PADRAO_POR_STATUS = ERROR_MESSAGES.padrao_por_status as Record<string, string>

export function mensagemPorCode(code: string): MensagemCatalogo | undefined {
  return POR_CODE.get(code)
}

function resolver(code: string, extra: Partial<ErroResolvido> = {}): ErroResolvido {
  const m = POR_CODE.get(code) ?? POR_CODE.get(ERROR_MESSAGES.padrao_cliente)!
  return {
    code: m.code,
    variante: m.variante,
    title: m.titulo,
    message: m.mensagem,
    action: m.acao,
    retryable: m.retryable,
    ...extra,
  }
}

function objetoSolto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null
}

/**
 * Entrada do mapApiError: o que o cliente HTTP souber. `body` é o corpo já
 * parseado (problem+json ou qualquer outra coisa); `kind` cobre a falha sem
 * resposta (rede fora ou tempo esgotado detectado pelo cliente).
 */
export interface EntradaErroApi {
  status?: number
  body?: unknown
  kind?: 'offline' | 'timeout'
}

/**
 * Mapeia a resposta de erro da API (RFC 9457) para o ErrorMessage usando o
 * catálogo de mensagens — nunca error.message de exceção JavaScript, texto cru
 * do servidor nem detail de code desconhecido (normas/api-erros.md, ER8).
 */
export function mapApiError(entrada: EntradaErroApi | null | undefined): ErroResolvido {
  if (entrada?.kind === 'offline') return resolver('network.offline')
  if (entrada?.kind === 'timeout') return resolver('request.timeout')

  const body = entrada?.body
  if (objetoSolto(body) && typeof body.code === 'string' && POR_CODE.has(body.code)) {
    const m = POR_CODE.get(body.code)!
    const fields = Array.isArray(body.errors)
      ? (body.errors as unknown[])
          .filter(objetoSolto)
          .map((item) => ({
            field: typeof item.field === 'string' ? item.field : 'campo',
            code: typeof item.code === 'string' ? item.code : 'field.invalid_format',
          }))
      : undefined
    return resolver(m.code, {
      // detail do servidor só entra quando o code é conhecido: é texto curado em pt-BR (ER3)
      message: typeof body.detail === 'string' && body.detail.trim() ? body.detail : m.mensagem,
      requestId: typeof body.request_id === 'string' ? body.request_id : undefined,
      retryable: typeof body.retryable === 'boolean' ? body.retryable : m.retryable,
      fields: fields?.length ? fields : undefined,
    })
  }

  const status = entrada?.status ?? (objetoSolto(body) && typeof body.status === 'number' ? body.status : undefined)
  if (typeof status === 'number') {
    const code = PADRAO_POR_STATUS[String(status)] ?? (status < 500 ? ERROR_MESSAGES.padrao_4xx : ERROR_MESSAGES.padrao_5xx)
    return resolver(code, {
      requestId: objetoSolto(body) && typeof body.request_id === 'string' ? body.request_id : undefined,
    })
  }

  return resolver(ERROR_MESSAGES.padrao_cliente)
}

/** Atalho para erro de fetch/axios: detecta offline/timeout e chama mapApiError. */
export async function mapResponseError(resposta: Response): Promise<ErroResolvido> {
  let body: unknown
  try {
    body = await resposta.clone().json()
  } catch {
    body = undefined
  }
  return mapApiError({ status: resposta.status, body })
}
