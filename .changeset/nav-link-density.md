---
"@org-neoflip/ui": patch
---

Refina a anatomia da variante `nav` do `Link` (e do `TextLink` legado, que é alias dela): peso 400 em vez de 500, um degrau tipográfico abaixo do corpo (`--nf-fs-12`, regra 45) e hover sinalizado só pela cor — sem sublinhado em nenhum estado. A navegação auxiliar discreta (ex.: "Esqueci minha senha") passa a segundo plano visual, como mandam as referências de densidade; o alvo de clique de 24px, o anel de foco e o sublinhado forçado em `forced-colors` continuam intactos.
