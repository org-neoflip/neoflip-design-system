import type { ReactNode } from 'react'

export interface FormSectionProps {
  /** Rótulo curto da seção (ex.: "Identificação"). */
  title: string
  description?: ReactNode
  /** Colunas da grade de campos: 1 (padrão) ou 2. */
  columns?: 1 | 2
  children: ReactNode
}

/** Agrupa campos de um formulário em seção rotulada (regra: mais de 4 campos se agrupam). */
export function FormSection({ title, description, columns = 1, children }: FormSectionProps) {
  return (
    <section className="nf-formsection">
      <h3 className="nf-formsection__title">{title}</h3>
      {description ? <p className="nf-formsection__desc">{description}</p> : null}
      <div className="nf-formsection__grid" data-columns={columns}>{children}</div>
    </section>
  )
}
