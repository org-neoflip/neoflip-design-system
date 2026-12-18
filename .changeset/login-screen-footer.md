---
"@org-neoflip/ui": minor
---

Novidades na tela de login: `LoginScreen` ganha a prop opcional `footer` (renderizada no fim do cartão, após o formulário) e o novo componente `LoginFooter` padroniza o rodapé com marca NeoFlip e texto legal — sem CSS próprio nos produtos. O tamanho do logo do produto no painel de marca passa a ser fixo pelo DS (`calc(--nf-s12 * 4)`), então os produtos não declaram mais altura inline no `logo`.
