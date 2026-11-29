# GAMEVERSE — Catálogo Interativo de Jogos

Aplicação web desenvolvida para a disciplina de **Desenvolvimento Front-End Para Web**, com foco em manipulação dinâmica do DOM utilizando HTML5, CSS3 e JavaScript puro (Vanilla JS).

## Acesse o projeto

🌐 **[GAMEVERSE — Catálogo Interativo de Jogos](https://henriquepontesduarte13013-ctrl.github.io/projeto-integrador-frontend-henrique-duarte/)**

## Funcionalidades

- **Catálogo com 30 jogos:** distribuídos em 8 categorias: Ação e Aventura, Battle Royale, Esportes e Corrida, Mundo Aberto e Sandbox, RPG, FPS e MOBA, Estratégia e Simulação, e Plataforma, Luta e Terror.
- **Pesquisa por nome:** atualiza a cada tecla, sem diferenciar maiúsculas/minúsculas nem acentos.
- **Filtro por categoria:** chips e menu Categorias, gerados a partir dos dados em `js/catalogo.js`; combina com a pesquisa.
- **Favoritos:** permite favoritar e desfavoritar jogos, com lista própria, opção de remoção e persistência em `localStorage` (chave `jogosFavoritos`).
- **Página de detalhes dos jogos:** cada jogo possui uma página dinâmica com capa, título, categoria, desenvolvedora, resumo, descrição e informações adicionais.
- **Plataformas e links:** apresenta plataformas disponíveis e links de acesso às páginas oficiais ou lojas dos jogos.
- **Navegação dinâmica:** acesso à página de detalhes a partir dos cards do catálogo, utilizando um único modelo de página para os 30 jogos.
- **SVG:** sprite inline de ícones (`<symbol>`/`<use>`), logo, favicon e uma ilustração original provisória para League of Legends.
- **Canvas:** gráfico de barras horizontais "Favoritos por categoria", redesenhado a cada alteração e ao redimensionar a tela, com alternativa em texto para leitores de tela.
- **Vídeo de destaque:** player `<video>` com legendas (`<track>`) e aviso de fallback quando o arquivo não existe.
- **Estados vazios, responsividade e acessibilidade:** uso de ARIA, `aria-live` e foco visível.

## Tecnologias e Conceitos Aplicados

- **HTML5 Semântico:** `<header>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<video>`, `<canvas>` e atributos `data-*`.
- **CSS3:** variáveis em `:root`, Flexbox, Grid, tema Dark Purple e media queries.
- **JavaScript (ES6+):** manipulação dinâmica do DOM, `CustomEvent`, `ResizeObserver`, API Canvas 2D, `localStorage` e organização de dados em objetos e funções.
- **Git e GitHub:** controle de versão, branches e colaboração por meio de Pull Requests.

## Estrutura de Arquivos

```text
catalogo-jogos-dom/
├── index.html          # Página principal do catálogo
├── jogo.html           # Modelo dinâmico de detalhes dos jogos
├── css/
│   ├── reset.css       # Reset (box-sizing: border-box)
│   ├── style.css       # Estilos principais e tema Dark Purple
│   └── detalhes.css    # Estilos da página de detalhes
├── js/
│   ├── main.js         # Inicialização, menu, dropdown e fallback do vídeo
│   ├── catalogo.js     # Dados dos 30 jogos, pesquisa, filtros e favoritos
│   ├── detalhes.js     # Dados e renderização dos detalhes dos jogos
│   └── graficos.js     # Gráfico de barras em Canvas
└── assets/
    ├── images/         # Capas dos jogos e pôster do vídeo
    ├── icons/          # Favicon
    ├── captions/       # Legendas WebVTT
    └── videos/         # Arquivos de vídeo de destaque
```

## Uso de Inteligência Artificial

Durante o desenvolvimento, foi utilizado o **Claude** como ferramenta de apoio exclusivamente na integração dos links de acesso dos 30 jogos, relacionando cada jogo à sua respectiva imagem e link.

O restante do projeto foi desenvolvido por trabalho humano, incluindo a estruturação das páginas, desenvolvimento do HTML, CSS e JavaScript, implementação das funcionalidades, organização do código, identidade visual e demais etapas de desenvolvimento.

A utilização da ferramenta foi limitada ao apoio descrito acima, sem substituir o trabalho de desenvolvimento humano.

## Capas dos jogos: fontes e direitos de uso

As capas ficam salvas localmente em `assets/images/` (a página não carrega imagens de outros sites). Todas as proporções são preservadas: cada card utiliza uma moldura 2:3 com `object-fit: contain`, sem distorção nem corte.

**Aviso importante sobre direitos:** as capas dos jogos são obras protegidas por direitos autorais dos respectivos desenvolvedores e publicadoras (Valve, Nintendo, Riot Games, Electronic Arts, Sony, Capcom, entre outros) e não são de uso livre. Elas aparecem aqui somente para identificar cada jogo, em um projeto acadêmico sem fins lucrativos.

As imagens da Steam são artes promocionais de loja, e as da Wikipédia estão hospedadas lá sob alegação de *fair use* (válida no contexto da enciclopédia, sem garantia de reutilização livre). Os termos de uso e licenças de cada fonte não foram revisados juridicamente.

Antes de qualquer publicação além da avaliação acadêmica, é necessário obter permissão dos titulares ou substituir as imagens por materiais com licença explícita. Os titulares podem solicitar a remoção a qualquer momento.

| Jogo | Origem | Fonte | Arquivo |
|---|---|---|---|
| Brawl Stars | App Store (ícone oficial do app, Supercell Oy) | [App Store](https://apps.apple.com/us/app/brawl-stars/id1229016807) | `capa-brawl-stars.jpg` |
| Free Fire | Google Play (ícone oficial do app, Garena; arte temática de evento) | [Google Play](https://play.google.com/store/apps/details?id=com.dts.freefireth) | `capa-free-fire.png` |
| EA Sports FC | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/2669320/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/2669320/library_600x900.jpg) | `capa-ea-sports-fc.jpg` |
| God of War Ragnarök | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/2322010/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/library_600x900.jpg) | `capa-god-of-war-ragnarok.jpg` |
| The Legend of Zelda: Breath of the Wild | Wikipédia (EN), imagem de capa do artigo; arquivo marcado como *fair use* (Nintendo) | [Página do arquivo](https://en.wikipedia.org/wiki/File:The_Legend_of_Zelda_Breath_of_the_Wild.jpg) | `capa-zelda-breath-of-the-wild.jpg` |
| Fortnite | Epic Games Store (arte vertical de divulgação) | [Epic Games Store](https://store.epicgames.com/en-US/p/fortnite) | `capa-fortnite.jpg` |
| PUBG: Battlegrounds | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/578080/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/578080/library_600x900.jpg) | `capa-pubg-battlegrounds.jpg` |
| Apex Legends | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/1172470/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/library_600x900.jpg) | `capa-apex-legends.jpg` |
| Rocket League | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/252950/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/252950/library_600x900.jpg) | `capa-rocket-league.jpg` |
| Forza Horizon 5 | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/1551360/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/library_600x900.jpg) | `capa-forza-horizon-5.jpg` |
| Mario Kart 8 Deluxe | Loja oficial da Nintendo (imagem de divulgação) | [Nintendo Store](https://www.nintendo.com/us/store/products/mario-kart-8-deluxe-switch/) | `capa-mario-kart-8-deluxe.jpg` |
| GTA V | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/271590/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/271590/library_600x900.jpg) | `capa-gta-v.jpg` |
| Minecraft | App Store (ícone oficial do app Minecraft, Mojang AB) | [App Store](https://apps.apple.com/us/app/minecraft-play-with-friends/id479516143) | `capa-minecraft.jpg` |
| Terraria | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/105600/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/105600/library_600x900.jpg) | `capa-terraria.jpg` |
| Genshin Impact | App Store (ícone oficial do app, Cognosphere/HoYoverse) | [App Store](https://apps.apple.com/us/app/genshin-impact/id1517783697) | `capa-genshin-impact.jpg` |
| Elden Ring | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/1245620/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/library_600x900.jpg) | `capa-elden-ring.jpg` |
| The Witcher 3 | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/292030/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/292030/library_600x900.jpg) | `capa-the-witcher-3.jpg` |
| Valorant | Wikipédia (EN), imagem de capa do artigo; arquivo marcado como *fair use* (Riot Games) | [Página do arquivo](https://en.wikipedia.org/wiki/File:Valorant_cover.jpg) | `capa-valorant.jpg` |
| Counter-Strike 2 | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/730/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/730/library_600x900.jpg) | `capa-counter-strike-2.jpg` |
| League of Legends | Ilustração SVG original provisória do projeto | — | `capa-league-of-legends.svg` |
| Dota 2 | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/570/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/570/library_600x900.jpg) | `capa-dota-2.jpg` |
| Clash of Clans | App Store (ícone oficial do app, Supercell Oy) | [App Store](https://apps.apple.com/us/app/clash-of-clans/id529479190) | `capa-clash-of-clans.jpg` |
| Civilization VI | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/289070/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/289070/library_600x900.jpg) | `capa-civilization-vi.jpg` |
| The Sims 4 | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/1222670/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/1222670/library_600x900.jpg) | `capa-the-sims-4.jpg` |
| Stardew Valley | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/413150/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/413150/library_600x900.jpg) | `capa-stardew-valley.jpg` |
| Hollow Knight | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/367520/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/367520/library_600x900.jpg) | `capa-hollow-knight.jpg` |
| Super Mario Odyssey | Wikipédia (EN), imagem de capa do artigo; arquivo marcado como *fair use* (Nintendo) | [Página do arquivo](https://en.wikipedia.org/wiki/File:Super_Mario_Odyssey.jpg) | `capa-super-mario-odyssey.jpg` |
| Street Fighter 6 | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/1364780/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/1364780/library_600x900.jpg) | `capa-street-fighter-6.jpg` |
| Among Us | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/945360/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/945360/library_600x900.jpg) | `capa-among-us.jpg` |
| Resident Evil 4 | Steam (capa vertical oficial da loja) | [Página na Steam](https://store.steampowered.com/app/2050650/) · [Imagem](https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/library_600x900.jpg) | `capa-resident-evil-4.jpg` |

**Observações sobre as capas:** para jogos mobile (Brawl Stars, Clash of Clans, Genshin Impact, Minecraft e Free Fire), a capa utilizada é o ícone oficial do aplicativo na loja, pois esses jogos não possuem necessariamente arte de capa vertical. O Mario Kart 8 Deluxe utiliza a imagem horizontal da página oficial da Nintendo, enquanto Fortnite utiliza arte de divulgação. Todas são exibidas inteiras, sem corte ou distorção.

**League of Legends** utiliza uma ilustração SVG original provisória. Não foi encontrada imagem oficial inequívoca do jogo para PC nas fontes consultadas. Esta é a única capa pendente de substituição por uma arte oficial adequada.

## Como Executar

Utilize um servidor local (necessário para carregar as legendas `<track>`, que o navegador bloqueia em `file://`):

1. Clone ou baixe este repositório.
2. Na pasta do projeto, execute:
3. Acesse `http://localhost:8000` no navegador.

O vídeo de destaque não acompanha o repositório. Adicione `assets/videos/destaque.mp4` (e, opcionalmente, `destaque.webm`) para ativar o player. Sem esses arquivos, a página mostra um aviso.

## Avaliação em Pares

# Relatório de Avaliação por Pares das Atividades Práticas

**Disciplina:** Desenvolvimento Front-end para Web
**Projeto avaliado:** projeto-integrador-frontend-henrique-duarte (GAMEVERSE, Catálogo Interativo de Jogos)
**Repositório:** https://github.com/henriquepontesduarte13013-ctrl/projeto-integrador-frontend-henrique-duarte
**Site publicado:** https://henriquepontesduarte13013-ctrl.github.io/projeto-integrador-frontend-henrique-duarte/
**Autor do projeto:** Henrique Duarte
**Revisor:** Eduardo França Lins de Albuquerque
**Escopo:** Aulas 1 a 15, conforme o checklist da Seção 6 do Guia do Aluno
**Data da análise:** 29 de novembro de 2026


## 1. Auditoria Lighthouse utilizada como evidência

| Categoria | Pontuação |
|---|---|
| Performance | 80 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

---

## 2. Resultados por aula

### Aula 1: Git e GitHub

| Critério | Avaliação | Pontos | Evidência |
|---|---|---|---|
| Repositório público e documentado | Atende Plenamente | 2 | O repositório é público. O `README.md` descreve o projeto, as funcionalidades, a estrutura de arquivos, o link do site publicado, a seção "Uso de Inteligência Artificial" e a origem de cada imagem. |
| Histórico de commits | Atende Parcialmente | 1 | A grande maioria dos commits descreve a alteração realizada, por exemplo "Adiciona páginas de detalhes dos jogos" e "Adiciona vídeo de destaque ao GAMEVERSE". Há uma única mensagem genérica ("Update README.md"), sem prejuízo ao conjunto. Embora houv falta do uso da semantica nos commits como "feat", "fix", "doc", etc |
| Uso de branch e Pull Request | Atende Plenamente | 2 | O trabalho foi feito em branches separadas da `main` (`feature/dom-interatividade`, `feature/etapa-1` a `etapa-5` e `feature/detalhes-jogos`), integradas por Pull Request. |
| `.gitignore` presente | Atende Plenamente | 2 | O arquivo existe e contém `node_modules/`. |

**Pontos: 7 de 8. Nota: 8,7.**

### Aula 2: Conceitos Fundamentais da Web

| Critério | Avaliação | Pontos | Evidência |
|---|---|---|---|
| HTML mínimo válido | Atende Plenamente | 2 | `index.html` e `jogo.html` contêm `<!DOCTYPE html>`, `<html lang="pt-BR">`, `<head>` e `<body>` corretamente estruturados. |
| Página abre sem erros | Atende Plenamente | 2 | O site publicado respondeu corretamente e Best Practices 100 no Lighthouse indica ausência de erros registrados no console. Todos os arquivos referenciados existem no repositório, inclusive o vídeo `destaque.mp4`. |
| Meta tags básicas | Atende Plenamente | 2 | `charset` (linha 4) e `viewport` (linha 5) presentes no `<head>` das duas páginas, além de `description` e `theme-color`. SEO 100 no Lighthouse. |

**Pontos: 6 de 6. Nota: 10,0.**

### Aula 3: HTML5, Semântica e Formulários

| Critério | Avaliação | Pontos | Evidência |
|---|---|---|---|
| Elementos semânticos | Atende Plenamente | 2 | `index.html` usa `<header>` , `<nav>`, `<main>`, `<section>`, `<figure>` e `<figcaption>` (vídeo) e `<footer>`. `jogo.html` repete a estrutura, com `<h1>` e `<h2>`. Os cards e as plataformas usam `<article>`. |
| Labels associados aos campos | Atende Plenamente | 2 | O único campo `#campo-busca` possui `<label for="campo-busca">`. `jogo.html` não possui campos de formulário. |
| Validação nativa usada | Atende Plenamente | 2 | O campo usa `type="search"`, coerente com o dado esperado. Por ser um campo de filtro, a ausência de `required` é adequada. |

**Pontos: 6 de 6. Nota: 10,0.**

### Aula 4: HTML5, Recursos Multimídia

| Critério | Avaliação | Pontos | Evidência |
|---|---|---|---|
| Fallback de formato | Atende Parcialmente | 1 | O vídeo agora existe e o HTML declara um `<source type="video/mp4">`, texto alternativo e aviso de erro. Contudo, há apenas um formato: não existe `destaque.webm` e o `main.js` remove o `<source>` e define `video.src` diretamente. O critério pede múltiplos `<source>`, o que não ocorre. A lógica de dois formatos da versão anterior foi removida. O MP4 H.264 é amplamente compatível, o que justifica a pontuação parcial. |
| Atributo `controls` presente | Atende Plenamente | 2 | O `<video>` possui `controls`, `poster` e `playsinline`. Não há `autoplay`. Foram incluídas legendas WebVTT por `<track kind="captions" default>`. |
| `preload` configurado com critério | Atende Plenamente | 2 | `preload="metadata"`, combinado com `poster`, é adequado para um arquivo de 5,7 MB que não deve ser baixado integralmente antes da interação. |

**Pontos: 5 de 6. Nota: 8,3.**

### Aula 5: HTML5, Recursos Gráficos (Canvas/SVG)

| Critério | Avaliação | Pontos | Evidência |
|---|---|---|---|
| Escolha da tecnologia justificada | Atende Plenamente | 2 | SVG é usado para ícones, logotipo, favicon e pôster do vídeo (sprite com `<symbol>` e `<use>`). Canvas é usado para o gráfico de barras "Favoritos por categoria", redesenhado a cada alteração e a cada redimensionamento `graficos.js`. |
| Elemento renderiza corretamente | Atende Plenamente | 2 | O código de desenho executa sem erros e a auditoria no site publicado não registra erros de console. O gráfico se adapta ao tamanho do contêiner por `ResizeObserver`. |
| Acessibilidade básica em SVG | Atende Plenamente | 2 | Os ícones decorativos usam `aria-hidden="true"` e o pôster no aviso usa `alt=""`. O Canvas, de função informativa, possui `role="img"`, `aria-labelledby` e `aria-describedby` no `index.html`, com legenda textual `graficos.js`. |

**Pontos: 6 de 6. Nota: 10,0.**

### Aula 6: CSS3, Sintaxe, Seletores e Box Model

| Critério | Avaliação | Pontos | Evidência |
|---|---|---|---|
| Seletores eficientes | Atende Plenamente | 2 | Nenhuma ocorrência de `!important` em `reset.css`, `style.css` e `detalhes.css`. Os seletores são curtos e baseados em classes. |
| Box model consistente | Atende Plenamente | 2 | `css/reset.css` aplica `box-sizing: border-box` de forma global, e as duas páginas carregam esse arquivo. |
| CSS organizado | Atende Plenamente | 2 | Os estilos estão em três arquivos externos, com `detalhes.css` separado para a nova página. Não há atributo `style=` inline nos HTMLs. |

**Pontos: 6 de 6. Nota: 10,0.**

### Aula 7: CSS3, Pseudo-classes, Flexbox e Grid

| Critério | Avaliação | Pontos | Evidência |
|---|---|---|---|
| Layout com Flexbox/Grid | Atende Plenamente | 2 | Há muitas declarações `display: flex` ou `grid` em `style.css` e em `detalhes.css` e nenhuma ocorrência de `float`. A grade de cards usa `repeat(auto-fill, minmax(...))` em `style.css`. |
| Responsividade testada | Atende Plenamente | 2 | Abordagem mobile-first com três blocos de media query: `min-width: 48rem` em `style.css` e `min-width: 48rem` e `max-width: 30rem` em `detalhes.css`. A página de detalhes passa de uma para duas colunas (`15rem minmax(0, 1fr)`) e as grades se reorganizam. |
| Eixo principal/cruzado corretos | Atende Plenamente | 2 | O uso de `flex-direction`, `align-items` e `justify-content` é coerente com o layout descrito, sem recurso a posicionamento manual para alinhar elementos. |

**Pontos: 6 de 6. Nota: 10,0.**

### Aula 8: CSS3, Menus e Navegação

| Critério | Avaliação | Pontos | Evidência |
|---|---|---|---|
| Menu funcional e responsivo | Atende Plenamente | 2 | `index.html` tem menu hambúrguer em telas pequenas (`#menu-toggle`) e barra horizontal a partir de 48rem, com `aria-expanded` no `main.js`. O menu fecha com Esc, ao clicar fora e quando o foco sai do dropdown. `jogo.html` usa um cabeçalho simplificado (logotipo e "Voltar ao catálogo"), que funciona em qualquer largura. |
| Estados de interação visíveis | Atende Plenamente | 2 | `.nav-link:hover`, `.dropdown__menu a:hover`, `.card:hover` e `:focus-visible`. |
| Sem sobreposição indevida | Atende Plenamente | 2 | O cabeçalho é `sticky` com `z-index: 100` e o dropdown possui `max-height` e `overflow-y: auto`. Não foi identificado indício de corte ou sobreposição. |

**Pontos: 6 de 6. Nota: 10,0.**

### Aula 9: CSS3, Botões e Formulários

| Critério | Avaliação | Pontos | Evidência |
|---|---|---|---|
| Foco visível em botões/campos | Atende Plenamente | 2 | `:focus-visible` global com contorno de 2 px em `style.css`, que também alcança os cards (`tabindex="0"`). O campo de busca substitui o `outline` por `border-color` e `box-shadow` visíveis. |
| Hierarquia visual de ações | Atende Plenamente | 2 | Na página de detalhes, o link "Ver na loja oficial" é o botão de ação principal, preenchido na cor primária com realce no `:hover` no `detalhes.css`. No catálogo, "Favoritar" destaca-se quando ativo `.card.favorito .btn-fav` e "Remover" é secundário, com cor atenuada e borda neutra. |
| Usabilidade nativa preservada | Atende Plenamente | 2 | Os botões usam `type="button"`, o campo usa `type="search"` e a remoção do `outline` no campo é compensada por indicador alternativo. O botão "Favoritar" dentro do card preserva seu comportamento próprio, separado da navegação do card. |

**Pontos: 6 de 6. Nota: 10,0.**

### Aula 10: JavaScript, Fundamentos

| Critério | Avaliação | Pontos | Evidência |
|---|---|---|---|
| Função resolve o problema proposto | Atende Parcialmente | 1 | `normalizar` e `jogoCorresponde` funcionam (busca "ragnarok" localiza "God of War Ragnarök"; categoria "RPG" retorna 3 jogos). Já `abrirDetalhes` no `catalogo.js` monta o identificador trocando espaços por hífens, mas não remove pontuação. |
| Variáveis com nomes significativos | Atende Plenamente | 2 | Nenhuma ocorrência de `var`. Uso de `let` e `const` com nomes descritivos (`obterFavoritos`, `salvarFavoritos`, `alternarFavorito`, `carregarJogo`). |
| Testado no console | Atende Plenamente | 2 | Nenhum erro nos testes executados e Best Practices 100 no Lighthouse. Permanecem três chamadas de depuração (`console.log` e `console.error`) em `main.js`, que não geram erro. |

**Pontos: 5 de 6. Nota: 8,3.**

### Aula 11: DOM e Armazenamento Local

| Critério | Avaliação | Pontos | Evidência |
|---|---|---|---|
| Script protegido por `DOMContentLoaded` | Atende Plenamente | 2 | No PR #1, todo o conteúdo de `app.js` está dentro do ouvinte de `DOMContentLoaded`, e o `<script>` usa `defer` no `Index.html`. Na `main`, os scripts usam `defer` e a inicialização ocorre em `DOMContentLoaded` no `main.js` e no `detalhes.js` na última linha. |
| Persistência funciona de verdade | Atende Plenamente | 2 | No teste, o jogo favoritado foi salvo na chave `jogosFavoritos` e reaplicado após o recarregamento (classe `favorito` e botão "Favoritado"). A chamada `atualizarVisualizacao()` na carga garante a restauração do estado. Desfavoritar atualiza o armazenamento para uma lista vazia. |
| Event delegation em listas | Atende Plenamente | 2 | No PR #1 existe um único `addEventListener('click')`, no elemento pai `#grade-itens`, com `evento.target.closest('.btn-fav')`. Na `main`, a delegação foi mantida e ampliada: a grade possui ouvintes de `click` e `keydown` no contêiner `catalogo.js` e a lista de favoritos, um ouvinte de `click`, sem ouvintes por item. |
| `textContent` para dado do usuário | Atende Plenamente | 2 | Nenhuma ocorrência de `innerHTML`, `outerHTML`, `insertAdjacentHTML` ou `document.write` em qualquer arquivo, inclusive nos novos `jogo.html` e `detalhes.js`. Todo texto dinâmico é inserido por `textContent`, e o parâmetro da URL é usado apenas como chave de consulta. |
| PR na branch correta | Atende Plenamente | 2 | O PR #1 foi aberto a partir de `feature/dom-interatividade`. |

**Pontos: 10 de 10. Nota: 10,0.**

### Aula 12: Frameworks, Bootstrap

Não possui nenhum arquivo referente ao Bootstrap, por que não foi pedido no projeto.

**Pontos: 0 de 10. Nota: 0,0.**

### Aula 13: Engenharia de Prompt e IA

Evidência de uso de IA: o README passou a conter a seção "Uso de Inteligência Artificial", que declara o uso do Claude exclusivamente na integração dos links de acesso dos 30 jogos, relacionando cada jogo à sua imagem e ao seu link.

| Critério | Avaliação | Pontos | Evidência |
|---|---|---|---|
| Dois prompts documentados | Não Atende | 0 | O README declara a ferramenta e o escopo do uso, mas não traz o prompt vago inicial, o prompt reforçado nem a comparação entre os resultados. As descrições dos PRs não puderam ser lidas, e, se os prompts estiverem nelas, o critério deve ser reavaliado. |
| Sem incompatibilidade de stack | Atende Plenamente | 2 | O código está plenamente adaptado à stack do projeto: HTML5, CSS3 e JavaScript puro, sem React, Vue ou bibliotecas externas. As imagens são carregadas localmente. |
| Navegável por teclado | Atende Plenamente | 2 | Os cards são `<article role="link" tabindex="0">` com abertura por Enter e Espaço `catalogo.js` e `aria-label` descritivo. Os demais componentes usam `<button>` e `<a>` nativos, com tratamento de Esc e devolução de foco. Accessibility 100 no Lighthouse. |
| Nada quebrado | Atende Plenamente | 2 | Favoritos, persistência, busca, filtros, gráfico e menu continuam funcionando na versão atual, e o botão "Favoritar" segue independente da navegação do card. |
| PR na branch correta | Não Atende | 0 | A branch `feature/componente-ia` não existe. Os PRs com participação de IA saíram de `feature/etapa-1` a `etapa-4`. |

**Pontos: 6 de 10. Nota: 6,0.**

### Aula 14: Acessibilidade e Boas Práticas

| Critério | Avaliação | Pontos | Evidência |
|---|---|---|---|
| Auditoria documentada | Atende Parcialmente | 1 | A auditoria Lighthouse informada apresenta Accessibility 100 no site publicado (seção 1), o que comprova o resultado final. |
| Pelo menos 4 correções reais | Atende Parcialmente | 1 | Existem ao menos quatro soluções reais de acessibilidade no código: fechamento do menu e do dropdown com Esc e devolução do foco `main.js` nas linhas 61 e 83 a 90; fechamento do dropdown quando o foco o abandona; `aria-pressed` nos botões de favorito e `aria-label` dinâmico em favoritar e remover no `catalogo.js`; cards com `role="link"`, `tabindex` e ativação por teclado; legendas WebVTT no vídeo; e alternativa textual do gráfico. Entretanto, o critério exige que cada correção esteja comentada no código com o problema e a solução, e hoje apenas a alternativa textual do gráfico possui comentário `graficos.js`. Os comentários de acessibilidade existentes em `main.js` em versões anteriores foram removidos. |
| Sem elemento clicável não-semântico | Atende Plenamente | 2 | Nenhuma ocorrência de `onclick`. Os cards, únicos elementos não nativos clicáveis, possuem `role="link"`, `tabindex="0"` e tratamento de Enter e Espaço, conforme o critério. Os demais elementos interativos são `<button>` ou `<a>`. |
| Foco visível em tudo | Atende Plenamente | 2 | `:focus-visible` global `style.css` cobre os elementos interativos, inclusive os cards, e o campo de busca tem indicador próprio. |
| PR na branch correta | Não Atende | 0 | A branch `feature/acessibilidade` não existe no repositório. |

**Pontos: 6 de 10. Nota: 6,0.**

### Aula 15: DNS, Domínios, SSL e Deploy

| Critério | Avaliação | Pontos | Evidência |
|---|---|---|---|
| Site publicado e sem 404 | Atende Plenamente | 2 | O site está publicado no GitHub Pages e respondeu normalmente e Best Practices 100 no Lighthouse indica ausência de erros no console. |
| Sem caminho absoluto quebrado | Atende Plenamente | 2 | Nenhum `href` ou `src` começa com `/`, e a navegação entre páginas usa caminhos relativos `jogo.html?jogo=...` e `index.html#catalogo`. |
| Funcionalidades testadas no ar | Atende Parcialmente | 1 | As funcionalidades principais (catálogo, busca, filtros, favoritos, gráfico e vídeo) estão em operação no site. Entretanto, as páginas de detalhes de "The Legend of Zelda: Breath of the Wild" e "PUBG: Battlegrounds" não abrem no site publicado, o que indica que os 30 jogos não foram testados no ar. |
| Link documentado no README | Atende Plenamente | 2 | O README contém o link público do site, logo após o título ("Acesse o projeto"). |
| HTTPS confirmado | Atende Plenamente | 2 | O site é servido por `https://` com certificado válido do GitHub Pages, e a requisição ao endereço publicado foi concluída sem erro. |

**Pontos: 9 de 10. Nota: 9,0.**

---

## 3. Comentários construtivos

### 3.1 Pontos fortes

- **Qualidade medida.** O site publicado obteve Accessibility, Best Practices e SEO em 100 no Lighthouse, o que confirma a qualidade técnica do projeto.
- **Publicação e documentação.** O projeto está no ar, o README traz o link, a estrutura de pastas, a origem de cada imagem com aviso de direitos autorais e uma seção sobre o uso de IA.
- **Organização do código.** O JavaScript é dividido por responsabilidade (`catalogo.js`, `graficos.js`, `main.js`, `detalhes.js`), com funções curtas e nomes que explicam sua finalidade.

### 3.2 Pontos de melhoria

1. **Performance 80.** A queda em relação à medição anterior (97) provavelmente está ligada ao peso dos arquivos: o vídeo tem cerca de 5,7 MB e as capas somam cerca de 2,9 MB, com destaque para o video. Comprimir as imagens (por exemplo, para WebP), reduzir a taxa de bits do vídeo e avaliar `preload="none"` tendem a melhorar o resultado.
2. **Formato de vídeo (Aula 4).** Reintroduzir múltiplos `<source>` (MP4 e WebM) no HTML e deixar o `main.js` apenas tratar o erro de carregamento, em vez de remover os `<source>` e definir `video.src`.
3. **PRs e nomes de branch (Aulas 12 a 14).** abrir os Pull Requests a partir das branches indicadas no checklist (`feature/bootstrap-integracao`, `feature/componente-ia` e `feature/acessibilidade`), pois o critério de branch correta é verificado literalmente.

---

## 4. Considerações finais

O projeto evoluiu de forma consistente: foi publicado, ganhou a página de detalhes dos jogos e o vídeo de destaque, e manteve a qualidade nas Aulas 1 a 11. As notas reduzidas concentram-se na Aula 12 (sem Bootstrap), nas Aulas 13 e 14 (falta de documentação dos prompts, das comparações do Lighthouse e dos comentários das correções) e em dois defeitos pontuais e de fácil correção: os identificadores de duas páginas de detalhes e o fallback de formato do vídeo. A queda de Performance para 80 merece atenção, pois decorre principalmente do peso dos arquivos de mídia.