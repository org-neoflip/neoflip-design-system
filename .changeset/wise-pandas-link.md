---
"@org-neoflip/ui": minor
---

Componente `Link` novo com as variantes `inline`, `nav`, `action`, `external` e `subtle` — o padrão único de links do design system. Inline sempre sublinhado (1px, offset 3px, sublinhado a 40% via color-mix; hover com 2px em cor cheia); nav sem sublinhado em repouso; action com seta que se desloca 3px no hover (140ms); external com ícone, `target="_blank" rel="noopener noreferrer"` e aviso oculto "(abre em nova aba)" configurável por `newTabLabel`; subtle na cor de texto com sublinhado discreto. Estados hover/focus-visible/active/disabled em todas, transição de 120ms, `prefers-reduced-motion` e `forced-colors` cobertos. Composição com roteadores pela prop `render` (estilo Base UI). A classe utilitária `.nf-sr-only` moveu de `data-table.css` para `base.css` com a mesma declaração — sem mudança visual.
