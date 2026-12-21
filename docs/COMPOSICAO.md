# Guia de composição de páginas — design system NeoFlip

Modelos de página prontos para copiar. Quem monta uma tela nova começa daqui, não do zero: assim todas as telas nascem com headline antes do detalhe, KPIs no topo, estados bem desenhados e movimento com critério (norma, regras 8–11).

Imports base:

```tsx
import { Badge, Button, Card, DataTable, EmptyState, ErrorState, Kpi, KpiSkeleton, PageHeader, Sparkline?, StatDelta, TableSkeleton, useCountUp } from '@org-neoflip/ui'
// gráficos: import { LineChart, Heatmap } from '@org-neoflip/charts' (+ styles.css dos dois pacotes)
```

## 1. Dashboard (visão executiva)

```tsx
<>
  <PageHeader title="A economia desacelerou em dezembro" sub="Últimos 30 dias · todas as contas" actions={<Button size="sm" variant="secondary">Exportar</Button>} />
  {erro ? <ErrorState title="Não foi possível carregar" action={<Button onClick={refetch}>Tentar novamente</Button>} /> : loading ? (
    <div className="grid-kpis"><KpiSkeleton /><KpiSkeleton /><KpiSkeleton /></div>
  ) : (
    <div className="grid-kpis">
      <Kpi hero size="lg" label="Custo do mês" value={fmt(useCountUp(custo))} sub={<StatDelta value={-8.2} goodWhen="down" period="vs. mês anterior" />} />
      <Kpi label="Economia capturada" value="R$ 96 mil" tone="ok" sub={<Sparkline data={serie} label="Tendência" />} />
      <Kpi label="Recursos ociosos" value="134" tone="warn" sub="12% do inventário" />
    </div>
  )}
  {/* um insight por gráfico, título com a conclusão */}
</>
```

Regras: no máximo um `Kpi hero size="lg"` por página (é o número da manchete); `useCountUp` só em KPI principal; sparkline nunca substitui o número.

## 2. Listagem operacional

```tsx
<Card title="Recursos" flush action={<Button size="sm" variant="secondary">Exportar CSV</Button>}>
  <DataTable
    density="compact"            // telas operacionais; padrão é 'standard'
    search={q} onSearchChange={setQ}
    filters={[{ key: 'atencao', label: 'Só com atenção', active, onToggle }]}
    selection={{ selected, onChange }}
    sort={sort} onSortChange={setSort}
    rows={rows} columns={cols} rowKey={(r) => r.id}
    onRowClick={(r) => setDetalhe(r)}   // abre Drawer, não navega
    emptyMessage="Nenhum recurso no filtro. Ajuste a busca ou o período."
  />
  <Pagination ... />
</Card>
<Drawer open={!!detalhe} onOpenChange={() => setDetalhe(null)} title={detalhe?.nome} footer={<Button size="sm">Ação principal</Button>}>
  {/* propriedades, histórico, ações rápidas */}
</Drawer>
```

Regras: **ordenação por coluna e filtros são obrigatórios por padrão** (regra 19 da norma) — `sort`/`onSortChange` em toda coluna comparável, `search` e/ou `filters` sempre que houver o que explorar, e a ordenação inicial traz primeiro o que pede atenção; busca e filtros server-side quando a massa de dados é grande; o chip de filtro mostra o estado no texto (`aria-pressed`); seleção em lote só quando existe ação em lote.

## 3. Detalhe / formulário

```tsx
<PageHeader title={<Breadcrumb items={[...]} />} />
<Stepper current={passo} steps={etapas} />   // fluxos em etapas (onboarding, wizard)
<Card title="Dados do conector">
  <FormField label="Conta" required><Input /></FormField>
  <Combobox label="Projeto" options={projetos} value={p} onChange={setP} />
  <TagInput label="Etiquetas" tags={tags} onChange={setTags} />
  <DateRangePicker label="Período de cobrança" value={range} onChange={setRange} />
</Card>
```

Regras: uma única `primary` por tela (a ação final); destrutivo é `danger` e passa por Dialog de confirmação; Drawer para edição rápida, página própria para formulário longo.

## 3b. Licenciamento, consumo e volumes (cotas, custo e simulação)

Referência visual: wireframe NeoFlip ONE. Em `apps/storybook`: **Composição/Licenciamento, custos e volumes**.

```tsx
<div className="nf-page-bg">
  <PageHeader eyebrow="NeoFlip ONE › Licenciamento" title="Licenciamento, Custos e Volumes" subtitle="Consumo de cotas, alertas e histórico financeiro" help={[...]} />
  <div className="grid-kpis">
    <Kpi tone="brand" label="Custo mensal estimado" value="R$ 8.100,00" sub="2 produto(s) licenciado(s)" />
    <Kpi tone="warn" label="Alertas de cota" value="1" sub="FlipOps: Contas Cloud Monitoradas" />
  </div>
  <Card band="action" title={<>FlipOps <Badge status="ok">Ativo</Badge></>}>
    <QuotaMeter variant="panel" label="Contas Cloud Monitoradas" used={8} total={10} unit="contas" onAdjust={ajusta} />
  </Card>
  <Card title="Faturamento por competência (R$ mil)"><BarChart showValues colorBy={porStatus} … /></Card>
  <Card title="Composição do custo mensal"><DonutChart centerLabel="custo mensal" colorBy={porProduto} … /></Card>
  <Card title="Simulador: e se o consumo crescer?"><Slider label="Crescimento do consumo" value={g} onValueChange={setG} formatValue={(v) => `+${v}%`} status="dentro da cota" statusTone="ok" /></Card>
</div>
```

Regras: `nf-page-bg` só atrás da página; faixa (`band`) identifica produto ou categoria e nunca carrega o nome sozinha; o estado da cota é sempre em texto (selo), a cor do anel só reforça; barras por situação usam `colorBy` com a legenda no título ou nos rótulos.

## 3c. Página inicial

A página inicial abre com `HeroBanner` (saudação em display, resumo do dia e, se houver, busca e pílulas) seguido do `PageHeader` só quando a página precisa de título próprio; um único `h1` por página. Depois vêm os KPIs (um `hero size="lg"`), o aviso de atenção e os painéis.

## 4. Entrada escalonada e movimento

- Cards e linhas: `className="nf-rise"` + `style={{ '--i': i }}` no item (i = posição). Máximo ~8 itens animados por tela; acima disso, só os primeiros.
- Tema: transição suave já vem dos tokens; não anime `background` de página inteira.
- Tudo desliga sozinho com `prefers-reduced-motion` — nunca force animação.

## 5. Identidade (regra 8)

- Verde-água (`accent`): barra do item ativo (já vem na Sidebar), sparkline de destaque, Ring de saúde, brilho `nf-glow-accent` no KPI herói.
- `gradient-brand`: login, capa de onboarding e momentos de marca — nunca atrás de texto corrido.
- `gradient-hero` (classe `nf-hero`): pano de fundo do bloco de destaque da página.
- Vidro (`nf-glass`): header fixo, paleta de comandos e popovers — nunca em tabela ou formulário.

## 6. Gráficos

- Título com a conclusão ("O gasto cresce 2× mais rápido que a receita"), um insight por gráfico.
- Linha/área: use `annotations` para meta (`type: 'line'`) e projeção (`type: 'area'`); legenda é clicável por padrão (ocultar série).
- Heatmap: escala `sequential` para magnitude, `diverging` para desvio de centro (variação, risco).
- Até 10 séries categóricas com contraste verificado; acima disso, agrupe em "outros".

## 7. Casca da aplicação (sidebar, mobile e atalhos)

```tsx
function App() {
  const [menuOpen, setMenuOpen] = useState(false)   // gaveta mobile
  useHotkey('mod+k', () => setPaleta(true), { description: 'Paleta de comandos', group: 'Navegação' })
  return (
    <ShortcutsProvider>            {/* uma vez, na raiz: a tecla ? abre o painel de atalhos */}
      <header className="nf-glass">
        <SidebarMenuButton onOpen={() => setMenuOpen(true)} />  {/* só aparece abaixo de 768 px */}
        …
      </header>
      <Sidebar groups={nav} collapsed={collapsed} onCollapsedChange={setCollapsed}
               mobileOpen={menuOpen} onMobileOpenChange={setMenuOpen} … />
      <CommandPalette … />
    </ShortcutsProvider>
  )
}
```

Regras:
- **Mobile é gaveta, não barra recolhida** (norma, regra 10): abaixo de 768 px a Sidebar sai do fluxo e vira sobreposição; o `SidebarMenuButton` (hambúrguer) abre, e ela fecha sozinha ao navegar, no Esc ou no véu. Não implemente versão própria — o comportamento já vem no componente.
- **Atalhos passam pelo `useHotkey`**, nunca por `addEventListener` solto: assim entram no painel "?", respeitam campos de texto (letra solta não dispara durante a digitação) e saem do painel quando a tela desmonta. `mod` = Ctrl no Windows/Linux e Cmd no Mac — prefira `mod+k` a `ctrl+k`.
- O `CommandPalette` já abre com Ctrl+K sozinho; registre no `useHotkey` apenas se quiser que ele apareça no painel de atalhos (sem duplicar a ação).

## 8. Ajuda contextual (regra 16 — obrigatória)

Toda página se explica. Quem abre a tela pela primeira vez precisa entender o que está vendo sem treinamento.

```tsx
<PageHeader
  title="Score de Cyber"
  subtitle="Postura de segurança da organização, verificada continuamente"
  help={[                                        // array = seções estruturadas (o padrão)
    { label: 'O que é', text: 'Nota de 0 a 100 sobre as verificações automáticas de segurança.' },
    { label: 'Por que importa', text: 'Resumo executivo da postura — uma queda indica controle que regrediu.' },
    { label: 'Como usar', text: 'Abra cada verificação para ver o que fazer e a evidência.' },
  ]}
/>

<Kpi label="Score" value="87" hint={[
  { label: 'O que é', text: 'Média ponderada: ok vale 1, alerta 0,5, falha 0.' },
  { label: 'Se faltar', text: 'Controles ausentes abrem caminho para invasão.' },
]} />

// painel, gráfico ou controle não trivial: InfoHint solto ao lado do título
<InfoHint title="Custo por ambiente" sections={[...]} note="Ressalva ou escopo da explicação." />
```

Rótulos de referência — adapte ao assunto, sempre em linguagem de usuário final, sem jargão:
- leitura de dados: **O que é / Por que importa / Como usar** (ou Como ler)
- controles e segurança: **O que é / O que protege / Se faltar** (padrão nascido no Score de Cyber do hub)
- cálculo: **Como é calculado** + fonte dos dados

Texto livre de uma linha (`help="texto"`) só para o autoevidente. Ressalvas e limitações vão em `note`.

## Checklist da página

- [ ] Headline antes do detalhe; KPIs no topo (no máximo 4–5)
- [ ] **Ajuda: `help` do PageHeader preenchido em seções; `hint` em todo KPI/painel/gráfico não trivial (regra 16)**
- [ ] Estados: loading com skeleton da forma real, erro com recuperação, vazio com próximo passo
- [ ] Números tabulares em KPIs e métricas (`nf-num` já vem no Kpi)
- [ ] Uma primary por tela; status com ícone + texto
- [ ] Testada nos três temas (auto/claro/escuro) e com teclado
- [ ] Mobile: menu em gaveta via `SidebarMenuButton` + `mobileOpen`; conteúdo legível em 375 px
- [ ] Atalhos da tela registrados com `useHotkey` e descritos no painel "?" 

## Erros de API (regra 50 — texto do catálogo, nunca erro cru)

Tela que falha ao chamar a API mostra `ErrorMessage` (bloco) ou `ErrorPage` (página inteira), alimentado pelo helper `mapApiError`, que traduz a resposta RFC 9457 no texto curado do catálogo de mensagens do repositório de standards:

```tsx
import { ErrorMessage, ErrorPage, mapApiError } from '@org-neoflip/ui'

// no fluxo de dados da tela:
try {
  const r = await fetch('/api/relatorios')
  if (!r.ok) throw await erroDeResposta(r)   // helper do produto: { status, body }
  ...
} catch (falha) {
  // fetch sem resposta: { kind: 'offline' }; abort por tempo: { kind: 'timeout' }
  setErro(mapApiError(falha))
}

// na tela:
if (erro) return <ErrorMessage error={erro} onRetry={() => carregar()} />
// erro que derruba a página inteira:
if (erroFatal) return <ErrorPage error={erroFatal} onRetry={recarregar}><a href="/">Voltar ao início</a></ErrorPage>
```

Regras:
- **Nunca** `error.message` de exceção JavaScript, `detail` de code desconhecido nem texto técnico do servidor na tela — o texto vem do catálogo via `mapApiError` (`detail` só entra quando o `code` é conhecido, porque aí é texto curado em pt-BR).
- O `request_id` do corpo de erro aparece como código de referência copiável — é a ponte com o suporte e com os logs do backend.
- "Tentar novamente" só aparece quando o catálogo marca o erro como transitório (`retryable`) e a tela passa `onRetry`.
- `ErrorState` continua para estados simples sem contrato RFC 9457 (ex.: fallback de boundary); erro de API usa sempre `ErrorMessage`/`ErrorPage`.
- Os valores digitados pelo usuário nunca aparecem nos itens de validação 422 — só os campos.
