// Original WebGL GLSL Liquid Metal Fragment Shader (domain-warped FBM molten chrome)
// Zero external dependencies, zero watermarks, instant Light/Dark palette morphing.

const VERTEX_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SRC = `
precision highp float;

uniform vec2 u_res;
uniform float u_time;
uniform vec3 u_c0;
uniform vec3 u_c1;
uniform vec3 u_c2;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

float surfaceHeight(vec2 uv, float t) {
  vec2 q = vec2(
    fbm(uv + vec2(t * 0.14, -t * 0.10)),
    fbm(uv + vec2(5.2 - t * 0.11, 1.3 + t * 0.13))
  );
  vec2 r = vec2(
    fbm(uv + 2.4 * q + vec2(1.7 + t * 0.09, 9.2 - t * 0.08)),
    fbm(uv + 2.4 * q + vec2(8.3 - t * 0.07, 2.8 + t * 0.10))
  );
  return fbm(uv + 2.2 * r);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
  uv *= 1.55;
  float t = u_time;

  float h = surfaceHeight(uv, t);
  float eps = 0.015;
  float hx = surfaceHeight(uv + vec2(eps, 0.0), t);
  float hy = surfaceHeight(uv + vec2(0.0, eps), t);

  vec3 normal = normalize(vec3((h - hx) / eps, (h - hy) / eps, 1.6));
  vec3 lightDir = normalize(vec3(0.45 * sin(t * 0.35), 0.55 * cos(t * 0.25), 0.85));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 halfVec = normalize(lightDir + viewDir);

  // Liquid metallic diffuse + crisp specular sheen
  float diff = clamp(dot(normal, lightDir), 0.0, 1.0);
  float spec = pow(clamp(dot(normal, halfVec), 0.0, 1.0), 28.0);
  float rim = pow(1.0 - clamp(dot(normal, viewDir), 0.0, 1.0), 2.4);

  // Molten chrome banding from height field
  float fold = smoothstep(0.22, 0.78, h);
  float chromeBand = 0.5 + 0.5 * sin((h * 11.0 + normal.x * 2.2) - t * 0.45);
  chromeBand = smoothstep(0.15, 0.92, chromeBand);

  vec3 col = mix(u_c0, u_c1, fold * 0.82 + diff * 0.25);
  col = mix(col, u_c2, chromeBand * 0.42 + rim * 0.35);
  col += u_c2 * spec * 0.72;

  gl_FragColor = vec4(col, 1.0);
}
`;

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

const PALETTES = {
  dark: ['#0d1322', '#5a6b8c', '#dfe7f2'].map(hexToRgb),
  light: ['#dde5f0', '#b7c6da', '#ffffff'].map(hexToRgb),
};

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

export function initLiquidBackground() {
  const canvas = document.getElementById('liquid-bg-canvas');
  if (!canvas) return null;

  const gl =
    canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }) ||
    canvas.getContext('experimental-webgl');

  if (!gl) return null;

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SRC);
  if (!vs || !fs) return null;

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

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

  const isDarkNow = () => document.documentElement.getAttribute('data-theme') === 'dark';
  const startPal = isDarkNow() ? PALETTES.dark : PALETTES.light;
  const cur0 = [...startPal[0]];
  const cur1 = [...startPal[1]];
  const cur2 = [...startPal[2]];

  function resize() {
    // Render at slightly reduced pixel ratio for silky 60fps on laptops & phones
    const dpr = Math.min(window.devicePixelRatio || 1, 1.0);
    const w = Math.max(1, Math.floor(window.innerWidth * dpr));
    const h = Math.max(1, Math.floor(window.innerHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  let rafId = null;
  function frame(now) {
    resize();
    const target = isDarkNow() ? PALETTES.dark : PALETTES.light;
    lerpVec3(cur0, target[0], 0.08);
    lerpVec3(cur1, target[1], 0.08);
    lerpVec3(cur2, target[2], 0.08);

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, now * 0.001);
    gl.uniform3f(uC0, cur0[0], cur0[1], cur0[2]);
    gl.uniform3f(uC1, cur1[0], cur1[1], cur1[2]);
    gl.uniform3f(uC2, cur2[0], cur2[1], cur2[2]);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    rafId = requestAnimationFrame(frame);
  }

  window.addEventListener('resize', resize);
  resize();
  if (rafId) cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(frame);

  return { redraw() {} };
}
