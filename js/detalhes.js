(function () {
  'use strict';

  const jogos = {
    'brawl-stars': {
      titulo: 'Brawl Stars',
      categoria: 'Ação e Aventura',
      desenvolvedora: 'Supercell',
      capa: 'assets/images/capa-brawl-stars.jpg',
      resumo: 'Entre em batalhas rápidas, escolha seu Brawler e dispute partidas com jogadores do mundo inteiro.',
      descricao: 'Brawl Stars é um jogo multiplayer com partidas rápidas em diferentes formatos. Escolha seus personagens, desbloqueie habilidades e participe de batalhas com amigos ou jogadores do mundo inteiro.',
      plataformas: [
        ['Google Play', 'Android', 'Grátis para baixar', 'https://play.google.com/store/apps/details?id=com.supercell.brawlstars'],
        ['App Store', 'iPhone e iPad', 'Grátis para baixar', 'https://apps.apple.com/br/app/brawl-stars/id1229016807']
      ]
    },

    'free-fire': {
      titulo: 'Free Fire',
      categoria: 'Battle Royale',
      desenvolvedora: 'Garena',
      capa: 'assets/images/capa-free-fire.png',
      resumo: 'Caia em uma ilha, procure equipamentos e lute para ser o último sobrevivente.',
      descricao: 'Free Fire é um Battle Royale de partidas rápidas. Explore o mapa, encontre equipamentos, escolha sua estratégia e enfrente outros jogadores até conquistar a vitória.',
      plataformas: [
        ['Google Play', 'Android', 'Grátis para baixar', 'https://play.google.com/store/apps/details?id=com.dts.freefireth'],
        ['App Store', 'iPhone e iPad', 'Grátis para baixar', 'https://apps.apple.com/br/app/free-fire-9%C2%BA-anivers%C3%A1rio/id1300146617']
      ]
    },

    'ea-sports-fc': {
      titulo: 'EA Sports FC',
      categoria: 'Esportes e Corrida',
      desenvolvedora: 'EA Sports',
      capa: 'assets/images/capa-ea-sports-fc.jpg',
      resumo: 'Monte seu time, dispute campeonatos e viva a experiência do futebol virtual.',
      descricao: 'EA Sports FC é uma franquia de futebol que reúne clubes, seleções e jogadores de diversas ligas. Monte equipes, dispute partidas e participe de diferentes modos de jogo.',
      plataformas: [
        ['Site oficial EA', 'PC e consoles compatíveis', 'Consulte o preço da edição', 'https://www.ea.com/games/ea-sports-fc'],
        ['Steam', 'PC', 'Consulte o preço na loja', 'https://store.steampowered.com/search/?term=EA+SPORTS+FC']
      ]
    },

    'god-of-war-ragnarok': {
      titulo: 'God of War Ragnarök',
      categoria: 'Ação e Aventura',
      desenvolvedora: 'Santa Monica Studio',
      capa: 'assets/images/capa-god-of-war-ragnarok.jpg',
      resumo: 'Acompanhe Kratos e Atreus em uma jornada pelos nove reinos da mitologia nórdica.',
      descricao: 'God of War Ragnarök continua a história de Kratos e Atreus. Em uma jornada marcada por conflitos, criaturas mitológicas e decisões difíceis, pai e filho precisam enfrentar o destino dos nove reinos.',
      plataformas: [
        ['Steam', 'PC', 'Jogo pago', 'https://store.steampowered.com/app/2322010/God_of_War_Ragnarok/'],
        ['PlayStation Store', 'PlayStation 4 e 5', 'Jogo pago', 'https://store.playstation.com/pt-br/search/god%20of%20war%20ragnarok']
      ]
    },

    'the-legend-of-zelda-breath-of-the-wild': {
      titulo: 'The Legend of Zelda: Breath of the Wild',
      categoria: 'Ação e Aventura',
      desenvolvedora: 'Nintendo',
      capa: 'assets/images/capa-zelda-breath-of-the-wild.jpg',
      resumo: 'Explore Hyrule livremente e ajude Link a recuperar suas memórias e salvar o reino.',
      descricao: 'Breath of the Wild apresenta um enorme mundo aberto cheio de mistérios, desafios e descobertas. Explore montanhas, florestas e ruínas, resolva santuários e enfrente criaturas enquanto desvenda a história de Hyrule.',
      plataformas: [
        ['Nintendo eShop', 'Nintendo Switch', 'Jogo pago', 'https://www.nintendo.com/pt-br/store/games/zelda-games/']
      ]
    },

    'fortnite': {
      titulo: 'Fortnite',
      categoria: 'Battle Royale',
      desenvolvedora: 'Epic Games',
      capa: 'assets/images/capa-fortnite.jpg',
      resumo: 'Entre em partidas, construa estruturas e dispute a vitória com jogadores do mundo inteiro.',
      descricao: 'Fortnite é um jogo online que reúne diferentes experiências, incluindo Battle Royale, construção, eventos e modos criados pela comunidade. Personalize seu personagem e jogue com seus amigos.',
      plataformas: [
        ['Epic Games Store', 'PC', 'Grátis para jogar', 'https://store.epicgames.com/pt-BR/p/fortnite'],
        ['PlayStation Store', 'PlayStation', 'Grátis para jogar', 'https://store.playstation.com/pt-br/search/fortnite'],
        ['Microsoft Store', 'Xbox', 'Grátis para jogar', 'https://www.xbox.com/pt-BR/games/store/fortnite'],
        ['Nintendo', 'Nintendo Switch', 'Grátis para jogar', 'https://www.nintendo.com/pt-br/store/']
      ]
    },

    'pubg-battlegrounds': {
      titulo: 'PUBG: Battlegrounds',
      categoria: 'Battle Royale',
      desenvolvedora: 'Krafton',
      capa: 'assets/images/capa-pubg-battlegrounds.jpg',
      resumo: 'Salte de paraquedas, encontre equipamentos e sobreviva em intensas batalhas.',
      descricao: 'PUBG: Battlegrounds é um jogo de sobrevivência no estilo Battle Royale. Os jogadores precisam explorar o mapa, encontrar armas e equipamentos e enfrentar adversários até restar apenas um vencedor.',
      plataformas: [
        ['Steam', 'PC', 'Grátis para jogar', 'https://store.steampowered.com/app/578080/PUBG_BATTLEGROUNDS/'],
        ['Epic Games Store', 'PC', 'Grátis para jogar', 'https://store.epicgames.com/pt-BR/p/pubg'],
        ['PlayStation Store', 'PlayStation', 'Grátis para jogar', 'https://store.playstation.com/pt-br/search/pubg'],
        ['Xbox', 'Xbox', 'Grátis para jogar', 'https://www.xbox.com/pt-BR/games/store/pubg-battlegrounds']
      ]
    },

    'apex-legends': {
      titulo: 'Apex Legends',
      categoria: 'Battle Royale',
      desenvolvedora: 'Respawn Entertainment',
      capa: 'assets/images/capa-apex-legends.jpg',
      resumo: 'Escolha uma Lenda, monte seu esquadrão e lute pela sobrevivência nas Terras Ermas.',
      descricao: 'Apex Legends é um Battle Royale em equipes, no qual cada personagem possui habilidades próprias. Trabalhe em conjunto, escolha seus equipamentos e use estratégias para superar os outros esquadrões.',
      plataformas: [
        ['EA App', 'PC', 'Grátis para jogar', 'https://www.ea.com/pt-br/games/apex-legends/apex-legends'],
        ['Steam', 'PC', 'Grátis para jogar', 'https://store.steampowered.com/app/1172470/Apex_Legends/'],
        ['Epic Games Store', 'PC', 'Grátis para jogar', 'https://store.epicgames.com/pt-BR/p/apex-legends'],
        ['PlayStation Store', 'PlayStation', 'Grátis para jogar', 'https://store.playstation.com/pt-br/search/apex%20legends'],
        ['Xbox', 'Xbox', 'Grátis para jogar', 'https://www.xbox.com/pt-BR/games/store/apex-legends']
      ]
    },

    'rocket-league': {
      titulo: 'Rocket League',
      categoria: 'Esportes e Corrida',
      desenvolvedora: 'Psyonix',
      capa: 'assets/images/capa-rocket-league.jpg',
      resumo: 'Controle carros turbinados e marque gols em partidas de futebol sobre rodas.',
      descricao: 'Rocket League mistura futebol e corrida em partidas cheias de velocidade. Controle veículos, use impulsos e faça jogadas para marcar gols contra seus adversários.',
      plataformas: [
        ['Epic Games Store', 'PC', 'Grátis para jogar', 'https://store.epicgames.com/pt-BR/p/rocket-league'],
        ['PlayStation', 'PlayStation', 'Grátis para jogar', 'https://www.rocketleague.com/play?lang=pt-br'],
        ['Xbox', 'Xbox', 'Grátis para jogar', 'https://www.rocketleague.com/play?lang=pt-br'],
        ['Nintendo', 'Nintendo Switch', 'Grátis para jogar', 'https://www.rocketleague.com/play?lang=pt-br']
      ]
    },

    'forza-horizon-5': {
      titulo: 'Forza Horizon 5',
      categoria: 'Esportes e Corrida',
      desenvolvedora: 'Playground Games',
      capa: 'assets/images/capa-forza-horizon-5.jpg',
      resumo: 'Explore paisagens do México e participe de corridas com carros incríveis.',
      descricao: 'Forza Horizon 5 é um jogo de corrida em mundo aberto ambientado no México. Explore diferentes regiões, participe de eventos, personalize veículos e descubra novas experiências ao volante.',
      plataformas: [
        ['Steam', 'PC', 'Jogo pago', 'https://store.steampowered.com/app/1551360/Forza_Horizon_5/'],
        ['Xbox', 'Xbox e PC', 'Jogo pago', 'https://www.xbox.com/pt-BR/games/store/forza-horizon-5']
      ]
    },

    'mario-kart-8-deluxe': {
      titulo: 'Mario Kart 8 Deluxe',
      categoria: 'Esportes e Corrida',
      desenvolvedora: 'Nintendo',
      capa: 'assets/images/capa-mario-kart-8-deluxe.jpg',
      resumo: 'Escolha seu personagem favorito e dispute corridas divertidas em pistas cheias de desafios.',
      descricao: 'Mario Kart 8 Deluxe é um jogo de corrida com personagens do universo Nintendo. Use itens especiais, descubra atalhos e dispute corridas sozinho ou com outras pessoas.',
      plataformas: [
        ['Nintendo', 'Nintendo Switch', 'Jogo pago', 'https://mariokart8.nintendo.com/']
      ]
    },

    'gta-v': {
      titulo: 'GTA V',
      categoria: 'Mundo Aberto e Sandbox',
      desenvolvedora: 'Rockstar Games',
      capa: 'assets/images/capa-gta-v.jpg',
      resumo: 'Explore Los Santos e acompanhe histórias de crime, ambição e sobrevivência.',
      descricao: 'Grand Theft Auto V apresenta um mundo aberto com três protagonistas jogáveis. Explore a cidade, participe de missões, dirija diferentes veículos e descubra as possibilidades de Los Santos.',
      plataformas: [
        ['Rockstar Games', 'PC', 'Consulte o preço na loja', 'https://www.rockstargames.com/gta-v'],
        ['Steam', 'PC', 'Jogo pago', 'https://store.steampowered.com/app/271590/Grand_Theft_Auto_V/'],
        ['Epic Games Store', 'PC', 'Jogo pago', 'https://store.epicgames.com/pt-BR/p/grand-theft-auto-v'],
        ['PlayStation Store', 'PlayStation', 'Jogo pago', 'https://store.playstation.com/pt-br/search/grand%20theft%20auto%20v'],
        ['Xbox', 'Xbox', 'Jogo pago', 'https://www.xbox.com/pt-BR/games/store/grand-theft-auto-v']
      ]
    },

    'minecraft': {
      titulo: 'Minecraft',
      categoria: 'Mundo Aberto e Sandbox',
      desenvolvedora: 'Mojang Studios',
      capa: 'assets/images/capa-minecraft.jpg',
      resumo: 'Construa, explore e sobreviva em um mundo feito de blocos e possibilidades.',
      descricao: 'Minecraft é um jogo de construção e exploração no qual você pode criar estruturas, enfrentar criaturas, coletar recursos e construir seu próprio mundo. Jogue no modo sobrevivência ou use a criatividade no modo criativo.',
      plataformas: [
        ['Site oficial', 'PC', 'Jogo pago', 'https://www.minecraft.net/pt-br/store/minecraft-java-bedrock-edition-pc'],
        ['Google Play', 'Android', 'Jogo pago', 'https://play.google.com/store/apps/details?id=com.mojang.minecraftpe'],
        ['App Store', 'iPhone e iPad', 'Jogo pago', 'https://apps.apple.com/br/app/minecraft-play-with-friends/id479516143'],
        ['PlayStation Store', 'PlayStation', 'Jogo pago', 'https://store.playstation.com/pt-br/search/minecraft'],
        ['Xbox', 'Xbox', 'Jogo pago', 'https://www.xbox.com/pt-BR/games/store/minecraft'],
        ['Nintendo', 'Nintendo Switch', 'Jogo pago', 'https://www.nintendo.com/pt-br/store/']
      ]
    },

    'terraria': {
      titulo: 'Terraria',
      categoria: 'Mundo Aberto e Sandbox',
      desenvolvedora: 'Re-Logic',
      capa: 'assets/images/capa-terraria.jpg',
      resumo: 'Explore cavernas, enfrente monstros e construa seu próprio mundo em duas dimensões.',
      descricao: 'Terraria combina exploração, construção, aventura e combate. Colete materiais, crie equipamentos, descubra biomas e enfrente chefes em um mundo cheio de segredos.',
      plataformas: [
        ['Steam', 'PC', 'Jogo pago', 'https://store.steampowered.com/app/105600/Terraria/'],
        ['Google Play', 'Android', 'Jogo pago', 'https://play.google.com/store/apps/details?id=com.and.games505.TerrariaPaid'],
        ['App Store', 'iPhone e iPad', 'Jogo pago', 'https://apps.apple.com/br/app/terraria/id640364616'],
        ['PlayStation', 'PlayStation', 'Jogo pago', 'https://store.playstation.com/pt-br/search/terraria'],
        ['Xbox', 'Xbox', 'Jogo pago', 'https://www.xbox.com/pt-BR/games/store/terraria'],
        ['Nintendo', 'Nintendo Switch', 'Jogo pago', 'https://www.nintendo.com/pt-br/store/']
      ]
    },

    'genshin-impact': {
      titulo: 'Genshin Impact',
      categoria: 'RPG',
      desenvolvedora: 'HoYoverse',
      capa: 'assets/images/capa-genshin-impact.jpg',
      resumo: 'Explore Teyvat, conheça personagens e descubra os mistérios de um mundo fantástico.',
      descricao: 'Genshin Impact é um RPG de ação em mundo aberto. Explore diferentes regiões, monte equipes de personagens, combine elementos e enfrente inimigos enquanto acompanha a jornada do Viajante.',
      plataformas: [
        ['Site oficial', 'PC', 'Grátis para jogar', 'https://genshin.hoyoverse.com/pt/'],
        ['Google Play', 'Android', 'Grátis para jogar', 'https://play.google.com/store/apps/details?id=com.miHoYo.GenshinImpact'],
        ['App Store', 'iPhone e iPad', 'Grátis para jogar', 'https://apps.apple.com/br/app/genshin-impact/id1517783697'],
        ['PlayStation Store', 'PlayStation 5', 'Grátis para jogar', 'https://store.playstation.com/pt-br/search/genshin%20impact']
      ]
    },

    'elden-ring': {
      titulo: 'Elden Ring',
      categoria: 'RPG',
      desenvolvedora: 'FromSoftware',
      capa: 'assets/images/capa-elden-ring.jpg',
      resumo: 'Explore as Terras Intermédias e enfrente desafios em uma aventura de fantasia sombria.',
      descricao: 'Elden Ring é um RPG de ação em mundo aberto. Explore cenários misteriosos, enfrente inimigos poderosos, descubra segredos e desenvolva seu personagem em uma jornada desafiadora.',
      plataformas: [
        ['Steam', 'PC', 'Jogo pago', 'https://store.steampowered.com/app/1245620/ELDEN_RING/'],
        ['PlayStation Store', 'PlayStation 4 e 5', 'Jogo pago', 'https://store.playstation.com/pt-br/search/elden%20ring'],
        ['Xbox', 'Xbox', 'Jogo pago', 'https://www.xbox.com/pt-BR/games/store/elden-ring']
      ]
    },

    'the-witcher-3': {
      titulo: 'The Witcher 3',
      categoria: 'RPG',
      desenvolvedora: 'CD PROJEKT RED',
      capa: 'assets/images/capa-the-witcher-3.jpg',
      resumo: 'Assuma o papel de Geralt de Rívia e percorra um mundo repleto de monstros e escolhas.',
      descricao: 'The Witcher 3: Wild Hunt é um RPG de mundo aberto protagonizado por Geralt de Rívia. Encontre criaturas, cumpra contratos, explore reinos e tome decisões que influenciam o rumo da história.',
      plataformas: [
        ['Steam', 'PC', 'Jogo pago', 'https://store.steampowered.com/app/292030/The_Witcher_3_Wild_Hunt/'],
        ['GOG', 'PC', 'Jogo pago', 'https://www.gog.com/game/the_witcher_3_wild_hunt'],
        ['Epic Games Store', 'PC', 'Jogo pago', 'https://store.epicgames.com/pt-BR/p/the-witcher-3-wild-hunt'],
        ['PlayStation Store', 'PlayStation', 'Jogo pago', 'https://store.playstation.com/pt-br/search/the%20witcher%203'],
        ['Xbox', 'Xbox', 'Jogo pago', 'https://www.xbox.com/pt-BR/games/store/the-witcher-3-wild-hunt']
      ]
    },

    'valorant': {
      titulo: 'Valorant',
      categoria: 'FPS e MOBA',
      desenvolvedora: 'Riot Games',
      capa: 'assets/images/capa-valorant.jpg',
      resumo: 'Escolha seu agente e participe de confrontos táticos em partidas competitivas.',
      descricao: 'VALORANT é um jogo de tiro tático em primeira pessoa. Cada agente possui habilidades próprias, e o trabalho em equipe é fundamental para atacar, defender objetivos e vencer as rodadas.',
      plataformas: [
        ['Site oficial', 'PC', 'Grátis para jogar', 'https://playvalorant.com/pt-br/download/'],
        ['PlayStation Store', 'PlayStation 5', 'Grátis para jogar', 'https://store.playstation.com/pt-br/search/valorant'],
        ['Xbox', 'Xbox Series X|S', 'Grátis para jogar', 'https://www.xbox.com/pt-BR/games/store/valorant']
      ]
    },

    'counter-strike-2': {
      titulo: 'Counter-Strike 2',
      categoria: 'FPS e MOBA',
      desenvolvedora: 'Valve',
      capa: 'assets/images/capa-counter-strike-2.jpg',
      resumo: 'Participe de confrontos táticos entre equipes de terroristas e contra-terroristas.',
      descricao: 'Counter-Strike 2 é um jogo competitivo de tiro em primeira pessoa. Os jogadores precisam trabalhar em equipe, dominar mapas, controlar recursos e executar estratégias para vencer as partidas.',
      plataformas: [
        ['Steam', 'PC', 'Grátis para jogar', 'https://store.steampowered.com/app/730/CounterStrike_2/']
      ]
    },

    'league-of-legends': {
      titulo: 'League of Legends',
      categoria: 'FPS e MOBA',
      desenvolvedora: 'Riot Games',
      capa: 'assets/images/capa-league-of-legends.svg',
      resumo: 'Escolha seu campeão e trabalhe em equipe para destruir o Nexus adversário.',
      descricao: 'League of Legends é um MOBA competitivo no qual duas equipes de cinco jogadores disputam o controle do mapa. Cada campeão possui habilidades próprias e funções diferentes dentro da equipe.',
      plataformas: [
        ['Site oficial', 'PC', 'Grátis para jogar', 'https://www.leagueoflegends.com/pt-br/']
      ]
    },

    'dota-2': {
      titulo: 'Dota 2',
      categoria: 'FPS e MOBA',
      desenvolvedora: 'Valve',
      capa: 'assets/images/capa-dota-2.jpg',
      resumo: 'Escolha um herói e participe de batalhas estratégicas em equipes de cinco jogadores.',
      descricao: 'Dota 2 é um MOBA no qual duas equipes disputam uma batalha estratégica. Escolha entre diversos heróis, desenvolva habilidades, compre itens e trabalhe com seus aliados para destruir a base adversária.',
      plataformas: [
        ['Steam', 'PC', 'Grátis para jogar', 'https://store.steampowered.com/app/570/Dota_2/']
      ]
    },

    'clash-of-clans': {
      titulo: 'Clash of Clans',
      categoria: 'Estratégia e Simulação',
      desenvolvedora: 'Supercell',
      capa: 'assets/images/capa-clash-of-clans.jpg',
      resumo: 'Construa sua vila, treine tropas e participe de guerras entre clãs.',
      descricao: 'Clash of Clans é um jogo de estratégia no qual você constrói e desenvolve uma vila, treina tropas e protege seus recursos. Também é possível participar de clãs e enfrentar outros jogadores.',
      plataformas: [
        ['Google Play', 'Android', 'Grátis para baixar', 'https://play.google.com/store/apps/details?id=com.supercell.clashofclans'],
        ['App Store', 'iPhone e iPad', 'Grátis para baixar', 'https://apps.apple.com/br/app/clash-of-clans/id529479190']
      ]
    },

    'civilization-vi': {
      titulo: 'Civilization VI',
      categoria: 'Estratégia e Simulação',
      desenvolvedora: 'Firaxis Games',
      capa: 'assets/images/capa-civilization-vi.jpg',
      resumo: 'Construa uma civilização, desenvolva tecnologias e conduza seu povo ao longo da história.',
      descricao: 'Sid Meier’s Civilization VI é um jogo de estratégia por turnos. Escolha uma civilização, explore o mundo, funde cidades, desenvolva tecnologias e dispute diferentes formas de alcançar a vitória.',
      plataformas: [
        ['Steam', 'PC', 'Jogo pago', 'https://store.steampowered.com/app/289070/Sid_Meiers_Civilization_VI/'],
        ['PlayStation Store', 'PlayStation', 'Jogo pago', 'https://store.playstation.com/pt-br/search/civilization%20vi'],
        ['Xbox', 'Xbox', 'Jogo pago', 'https://www.xbox.com/pt-BR/games/store/sid-meiers-civilization-vi'],
        ['Nintendo', 'Nintendo Switch', 'Jogo pago', 'https://www.nintendo.com/pt-br/store/']
      ]
    },

    'the-sims-4': {
      titulo: 'The Sims 4',
      categoria: 'Estratégia e Simulação',
      desenvolvedora: 'Maxis',
      capa: 'assets/images/capa-the-sims-4.jpg',
      resumo: 'Crie personagens, construa casas e acompanhe histórias no mundo dos Sims.',
      descricao: 'The Sims 4 é um jogo de simulação de vida. Crie personagens, personalize casas, desenvolva relacionamentos e acompanhe as histórias que surgem das escolhas feitas durante o jogo.',
      plataformas: [
        ['EA App', 'PC e Mac', 'Jogo base gratuito', 'https://www.ea.com/pt-br/games/the-sims/the-sims-4'],
        ['Steam', 'PC', 'Jogo base gratuito', 'https://store.steampowered.com/app/1222670/The_Sims_4/'],
        ['PlayStation Store', 'PlayStation', 'Jogo base gratuito', 'https://store.playstation.com/pt-br/search/the%20sims%204'],
        ['Xbox', 'Xbox', 'Jogo base gratuito', 'https://www.xbox.com/pt-BR/games/store/the-sims-4']
      ]
    },

    'stardew-valley': {
      titulo: 'Stardew Valley',
      categoria: 'Estratégia e Simulação',
      desenvolvedora: 'ConcernedApe',
      capa: 'assets/images/capa-stardew-valley.jpg',
      resumo: 'Deixe a cidade para trás e transforme uma antiga fazenda em seu novo lar.',
      descricao: 'Stardew Valley é um jogo de simulação e RPG. Cuide de plantações, crie animais, explore cavernas, conheça os moradores e desenvolva sua fazenda no ritmo que preferir.',
      plataformas: [
        ['Steam', 'PC', 'Jogo pago', 'https://store.steampowered.com/app/413150/Stardew_Valley/'],
        ['Google Play', 'Android', 'Jogo pago', 'https://play.google.com/store/apps/details?id=com.chucklefish.stardewvalley'],
        ['App Store', 'iPhone e iPad', 'Jogo pago', 'https://apps.apple.com/br/app/stardew-valley/id1406710800'],
        ['Nintendo', 'Nintendo Switch', 'Jogo pago', 'https://www.nintendo.com/pt-br/store/'],
        ['PlayStation Store', 'PlayStation', 'Jogo pago', 'https://store.playstation.com/pt-br/search/stardew%20valley'],
        ['Xbox', 'Xbox', 'Jogo pago', 'https://www.xbox.com/pt-BR/games/store/stardew-valley']
      ]
    },

    'hollow-knight': {
      titulo: 'Hollow Knight',
      categoria: 'Plataforma, Luta e Terror',
      desenvolvedora: 'Team Cherry',
      capa: 'assets/images/capa-hollow-knight.jpg',
      resumo: 'Explore um reino subterrâneo esquecido e enfrente criaturas misteriosas.',
      descricao: 'Hollow Knight é uma aventura de ação em duas dimensões. Explore Hallownest, descubra caminhos secretos, enfrente chefes desafiadores e conheça a história de um reino subterrâneo.',
      plataformas: [
        ['Steam', 'PC', 'Jogo pago', 'https://store.steampowered.com/app/367520/Hollow_Knight/'],
        ['GOG', 'PC', 'Jogo pago', 'https://www.gog.com/game/hollow_knight'],
        ['Nintendo', 'Nintendo Switch', 'Jogo pago', 'https://www.nintendo.com/pt-br/store/'],
        ['PlayStation Store', 'PlayStation', 'Jogo pago', 'https://store.playstation.com/pt-br/search/hollow%20knight'],
        ['Xbox', 'Xbox', 'Jogo pago', 'https://www.xbox.com/pt-BR/games/store/hollow-knight']
      ]
    },

    'super-mario-odyssey': {
      titulo: 'Super Mario Odyssey',
      categoria: 'Plataforma, Luta e Terror',
      desenvolvedora: 'Nintendo',
      capa: 'assets/images/capa-super-mario-odyssey.jpg',
      resumo: 'Acompanhe Mario em uma aventura por diferentes reinos para resgatar a Princesa Peach.',
      descricao: 'Super Mario Odyssey é uma aventura de plataforma em 3D. Explore reinos variados, utilize o chapéu Cappy para assumir habilidades de criaturas e personagens e descubra segredos pelo caminho.',
      plataformas: [
        ['Nintendo', 'Nintendo Switch', 'Jogo pago', 'https://www.nintendo.com/pt-br/store/']
      ]
    },

    'street-fighter-6': {
      titulo: 'Street Fighter 6',
      categoria: 'Plataforma, Luta e Terror',
      desenvolvedora: 'Capcom',
      capa: 'assets/images/capa-street-fighter-6.jpg',
      resumo: 'Escolha seu lutador e enfrente adversários em combates cheios de técnica e estratégia.',
      descricao: 'Street Fighter 6 é um jogo de luta que reúne personagens clássicos e novos combatentes. Domine golpes, combos e estilos diferentes em partidas competitivas e modos de aventura.',
      plataformas: [
        ['Steam', 'PC', 'Jogo pago', 'https://store.steampowered.com/app/1364780/Street_Fighter_6/'],
        ['PlayStation Store', 'PlayStation 4 e 5', 'Jogo pago', 'https://store.playstation.com/pt-br/search/street%20fighter%206'],
        ['Xbox', 'Xbox Series X|S', 'Jogo pago', 'https://www.xbox.com/pt-BR/games/store/street-fighter-6']
      ]
    },

    'among-us': {
      titulo: 'Among Us',
      categoria: 'Plataforma, Luta e Terror',
      desenvolvedora: 'Innersloth',
      capa: 'assets/images/capa-among-us.jpg',
      resumo: 'Trabalhe em equipe, complete tarefas e descubra quem está sabotando a tripulação.',
      descricao: 'Among Us é um jogo multiplayer de dedução social. Enquanto a tripulação realiza tarefas, impostores tentam sabotar a missão sem serem descobertos. Observe os outros jogadores e descubra em quem confiar.',
      plataformas: [
        ['Steam', 'PC', 'Jogo pago', 'https://store.steampowered.com/app/945360/Among_Us/'],
        ['Epic Games Store', 'PC', 'Jogo pago', 'https://store.epicgames.com/pt-BR/p/among-us'],
        ['Google Play', 'Android', 'Grátis para baixar', 'https://play.google.com/store/apps/details?id=com.innersloth.spacemafia'],
        ['App Store', 'iPhone e iPad', 'Grátis para baixar', 'https://apps.apple.com/br/app/among-us/id1351168404'],
        ['Nintendo', 'Nintendo Switch', 'Jogo pago', 'https://www.nintendo.com/pt-br/store/'],
        ['PlayStation Store', 'PlayStation', 'Jogo pago', 'https://store.playstation.com/pt-br/search/among%20us'],
        ['Xbox', 'Xbox', 'Jogo pago', 'https://www.xbox.com/pt-BR/games/store/among-us']
      ]
    },

    'resident-evil-4': {
      titulo: 'Resident Evil 4',
      categoria: 'Plataforma, Luta e Terror',
      desenvolvedora: 'Capcom',
      capa: 'assets/images/capa-resident-evil-4.jpg',
      resumo: 'Acompanhe Leon S. Kennedy em uma missão perigosa para resgatar a filha do presidente.',
      descricao: 'Resident Evil 4 é um jogo de ação e terror de sobrevivência. Leon enfrenta criaturas perigosas em uma missão marcada por combates, exploração, enigmas e momentos de tensão.',
      plataformas: [
        ['Steam', 'PC', 'Jogo pago', 'https://store.steampowered.com/app/2050650/Resident_Evil_4/'],
        ['PlayStation Store', 'PlayStation 4 e 5', 'Jogo pago', 'https://store.playstation.com/pt-br/search/resident%20evil%204'],
        ['Xbox', 'Xbox Series X|S', 'Jogo pago', 'https://www.xbox.com/pt-BR/games/store/resident-evil-4']
      ]
    }
  };

  const elementos = {
    carregamento: document.querySelector('#detalhes-carregamento'),
    conteudo: document.querySelector('#detalhes-conteudo'),
    erro: document.querySelector('#detalhes-erro'),
    capa: document.querySelector('#jogo-capa'),
    titulo: document.querySelector('#jogo-titulo'),
    categoria: document.querySelector('#jogo-categoria'),
    desenvolvedora: document.querySelector('#jogo-desenvolvedora'),
    resumo: document.querySelector('#jogo-resumo'),
    descricao: document.querySelector('#jogo-descricao'),
    plataformas: document.querySelector('#jogo-plataformas'),
    informacoes: document.querySelector('#jogo-informacoes')
  };

  function criarPlataforma(plataforma) {
    const [nome, sistema, preco, url] = plataforma;

    const artigo = document.createElement('article');
    artigo.className = 'plataforma-item';

    const titulo = document.createElement('h3');
    titulo.textContent = nome;

    const sistemaElemento = document.createElement('p');
    sistemaElemento.textContent = sistema;

    const precoElemento = document.createElement('p');
    precoElemento.textContent = preco;

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Ver na loja oficial';

    artigo.append(titulo, sistemaElemento, precoElemento, link);

    return artigo;
  }

  function criarInformacao(titulo, valor) {
    const artigo = document.createElement('div');
    artigo.className = 'informacao-item';

    const tituloElemento = document.createElement('strong');
    tituloElemento.textContent = titulo;

    const valorElemento = document.createElement('span');
    valorElemento.textContent = valor;

    artigo.append(tituloElemento, valorElemento);

    return artigo;
  }

  function carregarJogo() {
    const parametros = new URLSearchParams(window.location.search);
    const identificador = parametros.get('jogo');
    const jogo = jogos[identificador];

    if (!jogo) {
      elementos.carregamento.hidden = true;
      elementos.erro.hidden = false;
      return;
    }

    document.title = jogo.titulo + ' | GAMEVERSE';

    elementos.capa.src = jogo.capa;
    elementos.capa.alt = 'Capa de ' + jogo.titulo;
    elementos.titulo.textContent = jogo.titulo;
    elementos.categoria.textContent = jogo.categoria;
    elementos.desenvolvedora.textContent = 'Desenvolvido por ' + jogo.desenvolvedora;
    elementos.resumo.textContent = jogo.resumo;
    elementos.descricao.textContent = jogo.descricao;

    elementos.plataformas.replaceChildren(
      ...jogo.plataformas.map(criarPlataforma)
    );

    const informacoes = [
      criarInformacao('Desenvolvedora', jogo.desenvolvedora),
      criarInformacao('Categoria', jogo.categoria),
      criarInformacao(
        'Modelo',
        jogo.plataformas.some((item) => item[2].startsWith('Grátis'))
          ? 'Gratuito com possíveis compras no jogo'
          : 'Jogo pago; consulte o valor na loja'
      )
    ];

    elementos.informacoes.replaceChildren(...informacoes);

    elementos.carregamento.hidden = true;
    elementos.conteudo.hidden = false;
  }

  document.addEventListener('DOMContentLoaded', carregarJogo);
})();