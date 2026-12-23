# Changelog — @org-neoflip/ui

## 5.1.2

### Patch Changes

- d7544e0: Corrige o ritmo vertical de avisos no fluxo da página: `Alert` passa a reservar espaço depois de si quando há conteúdo seguinte, sem duplicar o espaço dentro de diálogos, gavetas, autenticação e formulários; `Tabs` passa a separar a lista do conteúdo também quando a tela alterna seções sem `TabPanel`.

## 5.1.1

### Patch Changes

- b1effe8: Refina a anatomia da variante `nav` do `Link` (e do `TextLink` legado, que é alias dela): peso 400 em vez de 500, um degrau tipográfico abaixo do corpo (`--nf-fs-12`, regra 45) e hover sinalizado só pela cor — sem sublinhado em nenhum estado. A navegação auxiliar discreta (ex.: "Esqueci minha senha") passa a segundo plano visual, como mandam as referências de densidade; o alvo de clique de 24px, o anel de foco e o sublinhado forçado em `forced-colors` continuam intactos.

## 5.1.0

### Minor Changes

- ec6970f: Adiciona `CheckboxCard` e `CheckboxCards` para seleção múltipla em cartões com descrição, seguindo a seleção por fundo das regras 17 e 41, com história do padrão de formulário de token no Storybook. O `Select` ganha `width="fit"` para listas curtas em formulário e os textos auxiliares de `footerStart` passam a ter a mesma densidade em `Dialog` e `Drawer`.

## 5.0.0

### Minor Changes

- 9985eb2: `TextLink` e `ActionLink` depreciados: continuam funcionais por no mínimo 2 minors, agora como aliases do `Link` novo (variantes `nav` e `action`), com `@deprecated` na tipagem e aviso único no console em desenvolvimento. **Mudança visual intencional**: a seta do action-link se desloca 3px (antes 2px) e o peso/tamanho passam a 500/herdado; as classes `nf-textlink`/`nf-actionlink` usadas diretamente também passam a renderizar o padrão novo. Alinhamentos de formulário viraram os utilitários permanentes `nf-link-align--start/center/end` (nomes antigos seguem como aliases depreciados). Breadcrumb adota os tokens `--nf-link*` e o hover do padrão nav. Guia completo em `docs/MIGRATION-links.md`.
- 840d448: Componente `Link` novo com as variantes `inline`, `nav`, `action`, `external` e `subtle` — o padrão único de links do design system. Inline sempre sublinhado (1px, offset 3px, sublinhado a 40% via color-mix; hover com 2px em cor cheia); nav sem sublinhado em repouso; action com seta que se desloca 3px no hover (140ms); external com ícone, `target="_blank" rel="noopener noreferrer"` e aviso oculto "(abre em nova aba)" configurável por `newTabLabel`; subtle na cor de texto com sublinhado discreto. Estados hover/focus-visible/active/disabled em todas, transição de 120ms, `prefers-reduced-motion` e `forced-colors` cobertos. Composição com roteadores pela prop `render` (estilo Base UI). A classe utilitária `.nf-sr-only` moveu de `data-table.css` para `base.css` com a mesma declaração — sem mudança visual.

### Patch Changes

- Updated dependencies [e208989]
  - @org-neoflip/tokens@0.9.0

## 4.9.0

### Minor Changes

- 75d392c: Adiciona alternância de visibilidade com ícone de olho aos `Input type="password"`: a senha continua mascarada por padrão e o botão "Mostrar senha"/"Ocultar senha" usa Lucide, foco visível, alvo mínimo e `aria-pressed`. A opção pode ser desligada por campo com `passwordVisibilityToggle={false}`.

### Patch Changes

- 26715c1: Corrige pendências de acessibilidade/robustez apontadas pelas stories em navegador: a busca da `Topbar` passa a ter nome acessível derivado do texto visível (incluindo o atalho exibido) e a cópia do código de referência do `ErrorMessage` ganha fallback para contextos em que a Clipboard API é negada.

## 4.8.1

### Patch Changes

- 2cca3d2: Texto honesto sobre o código de referência: o catálogo sincronizado não promete mais código em erro que não o exibe, e o `ErrorMessage` passa a instruir "informe este código ao suporte" apenas quando há `requestId` na tela — a caixa copiável é a portadora da instrução. Sem código, nenhuma menção a código.

## 4.8.0

### Minor Changes

- 3312c16: DataTable com layout fixo por coluna: `width` na definição da coluna reserva a largura e liga o layout fixo da tabela — as colunas restantes dividem o espaço disponível e o truncamento com reticências passa a acontecer na borda real da célula (regra 39), em vez do teto fixo de 36ch. Padrão para a coluna de texto longo principal (descrição, resumo): largura nas colunas estreitas, a de texto sem largura para flexar.

## 4.7.0

### Minor Changes

- edbdb5e: ErrorMessage, ErrorPage e mapApiError: erro de API com o texto do catálogo de mensagens (RFC 9457), botão "Tentar novamente" quando transitório e código de referência copiável para o suporte (regra 50 da norma). Sem breaking changes — ErrorState continua igual.

## 4.6.1

### Patch Changes

- 6aae965: Corrige o alinhamento do `TextLink` (`align`): `align-self` + `justify-self` + margens auto, para centralizar/alinhar tanto em formulários flex em coluna quanto em grids.

## 4.6.0

### Minor Changes

- f6bc660: Adiciona `TextLink` — link de texto para ações utilitárias ("Esqueci minha senha", "Voltar ao login", "Cadastre-se"): cor `primary-text`, peso 500, sem sublinhado em repouso (sublinha no hover), foco visível, `align` para formulários em coluna e `renderLink` para uso com router. Substitui os links de auth com estilo inline nos produtos.

## 4.5.0

### Minor Changes

- 456ce1d: Adiciona `SsoLogin`: acesso via SSO corporativo por slug de organização nas telas de login — botão ghost com ícone de chave que expande o formulário de slug (padrão já usado em FlipMine, FlipOps e FlipGuard).

## 4.4.0

### Minor Changes

- 6dd931b: Painel de formulário (CRUD) renovado: `Dialog variant="form"` troca a faixa azul-marinho por cabeçalho claro com título e descrição agrupados, filete de marca no topo e rodapé tingido fixo (corpo rola sozinho). Novos slots `footerStart` e `requiredNote` ("\* campos obrigatórios") no `Dialog` e no `Drawer`; o `Drawer` ganha o mesmo painel limpo (tamanhos sm/md/lg) e serve de formulário lateral para cadastros longos. Novo `FormSection` para agrupar campos em seções rotuladas.

## 4.3.2

### Patch Changes

- Topbar e scrollbar suave adequados ao lint de tokens (sem px soltos): medidas derivadas de tokens --nf-\*.

## 4.3.1

### Patch Changes

- `Topbar` ganha a prop `leading` para conteúdo à esquerda do campo de busca (botão de menu mobile, seletor de produto), usada pelos shells que já tinham esses elementos na barra superior.

## 4.3.0

### Minor Changes

- - Novo componente `Topbar`: barra superior do shell com busca universal à esquerda (botão que abre a paleta Ctrl+K) e ações à direita. Substitui o título de página que os shells repetiam no topo — o h1 mora só no PageHeader.
  - Foco de campos de texto volta a ter borda azul (`--nf-primary`), em linha fina de 1px, sem o anel de 3px. Vale para Input, Textarea, busca do DataTable, input de chat, TagInput, OtpInput e Combobox.
  - Scrollbars voltam a ser visíveis em versão suave: trilho de 8px, polegar arredondado translúcido em tom muted, trilho transparente, escurece no hover.
  - `PageHeader` não aninha mais `InfoHint` dentro de `InfoHint`: um `help` que já é um elemento `InfoHint` é renderizado como está (corrige o "i dentro de i" ao clicar).

## 4.2.0

### Minor Changes

- bd177dd: Base global passa a esconder o trilho visual das barras de rolagem (janela e containers internos) em todos os produtos consumidores. A rolagem continua funcionando por rodinha, teclado, gesto e arrasto — apenas a afordancia visual permanente some. Decisao validada em produto (NeoFlip Hub, 12/2026): ganha-se a largura antes ocupada pelo trilho e acaba o "pulo" lateral quando uma tela passa a ter rolagem. Produtos que tinham a regra localmente podem remover a duplicata.

## 4.1.0

### Minor Changes

- 59d953c: Foco de campos de texto sem anel azul: Input, Textarea, busca de DataTable, input de chat, TagInput, OtpInput e Combobox passam a mostrar só a borda escurecida (`--nf-text`) no foco, sem o outline de 3px em `--nf-focus`. Botões, links e demais controles mantêm o anel de foco padrão.

## 4.0.0

### Minor Changes

- a4d683c: Badge no padrão do wireframe NeoFlip ONE: preenchimento suave sem borda (padding 3/10, altura pelo conteúdo — sem a altura mínima forçada de 24px) e texto puro por padrão. **Mudança de comportamento:** os status ok/warn/err/info não trazem mais ícone automático — o texto sempre presente já garante que o status não depende só da cor; ícone segue disponível pela prop `icon` em qualquer status.

### Patch Changes

- a64ce6a: Dialog ganha tamanho `xl` (~960px) para modais de gestão com tabela + formulário (ex.: gestão financeira do cliente no ONE) — o `lg` (576px) forçava rolagem interna nesse padrão.
- 47135d7: Select mede pelo conteúdo por padrão (fit-content, min 140px) — em toolbars de filtro ele parava de estourar 100% e empilhar os controles. Dentro de `FormField` continua preenchendo o campo (regra de formulário).
- a4d683c: Select com texto em semibold 12px (600/12, era 400/13) — anatomia dos filtros do wireframe NeoFlip ONE, onde o valor do controle tem o mesmo peso dos demais textos de toolbar. Tamanho `sm` acompanha em 11px.
- 699fffe: Sidebar na escala tipográfica do wireframe ONE: item principal 12px (era 13), subitem 11px (era 12), busca do menu 11px (era 12); removido o min-height de 40px/32px que esticava os itens — densidade do menu agora é a do wireframe (~30px por item, padding 8/12). Submenu na anatomia do wireframe: trilho vertical contínuo (border-left em cada subitem, accent no ativo, substituindo a barra de 3px), mais respiro vertical (8px) e indentação de 12+24px.

  Sidebar ganha a prop `navFooter` (conteúdo preso ao fim da navegação, acima da linha divisória do rodapé — casa o 'Ajuda e tour' com a anatomia de referência); fonte do HelpCenter acompanha a escala do menu (12px); tipografia do ProfileMenu na escala miúda do menu (nome 11px, subtítulo 10px) conforme referência.

- 429f471: TablePanel ganha `actions` no cabeçalho (linha do título, à direita) para filtros de escopo e utilitários do painel — padrão visto no wireframe NeoFlip ONE (toggle + ação em lote). Ações de linha e exportação seguem na toolbar da tabela.
- Updated dependencies [7ba8c6d]
  - @org-neoflip/tokens@0.8.0

## 3.1.3

### Patch Changes

- Card sem divisor horizontal entre cabeçalho e conteúdo, alinhado ao Panel do wireframe — a separação passa a ser só por espaço em branco, ganhando área útil no painel.

## 3.1.2

### Patch Changes

- PageHeader: título recupera o gradiente de marca (`--nf-gradient-title` com `background-clip: text`) e o `letter-spacing: -.02em` do wireframe — a correção de tamanho da 3.1.1 não devia ter removido a cor. Fundo de página segue a norma regra 8 (chapado).

## 3.1.1

### Patch Changes

- 4a41456: PageHeader alinhado à anatomia do wireframe NeoFlip ONE: eyebrow/breadcrumb em 10px, título em `--nf-fs-20` peso 700 com cor sólida `--nf-text` (sem gradiente), subtítulo em `--nf-fs-13` e margem inferior `--nf-s5`. Produtos que usam PageHeader herdam a tipografia correta sem override local.
- 4a41456: TablePanel ganha `title`/`subtitle` opcionais (páginas multipainel, onde o nome não é redundante) e `onPageSizeChange` opcional na paginação; page-header usa `--nf-fs-10` e `--nf-s1` no lugar de px soltos (drift pré-existente que a guarda apontou).

## 3.1.0

### Minor Changes

- db725f5: TablePanel: a composição canônica de painel de tabela (regra 40) passa a viver no pacote — cartão sem cabeçalho redundante, toolbar dentro da tabela e paginação fechando o painel. Produtos não montam mais Card + DataTable + Pagination à mão: a composição manual era a fonte dos painéis divergentes. Stories do storybook reescritas no padrão, com o contrato de ordem e variante das ações da toolbar (utilitários em secondary com a mesma variante, ação primária por último).

## 3.0.2

### Patch Changes

- be65395: Tabela dentro do padding normal do cartão: as linhas separadoras ficam recuadas da borda do painel como na referência do wireframe (regra 40) — `Card flush` é proibido em tabelas e as stories foram corrigidas.

## 3.0.1

### Patch Changes

- 8be7f1e: DataTable: título de coluna ordenável volta ao versalhete da anatomia canônica — navegadores não herdam `text-transform` para dentro de `<button>`, e o cabeçalho ordenável é um botão; o reset saía em title case.

## 3.0.0

### Minor Changes

- 9276f87: DataTable e Pagination na anatomia canônica do wireframe (regra 40 revisada): busca à esquerda com ícone de lupa (altura 34), chips de filtro pill em seguida, cabeçalho versalhete 700 11/1, corpo 400 13/1.5 com célula 12/14, ordenação com glifos de texto ↑/↓/↕, paginação 32×32 com «‹›» e faixa "primeiro–último de N registros". Tokens ganham o degrau fs-10.

### Patch Changes

- Updated dependencies [9276f87]
  - @org-neoflip/tokens@0.7.0

## 2.1.1

### Patch Changes

- Sidebar agora nasce `position: sticky; top: 0; height: 100vh` (regra 47 — shell de rolagem): a janela rola e o menu acompanha, em vez de rolar junto com a página em telas longas. Sem overflow no elemento sticky (a rolagem interna continua na `__nav`, como manda a regra). No mobile a gaveta `fixed` continua sobrepondo.

## 2.1.0

### Minor Changes

- Densidade tipográfica um degrau abaixo em toda a escala (corpo 14→13, tabelas 13/cabeçalho 11, micro-rótulos no piso de 11) e Sidebar com submenus colapsáveis em dois alvos: o rótulo navega ao primeiro filho e a seta (26×26, ghost, chevD/chevU, aria-expanded) expande/recolhe; grupos fechados por padrão exceto o da rota ativa; a busca abre todos os grupos durante o filtro. Decisões validadas no wireframe-neoflip-platform (João Paulo).

## 1.2.1

### Patch Changes

- 2de0161: Marca a prop `tone` do `Kpi` como `@deprecated`: sem efeito visual desde a regra 41 (a faixa do KPI é sempre `--nf-primary`). O significado do indicador vai em `Badge`, texto ou ícone. Stories do Storybook atualizados para as regras 42-44 (`ActionLink`, `HelpCenter`, `Dialog variant="form"` + `nf-form-grid`).

## 1.0.1

### Patch Changes

- 01f2ae1: Corrige botão `ghost` com ícone e texto: o seletor `:has(> svg:only-child)` tratava o SVG como único filho mesmo com texto ao lado (nós de texto não contam), esmagando o botão em formato só-ícone e sobrepondo o rótulo. A detecção de botão só-ícone agora usa apenas `data-icon-only`.

## 1.0.0

### Minor Changes

- 77c8697: Novidades na tela de login: `LoginScreen` ganha a prop opcional `footer` (renderizada no fim do cartão, após o formulário) e o novo componente `LoginFooter` padroniza o rodapé com marca NeoFlip e texto legal — sem CSS próprio nos produtos. O tamanho do logo do produto no painel de marca passa a ser fixo pelo DS (`calc(--nf-s12 * 4)`), então os produtos não declaram mais altura inline no `logo`.
- 2c02c60: Novos componentes na API pública: `RadioGroup` (opções exclusivas com bolinha e rótulo clicável), `Popover` (painel flutuante ancorado a gatilho, para conteúdo denso sob demanda) e `Menu` (menu suspenso de ações). Os três usam as bases do Base UI já presentes no pacote, seguem os tokens de espaço/raio/cor, têm stories com documentação e controles, play functions executadas no CI e testes de interação e acessibilidade.

### Patch Changes

- b04701f: Correções das quatro violações de acessibilidade que estavam pendentes de decisão (axe WCAG AA, medidas em navegador real):

  - **Tokens `seq-4` clareados o mínimo possível** — light `#8E5CEE`→`#9160EE` (contraste com a tinta escura sobe de 4,38 para **4,56:1**) e dark `#8B5CF6`→`#8E60F6` (4,42→**4,60:1**). Os valores anteriores estavam em "zona morta" (nem tinta escura nem branca alcançavam 4,5:1 no texto de 11px do heatmap). Mudança visualmente imperceptível (delta RGB ≈5); a paleta não muda de identidade. O emparelhamento tinta×degrau agora é protegido por teste de contraste (`palette.contrast.test.ts`).
  - **`aria-hidden-focus` nos gráficos**: a camada do `Pie` do recharts levava `tabindex=0` mesmo com `accessibilityLayer={false}` — corrigido com `rootTabIndex={-1}`; o plot continua oculto para AT porque a tabela de dados equivalente é o substituto acessível.
  - **`NotificationBell`**: contador visível agora compõe naturalmente o nome acessível (padrão sr-only) em vez de `aria-label` duplicado — leitor de tela anuncia "Notificações N não lidas" e controle por voz encontra o número visível.
  - **`Card` não vira mais marco (landmark) automaticamente**: página com muitos cartões nomeados é mais ruidosa que útil para navegação por marcos, e títulos repetidos violam `landmark-unique`. O cartão vira região nomeada somente quando o consumidor passa `aria-label`/`aria-labelledby` explicitamente. Comportamento de AT mais correto; nenhuma mudança visual.
  - **`ProfileMenu` recolhido**: nome acessível passa a incluir as iniciais visíveis do avatar (`"AD Adriano Dias"`) — controle por voz encontra o que está na tela.

  Todos os marcadores `a11y: todo` foram removidos: as 115 stories passam no axe em modo erro sem exceções.

- c9c97e2: Correções de acessibilidade medidas pelo axe (WCAG AA) nas stories: legenda de gráfico interativa sem `aria-hidden` quando contém botões de alternar série (chart); estrutura ARIA da lista do `CommandPalette` corrigida — itens com `role="presentation"` envolvendo as opções, eliminando o conflito `listbox`/`listitem`; `SlaBadge` com `role="img"` para que o `aria-label` seja válido em vez de atributo proibido em elemento sem papel. Demais violações detectadas (contraste da paleta categórica de gráficos, `aria-hidden-focus` no plot, rótulo do sino de notificações, marcos duplicados em composições) ficam documentadas como pendências de decisão de design, marcadas `a11y: { test: 'todo' }` nos arquivos de stories afetados.
- Updated dependencies [b04701f]
- Updated dependencies [a3de862]
  - @org-neoflip/tokens@0.5.0

Reconstruído retroativamente a partir de tags e mensagens de commit (ver docs/VERSIONING.md §5). Versões anteriores a 0.6.0 não puderam ser reconstruídas com segurança.

## [0.17.0] — 2026-12-17

### Adicionado

- `DashboardGrid`: painel de entrada moldável pelo usuário — reordenação por arrastar + botões (alternativa a arrastar), três larguras discretas, ocultar/exibir com restauração (regra 38).

## [0.16.0] — 2026-12-17

### Adicionado

- Fechamento dos gaps do wireframe NeoFlip ONE (regras 24–37): controle segmentado, chip de filtro com contagem, `SettingsRow`, `Timeline`, medidor de força de senha, `OtpInput`, `Kanban` com arrastar + alternativa por teclado/menu, família `Chat`, `AiPanel`, desfazer no próprio aviso e lixeira, telas de estado de autenticação, `ImpersonationBanner`, `SlaBadge`, `FileUpload`/`AttachmentChips`. `Avatar` ganha indicador de presença; `Toast` ganha ação.

## [0.15.0] — 2026-12-17

### Adicionado

- Módulo `validation`: validadores e máscaras BR (CEP, CNPJ com dígito verificador, e-mail, celular, telefone); validação no blur e no submit (regra 23).

## [0.14.0] — 2026-12-17

### Adicionado

- `ConfirmDialog`: confirmação obrigatória de ação destrutiva (`role="alertdialog"`, foco inicial no Cancelar, verbo explícito) — regra 22.

## [0.13.0] — 2026-12-16

### Adicionado

- `MatrixEditor`: matriz binária N×N para perfis e permissões (regra 21).

## [0.12.2] — 2026-12-16

### Corrigido

- Acompanha tokens 0.4.2 (`sidebar-hover`) e botão só de ícone.

## [0.12.1] — 2026-12-16

### Alterado

- Botão só de ícone compacto (16px, traço fino, `tone=danger`); hover da Sidebar em marinho suave; seleção de caixa por fundo cinza, nunca borda.

## [0.12.0] — 2026-12-16

### Alterado

- Acompanha tokens 0.3.0 (violeta primary); título em degradê; hover de cartão com sombra e borda de marca.

## [0.11.0] — 2026-12-16

### Adicionado

- `Slider`, `Card` band, `QuotaMeter` panel, `Kpi` brand+lavagem, `PageHeader` eyebrow, `nf-page-bg`.

## [0.10.1] — 2026-12-16

### Corrigido

- `styles.css` passa a importar os 10 CSS que faltavam (ring, stat-delta, drawer...) + guarda no teste.

## [0.10.0] — 2026-12-16

### Adicionado

- Ajuda contextual estruturada vira padrão (regra 16).

## [0.9.0] — 2026-12-16

### Alterado

- Visual do wireframe aplicado aos componentes.

## [0.8.0] — 2026-12-16

### Adicionado

- Gaveta mobile na Sidebar e central de atalhos.

## [0.7.0] — 2026-12-16 (reconstrução incerta)

### Alterado

- Evolução visual completa — identidade e governança. (Conteúdo exato não reconstruído; a entrada cobre a tag v0.7.0.)

## [0.6.0] — 2026-12-14

### Adicionado

- `Progress`. (Versão em uso prolongado no Neoflip-Hub; base de comparação do primeiro grande bump.)

## [0.5.1] — 2026-12-13

### Corrigido

- Listas, dicas e tooltips abrem acima do `Dialog`.
