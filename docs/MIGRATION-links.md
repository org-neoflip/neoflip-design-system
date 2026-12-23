# Migração — padrão novo de links

Guia para migrar os produtos dos estilos antigos de link para o componente `Link` (`@org-neoflip/ui`), introduzido na minor que deprecia `TextLink` e `ActionLink`. Os componentes antigos **continuam funcionando** por no mínimo 2 minors — migre sem pressa, mas não crie uso novo deles.

## Tabela: estilo antigo → novo

| Antigo | Novo | O que muda visualmente |
| --- | --- | --- |
| `<TextLink>` | `<Link variant="nav">` | mesma anatomia (sem sublinhado em nenhum estado, peso 400, um degrau tipográfico abaixo do corpo — ações auxiliares ficam em segundo plano visual); a cor passa pelos tokens `--nf-link*` (mesmos valores do azul atual) |
| `TextLink` com `align` | `<Link variant="nav" className="nf-link-align--start|center|end">` | o alinhamento virou utilitário permanente; as classes `nf-textlink--*` são aliases depreciados |
| `renderLink` do TextLink | prop `render` do Link (estilo Base UI): `render={<RouterLink to="/x" />}` | o elemento do roteador recebe as classes e as props de acessibilidade mescladas |
| `<ActionLink>` | `<Link variant="action">` | a seta se desloca **3px** (antes 2px) no hover em 140ms; o peso passa a 500 e o tamanho é herdado do contexto (antes 600/12px fixos) |
| `ActionLink` com `arrow={false}` | `<Link variant="action" icon={null}>` | sem mudança visual |
| `<a>` solto em texto corrido | `<Link variant="inline">` | agora **sempre sublinhado** (1px, offset 3px, sublinhado a 40% da cor); no hover o sublinhado engrossa para 2px em cor cheia |
| `<a target="_blank">` manual | `<Link variant="external">` | ícone externo, `rel="noopener noreferrer"` garantido e aviso oculto "(abre em nova aba)" para leitor de tela, configurável por `newTabLabel` |
| link em tabela densa | `<Link variant="subtle">` | cor de texto primária com sublinhado discreto; no hover vira azul |

## Sem equivalente direto

- **`href="#"` ou `<a>` com `onClick` para executar ação**: não é link — use `Button`. A navegação é o que define o link: muda de página/rota ou abre destino externo.
- **Links dentro da sidebar escura**: continuam usando os tokens próprios da sidebar (`nf-sidebar__link`). O azul `--nf-link` mede 3,00:1 sobre o fundo escuro da sidebar no tema claro — abaixo do mínimo de 4,5:1 — e por isso não entra nesse contexto.

## Depreciados (não use em código novo)

| Item | Substituto | Remoção |
| --- | --- | --- |
| `TextLink` | `Link variant="nav"` | após 2 minors |
| `ActionLink` | `Link variant="action"` | após 2 minors |
| classe `nf-textlink` | `Link variant="nav"` (virou alias visual — ver nota) | após 2 minors |
| classe `nf-actionlink` | `Link variant="action"` (idem) | após 2 minors |
| classes `nf-textlink--start/center/end` | `nf-link-align--start/center/end` | após 2 minors |

**Nota sobre os aliases visuais:** quem usa as classes `nf-textlink`/`nf-actionlink` diretamente em `<a>` (sem componente) passa a receber o estilo do padrão novo automaticamente — as classes antigas foram unificadas às regras novas em `link.css`. Isso é intencional: todo o design system fala uma língua só. Se algum layout depender do tamanho fixo 12px/peso 600 do action-link antigo, ajuste no consumidor ao migrar.

## Estados cobertos pelo padrão novo (não reimplemente)

Hover, focus-visible (anel `--nf-focus`), active (`--nf-link-active`), disabled (`aria-disabled`, sem `href`, fora da ordem de tabulação), transição de 120ms, `prefers-reduced-motion`, `forced-colors` (o link continua visível e sublinhado no alto contraste do Windows). **Não existe estilo de visitado** — decisão do padrão.

## Checklist de migração por produto

1. Trocar os usos de `TextLink`/`ActionLink` pela variante correspondente (a tabela acima).
2. Trocar `<a>` soltos em texto corrido por `Link variant="inline"`; em tabelas por `subtle`; menus/cabeçalhos por `nav`.
3. Todo `target="_blank"` vira `variant="external"` — `rel` e aviso de nova aba vêm de graça.
4. `<a>` que executa ação vira `Button` (com `render` se precisar de aparência específica).
5. Remover estilos próprios de link (cor, sublinhado, hover) que ficarem sem uso.
