/* ═══════════════════════════════════════════════════════════
   MAIN — Initialization, Interactivity
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  // ── Render Dynamic Sections ──
  if (typeof renderSkills === 'function') renderSkills();
  if (typeof renderProjects === 'function') renderProjects();
  if (typeof renderBeyond === 'function') renderBeyond();
  if (typeof renderProfiles === 'function') renderProfiles();
  if (typeof initScrollReveal === 'function') initScrollReveal();

  // ── Loading Screen ──
  setTimeout(() => {
    document.getElementById('loader')?.classList.add('hidden');
  }, 1000);

  // ── Sticky Navbar & Active Links ──
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar__link');

  window.addEventListener('scroll', () => {
    // Sticky nav
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    }

    // Active link
    let current = '';
    sections.forEach((s) => {
      const top = s.offsetTop - 120;
      if (window.scrollY >= top) current = s.getAttribute('id');
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });

  // ── Mobile Menu ──
  const toggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ── Mouse Glow Follower ──
  const glow = document.getElementById('mouseGlow');
  if (glow && window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  } else if (glow) {
    glow.style.display = 'none';
  }

  // ── Contact Modal ──
  const contactModal = document.getElementById('contactModal');
  const openModalBtn = document.getElementById('openModalBtn');
  const closeModalBtn = document.getElementById('closeModal');

  if (openModalBtn && contactModal) {
    openModalBtn.addEventListener('click', () => {
      contactModal.classList.add('active');
    });
  }

  if (closeModalBtn && contactModal) {
    closeModalBtn.addEventListener('click', () => {
      contactModal.classList.remove('active');
    });
  }

  if (contactModal) {
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) {
        contactModal.classList.remove('active');
      }
    });
  }

  // ── Smooth Scroll ──
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const targetId = a.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
