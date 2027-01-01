// Original WebGL GLSL Liquid Metal Fragment Shader with automatic 2D Canvas fallback
// Guarantees the canvas is NEVER solid black — always matches Light/Dark theme cleanly.

const VERTEX_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SRC = `
precision mediump float;

uniform vec2 u_res;
uniform float u_time;
uniform vec3 u_c0;
uniform vec3 u_c1;
uniform vec3 u_c2;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  v += a * noise(p); p = rot * p * 2.02; a *= 0.5;
  v += a * noise(p); p = rot * p * 2.02; a *= 0.5;
  v += a * noise(p); p = rot * p * 2.02; a *= 0.5;
  v += a * noise(p);
  return v;
}

float surfaceHeight(vec2 uv, float t) {
  vec2 q = vec2(
    fbm(uv + vec2(t * 0.14, -t * 0.10)),
    fbm(uv + vec2(5.2 - t * 0.11, 1.3 + t * 0.13))
  );
  vec2 r = vec2(
    fbm(uv + 2.2 * q + vec2(1.7 + t * 0.09, 9.2 - t * 0.08)),
    fbm(uv + 2.2 * q + vec2(8.3 - t * 0.07, 2.8 + t * 0.10))
  );
  return fbm(uv + 2.0 * r);
}

void main() {
  float minDim = max(1.0, min(u_res.x, u_res.y));
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / minDim;
  uv *= 1.5;
  float t = u_time;

  float h = surfaceHeight(uv, t);
  float eps = 0.02;
  float hx = surfaceHeight(uv + vec2(eps, 0.0), t);
  float hy = surfaceHeight(uv + vec2(0.0, eps), t);

  vec3 normal = normalize(vec3((h - hx) / eps, (h - hy) / eps, 1.5));
  vec3 lightDir = normalize(vec3(0.45 * sin(t * 0.35), 0.55 * cos(t * 0.25), 0.85));
  vec3 halfVec = normalize(lightDir + vec3(0.0, 0.0, 1.0));

  float diff = clamp(dot(normal, lightDir), 0.0, 1.0);
  float spec = pow(clamp(dot(normal, halfVec), 0.0, 1.0), 22.0);

  float fold = smoothstep(0.20, 0.80, h);
  float band = smoothstep(0.15, 0.90, 0.5 + 0.5 * sin(h * 10.5 + normal.x * 2.0 - t * 0.45));

  vec3 col = mix(u_c0, u_c1, clamp(fold * 0.78 + diff * 0.22, 0.0, 1.0));
  col = mix(col, u_c2, clamp(band * 0.40, 0.0, 1.0));
  col += u_c2 * spec * 0.58;
  col = clamp(col, 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}
`;

function hexToRgb(hex) {
  const num = parseInt(hex.replace('#', ''), 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

const PALETTES = {
  dark: ['#0d1322', '#5a6b8c', '#dfe7f2'].map(hexToRgb),
  light: ['#dde5f0', '#b7c6da', '#ffffff'].map(hexToRgb),
};

function isDarkNow() {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

function lerpVec3(cur, target, alpha) {
  cur[0] += (target[0] - cur[0]) * alpha;
  cur[1] += (target[1] - cur[1]) * alpha;
  cur[2] += (target[2] - cur[2]) * alpha;
}

function compileShader(gl, type, src) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function start2DFallback(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return { redraw() {} };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
    canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(now) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const t = now * 0.001;
    const dark = isDarkNow();

    ctx.fillStyle = dark ? '#0d1322' : '#e6ecf5';
    ctx.fillRect(0, 0, w, h);

    const waves = dark
      ? ['rgba(90,107,140,0.45)', 'rgba(223,231,242,0.16)', 'rgba(42,59,92,0.65)']
      : ['rgba(183,198,218,0.55)', 'rgba(255,255,255,0.85)', 'rgba(205,217,233,0.48)'];

    waves.forEach((color, idx) => {
      const yBase = h * (0.28 + idx * 0.24);
      const amp = 60 + idx * 14;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w + 40; x += 40) {
        const y = yBase + Math.sin(x * 0.003 + t * (0.8 - idx * 0.25)) * amp;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(draw);
  return { redraw() {} };
}

export function initLiquidBackground() {
  const canvas = document.getElementById('liquid-bg-canvas');
  if (!canvas) return null;

  let gl = null;
  try {
    gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
  } catch {
    gl = null;
  }

  if (!gl) return start2DFallback(canvas);

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SRC);
  if (!vs || !fs) return start2DFallback(canvas);

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return start2DFallback(canvas);

  gl.useProgram(program);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.ARRAY_BUFFER);

  const aPos = gl.getAttribLocation(program, 'a_pos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, 'u_res');
  const uTime = gl.getUniformLocation(program, 'u_time');
  const uC0 = gl.getUniformLocation(program, 'u_c0');
  const uC1 = gl.getUniformLocation(program, 'u_c1');
  const uC2 = gl.getUniformLocation(program, 'u_c2');

  const startPal = isDarkNow() ? PALETTES.dark : PALETTES.light;
  const cur0 = [...startPal[0]];
  const cur1 = [...startPal[1]];
  const cur2 = [...startPal[2]];

  function resize() {
    const w = Math.max(1, Math.floor(window.innerWidth));
    const h = Math.max(1, Math.floor(window.innerHeight));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  function frame(now) {
    resize();
    const target = isDarkNow() ? PALETTES.dark : PALETTES.light;
    lerpVec3(cur0, target[0], 0.08);
    lerpVec3(cur1, target[1], 0.08);
    lerpVec3(cur2, target[2], 0.08);

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, now * 0.001);
    gl.uniform3f(uC0, cur0[0], cur0[1], cur0[2]);
    gl.uniform3f(uC1, cur1[0], cur1[1], cur1[2]);
    gl.uniform3f(uC2, cur2[0], cur2[1], cur2[2]);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    requestAnimationFrame(frame);
  }

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(frame);

  return { redraw() {} };
}
