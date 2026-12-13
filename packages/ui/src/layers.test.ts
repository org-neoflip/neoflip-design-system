import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const z = (file: string, sel: string) => {
  const css = readFileSync(resolve(process.cwd(), 'src', file), 'utf8')
  const m = new RegExp(`\\${sel}[^{]*\\{[^}]*z-index:\\s*(\\d+)`).exec(css)
  if (!m) throw new Error(`z-index de ${sel} não encontrado em ${file}`)
  return Number(m[1])
}

describe('camadas: listas e dicas abrem acima do Dialog (senão ficam escondidas dentro dele)', () => {
  const dialog = z('dialog.css', '.nf-dialog')
  it.each([
    ['select.css', '.nf-select__positioner'],
    ['tooltip.css', '.nf-tooltip__positioner'],
    ['info-hint.css', '.nf-hint__positioner'],
  ])('%s %s acima do diálogo', (f, sel) => expect(z(f, sel)).toBeGreaterThan(dialog))
  it('o toast continua acima de tudo', () => expect(z('toast.css', '.nf-toast')).toBeGreaterThan(z('select.css', '.nf-select__positioner')))
})
