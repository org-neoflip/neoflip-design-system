# Notas para agentes (Devin/Claude) neste repositório

- **WSL + /mnt/c:** os workers do vitest NÃO iniciam a partir do disco Windows (`Timeout waiting for worker`). Espelhe o repo no filesystem nativo e rode lá:
  `tar cf - --exclude=.git . | (cd ~/dswork && tar xf -)` e depois `cd ~/dswork/packages/ui && npx vitest run`. Fonte alterada depois do espelho: sincronize com `rsync -a --exclude=node_modules packages apps ~/dswork/`.
- **Verificação completa antes de publicar:** `npm run tokens:check`, typecheck+test+build de ui e charts, typecheck+build do storybook, `node --test` em brands.
- **Tokens:** `tokens.json` só se edita no repositório de standards (`normas/design-system/tokens.json`); aqui entra por `npm run tokens:sync -- <caminho-standards>` seguido de `npm run tokens:build`. O lint `tokens:check` barra hex/rgb/px soltos (use `nf-lint-ignore` com justificativa nos casos estruturais).
- **Comentários CSS:** nunca escreva `--nf-*/` dentro de comentário — o `*/` fecha o bloco e quebra o build (lightningcss).
