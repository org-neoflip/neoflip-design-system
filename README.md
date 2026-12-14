# NeoFlip Design System

Pacotes de código do design system NeoFlip. A **norma** (regras, `tokens.json`, `components.yaml`) vive no repositório `neoflip-engineering-standards`; aqui ficam os pacotes que a aplicam.

| Pacote | O que é | Estado |
|---|---|---|
| `@org-neoflip/tokens` | CSS `--nf-*` (claro, escuro, automático) gerado de `tokens.json` | estrutura pronta |
| `@org-neoflip/ui` | Componentes React: Base UI + Lucide, CSS com tokens | Button, Badge, Tabs, ThemeSwitch, ProfileMenu, Sidebar e, na onda 1, FormField, Input, Textarea, Select, Checkbox e Switch, e na onda 2 Alert, Tooltip, Dialog e Toast, e na onda 3 Card, DataTable e Pagination, e na onda 4 PageHeader, Kpi, EmptyState, InfoHint, Skeleton e Spinner, e Progress; demais componentes por demanda |
| `@org-neoflip/charts` | `BarChart`, `AreaChart`, `LineChart`, `DonutChart` (rosca) e `ComboChart` (barras, linhas, áreas e faixa), `RadarChart`, `Treemap` e `MatrixChart` (dispersão com quadrantes) sobre Recharts: cores `--nf-chart-1..6` (contraste ≥ 3:1 nos dois temas), tooltip e legenda com tokens, tabela equivalente para leitor de tela | Peer: `recharts >= 3`. Importe `@org-neoflip/charts/styles.css` além dos tokens. A paleta `--nf-chart-*` vive aqui até ser promovida ao `tokens.json` do standards |
| `@org-neoflip/brands` | Logos e marcas dos produtos (fora do Lucide) | vazio |
| `apps/storybook` | Uma história por componente, tema no seletor da barra, painel de acessibilidade (axe) | pronto: `npm -w @org-neoflip/storybook run dev` |

Decisões (dono do `@org-neoflip/ui`: Adriano): Base UI, azul `#1E6BFF`, GitHub Packages privado. Proposta completa: `docs/PROPOSTA_REPOSITORIO_DESIGN_SYSTEM.md` no repositório `neoflip-hub`.

## Comandos

```bash
npm run tokens:sync -- ~/dev/neoflip-engineering-standards   # copia tokens.json da norma
npm run tokens:build                                         # gera packages/tokens/dist/tokens.css
npm run tokens:check                                         # barra hex, rgb e px soltos
```

`tokens.json` é editado só no repositório de standards (o `build.py` de lá reprova contraste abaixo do WCAG 2.2 AA). Aqui ele é copiado por `tokens:sync`, nunca editado à mão.

## Registro de pacotes

GitHub Packages privado (`.npmrc`). Defina `NODE_AUTH_TOKEN` com um token de leitura no ambiente; nunca grave token no repositório.

## Nome dos pacotes

O escopo é `@org-neoflip` (e não `@neoflip`, como na ADR-0007) porque o GitHub Packages exige que o escopo npm seja igual ao nome do dono da organização (`org-neoflip`). Decisão de Adriano em 12/12/2026; reverter se o registro mudar.
