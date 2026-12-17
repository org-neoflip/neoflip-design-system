# Versionamento e depreciação — @org-neoflip/*

Regra obrigatória para todos os pacotes do design system. A norma correspondente para os produtos consumidores está em `neoflip-engineering-standards/normas/versionamento-depreciacao.md`.

## 1. Semver, inclusive em 0.x

Os pacotes seguem semver estrito, com a interpretação de 0.x definida abaixo:

| Bump | Quando |
| --- | --- |
| **patch** (0.x.Y) | correção de defeito, ajuste visual que preserva API e comportamento |
| **minor** (0.X.0) | componente novo, variante nova, token aditivo, prop nova opcional — e também breaking change enquanto 0.x (ver §3) |
| **major** (X.0.0) | somente a partir de 1.0.0; marca breaking change sem exceção |

**Atenção à armadilha do 0.x:** no semver, o intervalo `^0.6.0` **não** resolve para 0.7.0 nem superior — ele cobre apenas `>=0.6.0 <0.7.0`. Foi exatamente isso que congelou o Neoflip-Hub em `@org-neoflip/ui` 0.6.0 enquanto o pacote evoluía para 0.17.0. Consequências práticas:

1. Consumidores devem fixar a faixa **minor exata** (`^0.17.0` só cobre 0.17.x) e atualizar de propósito, lendo o CHANGELOG — nunca assumir que `npm update` traz minors.
2. Recomendação de dependência nos produtos: revisar as versões do design system **a cada início de ciclo**, com o CHANGELOG como entrada obrigatória.
3. Quando a API estabilizar, o objetivo é publicar **1.0.0**: a partir daí `^1.x` volta a receber minors automaticamente e breaking changes passam a ser major com depreciação formal.

## 2. O que é breaking change

É breaking change qualquer alteração que faça código consumidor existente deixar de compilar, rodar ou renderizar como antes:

- remover ou renomear componente, prop, token CSS `--nf-*`, classe `nf-*` ou exportação de `index.ts`
- mudar o tipo ou o significado de uma prop existente
- mudar comportamento padrão visível (ordem de tabulação, densidade padrão, variante padrão)
- remover ou mudar o valor de um token sem manter o nome antigo como alias

Não é breaking: adicionar componente/prop/token novo, correção de bug visual, mudança interna de implementação, reforço de acessibilidade que não remove comportamento.

## 3. Depreciação: janela mínima de 2 minors

Nada é removido sem aviso prévio:

1. **Minor N**: o item é marcado como depreciado — comentário `@deprecated` no TypeScript (aparece na IDE), nota no CHANGELOG e, quando fizer sentido, aviso em `console.warn` em desenvolvimento. O item continua funcionando.
2. **Minors N+1 e N+2**: o item depreciado continua presente e funcional.
3. **Minor N+3 ou posterior**: a remoção pode acontecer, com entrada explícita no CHANGELOG na seção "Removido" indicando o substituto.

Exceção de segurança: se o item depreciado causar problema de segurança, a janela pode ser encurtada — com ADR no repositório de standards.

## 4. Como comunicar

- Todo PR que altera `packages/` inclui um **changeset** (`npm run changeset`). O CI falha sem ele (`scripts/check-changeset.mjs`).
- O workflow `release.yml` abre/atualiza automaticamente o PR **"Version Packages"**: ao ser mergeado, os CHANGELOGs são gerados e as versões sobem — **sem publicar no npm** (publicação continua manual, por `publish.yml`, após tag).
- O CHANGELOG de cada pacote usa as seções: **Adicionado / Alterado / Depreciado / Removido / Corrigido / Segurança**.
- Comunicação aos consumidores: entrada no CHANGELOG é o contrato mínimo; breaking changes e depreciações também são anunciadas no repositório de standards (CHANGELOG.md de lá), que é o que os produtos acompanham.

## 5. CHANGELOG retroativo

Os CHANGELOGs criados na adoção deste processo foram reconstruídos a partir de tags e mensagens de commit. Entradas anteriores às reconstruções estão marcadas como tal; o que não pôde ser verificado não foi inventado.
