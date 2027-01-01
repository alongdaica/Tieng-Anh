// Lightweight, original theme-adaptive Liquid Metal animated canvas background
// Zero external dependencies, zero watermarks, respects prefers-reduced-motion.

const PALETTES = {
  light: {
    base: '#eef2f8',
    blobs: [
      { color: 'rgba(207, 217, 232, 0.85)', r: 0.46, sx: 0.22, sy: 0.17, ox: 0.2, oy: 0.28 },
      { color: 'rgba(255, 255, 255, 0.92)', r: 0.42, sx: -0.19, sy: 0.21, ox: 0.72, oy: 0.24 },
      { color: 'rgba(186, 202, 224, 0.55)', r: 0.5, sx: 0.15, sy: -0.16, ox: 0.52, oy: 0.78 },
      { color: 'rgba(232, 238, 248, 0.82)', r: 0.38, sx: -0.24, sy: -0.14, ox: 0.18, oy: 0.76 },
    ],
    sheen: 'rgba(255, 255, 255, 0.45)',
  },
  dark: {
    base: '#0d1322',
    blobs: [
      { color: 'rgba(90, 107, 140, 0.55)', r: 0.48, sx: 0.2, sy: 0.16, ox: 0.24, oy: 0.28 },
      { color: 'rgba(223, 231, 242, 0.18)', r: 0.38, sx: -0.18, sy: 0.22, ox: 0.74, oy: 0.22 },
      { color: 'rgba(42, 59, 92, 0.75)', r: 0.54, sx: 0.14, sy: -0.15, ox: 0.54, oy: 0.8 },
      { color: 'rgba(120, 142, 180, 0.32)', r: 0.4, sx: -0.23, sy: -0.13, ox: 0.16, oy: 0.72 },
    ],
    sheen: 'rgba(223, 231, 242, 0.08)',
  },
};

export function initLiquidBackground() {
  const canvas = document.getElementById('liquid-bg-canvas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let rafId = null;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function getPalette() {
    const theme = document.documentElement.getAttribute('data-theme');
    return theme === 'dark' ? PALETTES.dark : PALETTES.light;
  }

  function renderFrame(timeMs) {
    const t = prefersReduced ? 0 : timeMs * 0.00055;
    const pal = getPalette();

    ctx.fillStyle = pal.base;
    ctx.fillRect(0, 0, width, height);

    const maxDim = Math.max(width, height);

    for (let i = 0; i < pal.blobs.length; i += 1) {
      const b = pal.blobs[i];
      const cx = (b.ox + Math.sin(t * b.sx * 6 + i * 1.7) * 0.16) * width;
      const cy = (b.oy + Math.cos(t * b.sy * 6 + i * 2.1) * 0.14) * height;
      const radius = b.r * maxDim;

      const grad = ctx.createRadialGradient(cx, cy, radius * 0.05, cx, cy, radius);
      grad.addColorStop(0, b.color);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle moving liquid-metal diagonal sheen wave
    const waveX = width * (0.5 + Math.sin(t * 0.9) * 0.35);
    const sheenGrad = ctx.createLinearGradient(waveX - width * 0.35, 0, waveX + width * 0.35, height);
    sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    sheenGrad.addColorStop(0.5, pal.sheen);
    sheenGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(0, 0, width, height);

    if (!prefersReduced) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  resize();
  window.addEventListener('resize', () => {
    resize();
    if (prefersReduced) renderFrame(0);
  });

  if (rafId) cancelAnimationFrame(rafId);
  renderFrame(0);

  return {
    redraw() {
      if (prefersReduced) renderFrame(0);
    },
  };
}
