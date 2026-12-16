# Publicação do Storybook e regressão visual

## Publicação (estática, sem custo)

O Storybook compila para HTML estático: `npm -w @org-neoflip/storybook run build` gera `apps/storybook/storybook-static`. Opções de hospedagem:

1. **GitHub Pages no próprio repositório** (recomendado): o repositório é privado, então o Pages fica restrito a quem tem acesso — adequado para um design system interno. Adicione ao `ci.yml` um job que publica `storybook-static` com `actions/upload-pages-artifact` + `actions/deploy-pages` (precisa de `pages: write` e `id-token: write` nas permissões e do Pages habilitado nas configurações do repositório — passo manual do dono do repo).
2. **Chromatic** (grátis para open source; em conta privada entra no plano pago da organização): além de hospedar, faz a regressão visual abaixo.

## Regressão visual

O caminho mantido é o Chromatic, que captura cada história nos dois temas e aprova diffs por PR:

1. Criar o projeto em chromatic.com com a conta da organização e guardar o token como segredo `CHROMATIC_PROJECT_TOKEN` no repositório (passo manual do Adriano ou do JP).
2. Adicionar ao `ci.yml`:

```yaml
      - uses: chromaui/action@latest
        with:
          projectToken: ${{ secrets.CHROMATIC_PROJECT_TOKEN }}
          workingDir: apps/storybook
```

Enquanto o segredo não existir, a captura por tema já é coberta localmente pelo painel de acessibilidade (axe) nas histórias e pelos testes de contraste dos pacotes — e a revisão visual manual segue sendo critério de aceite da norma (regras.md, "Verificações").
