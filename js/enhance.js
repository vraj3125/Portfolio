/* ═══════════════════════════════════════════════════════════
   ENHANCE — Premium interactions
   Custom cursor · Magnetic buttons · Card tilt+spotlight
   Scroll progress · Hide-on-scroll navbar
   ═══════════════════════════════════════════════════════════ */

(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initNavbarHide();
    initVolunteerReveal();
    if (finePointer && !reduceMotion) {
      initCursor();
      initMagnetic();
      initCardSpotlight();
      initHeroParallax();
      initBeyondCards();
    }
  });

  /* ── Scroll progress bar ── */
  function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;
    const update = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
      bar.style.width = (scrolled * 100).toFixed(2) + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ── Hide navbar on scroll down, reveal on scroll up ── */
  function initNavbarHide() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    let lastY = window.scrollY;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const menuOpen = document.getElementById('mobileMenu')?.classList.contains('active');
      if (menuOpen) { navbar.classList.remove('navbar--hidden'); lastY = y; return; }
      if (y > lastY && y > 240) navbar.classList.add('navbar--hidden');
      else navbar.classList.remove('navbar--hidden');
      lastY = y;
    }, { passive: true });
  }

  /* ── Custom cursor with smooth ring interpolation ── */
  function initCursor() {
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    document.body.classList.add('cursor-active');
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    });

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    const interactive = 'a, button, .btn, .project-card, .skill-card, [data-magnetic], input, textarea';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactive)) ring.classList.add('is-hovering');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactive)) ring.classList.remove('is-hovering');
    });
  }

  /* ── Magnetic buttons ── */
  function initMagnetic() {
    const targets = document.querySelectorAll('.btn, [data-magnetic], .project-card__github');
    const strength = 0.35;
    targets.forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * strength;
        const y = (e.clientY - r.top - r.height / 2) * strength;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ── Beyond bento cards: spotlight + subtle 3D tilt ── */
  function initBeyondCards() {
    const cards = document.querySelectorAll('.beyond-card');
    const MAX = 7;
    cards.forEach((card) => {
      const inner = card.querySelector('.beyond-card__inner');
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        if (inner) {
          const ry = (px - 0.5) * (MAX * 2);
          const rx = (0.5 - py) * (MAX * 2);
          inner.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        }
      });
      card.addEventListener('mouseleave', () => { if (inner) inner.style.transform = ''; });
    });
  }

  /* ── Volunteer card: draw border, then reveal content ── */
  function initVolunteerReveal() {
    const el = document.getElementById('volunteer');
    if (!el) return;
    if (reduceMotion) { el.classList.add('active'); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { el.classList.add('active'); io.unobserve(el); }
      });
    }, { threshold: 0.3 });
    io.observe(el);
  }

  /* ── Hero portrait: gentle mouse parallax ── */
  function initHeroParallax() {
    const portrait = document.getElementById('heroPortrait');
    if (!portrait) return;
    const img = portrait.querySelector('img');
    if (!img) return;
    const MAX = 14;
    window.addEventListener('mousemove', (e) => {
      const dx = (e.clientX / window.innerWidth - 0.5) * 2;
      const dy = (e.clientY / window.innerHeight - 0.5) * 2;
      img.style.transform = `translate(${(dx * MAX).toFixed(1)}px, ${(dy * MAX).toFixed(1)}px)`;
    });
  }

  /* ── Project & value card mouse-follow spotlight ── */
  function initCardSpotlight() {
    const cards = document.querySelectorAll('.project-card, .value-card');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      });
    });
  }
})();
