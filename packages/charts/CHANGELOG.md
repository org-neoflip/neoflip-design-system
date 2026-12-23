# Changelog — @org-neoflip/charts

## 4.0.0

### Patch Changes

- Updated dependencies [e208989]
  - @org-neoflip/tokens@0.9.0

## 3.0.0

### Patch Changes

- Updated dependencies [7ba8c6d]
  - @org-neoflip/tokens@0.8.0

## 2.0.0

### Patch Changes

- Updated dependencies [9276f87]
  - @org-neoflip/tokens@0.7.0

## 1.1.0

### Minor Changes

- Densidade tipográfica um degrau abaixo em toda a escala (corpo 14→13, tabelas 13/cabeçalho 11, micro-rótulos no piso de 11) e Sidebar com submenus colapsáveis em dois alvos: o rótulo navega ao primeiro filho e a seta (26×26, ghost, chevD/chevU, aria-expanded) expande/recolhe; grupos fechados por padrão exceto o da rota ativa; a busca abre todos os grupos durante o filtro. Decisões validadas no wireframe-neoflip-platform (João Paulo).

## 1.0.0

### Patch Changes

- b04701f: Correções das quatro violações de acessibilidade que estavam pendentes de decisão (axe WCAG AA, medidas em navegador real):

  - **Tokens `seq-4` clareados o mínimo possível** — light `#8E5CEE`→`#9160EE` (contraste com a tinta escura sobe de 4,38 para **4,56:1**) e dark `#8B5CF6`→`#8E60F6` (4,42→**4,60:1**). Os valores anteriores estavam em "zona morta" (nem tinta escura nem branca alcançavam 4,5:1 no texto de 11px do heatmap). Mudança visualmente imperceptível (delta RGB ≈5); a paleta não muda de identidade. O emparelhamento tinta×degrau agora é protegido por teste de contraste (`palette.contrast.test.ts`).
  - **`aria-hidden-focus` nos gráficos**: a camada do `Pie` do recharts levava `tabindex=0` mesmo com `accessibilityLayer={false}` — corrigido com `rootTabIndex={-1}`; o plot continua oculto para AT porque a tabela de dados equivalente é o substituto acessível.
  - **`NotificationBell`**: contador visível agora compõe naturalmente o nome acessível (padrão sr-only) em vez de `aria-label` duplicado — leitor de tela anuncia "Notificações N não lidas" e controle por voz encontra o número visível.
  - **`Card` não vira mais marco (landmark) automaticamente**: página com muitos cartões nomeados é mais ruidosa que útil para navegação por marcos, e títulos repetidos violam `landmark-unique`. O cartão vira região nomeada somente quando o consumidor passa `aria-label`/`aria-labelledby` explicitamente. Comportamento de AT mais correto; nenhuma mudança visual.
  - **`ProfileMenu` recolhido**: nome acessível passa a incluir as iniciais visíveis do avatar (`"AD Adriano Dias"`) — controle por voz encontra o que está na tela.

  Todos os marcadores `a11y: todo` foram removidos: as 115 stories passam no axe em modo erro sem exceções.

- c9c97e2: Correções de acessibilidade medidas pelo axe (WCAG AA) nas stories: legenda de gráfico interativa sem `aria-hidden` quando contém botões de alternar série (chart); estrutura ARIA da lista do `CommandPalette` corrigida — itens com `role="presentation"` envolvendo as opções, eliminando o conflito `listbox`/`listitem`; `SlaBadge` com `role="img"` para que o `aria-label` seja válido em vez de atributo proibido em elemento sem papel. Demais violações detectadas (contraste da paleta categórica de gráficos, `aria-hidden-focus` no plot, rótulo do sino de notificações, marcos duplicados em composições) ficam documentadas como pendências de decisão de design, marcadas `a11y: { test: 'todo' }` nos arquivos de stories afetados.
- Updated dependencies [b04701f]
- Updated dependencies [a3de862]
  - @org-neoflip/tokens@0.5.0

Reconstruído retroativamente a partir de tags e mensagens de commit.

## [0.9.0] — 2026-12-17 (reconstrução parcial)

### Adicionado

- Acompanha o fechamento dos gaps do wireframe (regras 24–37), incluindo projeção em gráfico como contorno tracejado sem preenchimento — `projected: true` no `BarChart` (regra 36). Demais itens exatos não reconstruídos.

## [0.8.0] — 2026-12-16

### Alterado

- Brilho sob barras de gráfico; acompanha violeta primary.

## [0.7.0] — 2026-12-16

### Alterado

- Visual do wireframe aplicado aos gráficos.

## [0.5.1] — 2026-12-14

### Corrigido

- Tooltip da matriz sobre o número, valor do treemap e altura xl.

## [0.5.0] — 2026-12-14

### Adicionado

- `RadarChart`, `Treemap` e `MatrixChart`.

## [0.4.0] — 2026-12-14

### Adicionado

- `ComboChart` (barras, linhas, áreas e faixa).

## [0.3.0] — 2026-12-14

### Adicionado

- `DonutChart` (rosca).

## [0.2.1] — 2026-12-13

### Alterado

- Paleta mais vibrante, mantendo contraste >= 3:1.

## [0.2.0] — 2026-12-13

### Alterado

- Paleta mais saturada (azul, laranja, verde-água, violeta, vermelho).

## [0.1.1] — 2026-12-13

### Corrigido

- Eixo de valores mais largo (rótulos não quebram).

## [0.1.0] — 2026-12-13

### Adicionado

- Pacote inicial: `BarChart`, `AreaChart`, `LineChart`.
