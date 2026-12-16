# NeoFlip Design System

Pacotes de código do design system NeoFlip. A **norma** (regras, `tokens.json`, `components.yaml`) vive no repositório `neoflip-engineering-standards`; aqui ficam os pacotes que a aplicam.

| Pacote | O que é | Estado |
|---|---|---|
| `@org-neoflip/tokens` | CSS `--nf-*` (claro, escuro, automático) gerado de `tokens.json` | estrutura pronta |
| `@org-neoflip/ui` | Componentes React: Base UI + Lucide, CSS com tokens | Button, Badge, Tabs, ThemeSwitch, ProfileMenu, Sidebar, FormField, Input, Textarea, Select, Checkbox, Switch, Alert, Tooltip, Dialog, Toast, Card, DataTable (busca, chips de filtro, seleção e densidade), Pagination, PageHeader, Kpi (hero + contagem animada), EmptyState, ErrorState, InfoHint, Skeleton (tabela/cartão/gráfico/KPI) e Spinner, Progress, Drawer, CommandPalette, Ring e QuotaMeter, Avatar, Breadcrumb, StatDelta, Stepper, TagInput, Combobox e DateRangePicker; utilitários `nf-rise`, `nf-glass`, `nf-hero`, `nf-glow-*` e `nf-num`; hooks `useCountUp`/`usePrefersReducedMotion` |
| `@org-neoflip/charts` | `BarChart`, `AreaChart` (gradiente sob a linha), `LineChart`, `DonutChart`, `ComboChart`, `RadarChart`, `Treemap`, `MatrixChart`, `Sparkline` e `Heatmap` sobre Recharts: paleta `--nf-chart-1..10` + escalas sequencial/divergente (fonte única no `tokens.json` do standards), `annotations` (linha de meta e faixa de projeção), legenda interativa que oculta série, tooltip crosshair, animação de entrada (desligada em movimento reduzido) e tabela equivalente para leitor de tela | Peer: `recharts >= 3`. Importe `@org-neoflip/charts/styles.css` além dos tokens |
| `@org-neoflip/brands` | Logos e marcas dos produtos (fora do Lucide) | lockup/mark/ícone dos 5 produtos + marca NeoFlip, em `assets/` com teste de existência |
| `apps/storybook` | Uma história por componente, tema no seletor da barra, painel de acessibilidade (axe) | pronto: `npm -w @org-neoflip/storybook run dev`; publicação e regressão visual: `docs/STORYBOOK_PUBLICACAO.md` |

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


## Documentos

- `docs/COMPOSICAO.md`: modelos de página (dashboard, listagem, formulário) — comece toda tela nova por eles.
- `docs/STORYBOOK_PUBLICACAO.md`: como publicar o Storybook e ligar regressão visual.
