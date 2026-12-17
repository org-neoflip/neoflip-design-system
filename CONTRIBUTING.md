# Como contribuir

1. **Componente novo entra aqui, por PR.** Produtos não rodam `shadcn add` nem editam componentes do `@org-neoflip/ui`.
2. Só tokens `--nf-*`: `npm run tokens:check` barra hex, rgb e px soltos.
3. Todo componente: tema claro, escuro e automático; foco visível; alvo mínimo 24 px (controles 32/40/48); `prefers-reduced-motion` respeitado; ícones só do Lucide (marcas ficam em `@org-neoflip/brands`).
4. Uma história no Storybook por componente, com teste axe sem violações.
5. Uma única ação primária por tela; variantes de botão: primário, secundário, ghost, perigo e `success`.
6. Mudança de token ou regra: primeiro no repositório de standards (`tokens.json`, `regras.md`, `components.yaml`), depois `npm run tokens:sync`.
7. Revisão por um segundo sócio antes do merge. Dono do `@org-neoflip/ui`: Adriano.
8. **Toda mudança em `packages/` traz changeset** (`npm run changeset`) — versionamento e depreciação em `docs/VERSIONING.md`. O CI falha sem ele.
