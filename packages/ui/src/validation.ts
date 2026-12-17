/**
 * Validação e máscaras de campos brasileiros — validadores puros (string | null)
 * e máscaras progressivas de digitação. Mensagens em PT-BR, linguagem de usuário final.
 *
 * Contrato:
 * - Validador devolve a mensagem de erro ou `null` quando válido.
 * - Campo vazio passa em todos, menos em `required` — assim campo opcional não reclama;
 *   o obrigatório se monta com `composeValidators(required, validators.cnpj)`.
 * - Máscara nunca bloqueia nem apaga: só formata os dígitos digitados.
 */

export type Validator = (value: string) => string | null

/** Só os dígitos do valor. */
export function onlyDigits(value: string): string {
  return value.replace(/\D+/g, '')
}

// ---------- máscaras progressivas ----------

/** CEP: 12345-678 conforme a digitação. */
export function maskCep(value: string): string {
  const d = onlyDigits(value).slice(0, 8)
  if (d.length <= 5) return d
  return `${d.slice(0, 5)}-${d.slice(5)}`
}

/** CNPJ: 00.000.000/0000-00 conforme a digitação. */
export function maskCnpj(value: string): string {
  const d = onlyDigits(value).slice(0, 14)
  if (d.length <= 2) return d
  if (d.length <= 5) return `${d.slice(0, 2)}.${d.slice(2)}`
  if (d.length <= 8) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5)}`
  if (d.length <= 12) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8)}`
  return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`
}

/**
 * Telefone brasileiro: (00) 0000-0000 para fixo (10 dígitos) e
 * (00) 00000-0000 para celular (11 dígitos), conforme a digitação.
 */
export function maskTelefone(value: string): string {
  const d = onlyDigits(value).slice(0, 11)
  if (d.length === 0) return ''
  if (d.length <= 2) return `(${d}`
  const rest = d.slice(2)
  const split = d.length > 10 ? 5 : 4
  if (rest.length <= split) return `(${d.slice(0, 2)}) ${rest}`
  return `(${d.slice(0, 2)}) ${rest.slice(0, split)}-${rest.slice(split, split + 4)}`
}

/** Celular brasileiro: sempre (00) 00000-0000. */
export function maskCelular(value: string): string {
  const d = onlyDigits(value).slice(0, 11)
  if (d.length === 0) return ''
  if (d.length <= 2) return `(${d}`
  const rest = d.slice(2)
  if (rest.length <= 5) return `(${d.slice(0, 2)}) ${rest}`
  return `(${d.slice(0, 2)}) ${rest.slice(0, 5)}-${rest.slice(5, 9)}`
}

export const masks = { cep: maskCep, cnpj: maskCnpj, telefone: maskTelefone, celular: maskCelular }

// ---------- validadores ----------

/** Obrigatório: espaço em branco não conta como preenchido. */
export function required(value: string, message = 'Campo obrigatório'): string | null {
  return value.trim() ? null : message
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** E-mail: formato usuário@dominio.tld. Vazio passa (opcional). */
export function email(value: string, message = 'Informe um e-mail válido'): string | null {
  if (!value.trim()) return null
  return EMAIL_RE.test(value.trim()) ? null : message
}

/** CEP: 8 dígitos. Vazio passa (opcional). */
export function cep(value: string, message = 'CEP inválido — use o formato 00000-000'): string | null {
  if (!value.trim()) return null
  return onlyDigits(value).length === 8 ? null : message
}

function cnpjValido(digits: string): boolean {
  if (digits.length !== 14 || /^(\d)\1{13}$/.test(digits)) return false
  const dv = (weights: number[]) => {
    const soma = weights.reduce((acc, w, i) => acc + w * Number(digits[i]), 0)
    const mod = soma % 11
    return mod < 2 ? 0 : 11 - mod
  }
  return (
    dv([5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]) === Number(digits[12]) &&
    dv([6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]) === Number(digits[13])
  )
}

/** CNPJ: 14 dígitos com os dois dígitos verificadores corretos. Vazio passa (opcional). */
export function cnpj(value: string, message = 'CNPJ inválido — confira os 14 dígitos'): string | null {
  if (!value.trim()) return null
  return cnpjValido(onlyDigits(value)) ? null : message
}

function dddValido(d: string): boolean {
  return d.length >= 2 && d[0] !== '0' && d[1] !== '0'
}

/** Celular: (00) 00000-0000 — 11 dígitos, DDD válido e nono dígito. Vazio passa (opcional). */
export function celular(value: string, message = 'Celular inválido — use (00) 00000-0000'): string | null {
  if (!value.trim()) return null
  const d = onlyDigits(value)
  return d.length === 11 && dddValido(d) && d[2] === '9' ? null : message
}

/** Telefone fixo ou celular: 10 ou 11 dígitos com DDD válido. Vazio passa (opcional). */
export function telefone(value: string, message = 'Telefone inválido — informe o DDD'): string | null {
  if (!value.trim()) return null
  const d = onlyDigits(value)
  if (!dddValido(d)) return message
  if (d.length === 10) return null
  if (d.length === 11 && d[2] === '9') return null
  return message
}

/**
 * Compõe validadores: devolve o primeiro erro encontrado.
 * Uso: composeValidators(required, validators.cnpj) — campo obrigatório E formato válido.
 */
export function composeValidators(...fns: Validator[]): Validator {
  return (value) => {
    for (const fn of fns) {
      const erro = fn(value)
      if (erro) return erro
    }
    return null
  }
}

/** Validadores prontos dos formatos brasileiros padrão. */
export const validators = { required, email, cep, cnpj, celular, telefone }
