// ======================================================
// MENU / SUBMENU
// ======================================================

const linksMenu =
  document.querySelectorAll(".link-menu");

const toggle =
  document.getElementById("menu-toggle");

const menu =
  document.getElementById("nav-menu");


// ======================================================
// MENU HAMBURGUER
// ======================================================

if (toggle && menu) {

  toggle.addEventListener("click", () => {

    menu.classList.toggle("active");

    toggle.classList.toggle("active");

    document.body.classList.toggle("menu-open");

    // resetar menu ao fechar
    if (!menu.classList.contains("active")) {

      resetMobileMenu();

    }

  });

}


// ======================================================
// RESET MENU MOBILE
// ======================================================

function resetMobileMenu() {

  // fecha submenus
  document.querySelectorAll(".submenu")
  .forEach(sub => {

    sub.classList.remove("ativo");

    sub.style.display = "";

    sub.style.flexDirection = "";

  });

  // mostra todos os menus
  document.querySelectorAll(".nav-container > li")
  .forEach(item => {

    item.style.display = "block";

    item.classList.remove("mobile-focus");

  });

}


// ======================================================
// SUBMENUS DESKTOP + MOBILE
// ======================================================

linksMenu.forEach(link => {

  link.addEventListener("click", (e) => {

    const li =
      link.parentElement;

    if (!li) return;

    const submenu =
      li.querySelector(".submenu");

    // se não existir submenu
    if (!submenu) return;

    e.preventDefault();

    const mobile =
      window.innerWidth <= 768;

    const jaAberto =
      submenu.classList.contains("ativo");


    // ==================================================
    // MOBILE
    // ==================================================

    if (mobile) {

      // fecha todos os submenus
      document.querySelectorAll(".submenu")
      .forEach(sub => {

        sub.classList.remove("ativo");

        sub.style.display = "none";

      });

      // remove foco
      document.querySelectorAll(".nav-container > li")
      .forEach(item => {

        item.classList.remove("mobile-focus");

      });

      // se já estava aberto -> reset
      if (jaAberto) {

        resetMobileMenu();

        return;

      }

      // esconde apenas os outros menus
      document.querySelectorAll(".nav-container > li")
      .forEach(item => {

        if (item !== li) {

          item.style.display = "none";

        }

      });

      // mostra menu atual
      li.style.display = "block";

      li.classList.add("mobile-focus");

      // mostra submenu
      submenu.classList.add("ativo");

      submenu.style.display = "flex";

      submenu.style.flexDirection = "column";

    }


    // ==================================================
    // DESKTOP
    // ==================================================

    else {

      document.querySelectorAll(".submenu")
      .forEach(sub => {

        if (sub !== submenu) {

          sub.classList.remove("ativo");

        }

      });

      submenu.classList.toggle("ativo");

    }

  });

});


// ======================================================
// FECHAR MENU / SUBMENU AO CLICAR FORA
// ======================================================

document.addEventListener("click", (e) => {

  const clicouMenu =
    e.target.closest(".nav-container");

  const clicouToggle =
    e.target.closest(".menu-toggle");

  if (!clicouMenu && !clicouToggle) {

    resetMobileMenu();

    // fecha menu mobile
    if (menu && toggle) {

      menu.classList.remove("active");

      toggle.classList.remove("active");

      document.body.classList.remove("menu-open");

    }

  }

});


// ======================================================
// FECHAR MENU AO CLICAR EM LINKS SEM SUBMENU
// ======================================================

document.querySelectorAll(".nav-container a")
.forEach(link => {

  link.addEventListener("click", () => {

    const submenu =
      link.parentElement.querySelector(".submenu");

    // apenas links normais
    if (!submenu && window.innerWidth <= 768) {

      if (menu && toggle) {

        menu.classList.remove("active");

        toggle.classList.remove("active");

        document.body.classList.remove("menu-open");

      }

      resetMobileMenu();

    }

  });

});


// ======================================================
// CARROSSEL
// ======================================================

const track =
  document.querySelector(".cards2");

const cards =
  document.querySelectorAll(".cardportfolio");

const next =
  document.querySelector(".seta-direita");

const prev =
  document.querySelector(".seta-esquerda");

let index = 0;


// ======================================================
// QUANTIDADE VISÍVEL
// ======================================================

function getVisible() {

  // MOBILE
  if (window.innerWidth <= 768) return 1;

  // TABLET
  if (window.innerWidth <= 992) return 2;

  // DESKTOP
  return 4;

}


// ======================================================
// MOVER CARROSSEL
// ======================================================

function move() {

  if (!track || cards.length < 1) return;

  const visible =
    getVisible();

  const firstCard =
    cards[index];

  if (!firstCard) return;

  // mesma lógica do desktop
  // apenas muda quantidade visível

  const distance =
    cards.length > 1
      ? cards[1].offsetLeft - cards[0].offsetLeft
      : firstCard.offsetWidth;

  track.style.transform =
    `translateX(-${index * distance}px)`;

  updateVisibility();

  updateArrows();

}


// ======================================================
// VISIBILIDADE DOS CARDS
// ======================================================

function updateVisibility() {

  const visible =
    getVisible();

  cards.forEach((card, i) => {

    // fora da área visível
    if (i < index || i >= index + visible) {

      card.style.opacity = "0";

      card.style.visibility = "hidden";

      card.style.pointerEvents = "none";

      card.style.transform = "scale(0.9)";

    }

    // visível
    else {

      card.style.opacity = "1";

      card.style.visibility = "visible";

      card.style.pointerEvents = "auto";

      card.style.transform = "scale(1)";

    }

  });

}


// ======================================================
// MOSTRAR / ESCONDER SETAS
// ======================================================

function updateArrows() {

  if (!prev || !next) return;

  const max =
    cards.length - getVisible();

  // esquerda
  if (index <= 0) {

    prev.style.opacity = "0";

    prev.style.pointerEvents = "none";

  }

  else {

    prev.style.opacity = "1";

    prev.style.pointerEvents = "auto";

  }

  // direita
  if (index >= max) {

    next.style.opacity = "0";

    next.style.pointerEvents = "none";

  }

  else {

    next.style.opacity = "1";

    next.style.pointerEvents = "auto";

  }

}


// ======================================================
// BOTÃO DIREITA
// ======================================================

if (next) {

  next.addEventListener("click", () => {

    const max =
      cards.length - getVisible();

    if (index < max) {

      index++;

      move();

    }

  });

}


// ======================================================
// BOTÃO ESQUERDA
// ======================================================

if (prev) {

  prev.addEventListener("click", () => {

    if (index > 0) {

      index--;

      move();

    }

  });

}


// ======================================================
// SWIPE MOBILE
// ======================================================

let startX = 0;

if (track) {

  track.addEventListener("touchstart", (e) => {

    startX =
      e.touches[0].clientX;

  });

  track.addEventListener("touchend", (e) => {

    const endX =
      e.changedTouches[0].clientX;

    const diff =
      startX - endX;

    // swipe esquerda
    if (diff > 50) {

      const max =
        cards.length - getVisible();

      if (index < max) {

        index++;

        move();

      }

    }

    // swipe direita
    if (diff < -50) {

      if (index > 0) {

        index--;

        move();

      }

    }

  });

}


// ======================================================
// RESPONSIVIDADE
// ======================================================

window.addEventListener("resize", () => {

  const max =
    Math.max(0, cards.length - getVisible());

  if (index > max) {

    index = max;

  }

  // resetar menu ao sair do mobile
  if (window.innerWidth > 768) {

    resetMobileMenu();

  }

  move();

});


// ======================================================
// INICIAR CARROSSEL
// ======================================================

move();


// ======================================================
// LINKS SEM DESTINO
// ======================================================

document.addEventListener("click", (e) => {

  const link =
    e.target.closest('a[href="#"]');

  if (!link) return;

  // ignora menus
  if (
    link.classList.contains("link-menu")
  ) return;

  e.preventDefault();

  // remove aviso antigo
  const avisoAntigo =
    document.querySelector(".mensagem-site");

  if (avisoAntigo) {

    avisoAntigo.remove();

  }

  // cria aviso
  const aviso =
    document.createElement("div");

  aviso.classList.add("mensagem-site");

  aviso.innerHTML =
    "✨ Conteúdo disponível em breve";

  document.body.appendChild(aviso);

  // animação entrada
  setTimeout(() => {

    aviso.classList.add("ativo");

  }, 10);

  // remover
  setTimeout(() => {

    aviso.classList.remove("ativo");

    setTimeout(() => {

      aviso.remove();

    }, 300);

  }, 2500);

});