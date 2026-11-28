(function () {
  'use strict';

  function alternar(botao, alvo, rotuloAbrir, rotuloFechar) {
    const aberto = botao.getAttribute('aria-expanded') === 'true';
    definirEstado(botao, alvo, !aberto, rotuloAbrir, rotuloFechar);
  }

  function definirEstado(botao, alvo, aberto, rotuloAbrir, rotuloFechar) {
    if (!botao || !alvo) return;

    botao.setAttribute('aria-expanded', String(aberto));
    alvo.classList.toggle('aberto', aberto);

    if (rotuloAbrir) {
      botao.setAttribute('aria-label', aberto ? rotuloFechar : rotuloAbrir);
    }
  }

  function estaAberto(botao) {
    return Boolean(botao) && botao.getAttribute('aria-expanded') === 'true';
  }

  function estaVisivel(elemento) {
    return elemento && elemento.getClientRects().length > 0;
  }

  function iniciarMenu() {
    const botaoMenu = document.querySelector('#menu-toggle');
    const menu = document.querySelector('#menu-principal');
    const botaoCategorias = document.querySelector('#categorias-toggle');
    const menuCategorias = document.querySelector('#categorias-menu');

    if (!botaoMenu || !menu) return;

    const dropdown = botaoCategorias
      ? botaoCategorias.closest('.dropdown')
      : null;

    const ABRIR = 'Abrir menu de navegação';
    const FECHAR = 'Fechar menu de navegação';

    botaoMenu.addEventListener('click', () => {
      alternar(botaoMenu, menu, ABRIR, FECHAR);
    });

    if (botaoCategorias && menuCategorias) {
      botaoCategorias.addEventListener('click', () => {
        alternar(botaoCategorias, menuCategorias);
      });
    }

    function fecharTudo() {
      definirEstado(botaoMenu, menu, false, ABRIR, FECHAR);

      if (botaoCategorias) {
        definirEstado(botaoCategorias, menuCategorias, false);
      }
    }

    function devolverFoco() {
      const botao = estaVisivel(botaoMenu)
        ? botaoMenu
        : (botaoCategorias || botaoMenu);

      botao.focus({ preventScroll: true });
    }

    menu.addEventListener('click', (evento) => {
      const link = evento.target.closest('a');
      if (!link) return;

      const ehCategoria = Boolean(link.closest('.dropdown__menu'));

      fecharTudo();

      if (ehCategoria) {
        setTimeout(devolverFoco, 0);
      }
    });

    document.addEventListener('keydown', (evento) => {
      if (evento.key !== 'Escape') return;

      if (!estaAberto(botaoMenu) && !estaAberto(botaoCategorias)) return;

      fecharTudo();
      devolverFoco();
    });

    document.addEventListener('click', (evento) => {
      if (botaoCategorias && !evento.target.closest('.dropdown')) {
        definirEstado(botaoCategorias, menuCategorias, false);
      }
    });

    if (dropdown) {
      dropdown.addEventListener('focusout', (evento) => {
        const destino = evento.relatedTarget;

        if (destino && !dropdown.contains(destino)) {
          definirEstado(botaoCategorias, menuCategorias, false);
        }
      });
    }
  }

  // Vídeo de destaque.
  function iniciarVideo() {
    const video = document.querySelector('#video-destaque');
    const aviso = document.querySelector('#video-aviso');

    if (!video) return;

    const caminho = 'assets/videos/destaque.mp4';

    video.hidden = false;

    if (aviso) {
      aviso.hidden = true;
    }

    // Remove fontes anteriores para evitar duplicação.
    video.querySelectorAll('source').forEach((fonte) => fonte.remove());

    // Define diretamente o caminho do vídeo.
    video.src = caminho;

    video.addEventListener('error', () => {
      console.error('Erro ao carregar o vídeo:', caminho);
      console.error('Código do erro:', video.error ? video.error.code : 'desconhecido');

      if (aviso) {
        aviso.hidden = false;
        aviso.querySelector('p').textContent =
          'Não foi possível carregar o vídeo. Verifique o formato do arquivo.';
      }
    });

    video.addEventListener('loadeddata', () => {
      console.log('Vídeo de destaque carregado com sucesso!');
      if (aviso) aviso.hidden = true;
    });

    video.load();
  }

  document.addEventListener('DOMContentLoaded', () => {
    iniciarMenu();

    if (window.Catalogo) {
      window.Catalogo.iniciar();
    }

    if (window.Graficos) {
      window.Graficos.iniciar();
    }

    iniciarVideo();
  });
})();