# Changelog — @org-neoflip/charts

## 0.9.1

### Patch Changes

- c9c97e2: Correções de acessibilidade medidas pelo axe (WCAG AA) nas stories: legenda de gráfico interativa sem `aria-hidden` quando contém botões de alternar série (chart); estrutura ARIA da lista do `CommandPalette` corrigida — itens com `role="presentation"` envolvendo as opções, eliminando o conflito `listbox`/`listitem`; `SlaBadge` com `role="img"` para que o `aria-label` seja válido em vez de atributo proibido em elemento sem papel. Demais violações detectadas (contraste da paleta categórica de gráficos, `aria-hidden-focus` no plot, rótulo do sino de notificações, marcos duplicados em composições) ficam documentadas como pendências de decisão de design, marcadas `a11y: { test: 'todo' }` nos arquivos de stories afetados.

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
