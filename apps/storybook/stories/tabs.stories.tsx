import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tab, TabPanel, Tabs, TabsList } from '@org-neoflip/ui'

const meta = { title: 'Tabs', component: Tabs } satisfies Meta<typeof Tabs>
export default meta
type S = StoryObj<typeof meta>

export const Padrao: S = {
  render: () => (
    <Tabs defaultValue="mapa" style={{ width: 420 }}>
      <TabsList aria-label="Visões do ecossistema">
        <Tab value="mapa">Mapa de domínios (one-page)</Tab>
        <Tab value="detalhe">Visão detalhada</Tab>
      </TabsList>
      <TabPanel value="mapa">Mapa de domínios.</TabPanel>
      <TabPanel value="detalhe">Visão detalhada.</TabPanel>
    </Tabs>
  ),
}
