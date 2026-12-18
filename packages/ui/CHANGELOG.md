# Changelog — @org-neoflip/ui

## 0.18.0

### Minor Changes

- 77c8697: Novidades na tela de login: `LoginScreen` ganha a prop opcional `footer` (renderizada no fim do cartão, após o formulário) e o novo componente `LoginFooter` padroniza o rodapé com marca NeoFlip e texto legal — sem CSS próprio nos produtos. O tamanho do logo do produto no painel de marca passa a ser fixo pelo DS (`calc(--nf-s12 * 4)`), então os produtos não declaram mais altura inline no `logo`.
- 2c02c60: Novos componentes na API pública: `RadioGroup` (opções exclusivas com bolinha e rótulo clicável), `Popover` (painel flutuante ancorado a gatilho, para conteúdo denso sob demanda) e `Menu` (menu suspenso de ações). Os três usam as bases do Base UI já presentes no pacote, seguem os tokens de espaço/raio/cor, têm stories com documentação e controles, play functions executadas no CI e testes de interação e acessibilidade.

### Patch Changes

- c9c97e2: Correções de acessibilidade medidas pelo axe (WCAG AA) nas stories: legenda de gráfico interativa sem `aria-hidden` quando contém botões de alternar série (chart); estrutura ARIA da lista do `CommandPalette` corrigida — itens com `role="presentation"` envolvendo as opções, eliminando o conflito `listbox`/`listitem`; `SlaBadge` com `role="img"` para que o `aria-label` seja válido em vez de atributo proibido em elemento sem papel. Demais violações detectadas (contraste da paleta categórica de gráficos, `aria-hidden-focus` no plot, rótulo do sino de notificações, marcos duplicados em composições) ficam documentadas como pendências de decisão de design, marcadas `a11y: { test: 'todo' }` nos arquivos de stories afetados.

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
