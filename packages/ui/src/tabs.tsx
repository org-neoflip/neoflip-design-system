import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import type { ComponentProps } from 'react'

const cx = (base: string, extra?: unknown) =>
  [base, typeof extra === 'string' ? extra : undefined].filter(Boolean).join(' ')

/**
 * Tabs com teclado do padrão WAI-ARIA (setas, Home, End) vindo do Base UI.
 * Uso: <Tabs defaultValue="a"><TabsList aria-label="Seções"><Tab value="a">A</Tab></TabsList><TabPanel value="a">…</TabPanel></Tabs>
 */
export function Tabs(props: ComponentProps<typeof BaseTabs.Root>) {
  return <BaseTabs.Root {...props} />
}

/** O `aria-label` é obrigatório: a lista de abas precisa de nome acessível. */
export function TabsList({
  className,
  'aria-label': ariaLabel,
  ...rest
}: Omit<ComponentProps<typeof BaseTabs.List>, 'aria-label'> & { 'aria-label': string }) {
  return <BaseTabs.List {...rest} aria-label={ariaLabel} className={cx('nf-tabs__list', className)} />
}

export function Tab({ className, ...rest }: ComponentProps<typeof BaseTabs.Tab>) {
  return <BaseTabs.Tab {...rest} className={cx('nf-tabs__tab', className)} />
}

export function TabPanel({ className, ...rest }: ComponentProps<typeof BaseTabs.Panel>) {
  return <BaseTabs.Panel {...rest} className={cx('nf-tabs__panel', className)} />
}
