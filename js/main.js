/* =====================================================
   EXPOBAR FEST 2026 — Main JavaScript
   ===================================================== */

(function () {
  'use strict';

  /* ============ NAV MOBILE ============ */
  const burger = document.getElementById('navBurger');
  const nav = document.getElementById('nav');

  if (burger && nav) {
    burger.addEventListener('click', () => {
      nav.classList.toggle('nav-mobile-open');
    });

    document.querySelectorAll('.nav-links a').forEach((a) => {
      a.addEventListener('click', () => nav.classList.remove('nav-mobile-open'));
    });
  }

  /* ============ COUNTDOWN ============
   * Apunta al inicio del festival: 24 nov 2026, 8 AM hora Colombia
   * ============================================ */
  const target = new Date('2026-11-24T08:00:00-05:00').getTime();
  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMins = document.getElementById('cd-mins');
  const elSecs = document.getElementById('cd-secs');

  function pad(n, len = 2) {
    return String(Math.max(0, n)).padStart(len, '0');
  }

  function tick() {
    const now = Date.now();
    const diff = target - now;

    if (diff <= 0) {
      elDays.textContent = '000';
      elHours.textContent = '00';
      elMins.textContent = '00';
      elSecs.textContent = '00';
      return;
    }

    const d = Math.floor(diff / 86400000);
    const h = Math.floor(diff / 3600000) % 24;
    const m = Math.floor(diff / 60000) % 60;
    const s = Math.floor(diff / 1000) % 60;

    elDays.textContent = pad(d, 3);
    elHours.textContent = pad(h);
    elMins.textContent = pad(m);
    elSecs.textContent = pad(s);
  }

  if (elDays) {
    tick();
    setInterval(tick, 1000);
  }

  /* ============ REVEAL ON SCROLL ============ */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          observer.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  /* ============ AUDIENCE BARS ============
   * Anima las barras de porcentaje cuando entran al viewport
   * ============================================ */
  const audienceBars = document.getElementById('audienceBars');

  if (audienceBars) {
    const audienceObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.aud-bar-fill').forEach((bar, i) => {
              setTimeout(() => {
                bar.style.width = bar.dataset.w + '%';
              }, i * 120);
            });
            audienceObserver.unobserve(e.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    audienceObserver.observe(audienceBars);
  }

  /* ============ FLOATING CTA ============
   * El botón flotante aparece después del hero
   * ============================================ */
  const floatCta = document.getElementById('floatCta');
  const heroEl = document.querySelector('.hero');

  if (floatCta && heroEl) {
    window.addEventListener(
      'scroll',
      () => {
        const heroBottom = heroEl.offsetHeight;
        if (window.scrollY > heroBottom + 200) {
          floatCta.classList.add('show');
        } else {
          floatCta.classList.remove('show');
        }
      },
      { passive: true }
    );
  }

  /* ============ MODAL INSCRIPCIÓN ============ */
  const modalOverlay = document.getElementById('modalInscripcion');
  const modalClose   = document.getElementById('modalClose');

  function openModal() {
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (modalOverlay) {
    document.querySelectorAll('a[href*="asobares.org/product/feria-expobar"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
      });
    });

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  /* ============ LIGHTBOX ============ */
  const lightbox   = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(url) {
    lightboxImg.src = url;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  if (lightbox) {
    document.querySelectorAll('.gallery-img, .moment-img').forEach((el) => {
      el.addEventListener('click', () => {
        const style = el.getAttribute('style') || '';
        const match = style.match(/url\(['"]?([^'")\s]+)['"]?\)/);
        if (match) openLightbox(match[1]);
      });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

})();
