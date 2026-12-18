---
"@org-neoflip/ui": patch
---

Corrige botão `ghost` com ícone e texto: o seletor `:has(> svg:only-child)` tratava o SVG como único filho mesmo com texto ao lado (nós de texto não contam), esmagando o botão em formato só-ícone e sobrepondo o rótulo. A detecção de botão só-ícone agora usa apenas `data-icon-only`.
