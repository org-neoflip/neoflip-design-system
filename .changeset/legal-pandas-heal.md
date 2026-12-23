---
"@org-neoflip/ui": minor
---

`TextLink` e `ActionLink` depreciados: continuam funcionais por no mínimo 2 minors, agora como aliases do `Link` novo (variantes `nav` e `action`), com `@deprecated` na tipagem e aviso único no console em desenvolvimento. **Mudança visual intencional**: a seta do action-link se desloca 3px (antes 2px) e o peso/tamanho passam a 500/herdado; as classes `nf-textlink`/`nf-actionlink` usadas diretamente também passam a renderizar o padrão novo. Alinhamentos de formulário viraram os utilitários permanentes `nf-link-align--start/center/end` (nomes antigos seguem como aliases depreciados). Breadcrumb adota os tokens `--nf-link*` e o hover do padrão nav. Guia completo em `docs/MIGRATION-links.md`.
