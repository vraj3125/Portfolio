/* ═══════════════════════════════════════════════════════════
   SNOW — Slow-drifting white dots (ambient background)
   Snow-like floating particles, no connecting lines.
   ═══════════════════════════════════════════════════════════ */

(function () {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w, h, flakes = [], raf;

  const CONFIG = {
    density: 0.00009,   // flakes per pixel
    maxCount: 160,
    minR: 0.5,
    maxR: 1.9,
    fallMin: 0.12,
    fallMax: 0.5,
    sway: 0.6,
  };

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function make(y) {
    return {
      x: Math.random() * w,
      y: y === undefined ? Math.random() * h : y,
      r: Math.random() * (CONFIG.maxR - CONFIG.minR) + CONFIG.minR,
      vy: Math.random() * (CONFIG.fallMax - CONFIG.fallMin) + CONFIG.fallMin,
      drift: Math.random() * CONFIG.sway - CONFIG.sway / 2,
      phase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.5 + 0.25,
    };
  }

  function build() {
    let count = Math.floor(w * h * CONFIG.density);
    if (window.innerWidth < 768) count = Math.floor(count * 0.5);
    count = Math.min(count, CONFIG.maxCount);
    flakes = Array.from({ length: count }, () => make());
  }

  function paint() {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
      ctx.fill();
    }
  }

  function step() {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.phase += 0.01;
      f.y += f.vy;
      f.x += f.drift + Math.sin(f.phase) * 0.3;

      if (f.y - f.r > h) { f.y = -f.r; f.x = Math.random() * w; }
      if (f.x < -5) f.x = w + 5;
      else if (f.x > w + 5) f.x = -5;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
      ctx.fill();
    }
    raf = requestAnimationFrame(step);
  }

  function start() {
    resize();
    build();
    if (reduceMotion) { paint(); return; }
    cancelAnimationFrame(raf);
    step();
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(start, 150);
  });

  start();
})();
