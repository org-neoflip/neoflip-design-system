---
"@org-neoflip/ui": minor
---

TablePanel: a composição canônica de painel de tabela (regra 40) passa a viver no pacote — cartão sem cabeçalho redundante, toolbar dentro da tabela e paginação fechando o painel. Produtos não montam mais Card + DataTable + Pagination à mão: a composição manual era a fonte dos painéis divergentes. Stories do storybook reescritas no padrão, com o contrato de ordem e variante das ações da toolbar (utilitários em secondary com a mesma variante, ação primária por último).
