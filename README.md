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

Esta seção será preenchida conforme as orientações da disciplina, incluindo as avaliações realizadas pelos integrantes do grupo.

# Relatório de Avaliação por Pares das Atividades Práticas

**Disciplina:** Desenvolvimento Front-end para Web
**Projeto avaliado:** projeto-integrador-frontend-henrique-duarte (GAMEVERSE, Catálogo Interativo de Jogos)
**Repositório:** https://github.com/henriquepontesduarte13013-ctrl/projeto-integrador-frontend-henrique-duarte
**Autor do projeto:** Henrique Duarte
**Revisor:** Eduardo França Lins de Albuquerque
**Escopo:** Aulas 1 a 15, conforme o checklist da Seção 6 do Guia do Aluno
**Data da análise:** 23 de novembro de 2026


## 1. Auditoria Lighthouse utilizada como evidência

| Categoria | Pontuação |
|---|---|
| Performance | 97 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

---

## 2. Resultados por aula

### Aula 1: Git e GitHub

3. Acesse `http://localhost:8000` no navegador.

O vídeo de destaque não acompanha o repositório. Adicione `assets/videos/destaque.mp4` (e, opcionalmente, `destaque.webm`) para ativar o player. Sem esses arquivos, a página mostra um aviso.

## Avaliação em Pares

Esta seção será preenchida conforme as orientações da disciplina, incluindo as avaliações realizadas pelos integrantes do grupo.
=======
O projeto apresenta desempenho consistente e sólido nas Aulas 1 a 11, com código legível, boa documentação e resultados excelentes na auditoria Lighthouse. As notas reduzidas concentram-se nas Aulas 12 a 15, em que não foram encontradas as branches e as evidências exigidas pelo checklist.
=======
**Avaliações pendentes:** aguardando realização e preenchimento.

