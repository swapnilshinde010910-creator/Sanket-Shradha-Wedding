/* =========================================================================
   SANKET ❤ SHRADDHA — LUXURY MAHARASHTRIAN WEDDING INVITATION
   script.js — mobile-first, modular, fully commented
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* =====================================================================
     0. CONFIG — edit these to change wedding details quickly
     ===================================================================== */
  const WEDDING_DATE = new Date('2026-07-24T14:55:00'); // 24 July 2026, 2:55 PM

  /* =====================================================================
     1. AOS INIT
     ===================================================================== */
  if (window.AOS) {
    AOS.init({
      duration: 900,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60
    });
  }

  /* =====================================================================
     2. LOADING SCREEN SPARKLES
     ===================================================================== */
  const loaderSparkles = document.getElementById('loaderSparkles');
  function spawnLoaderSparkles(count) {
    if (!loaderSparkles) return;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('div');
      dot.className = 'sparkle-dot';
      const size = Math.random() * 3 + 2;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.animationDelay = `${Math.random() * 2.4}s`;
      loaderSparkles.appendChild(dot);
    }
  }
  spawnLoaderSparkles(35);

  /* =====================================================================
     3. GLOBAL FLOATING PETALS + SPARKLES (runs across the whole site)
     ===================================================================== */
  const petalField = document.getElementById('petalField');
  function spawnPetal() {
    if (!petalField) return;
    const petal = document.createElement('img');
    petal.src = 'icons/petal.svg';
    petal.className = 'petal';
    petal.alt = '';
    const startX = Math.random() * 100;
    const duration = 8 + Math.random() * 8;
    const size = 14 + Math.random() * 16;
    petal.style.left = `${startX}vw`;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.animationDuration = `${duration}s`;
    petalField.appendChild(petal);
    // clean up after animation completes
    setTimeout(() => petal.remove(), duration * 1000 + 500);
  }
  // spawn a petal at a gentle interval so it feels ambient, not overwhelming
  setInterval(spawnPetal, 1400);
  for (let i = 0; i < 5; i++) setTimeout(spawnPetal, i * 500);

  function spawnAmbientSparkle() {
    if (!petalField) return;
    const dot = document.createElement('div');
    dot.className = 'sparkle-dot';
    const size = Math.random() * 3 + 2;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${Math.random() * 100}vw`;
    dot.style.top = `${Math.random() * 100}vh`;
    petalField.appendChild(dot);
    setTimeout(() => dot.remove(), 3000);
  }
  setInterval(spawnAmbientSparkle, 900);

  /* =====================================================================
     4. LOADER → OPEN INVITATION
     ===================================================================== */
  const loaderScreen = document.getElementById('loader');
  const openInviteBtn = document.getElementById('openInviteBtn');
  const mainSite = document.getElementById('mainSite');
  const bgMusic = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');

  function openInvitation() {
    // 1. Try to play background music (user gesture satisfies autoplay policies)
    if (bgMusic) {
      bgMusic.volume = 0.55;
      bgMusic.play().then(() => {
        musicToggle && musicToggle.classList.add('playing');
      }).catch(() => {
        // Autoplay blocked — user can start music manually via the floating button
      });
    }

    // 2. Fade out loader
    loaderScreen.classList.add('hide-loader');

    // 3. Reveal main site
    setTimeout(() => {
      mainSite.classList.add('reveal-site');
      loaderScreen.style.display = 'none';

      // 4. Play a gentle GSAP entrance sequence on the hero
      if (window.gsap) {
        gsap.timeline()
          .from('.hero-photo-wrap', { scale: 0.7, opacity: 0, duration: 1, ease: 'back.out(1.6)' })
          .from('.eyebrow-gold', { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
          .from('.hero-names', { y: 30, opacity: 0, duration: 0.7 }, '-=0.3')
          .from('.hero-date', { y: 20, opacity: 0, duration: 0.6 }, '-=0.3');
      }

      // refresh AOS since hidden elements now become visible
      if (window.AOS) AOS.refresh();
    }, 900);
  }

  if (openInviteBtn) {
    openInviteBtn.addEventListener('click', openInvitation);
  }

  /* =====================================================================
     5. MUSIC TOGGLE (floating control)
     ===================================================================== */
  if (musicToggle && bgMusic) {
    musicToggle.addEventListener('click', () => {
      if (bgMusic.paused) {
        bgMusic.play().then(() => musicToggle.classList.add('playing')).catch(() => {});
      } else {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
      }
    });
  }

  /* =====================================================================
     6. RIPPLE EFFECT ON GOLDEN / WHATSAPP BUTTONS
     ===================================================================== */
  document.querySelectorAll('.ripple-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const span = document.createElement('span');
      span.className = 'ripple-span';
      const size = Math.max(rect.width, rect.height);
      span.style.width = span.style.height = `${size}px`;
      span.style.left = `${e.clientX - rect.left - size / 2}px`;
      span.style.top = `${e.clientY - rect.top - size / 2}px`;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(span);
      setTimeout(() => span.remove(), 650);
    });
  });

  /* =====================================================================
     7. COUNTDOWN TIMER
     ===================================================================== */
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');

  function pad(num) { return String(num).padStart(2, '0'); }

  function updateCountdown() {
    const now = new Date();
    let diff = WEDDING_DATE - now;

    if (diff <= 0) {
      if (cdDays) cdDays.textContent = '00';
      if (cdHours) cdHours.textContent = '00';
      if (cdMinutes) cdMinutes.textContent = '00';
      if (cdSeconds) cdSeconds.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    if (cdDays) cdDays.textContent = pad(days);
    if (cdHours) cdHours.textContent = pad(hours);
    if (cdMinutes) cdMinutes.textContent = pad(minutes);
    if (cdSeconds) cdSeconds.textContent = pad(seconds);
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* =====================================================================
     8. SWIPER GALLERY
     ===================================================================== */
  if (window.Swiper) {
    new Swiper('.gallerySwiper', {
      loop: true,
      slidesPerView: 1.2,
      spaceBetween: 16,
      centeredSlides: true,
      autoplay: { delay: 3200, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
      breakpoints: {
        576: { slidesPerView: 1.6, spaceBetween: 20 },
        768: { slidesPerView: 2.2, spaceBetween: 24 },
        992: { slidesPerView: 3.2, spaceBetween: 28 }
      }
    });
  }

  /* =====================================================================
     9. LIGHTBOX (fullscreen zoom for gallery photos)
     ===================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-img').forEach(img => {
    img.addEventListener('click', () => {
      const full = img.getAttribute('data-full') || img.src;
      lightboxImg.src = full;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* =====================================================================
     10. SCROLL PROGRESS BAR
     ===================================================================== */
  const scrollBar = document.getElementById('scrollBar');
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollBar) scrollBar.style.width = `${progress}%`;
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });

  /* =====================================================================
     11. BACK TO TOP BUTTON
     ===================================================================== */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop && backToTop.classList.add('show');
    } else {
      backToTop && backToTop.classList.remove('show');
    }
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* =====================================================================
     12. GSAP SCROLL-TRIGGERED PARALLAX (subtle, tasteful)
     ===================================================================== */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.luxury-card, .glass-card, .countdown-box, .timeline-content').forEach((el) => {
      gsap.fromTo(el,
        { y: 40, opacity: 0.001 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' }
        }
      );
    });

    // gentle parallax on hero glow
    gsap.to('.hero-bg-glow', {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: true }
    });
  }

});
