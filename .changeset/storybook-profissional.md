---
"@org-neoflip/ui": patch
"@org-neoflip/charts": patch
---

Correções de acessibilidade medidas pelo axe (WCAG AA) nas stories: legenda de gráfico interativa sem `aria-hidden` quando contém botões de alternar série (chart); estrutura ARIA da lista do `CommandPalette` corrigida — itens com `role="presentation"` envolvendo as opções, eliminando o conflito `listbox`/`listitem`; `SlaBadge` com `role="img"` para que o `aria-label` seja válido em vez de atributo proibido em elemento sem papel. Demais violações detectadas (contraste da paleta categórica de gráficos, `aria-hidden-focus` no plot, rótulo do sino de notificações, marcos duplicados em composições) ficam documentadas como pendências de decisão de design, marcadas `a11y: { test: 'todo' }` nos arquivos de stories afetados.
