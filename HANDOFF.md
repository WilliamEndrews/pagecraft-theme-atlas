# Mesa Criativa · Estúdio Visual de Comunicação

## A. Visão geral

Protótipo frontend navegável para composição estruturada de e-mails. O objetivo é transferir a arquitetura visual e as regras de experiência para o The Table Listen, não integrar o Hub nem definir a stack definitiva.

A navegação oferece Estúdio, Modelos, Identidades, Componentes, Finalidades e Histórico. O estado de documentos acompanha a navegação na sessão. Recarregar restaura os dados demonstrativos; “salvar” sinaliza o rascunho na sessão, não persistência remota. Não há autenticação, banco de dados, envio de mensagens ou credenciais.

Fluxo: escolher modelo → selecionar bloco → editar conteúdo e propriedades → revisar em desktop/tablet/celular → enviar para revisão ou confirmar publicação → consultar a versão preservada. Publicar não publica automaticamente o site Lovable e não envia e-mails.

## B. Design system

- Interface: DM Sans variável, títulos editoriais: Fraunces variável; fontes disponibilizadas como assets locais do projeto. O e-mail usa famílias seguras independentes.
- Tokens semânticos oklch em `src/styles.css`: background, foreground, card, secondary, border, primary, primary-foreground, muted-foreground, detail, success.
- Azul padrão: #edf7ff / #183450 / #ffffff / #f7fbff / #c5ddf0 / #225f99 / #ffffff / #486786 / #f58c47.
- Creme: #f7f3ea / #2a241c / #fffcf7 / #f3eee4 / #d9d0c0 / #2a241c / #f7f3ea / #6b6256 / #c97b3a.
- Blueprint: #152238 / #d8eef8 / #1c2d48 / #213553 / #3a5678 / #7ec8e8 / #122033 / #9bb6cc / #7ec8e8.
- Espectro fixo: coral #ed5362, laranja #f58c47, amarelo #f0cc46, verde #55ad77, azul #4b9ee4, índigo #6268ce, violeta #9d61ce. Acentos discretos, não um emblema reconstituído.
- A assinatura oficial foi fornecida em PNG transparente (2172 × 724 px) e incorporada sem recorte, recoloração ou alteração de proporções. É utilizada no cabeçalho do estúdio, na composição de e-mail, na página Identidades e no componente Emblema, agora habilitado. No tema Blueprint, recebe uma superfície clara para manter o contraste sem modificar o arquivo. O ícone de navegador deriva da assinatura completa com escala proporcional e área quadrada.
- Espaçamentos base: 4, 8, 12, 16, 24, 32 px; bordas de 1 px; raios 4–8 px; sombras leves exclusivamente para documento, popovers e janelas.
- Controles compactos com texto para ações principais; ícones com rótulos e tooltips para ações secundárias. Foco visível, confirmação em diálogo acessível, movimento reduzido e feedback por texto.

## C. Workspace

Toolbar em dois níveis: identificação/estado/salvamento e ações de documento; histórico, modos de visualização, dispositivos, zoom e laboratório. Explorer fixo à esquerda (250 px), inspector à direita (270 px), área central fluida. Ambos recolhíveis independentemente.

Canvas sobre fundo pontilhado discreto. Documento de 600 px desktop, 520 px tablet, 375 px celular. Zoom 35–150%, ajuste à área e Ctrl/pinch + rolagem com escala exponencial e compensação da posição de rolagem. Rolagem comum navega pelo documento. Apenas o documento muda de escala.

Até 960 px os painéis ficam fechados inicialmente e abrem como sobreposições laterais. Até 640 px a visualização inicia em 375 px ajustada à largura disponível, com ações essenciais e navegação horizontal. Esta é uma experiência de consulta/revisão e ajustes pequenos, não uma reprodução comprimida da estação desktop.

## D. Editor

`StudioDocument`: identificação, finalidade, versão, estado, tema, paleta e blocos ordenados. `Block`: tipo, conteúdo, informações de convite, família, tamanho, peso, itálico, cores, borda, raio, opacidade, alinhamento, altura de linha, entreletras, largura, limite máximo, margem, padding, espaçamento, colunas e visibilidade.

Seleção por clique/Enter/Espaço no canvas ou pela árvore. Contorno sólido e identificação contextual diferem do hover pontilhado. Controles permitem subir/descer, duplicar e excluir. Arrastar blocos reordena a lista, sem posicionamento livre. Guias de inserção aparecem entre blocos; escolhe-se o componente na biblioteca.

Biblioteca pesquisável por nome/categoria com grupos recolhíveis. Favoritos são alternáveis; recentes refletem inserções. Grupos editoriais na árvore podem abrir título/texto. Conteúdo é editado no inspector para manter separadas ferramentas e mensagem.

Inspector: Conteúdo, Tipografia, Aparência, Layout e espaçamento, Avançado. Grupos recolhíveis e propriedades por tipo. Famílias seguras, alinhamentos visuais, cores oficiais + seletor, presets de espaçamento, diagrama de margem/padding. Visibilidade remove o bloco da prévia, mantendo-o editável com opacidade reduzida.

Histórico de até 100 operações por documento. Toda edição relevante gera snapshot anterior e limpa o futuro. Ctrl/Cmd+Z desfaz, Ctrl/Cmd+Shift+Z e Ctrl/Cmd+Y refazem; esses atalhos não substituem o histórico nativo quando um campo está em edição. Ctrl/Cmd+K busca componentes. Ctrl/Cmd+S sinaliza salvamento na sessão fora dos campos. Escape limpa seleção/retorna à edição.

Prévia e visualização limpa removem seleção, alças, inserção e inspector. Nenhum botão de ação do e-mail navega nem envia convites neste protótipo.

Laboratório: temas oficiais, três cores, percentuais manuais, presets 55/30/15, 60/25/15, 50/35/15, normalização explícita e contraste WCAG. Proporções influenciam tratamento visual de superfícies/acentos, não uma contagem literal de pixels. Alterações são rascunhos e entram no histórico.

## E. Compatibilidade de e-mail

Este documento visual é uma referência, não um gerador de HTML de produção. A prévia representa a intenção visual; não houve teste em Outlook, Gmail ou Apple Mail.

Na adaptação definitiva:
- Converter a lista semântica de blocos em tabelas de apresentação com CSS inline e largura máxima de 600 px.
- Colunas: usar tabelas aninhadas, 2–3 colunas, com empilhamento compatível em telas estreitas; não copiar CSS grid como HTML de e-mail.
- Fontes: Arial, Georgia, Verdana, Tahoma, Times New Roman, Trebuchet MS com fallbacks; nunca garantir fontes externas em todos os clientes.
- Botões: links HTTPS/mailto ou variáveis resolvidas pelo sistema, com fallback adequado para Outlook. Nunca aceitar javascript/data como ação.
- Bordas arredondadas, opacidade e entreletras têm suporte variável; aceitar fallbacks retangulares/cores sólidas.
- SVG institucional deve virar imagem otimizada com dimensões e alt, hospedada e autorizada pelo sistema definitivo.
- Remover todo controle do editor, drag-and-drop, shadows do workspace, zoom e scripts da mensagem final.
- Sem posição absoluta livre, sobreposição arbitrária, vídeos de fundo ou layout de desenho.
- Validar variáveis no renderizador definitivo. Os convites, pessoas e datas aqui são demonstrativos.

## F. Handoff técnico

Módulos:
- `src/lib/studio-model.ts`: tipos, seed demonstrativo, operações puras de histórico, governança, reordenação, contraste, proporções e validação de links.
- `store.tsx`: provider de sessão, reducer e atualização de documento/blocos; fica acima das páginas para preservar estado entre navegações.
- `workspace.tsx`: orquestra seleção, painéis, modos, dispositivos, zoom, atalhos e confirmações.
- `email-canvas.tsx`: composição visual por tipo e controles de edição isolados da prévia.
- `explorer.tsx`: biblioteca, estrutura, favoritos e recentes.
- `inspector.tsx`: propriedades contextuais e limites de valores.
- `laboratory.tsx`: experimentação de cores e contraste.
- `catalog.tsx`: catálogo, temas, componentes, finalidades e histórico/comparação.
- `primitives.tsx`: elementos compartilhados, diálogos, tooltips, navegação e assinatura.
- `src/routes`: páginas TanStack, metadados e busca/filtros na URL.

Governança: revisão explícita muda o estado; editar revisão retorna ao rascunho. Publicar requer confirmação, valida links e cria snapshot imutável. Editar publicado/arquivado incrementa a versão e cria rascunho, sem alterar snapshots publicados. Não publicar automaticamente ao editar. Arquivar exige confirmação e preserva versões.

Dependências do protótipo: React 19, TanStack Start/Router, Tailwind 4, Radix Dialog/Tooltip, lucide-react; Vitest para regras. Não exigir que o Hub copie essas dependências, estrutura de arquivos, contextos ou CSS. Transferir hierarquia, tokens, interação, modelo estruturado e critérios de aceitação; adaptar persistência, autoria, datas, revisão, permissões e renderização de HTML à arquitetura real do Hub.

## Validação

Testes automatizados cobrem desfazer/refazer, limpeza do futuro, snapshots publicados, nova versão ao editar publicação, revisão retornando a rascunho, reordenação, proporções, links e contraste. Verificação no navegador em 1280×1800 e 390×844 cobre edição, tipografia, espaçamento, alinhamento, largura direta pelo canvas, reordenação, duplicação, biblioteca, inserção/remoção, troca de painéis móveis, prévia, laboratório, todos os temas, publicação, nova versão de trabalho, catálogo, finalidades, arquivamento e comparação. Foram aprovados 9 testes em 2 arquivos, sem erros de página nos fluxos exercitados.

O emblema oficial já foi fornecido e incorporado. A aplicação não deve ser apresentada como integrada ao Hub ou como renderizador validado em todos os clientes de e-mail.
