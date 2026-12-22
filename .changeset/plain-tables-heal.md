---
"@org-neoflip/ui": patch
---

Corrige pendências de acessibilidade/robustez apontadas pelas stories em navegador: a busca da `Topbar` passa a ter nome acessível derivado do texto visível (incluindo o atalho exibido) e a cópia do código de referência do `ErrorMessage` ganha fallback para contextos em que a Clipboard API é negada.
