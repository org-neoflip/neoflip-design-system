---
"@org-neoflip/ui": patch
"@org-neoflip/charts": patch
"@org-neoflip/tokens": patch
---

Correções das quatro violações de acessibilidade que estavam pendentes de decisão (axe WCAG AA, medidas em navegador real):

- **Tokens `seq-4` clareados o mínimo possível** — light `#8E5CEE`→`#9160EE` (contraste com a tinta escura sobe de 4,38 para **4,56:1**) e dark `#8B5CF6`→`#8E60F6` (4,42→**4,60:1**). Os valores anteriores estavam em "zona morta" (nem tinta escura nem branca alcançavam 4,5:1 no texto de 11px do heatmap). Mudança visualmente imperceptível (delta RGB ≈5); a paleta não muda de identidade. O emparelhamento tinta×degrau agora é protegido por teste de contraste (`palette.contrast.test.ts`).
- **`aria-hidden-focus` nos gráficos**: a camada do `Pie` do recharts levava `tabindex=0` mesmo com `accessibilityLayer={false}` — corrigido com `rootTabIndex={-1}`; o plot continua oculto para AT porque a tabela de dados equivalente é o substituto acessível.
- **`NotificationBell`**: contador visível agora compõe naturalmente o nome acessível (padrão sr-only) em vez de `aria-label` duplicado — leitor de tela anuncia "Notificações N não lidas" e controle por voz encontra o número visível.
- **`Card` não vira mais marco (landmark) automaticamente**: página com muitos cartões nomeados é mais ruidosa que útil para navegação por marcos, e títulos repetidos violam `landmark-unique`. O cartão vira região nomeada somente quando o consumidor passa `aria-label`/`aria-labelledby` explicitamente. Comportamento de AT mais correto; nenhuma mudança visual.
- **`ProfileMenu` recolhido**: nome acessível passa a incluir as iniciais visíveis do avatar (`"AD Adriano Dias"`) — controle por voz encontra o que está na tela.

Todos os marcadores `a11y: todo` foram removidos: as 115 stories passam no axe em modo erro sem exceções.
