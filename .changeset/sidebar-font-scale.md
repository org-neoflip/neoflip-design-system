---
"@org-neoflip/ui": patch
---

Sidebar na escala tipográfica do wireframe ONE: item principal 12px (era 13), subitem 11px (era 12), busca do menu 11px (era 12); removido o min-height de 40px/32px que esticava os itens — densidade do menu agora é a do wireframe (~30px por item, padding 8/12). Submenu na anatomia do wireframe: trilho vertical contínuo (border-left em cada subitem, accent no ativo, substituindo a barra de 3px), mais respiro vertical (8px) e indentação de 12+24px.

Sidebar ganha a prop `navFooter` (conteúdo preso ao fim da navegação, acima da linha divisória do rodapé — casa o 'Ajuda e tour' com a anatomia de referência); fonte do HelpCenter acompanha a escala do menu (12px); tipografia do ProfileMenu na escala miúda do menu (nome 11px, subtítulo 10px) conforme referência.
