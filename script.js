// INTRO LOADER - some após animação
window.addEventListener("load", () => {
  const intro = document.getElementById("intro-loader");

  setTimeout(() => {
    if (intro) {
      intro.classList.add("hidden");
      setTimeout(() => intro.remove(), 900);
    }
  }, 1600);
});

// INTERSECTION OBSERVER para animação dos cards de resultado
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");

        const counters = entry.target.querySelectorAll(".counter");
        counters.forEach(c => animateCounter(c));
      }
    });
  },
  { threshold: 0.3 }
);

document.querySelectorAll(".result-card").forEach(card => observer.observe(card));

// CONTADOR ANIMADO
function animateCounter(el) {
  const target = parseFloat(el.getAttribute("data-target"));
  const isDecimal = target < 1;
  const duration = 1800;
  const frame = 16;
  const totalFrames = duration / frame;
  let currentFrame = 0;

  const increment = target / totalFrames;

  const update = () => {
    currentFrame++;
    const value = increment * currentFrame;

    if (currentFrame < totalFrames) {
      el.textContent = isDecimal ? value.toFixed(2) : Math.round(value);
      requestAnimationFrame(update);
    } else {
      el.textContent = isDecimal ? target.toFixed(2) : target;
    }
  };

  update();
}

// ===== CARROSSEL DE SOLUÇÕES =====
const track = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

if (track && prevBtn && nextBtn) {
  const cards = Array.from(track.children);
  let currentIndex = 0;

  function getCardsPerView() {
    const width = window.innerWidth;
    if (width < 600) return 1;
    if (width < 900) return 2;
    return 3;
  }

  function updateCarousel() {
    const cardsPerView = getCardsPerView();
    const cardWidth = cards[0].offsetWidth;
    const gap = 24;
    const offset = currentIndex * (cardWidth + gap);
    
    track.style.transform = `translateX(-${offset}px)`;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= cards.length - cardsPerView;
  }

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateCarousel();
    }
  });

  nextBtn.addEventListener('click', () => {
    const cardsPerView = getCardsPerView();
    if (currentIndex < cards.length - cardsPerView) {
      currentIndex++;
      updateCarousel();
    }
  });

  window.addEventListener('resize', () => {
    currentIndex = 0;
    updateCarousel();
  });

  // inicializa
  updateCarousel();
}
// ===== MENU MOBILE (HAMBÚRGUER) =====
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.menu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    document.body.classList.toggle('nav-open');
  });

  // fecha o menu ao clicar em um link
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      document.body.classList.remove('nav-open');
    });
  });
}
// ===== SCROLL REVEAL GENÉRICO =====
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
// ===== CONTROLE DE ÁUDIO DO VÍDEO DA HERO =====
const heroVideo = document.querySelector('.hero-phone-video');
const audioToggleBtn = document.querySelector('.hero-audio-toggle');

if (heroVideo && audioToggleBtn) {
  // Garante que começa mudo em autoplay
  heroVideo.muted = true;
  heroVideo.autoplay = true;
  heroVideo.loop = true;
  heroVideo.play().catch(() => {
    // alguns browsers só deixam tocar depois de interação
  });

  audioToggleBtn.addEventListener('click', () => {
    const isMuted = heroVideo.muted;

    // alterna mute
    heroVideo.muted = !isMuted;

    // força play caso esteja pausado
    if (heroVideo.paused) {
      heroVideo.play().catch(() => {});
    }

    // atualiza ícone e estado visual
    if (isMuted) {
      audioToggleBtn.dataset.sound = 'on';
      audioToggleBtn.textContent = '🔊';
      audioToggleBtn.setAttribute('aria-label', 'Desativar som');
    } else {
      audioToggleBtn.dataset.sound = 'off';
      audioToggleBtn.textContent = '🔇';
      audioToggleBtn.setAttribute('aria-label', 'Ativar som');
    }
  });
}
