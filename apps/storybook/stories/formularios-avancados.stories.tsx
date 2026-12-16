import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Combobox, DateRangePicker, TagInput, type DateRange } from '@org-neoflip/ui'

const meta = { title: 'Formulários/Avançados' } satisfies Meta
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
