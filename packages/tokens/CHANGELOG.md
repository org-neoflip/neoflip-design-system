# Changelog — @org-neoflip/tokens

## 0.9.0

### Minor Changes

- e208989: Tokens de cor de link adicionados nos dois temas: `--nf-link`, `--nf-link-hover`, `--nf-link-active` e `--nf-link-disabled`, base do componente Link novo. `link`/`link-hover` espelham os valores de `primary-text`/`primary-hover`; `link-active` é inédito (medido >= 4,5:1 em bg/surface/surface2); `link-disabled` espelha `muted`. Mudança puramente aditiva — nenhum token existente alterado.

## 0.8.0

### Minor Changes

- 7ba8c6d: Tokens `--nf-hero-a` (`#0B1230`) e `--nf-hero-b` (`#2A1B6B`) nos dois temas — par de cores do gradiente navy→roxo do hero do wireframe NeoFlip ONE (chip de lockup de produto, hero banners). O gradiente exato de duas paradas passa a ser `linear-gradient(135deg, var(--nf-hero-a), var(--nf-hero-b))` nos produtos.

## 0.7.0

### Minor Changes

- 9276f87: DataTable e Pagination na anatomia canônica do wireframe (regra 40 revisada): busca à esquerda com ícone de lupa (altura 34), chips de filtro pill em seguida, cabeçalho versalhete 700 11/1, corpo 400 13/1.5 com célula 12/14, ordenação com glifos de texto ↑/↓/↕, paginação 32×32 com «‹›» e faixa "primeiro–último de N registros". Tokens ganham o degrau fs-10.

## 0.5.0

### Minor Changes

- a3de862: Famílias de cor estendidas sky/cyan/orange/violet/teal (fg/bg e linhas de borda onde usadas) nos temas claro e escuro — cores categoriais para provedores de nuvem e tipos de ativo de IA. Nascem da migração D-01 do hub: são os valores que a paleta paralela dele já usava (e que já passava em AA), agora na fonte única. Pares fg/bg protegidos por teste de contraste em `packages/charts/src/palette.contrast.test.ts`.

### Patch Changes

- b04701f: Correções das quatro violações de acessibilidade que estavam pendentes de decisão (axe WCAG AA, medidas em navegador real):

  - **Tokens `seq-4` clareados o mínimo possível** — light `#8E5CEE`→`#9160EE` (contraste com a tinta escura sobe de 4,38 para **4,56:1**) e dark `#8B5CF6`→`#8E60F6` (4,42→**4,60:1**). Os valores anteriores estavam em "zona morta" (nem tinta escura nem branca alcançavam 4,5:1 no texto de 11px do heatmap). Mudança visualmente imperceptível (delta RGB ≈5); a paleta não muda de identidade. O emparelhamento tinta×degrau agora é protegido por teste de contraste (`palette.contrast.test.ts`).
  - **`aria-hidden-focus` nos gráficos**: a camada do `Pie` do recharts levava `tabindex=0` mesmo com `accessibilityLayer={false}` — corrigido com `rootTabIndex={-1}`; o plot continua oculto para AT porque a tabela de dados equivalente é o substituto acessível.
  - **`NotificationBell`**: contador visível agora compõe naturalmente o nome acessível (padrão sr-only) em vez de `aria-label` duplicado — leitor de tela anuncia "Notificações N não lidas" e controle por voz encontra o número visível.
  - **`Card` não vira mais marco (landmark) automaticamente**: página com muitos cartões nomeados é mais ruidosa que útil para navegação por marcos, e títulos repetidos violam `landmark-unique`. O cartão vira região nomeada somente quando o consumidor passa `aria-label`/`aria-labelledby` explicitamente. Comportamento de AT mais correto; nenhuma mudança visual.
  - **`ProfileMenu` recolhido**: nome acessível passa a incluir as iniciais visíveis do avatar (`"AD Adriano Dias"`) — controle por voz encontra o que está na tela.

  Todos os marcadores `a11y: todo` foram removidos: as 115 stories passam no axe em modo erro sem exceções.

Reconstruído retroativamente a partir de tags e mensagens de commit. Versões anteriores a 0.3.0 não puderam ser reconstruídas com segurança.

## [0.4.2] — 2026-12-16

### Adicionado

- Token `sidebar-hover` (hover da barra lateral em marinho suave).

## [0.4.1] — 2026-12-16

### Adicionado

- Gradientes de ação e de título em azul.

## [0.4.0] — 2026-12-16

### Alterado

- Azul volta a ser `primary` (reverte a experiência do violeta em produto).

## [0.3.1] — 2026-12-16

### Adicionado

- Suporte ao hover de sidebar em marinho suave.

## [0.3.0] — 2026-12-16

### Alterado

- Violeta `#7C3AED` como `primary`; título de página em degradê `gradient-title`.
