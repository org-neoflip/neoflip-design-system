# NeoFlip Design System

Pacotes de código do design system NeoFlip. A **norma** (regras, `tokens.json`, `components.yaml`) vive no repositório `neoflip-engineering-standards`; aqui ficam os pacotes que a aplicam.

| Pacote | O que é | Estado |
|---|---|---|
| `@neoflip/tokens` | CSS `--nf-*` (claro, escuro, automático) gerado de `tokens.json` | estrutura pronta |
| `@neoflip/ui` | Componentes React: Base UI + Lucide, CSS com tokens | primeiro corte completo (Button, Badge, Tabs, ThemeSwitch, ProfileMenu e Sidebar); demais componentes por demanda |
| `@neoflip/brands` | Logos e marcas dos produtos (fora do Lucide) | vazio |
| `apps/storybook` | Uma história por componente, tema no seletor da barra, painel de acessibilidade (axe) | pronto: `npm -w @neoflip/storybook run dev` |

Decisões (dono do `@neoflip/ui`: Adriano): Base UI, azul `#1E6BFF`, GitHub Packages privado. Proposta completa: `docs/PROPOSTA_REPOSITORIO_DESIGN_SYSTEM.md` no repositório `neoflip-hub`.

## Comandos

```bash
npm run tokens:sync -- ~/dev/neoflip-engineering-standards   # copia tokens.json da norma
npm run tokens:build                                         # gera packages/tokens/dist/tokens.css
npm run tokens:check                                         # barra hex, rgb e px soltos
```

`tokens.json` é editado só no repositório de standards (o `build.py` de lá reprova contraste abaixo do WCAG 2.2 AA). Aqui ele é copiado por `tokens:sync`, nunca editado à mão.

## Registro de pacotes

GitHub Packages privado (`.npmrc`). Defina `NODE_AUTH_TOKEN` com um token de leitura no ambiente; nunca grave token no repositório.
