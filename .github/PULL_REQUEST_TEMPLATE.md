## O que mudou e por quê

<!-- descreva a intenção; um PR por intenção -->

## Checklist

- [ ] Mudança em `packages/` acompanha **changeset** (`npm run changeset`) — ver docs/VERSIONING.md
- [ ] Documentação: story com autodocs/controles atualizada ou criada
- [ ] Acessibilidade: estados hover/foco/ativo/desabilitado/erro verificados; `npm -w @org-neoflip/ui test` passa (inclui testes de contraste)
- [ ] `npm run tokens:check` passa (sem hex/rgb/px soltos)
- [ ] Build e typecheck passam (`npm -w @org-neoflip/ui run build`, `run typecheck`)
- [ ] Sem breaking change sem depreciação prévia (janela de 2 minors — docs/VERSIONING.md §3)

## Como testar

<!-- comandos e o que observar; cole a saída -->

## Saída dos comandos (evidência)

```
(cole aqui: tokens:check, testes, build)
```

## Não consegui verificar

## Depende de decisão
