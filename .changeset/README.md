# Changesets

Cada PR que altera `packages/` traz um arquivo de changeset descrevendo a mudança:

```
npm run changeset
```

Escolha o pacote e o tipo de bump conforme `docs/VERSIONING.md`:
- **patch**: correção, ajuste visual que não muda API
- **minor**: componente/variação nova, token novo (aditivo)
- **major**: só a partir de 1.0.0; em 0.x, breaking change usa **minor** com aviso de depreciação prévio (ver docs/VERSIONING.md)

O CI falha se `packages/` mudar sem changeset (scripts/check-changeset.mjs).
