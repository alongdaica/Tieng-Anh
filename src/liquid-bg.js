// Original 60fps Liquid Metal flowing chrome/mercury canvas background
// Theme-adaptive (soft pearl silver in Light, deep slate chrome in Dark). Zero watermarks.

const PALETTES = {
  light: {
    base: '#dfe6f0',
    ribbons: [
      { a: 'rgba(148, 163, 184, 0.55)', b: 'rgba(255, 255, 255, 0.92)', speed: 0.9, amp: 70, freq: 0.0028, y: 0.22 },
      { a: 'rgba(165, 180, 204, 0.48)', b: 'rgba(241, 245, 249, 0.85)', speed: -0.7, amp: 85, freq: 0.0022, y: 0.5 },
      { a: 'rgba(130, 148, 175, 0.42)', b: 'rgba(255, 255, 255, 0.88)', speed: 1.15, amp: 65, freq: 0.0033, y: 0.78 },
    ],
    glint: 'rgba(255, 255, 255, 0.62)',
    blobA: 'rgba(148, 163, 184, 0.55)',
    blobB: 'rgba(255, 255, 255, 0.95)',
  },
  dark: {
    base: '#0b1020',
    ribbons: [
      { a: 'rgba(56, 74, 108, 0.78)', b: 'rgba(223, 231, 242, 0.34)', speed: 0.9, amp: 75, freq: 0.0028, y: 0.22 },
      { a: 'rgba(90, 107, 140, 0.62)', b: 'rgba(198, 212, 232, 0.28)', speed: -0.7, amp: 90, freq: 0.0022, y: 0.5 },
      { a: 'rgba(42, 58, 90, 0.72)', b: 'rgba(223, 231, 242, 0.24)', speed: 1.15, amp: 70, freq: 0.0033, y: 0.78 },
    ],
    glint: 'rgba(223, 231, 242, 0.2)',
    blobA: 'rgba(90, 107, 140, 0.62)',
    blobB: 'rgba(223, 231, 242, 0.28)',
  },
};

export function initLiquidBackground() {
  const canvas = document.getElementById('liquid-bg-canvas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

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
    const t = timeMs * 0.0011;
    const pal = getPalette();

    ctx.fillStyle = pal.base;
    ctx.fillRect(0, 0, width, height);

    // 1. Flowing metallic spheres
    const maxDim = Math.max(width, height);
    const spheres = [
      { x: 0.28 + Math.sin(t * 0.7) * 0.22, y: 0.3 + Math.cos(t * 0.55) * 0.2, r: 0.42, c: pal.blobA },
      { x: 0.74 + Math.cos(t * 0.62) * 0.2, y: 0.26 + Math.sin(t * 0.8) * 0.18, r: 0.36, c: pal.blobB },
      { x: 0.5 + Math.sin(t * 0.48 + 2.1) * 0.26, y: 0.76 + Math.cos(t * 0.66) * 0.16, r: 0.46, c: pal.blobA },
    ];
    for (const s of spheres) {
      const cx = s.x * width;
      const cy = s.y * height;
      const rad = s.r * maxDim;
      const g = ctx.createRadialGradient(cx, cy, rad * 0.04, cx, cy, rad);
      g.addColorStop(0, s.c);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Undulating liquid-metal ribbon waves
    const step = Math.max(24, Math.floor(width / 36));
    for (const r of pal.ribbons) {
      const baseY = r.y * height;
      const grad = ctx.createLinearGradient(0, baseY - r.amp * 1.4, 0, baseY + r.amp * 1.8);
      grad.addColorStop(0, r.b);
      grad.addColorStop(0.5, r.a);
      grad.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width + step; x += step) {
        const y =
          baseY +
          Math.sin(x * r.freq + t * r.speed) * r.amp +
          Math.cos(x * r.freq * 1.7 - t * r.speed * 0.6) * (r.amp * 0.38);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Specular metallic highlight crest line
      ctx.beginPath();
      for (let x = 0; x <= width + step; x += step) {
        const y =
          baseY +
          Math.sin(x * r.freq + t * r.speed) * r.amp +
          Math.cos(x * r.freq * 1.7 - t * r.speed * 0.6) * (r.amp * 0.38);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = r.b;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }

    // 3. Diagonal sweeping chrome glint
    const sweep = (Math.sin(t * 0.65) * 0.5 + 0.5) * width * 1.4 - width * 0.2;
    const sheen = ctx.createLinearGradient(sweep - 220, 0, sweep + 220, height);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.5, pal.glint);
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);

    rafId = requestAnimationFrame(renderFrame);
  }

  resize();
  window.addEventListener('resize', resize);
  if (rafId) cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(renderFrame);

  return {
    redraw() {
      // Continuously animating on rAF; next frame picks up new theme immediately
    },
  };
}
