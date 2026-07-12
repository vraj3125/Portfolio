/* ═══════════════════════════════════════════════════════════
   TECH GLOBE — self-contained rotating dotted sphere
   Glowing arcs + technology labels that orbit and fade behind.
   No libraries, no CDN. Canvas + math only.
   ═══════════════════════════════════════════════════════════ */

(function () {
  const container = document.getElementById('techGlobe');
  const canvas = document.getElementById('globe-canvas');
  if (!container || !canvas) return;

  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  const TILT = -0.35;

  const TECHS = ['Python', 'PyTorch', 'LangGraph', 'LangChain', 'FastAPI',
                 'RAG', 'Docker', 'Transformers', 'Redis'];

  let W, H, cx, cy, R;
  let dots = [], arcs = [], labels = [];
  let rot = 0, raf = null, visible = true;

  /* ---- geometry helpers ---- */
  function rotateY(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return { x: p.x * c - p.z * s, y: p.y, z: p.x * s + p.z * c };
  }
  function tiltX(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c };
  }
  function project(v) { return tiltX(rotateY(v, rot), TILT); }

  function latlng(lat, lng) {
    const phi = (90 - lat) * Math.PI / 180;
    const th = (lng + 180) * Math.PI / 180;
    return { x: -Math.sin(phi) * Math.cos(th), y: Math.cos(phi), z: Math.sin(phi) * Math.sin(th) };
  }
  function slerp(a, b, t) {
    let d = a.x * b.x + a.y * b.y + a.z * b.z;
    d = Math.max(-1, Math.min(1, d));
    const om = Math.acos(d);
    if (om < 1e-3) return a;
    const s = Math.sin(om), w1 = Math.sin((1 - t) * om) / s, w2 = Math.sin(t * om) / s;
    const v = { x: a.x * w1 + b.x * w2, y: a.y * w1 + b.y * w2, z: a.z * w1 + b.z * w2 };
    const m = Math.hypot(v.x, v.y, v.z);
    return { x: v.x / m, y: v.y / m, z: v.z / m };
  }

  /* ---- build ---- */
  function buildDots(n) {
    dots = [];
    const gr = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = gr * i;
      dots.push({ x: Math.cos(th) * r, y: y, z: Math.sin(th) * r });
    }
  }
  function buildArcs() {
    arcs = [];
    for (let i = 0; i < 5; i++) {
      arcs.push({
        a: dots[(Math.random() * dots.length) | 0],
        b: dots[(Math.random() * dots.length) | 0],
        t: Math.random(),
      });
    }
  }
  function buildLabels() {
    labels.forEach((l) => l.el.remove());
    labels = TECHS.map((t, i) => {
      const el = document.createElement('span');
      el.className = 'tech-globe__label';
      el.textContent = t;
      container.appendChild(el);
      const lat = (i % 2 ? 1 : -1) * (15 + Math.random() * 45);
      const lng = (i / TECHS.length) * 360 - 180;
      return { el, vec: latlng(lat, lng) };
    });
  }

  function size() {
    const rect = container.getBoundingClientRect();
    W = rect.width; H = rect.height;
    canvas.width = W * DPR; canvas.height = H * DPR;
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    cx = W / 2; cy = H / 2;
    R = Math.min(W, H) * 0.38;
  }

  /* ---- render ---- */
  function drawArc(arc) {
    const steps = 26;
    let front = 0;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const v = slerp(arc.a, arc.b, t);
      const lift = 1 + 0.14 * Math.sin(Math.PI * t);
      const p = project(v);
      front += p.z;
      const sx = cx + p.x * R * lift, sy = cy - p.y * R * lift;
      i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
    }
    const avg = front / (steps + 1);
    ctx.strokeStyle = `rgba(0,217,255,${avg > 0 ? 0.5 : 0.12})`;
    ctx.lineWidth = 1;
    ctx.stroke();

    const v = slerp(arc.a, arc.b, arc.t);
    const lift = 1 + 0.14 * Math.sin(Math.PI * arc.t);
    const p = project(v);
    if (p.z > -0.1) {
      ctx.beginPath();
      ctx.arc(cx + p.x * R * lift, cy - p.y * R * lift, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(185,240,255,0.95)';
      ctx.fill();
    }
  }

  function render() {
    ctx.clearRect(0, 0, W, H);

    for (const d of dots) {
      const p = project(d);
      const depth = (p.z + 1) / 2;
      const sx = cx + p.x * R, sy = cy - p.y * R;
      ctx.beginPath();
      ctx.arc(sx, sy, 0.6 + depth * 1.3, 0, Math.PI * 2);
      ctx.fillStyle = depth > 0.5
        ? `rgba(150,215,255,${0.15 + depth * 0.6})`
        : `rgba(124,150,255,${0.12 + depth * 0.45})`;
      ctx.fill();
    }

    for (const arc of arcs) {
      drawArc(arc);
      arc.t += 0.006;
      if (arc.t > 1) arc.t = 0;
    }

    const Rl = R * 1.2;
    for (const l of labels) {
      const p = project(l.vec);
      const depth = (p.z + 1) / 2;
      l.el.style.transform =
        `translate(-50%,-50%) translate(${(cx + p.x * Rl).toFixed(1)}px, ${(cy - p.y * Rl).toFixed(1)}px)`;
      l.el.style.opacity = (0.12 + depth * 0.88).toFixed(2);
      l.el.style.zIndex = p.z > 0 ? '2' : '0';
    }
  }

  function frame() {
    if (!reduceMotion) rot += 0.0022;
    render();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (raf) return;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    if (raf) { cancelAnimationFrame(raf); raf = null; }
  }

  /* ---- init ---- */
  function init() {
    size();
    buildDots(window.innerWidth < 768 ? 340 : 620);
    buildArcs();
    buildLabels();
    render();
    if (reduceMotion) return;

    // Pause when the globe is scrolled out of view.
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        visible ? start() : stop();
      }, { threshold: 0.05 }).observe(container);
    } else {
      start();
    }
  }

  let rt;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { size(); render(); }, 150);
  });

  init();
})();
