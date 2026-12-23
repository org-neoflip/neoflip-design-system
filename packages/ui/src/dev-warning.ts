/* Aviso de depreciação só em desenvolvimento, uma vez por chave.
   Lê NODE_ENV via globalThis para não depender de @types/node no build da biblioteca. */
const enviados = new Set<string>()

export function devWarnOnce(key: string, message: string): void {
  const env = (globalThis as { process?: { env?: { NODE_ENV?: string } } }).process?.env?.NODE_ENV
  if (env === 'production' || enviados.has(key)) return
  enviados.add(key)
  console.warn(message)
}
