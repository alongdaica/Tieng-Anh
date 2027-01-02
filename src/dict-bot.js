import { TOP_NOTCH_2_UNITS } from './data/topnotch2.js?v=25';
import { showToast, speakEnglish } from './audio.js?v=25';

/* ==========================================================================
 * Glow Cloud – Vanilla JS/SVG port preserving exact geometry, filters,
 * gradients, dark-mode palette, and soft spring physics.
 * ========================================================================== */

const PUFFS = [
  { cx: 115, cy: 93, r: 43 },  // big puff on top
  { cx: 163, cy: 111, r: 39 }, // right
  { cx: 156, cy: 155, r: 31 }, // bottom right
  { cx: 107, cy: 155, r: 35 }, // bottom
  { cx: 72, cy: 126, r: 34 },  // left
];
const CORE = { x: 80, y: 100, width: 80, height: 65 };
const EYES = { y: 106, w: 18, h: 31, left: 96.5, right: 127.5 };
const CX = 120;
const CY = 120;
const BOTTOM = 180;

const GLANCES = [
  { x: 0, y: 0 },
  { x: -1, y: 0.05 },
  { x: 1, y: -0.05 },
  { x: 0, y: 0 },
  { x: 0.65, y: -0.55 },
  { x: -0.7, y: 0.35 },
];

let cloudUidSeq = 0;

function about(x, y, t) {
  return `translate(${x} ${y}) ${t} translate(${-x} ${-y})`;
}

function stopTag(offset, color, opacity) {
  const op = opacity != null ? `;stop-opacity:${opacity}` : '';
  return `<stop offset="${offset}" style="stop-color:var(--ui-glw-${color})${op}" />`;
}

export function createGlowCloud({
  background = true,
  color = 'blue',
  followPointer = true,
  className = '',
  label = 'Cloudy – Bot từ điển Việt – Anh',
  interactive = true,
} = {}) {
  const uid = `gc${++cloudUidSeq}`;
  const id = (name) => `${uid}-${name}`;

  const el = document.createElement('div');
  el.className = ['ui-glw', className].filter(Boolean).join(' ');
  if (background) el.setAttribute('data-bg', '');
  el.setAttribute('data-color', color);
  el.setAttribute('aria-label', label);
  if (!interactive) el.setAttribute('aria-hidden', 'true');

  const puffsMarkup = PUFFS.map(
    (p) => `<circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" />`
  ).join('');

  const eyeMarkup = (x, refClass, side) => {
    const rx = EYES.w / 2;
    const pill = `x="${x}" y="${EYES.y}" width="${EYES.w}" height="${EYES.h}" rx="${rx}"`;
    return `
      <g class="${refClass}">
        <rect ${pill} fill="url(#${id('eye')})" />
        <clipPath id="${id(`clip-${side}`)}">
          <rect ${pill} />
        </clipPath>
        <rect x="${x}" y="${EYES.y + 2.5}" width="${EYES.w}" height="${EYES.h}" rx="${rx}"
          class="ui-glw__eye-shade" fill="none" stroke-width="5"
          filter="url(#${id('edge')})" clip-path="url(#${id(`clip-${side}`)})" />
      </g>
    `;
  };

  el.innerHTML = `
    <svg viewBox="0 0 240 240" aria-hidden="true">
      <defs>
        <filter id="${id('goo')}" x="0" y="0" width="240" height="240" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="3.5" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -12" />
        </filter>
        <filter id="${id('soft')}" x="0" y="0" width="240" height="240" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="${id('halo')}" x="0" y="0" width="240" height="240" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="${id('edge')}" x="0" y="0" width="240" height="240" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        <filter id="${id('shade')}" x="0" y="0" width="240" height="240" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <g id="${id('shape')}" filter="url(#${id('goo')})">
          ${puffsMarkup}
          <rect x="${CORE.x}" y="${CORE.y}" width="${CORE.width}" height="${CORE.height}" />
        </g>
        <mask id="${id('mask')}" maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="240">
          <use href="#${id('shape')}" fill="#fff" />
        </mask>
        <linearGradient id="${id('rim')}" x1="0" y1="56" x2="0" y2="182" gradientUnits="userSpaceOnUse">
          ${stopTag(0, 'rim')}
          ${stopTag(1, 'white')}
        </linearGradient>
        <radialGradient id="${id('body')}" cx="120" cy="108" r="78" gradientUnits="userSpaceOnUse">
          ${stopTag(0, 'body-1')}
          ${stopTag(0.6, 'body-2')}
          ${stopTag(1, 'body-3')}
        </radialGradient>
        <linearGradient id="${id('eye')}" x1="0" y1="0" x2="0" y2="1">
          ${stopTag(0, 'white')}
          ${stopTag(1, 'eye')}
        </linearGradient>
      </defs>

      <ellipse class="ui-glw__shadow js-shadow" cx="${CX}" cy="210" rx="54" ry="7" filter="url(#${id('shade')})" />

      <g class="js-float">
        <g class="js-turn">
          <use href="#${id('shape')}" class="ui-glw__halo" filter="url(#${id('halo')})" />
          <use href="#${id('shape')}" class="ui-glw__edge" filter="url(#${id('edge')})" />
          <g mask="url(#${id('mask')})">
            <rect width="240" height="240" fill="url(#${id('rim')})" />
            <g filter="url(#${id('soft')})" fill="url(#${id('body')})" transform="translate(0 2) ${about(CX, CY, 'scale(0.9 0.87)')}">
              ${puffsMarkup}
              <rect x="${CORE.x}" y="${CORE.y}" width="${CORE.width}" height="${CORE.height}" />
            </g>
            <ellipse class="js-shine" cx="104" cy="80" rx="30" ry="12" fill="#fff" opacity="0.32" filter="url(#${id('shade')})" />
          </g>
          <g class="js-eyes">
            ${eyeMarkup(EYES.left, 'js-eye-l', 'l')}
            ${eyeMarkup(EYES.right, 'js-eye-r', 'r')}
          </g>
        </g>
      </g>
    </svg>
  `;

  const floatRef = el.querySelector('.js-float');
  const turnRef = el.querySelector('.js-turn');
  const eyesRef = el.querySelector('.js-eyes');
  const leftEye = el.querySelector('.js-eye-l');
  const rightEye = el.querySelector('.js-eye-r');
  const shineRef = el.querySelector('.js-shine');
  const shadowRef = el.querySelector('.js-shadow');

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const look = { x: 0, y: 0, vx: 0, vy: 0 };
  const target = { x: 0, y: 0 };
  const squish = { p: 0, v: 0 };
  let pointer = false;
  let nextGlance = 1.2;
  let nextBlink = 1.8;
  let blinkAt = -1;
  let blinkTwice = false;
  let winkAt = -1;
  let frame = 0;
  let last = 0;
  let time = 0;

  const blinkScale = (since, length = 0.16) =>
    since < 0 || since > length ? 1 : 1 - 0.9 * Math.sin((since / length) * Math.PI);

  const draw = () => {
    const float = still ? 0 : Math.sin(time * 1.1) * 5;
    const breathe = still ? 0 : Math.sin(time * 1.1 + Math.PI / 2) * 0.012;
    const sy = 1 + breathe - squish.p * 0.12;
    const sx = 1 - breathe + squish.p * 0.1;
    floatRef.setAttribute(
      'transform',
      `translate(0 ${float.toFixed(2)}) ${about(CX, BOTTOM, `scale(${sx.toFixed(4)} ${sy.toFixed(4)})`)}`
    );
    turnRef.setAttribute(
      'transform',
      `translate(${(look.x * 4).toFixed(2)} ${(look.y * 2).toFixed(2)}) ${about(
        CX,
        CY,
        `rotate(${(look.x * 2.5).toFixed(2)}) scale(${(1 - Math.abs(look.x) * 0.025).toFixed(4)} 1)`
      )}`
    );
    eyesRef.setAttribute(
      'transform',
      `translate(${(look.x * 12).toFixed(2)} ${(look.y * 7).toFixed(2)})`
    );
    shineRef.setAttribute(
      'transform',
      `translate(${(-look.x * 7).toFixed(2)} ${(-look.y * 3).toFixed(2)})`
    );
    const both =
      blinkAt < 0
        ? 1
        : Math.min(
            blinkScale(time - blinkAt),
            blinkTwice ? blinkScale(time - blinkAt - 0.26) : 1
          );
    const wink = blinkScale(time - winkAt, 0.34);
    const eyeY = EYES.y + EYES.h / 2;
    leftEye.setAttribute('transform', about(EYES.left + EYES.w / 2, eyeY, `scale(1 ${both.toFixed(3)})`));
    rightEye.setAttribute('transform', about(EYES.right + EYES.w / 2, eyeY, `scale(1 ${Math.min(both, wink).toFixed(3)})`));
    const lift = (float + 5) / 10;
    shadowRef.setAttribute('transform', about(CX, 210, `scale(${(1 - lift * 0.12).toFixed(3)} 1)`));
    shadowRef.setAttribute('opacity', (0.34 - lift * 0.1).toFixed(3));
  };

  const tick = (now) => {
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    time += dt;

    if (!pointer && time > nextGlance) {
      const g = GLANCES[Math.floor(Math.random() * GLANCES.length)];
      target.x = g.x;
      target.y = g.y;
      nextGlance = time + 1.4 + Math.random() * 2.2;
    }
    if (time > nextBlink) {
      blinkAt = time;
      blinkTwice = Math.random() < 0.25;
      nextBlink = time + 2.4 + Math.random() * 3;
    }

    look.vx += ((target.x - look.x) * 70 - look.vx * 13) * dt;
    look.vy += ((target.y - look.y) * 70 - look.vy * 13) * dt;
    look.x += look.vx * dt;
    look.y += look.vy * dt;
    squish.v += (-squish.p * 220 - squish.v * 9) * dt;
    squish.p += squish.v * dt;

    draw();
    frame = requestAnimationFrame(tick);
  };

  const start = () => {
    if (frame || still) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const bounceAndWink = () => {
    squish.p = 0.9;
    squish.v = 0;
    winkAt = time + 0.12;
    if (still) {
      start();
      window.setTimeout(stop, 1200);
    }
  };

  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
  io.observe(el);

  if (followPointer) {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      pointer = true;
      target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2.4));
      target.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2.4));
    });
    el.addEventListener('pointerleave', () => {
      pointer = false;
      target.x = 0;
      target.y = 0;
      nextGlance = time + 1.2;
    });
  }
  el.addEventListener('pointerdown', bounceAndWink);

  draw();

  return {
    el,
    bounceAndWink,
    setColor(nextColor) {
      el.setAttribute('data-color', nextColor);
    },
    destroy() {
      stop();
      io.disconnect();
    },
  };
}

/* ==========================================================================
 * Dictionary Engine (Local Top Notch 2 Index + Live EN<->VI Dictionary API)
 * ========================================================================== */

const HISTORY_KEY = 'tn2_dict_history';
const COLOR_KEY = 'tn2_bot_color';
const POS_VI = {
  noun: 'Danh từ',
  verb: 'Động từ',
  adjective: 'Tính từ',
  adverb: 'Trạng từ',
  pronoun: 'Đại từ',
  preposition: 'Giới từ',
  conjunction: 'Liên từ',
  interjection: 'Thán từ',
  abbreviation: 'Viết tắt',
  phrase: 'Cụm từ',
  numeral: 'Số từ',
  determiner: 'Từ hạn định',
};

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function norm(str) {
  return String(str ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

function hasVietnameseChars(str) {
  return /[ăâđêôơưàáạảãầấậẩẫằắặẳẵèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹ]/i.test(
    String(str ?? '')
  );
}

// Build instant offline curriculum index from Top Notch 2 Units 1-10
const LOCAL_INDEX = [];
for (const unit of TOP_NOTCH_2_UNITS) {
  for (const v of unit.vocabulary || []) {
    LOCAL_INDEX.push({
      unitId: unit.id,
      unitCode: unit.code,
      word: v.word,
      phonetic: v.phonetic || '',
      pos: v.pos || '',
      meaning: v.meaning || '',
      example: v.example || '',
      nWord: norm(v.word),
      nMeaning: norm(v.meaning),
    });
  }
}

function findLocalMatches(query, dir) {
  const q = norm(query);
  if (!q) return [];
  const exact = [];
  const partial = [];
  for (const item of LOCAL_INDEX) {
    const matchEn = dir !== 'vi-en' && (item.nWord === q || item.nWord.includes(q));
    const matchVi = dir !== 'en-vi' && (item.nMeaning === q || item.nMeaning.includes(q));
    if (matchEn || matchVi) {
      if (item.nWord === q || item.nMeaning === q) exact.push(item);
      else partial.push(item);
    }
  }
  return [...exact, ...partial].slice(0, 4);
}

async function fetchJsonWithTimeout(url, timeoutMs = 6500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchGtx(text, sl, tl) {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&dt=bd&q=${encodeURIComponent(text)}`;
  const data = await fetchJsonWithTimeout(url);
  const translated = Array.isArray(data?.[0])
    ? data[0].map((part) => part?.[0] || '').join('').trim()
    : '';
  const groups = [];
  if (Array.isArray(data?.[1])) {
    for (const entry of data[1]) {
      const pos = String(entry?.[0] || '').toLowerCase();
      const terms = Array.isArray(entry?.[1]) ? entry[1].slice(0, 8) : [];
      if (terms.length) {
        groups.push({ pos, posLabel: POS_VI[pos] || pos, terms });
      }
    }
  }
  const detectedLang = typeof data?.[2] === 'string' ? data[2] : sl;
  return { translated, groups, detectedLang };
}

async function fetchMyMemory(text, sl, tl) {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sl}|${tl}`;
  const data = await fetchJsonWithTimeout(url);
  const translated = data?.responseData?.translatedText?.trim() || '';
  return { translated, groups: [], detectedLang: sl };
}

async function fetchEnglishLexicon(word) {
  const clean = String(word || '').trim().toLowerCase();
  if (!clean || clean.split(/\s+/).length > 2) return null;
  try {
    const data = await fetchJsonWithTimeout(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`
    );
    const entry = Array.isArray(data) ? data[0] : null;
    if (!entry) return null;

    let phonetic = entry.phonetic || '';
    let audioUrl = '';
    if (Array.isArray(entry.phonetics)) {
      for (const p of entry.phonetics) {
        if (!phonetic && p?.text) phonetic = p.text;
        if (!audioUrl && p?.audio) audioUrl = p.audio;
      }
    }

    const meanings = (entry.meanings || []).slice(0, 3).map((m) => ({
      pos: m.partOfSpeech || '',
      posLabel: POS_VI[(m.partOfSpeech || '').toLowerCase()] || m.partOfSpeech || '',
      defs: (m.definitions || []).slice(0, 2).map((d) => ({
        definition: d.definition || '',
        example: d.example || '',
      })),
      synonyms: (m.synonyms || []).slice(0, 5),
    }));

    return { word: entry.word || clean, phonetic, audioUrl, meanings };
  } catch {
    return null;
  }
}

async function lookupWord(rawQuery, mode = 'auto') {
  const query = String(rawQuery || '').trim();
  if (!query) return null;

  let dir = mode;
  if (dir === 'auto') {
    dir = hasVietnameseChars(query) ? 'vi-en' : 'en-vi';
  }
  const sl = dir === 'vi-en' ? 'vi' : 'en';
  const tl = dir === 'vi-en' ? 'en' : 'vi';

  const localMatches = findLocalMatches(query, dir);

  let tr = null;
  let source = 'online';
  let offlineError = false;

  try {
    tr = await fetchGtx(query, sl, tl);
    // Smart auto-flip: if auto detected EN but GTX detected Vietnamese (no diacritics like "xin chao")
    if (mode === 'auto' && sl === 'en' && tr.detectedLang === 'vi' && tr.translated) {
      dir = 'vi-en';
      tr = await fetchGtx(query, 'vi', 'en');
    }
  } catch {
    try {
      tr = await fetchMyMemory(query, sl, tl);
      source = 'mymemory';
    } catch {
      offlineError = true;
    }
  }

  // Enrich with English IPA, audio, definitions & examples
  const enCandidate = dir === 'en-vi' ? query : tr?.translated || localMatches[0]?.word || '';
  const lexicon = offlineError ? null : await fetchEnglishLexicon(enCandidate);

  return {
    query,
    dir,
    translation: tr?.translated || localMatches[0]?.meaning || '',
    groups: tr?.groups || [],
    lexicon,
    localMatches,
    source,
    offlineError,
  };
}

function loadHistory() {
  try {
    const arr = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    return Array.isArray(arr) ? arr.slice(0, 10) : [];
  } catch {
    return [];
  }
}

function saveHistory(list) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 10)));
  } catch {
    // ignore storage errors
  }
}

function playPronunciation(text, audioUrl) {
  if (audioUrl) {
    const audio = new Audio(audioUrl);
    audio.play().catch(() => speakEnglish(text, 0.95));
  } else {
    speakEnglish(text, 0.95);
  }
}

/* ==========================================================================
 * Floating GlowCloud Bot UI & Liquid Glass Dictionary Drawer
 * ========================================================================== */

export function initDictBot({ getCurrentUnit } = {}) {
  if (document.getElementById('dict-bot-root')) return;

  let botColor = 'blue';
  try {
    const savedColor = localStorage.getItem(COLOR_KEY);
    if (savedColor === 'blue' || savedColor === 'orange') botColor = savedColor;
  } catch {
    // ignore
  }

  let mode = 'auto'; // 'auto' | 'en-vi' | 'vi-en'
  let isOpen = false;
  let history = loadHistory();
  let lastResult = null;

  const root = document.createElement('div');
  root.id = 'dict-bot-root';
  root.className = 'dict-bot-root';

  // Panel
  const panel = document.createElement('aside');
  panel.className = 'dict-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Từ điển Việt – Anh Cloudy');
  panel.hidden = true;

  panel.innerHTML = `
    <div class="dict-panel-hd">
      <div class="dict-panel-brand">
        <div class="dict-mini-cloud-host"></div>
        <div>
          <strong class="dict-title">Cloudy · Từ điển</strong>
          <span class="dict-sub">Tra Việt ↔ Anh · Top Notch 2</span>
        </div>
      </div>
      <div class="dict-hd-actions">
        <button type="button" class="dict-color-btn" title="Đổi màu mây (Xanh / Cam)" aria-label="Đổi màu Cloudy">
          <span class="dict-color-dot"></span>
        </button>
        <button type="button" class="dict-close-btn" title="Đóng (Esc)" aria-label="Đóng từ điển">✕</button>
      </div>
    </div>

    <div class="dict-modes" role="tablist" aria-label="Chiều dịch">
      <button type="button" class="dict-mode-btn active" data-dir="auto">Tự động</button>
      <button type="button" class="dict-mode-btn" data-dir="en-vi">Anh → Việt</button>
      <button type="button" class="dict-mode-btn" data-dir="vi-en">Việt → Anh</button>
    </div>

    <form class="dict-form" autocomplete="off">
      <div class="dict-input-wrap">
        <input type="text" class="dict-input" placeholder="Nhập từ tiếng Anh hoặc tiếng Việt..." aria-label="Từ cần tra" />
        <button type="button" class="dict-clear-btn" aria-label="Xóa từ" hidden>✕</button>
      </div>
      <button type="submit" class="btn btn-primary btn-sm dict-submit-btn">Tra từ</button>
    </form>

    <div class="dict-suggestions"></div>
    <div class="dict-body"></div>
  `;

  // Floating GlowCloud Anchor Button
  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'dict-bot-fab';
  fab.setAttribute('aria-expanded', 'false');
  fab.setAttribute('aria-label', 'Mở bot từ điển Cloudy (Alt+D)');
  fab.title = 'Cloudy · Từ điển Việt – Anh (Alt+D)';

  const fabCloud = createGlowCloud({
    background: true,
    color: botColor,
    followPointer: true,
    className: 'dict-fab-cloud',
    label: 'Cloudy từ điển',
  });
  fab.appendChild(fabCloud.el);

  const fabTag = document.createElement('span');
  fabTag.className = 'dict-fab-tag';
  fabTag.textContent = 'Tra từ';
  fab.appendChild(fabTag);

  root.appendChild(panel);
  root.appendChild(fab);
  document.body.appendChild(root);

  // Mini GlowCloud inside header
  const miniHost = panel.querySelector('.dict-mini-cloud-host');
  const miniCloud = createGlowCloud({
    background: true,
    color: botColor,
    followPointer: false,
    className: 'dict-mini-cloud',
    interactive: false,
  });
  miniHost.appendChild(miniCloud.el);

  const colorBtn = panel.querySelector('.dict-color-btn');
  const colorDot = panel.querySelector('.dict-color-dot');
  const closeBtn = panel.querySelector('.dict-close-btn');
  const form = panel.querySelector('.dict-form');
  const input = panel.querySelector('.dict-input');
  const clearBtn = panel.querySelector('.dict-clear-btn');
  const modeBtns = [...panel.querySelectorAll('.dict-mode-btn')];
  const suggestEl = panel.querySelector('.dict-suggestions');
  const bodyEl = panel.querySelector('.dict-body');

  function syncColorDot() {
    colorDot.setAttribute('data-color', botColor);
  }
  syncColorDot();

  function renderSuggestions() {
    const unit = typeof getCurrentUnit === 'function' ? getCurrentUnit() : null;
    const unitWords = (unit?.vocabulary || []).slice(0, 4).map((v) => v.word);
    const items = [];
    if (history.length) {
      history.slice(0, 4).forEach((w) => {
        if (!items.includes(w)) items.push(w);
      });
    }
    unitWords.forEach((w) => {
      if (items.length < 5 && !items.includes(w)) items.push(w);
    });
    if (!items.length) {
      suggestEl.innerHTML = '';
      return;
    }
    const label = history.length ? 'Gần đây:' : `${unit?.code || 'Gợi ý'}:`;
    suggestEl.innerHTML = `
      <span class="dict-sug-label">${esc(label)}</span>
      ${items.map((w) => `<button type="button" class="dict-chip" data-q="${esc(w)}">${esc(w)}</button>`).join('')}
    `;
  }

  function renderWelcome() {
    renderSuggestions();
    bodyEl.innerHTML = `
      <div class="dict-empty">
        <p><strong>Cloudy sẵn sàng!</strong> Gõ bất kỳ từ hoặc cụm từ <strong>tiếng Việt</strong> hay <strong>tiếng Anh</strong> để tra nghĩa, phiên âm IPA, phát âm và ví dụ.</p>
        <div class="dict-quick-tips">
          <span>💡 Ví dụ: <em>phong tục</em>, <em>greeting</em>, <em>đặt phòng khách sạn</em></span>
          <span>⌨️ Phím tắt: <kbd>Alt</kbd> + <kbd>D</kbd></span>
        </div>
      </div>
    `;
  }

  function renderResult(res) {
    lastResult = res;
    if (!res) {
      renderWelcome();
      return;
    }

    const dirLabel = res.dir === 'vi-en' ? 'Việt → Anh' : 'Anh → Việt';
    const speakTarget =
      res.dir === 'en-vi' ? res.query : res.lexicon?.word || res.translation || '';
    const audioUrl = res.lexicon?.audioUrl || '';
    const ipa = res.lexicon?.phonetic || res.localMatches?.[0]?.phonetic || '';

    const localHtml = res.localMatches?.length
      ? `
        <div class="dict-section dict-local-box">
          <div class="dict-sec-hd">📘 Có trong Top Notch 2</div>
          ${res.localMatches
            .map(
              (m) => `
            <div class="dict-local-item">
              <div class="dict-local-top">
                <span class="dict-local-word">${esc(m.word)}</span>
                ${m.phonetic ? `<span class="dict-ipa">${esc(m.phonetic)}</span>` : ''}
                <span class="badge badge-accent dict-unit-tag">${esc(m.unitCode)}</span>
              </div>
              <div class="dict-local-meaning"><strong>${esc(m.meaning)}</strong>${m.pos ? ` <em>(${esc(m.pos)})</em>` : ''}</div>
              ${m.example ? `<div class="dict-example">“${esc(m.example)}”</div>` : ''}
            </div>`
            )
            .join('')}
        </div>`
      : '';

    const groupsHtml = res.groups?.length
      ? `
        <div class="dict-section">
          <div class="dict-sec-hd">Nghĩa theo loại từ</div>
          ${res.groups
            .map(
              (g) => `
            <div class="dict-pos-group">
              <span class="dict-pos-badge">${esc(g.posLabel)}</span>
              <span class="dict-pos-terms">${g.terms.map((t) => esc(t)).join(', ')}</span>
            </div>`
            )
            .join('')}
        </div>`
      : '';

    const lexHtml = res.lexicon?.meanings?.length
      ? `
        <div class="dict-section">
          <div class="dict-sec-hd">Định nghĩa &amp; Ví dụ (English)</div>
          ${res.lexicon.meanings
            .map(
              (m) => `
            <div class="dict-lex-group">
              <span class="dict-pos-badge">${esc(m.posLabel || m.pos)}</span>
              <ul class="dict-def-list">
                ${m.defs
                  .map(
                    (d) => `
                  <li>
                    <div>${esc(d.definition)}</div>
                    ${d.example ? `<div class="dict-example">“${esc(d.example)}”</div>` : ''}
                  </li>`
                  )
                  .join('')}
              </ul>
              ${
                m.synonyms?.length
                  ? `<div class="dict-syn"><span>Đồng nghĩa:</span> ${m.synonyms
                      .map((s) => `<button type="button" class="dict-chip" data-q="${esc(s)}">${esc(s)}</button>`)
                      .join('')}</div>`
                  : ''
              }
            </div>`
            )
            .join('')}
        </div>`
      : '';

    const offlineHtml = res.offlineError
      ? `<div class="dict-warn">⚠️ Hiện không kết nối được từ điển online${
          res.localMatches?.length ? ' — đang hiển thị dữ liệu Top Notch 2 có sẵn.' : '. Vui lòng thử lại khi có mạng.'
        }</div>`
      : '';

    bodyEl.innerHTML = `
      <div class="dict-result">
        ${offlineHtml}
        <div class="dict-hero">
          <div class="dict-hero-top">
            <span class="dict-dir-badge">${esc(dirLabel)}</span>
            <div class="dict-hero-btns">
              ${
                speakTarget
                  ? `<button type="button" class="btn btn-soft btn-sm dict-speak-btn" data-text="${esc(speakTarget)}" data-audio="${esc(audioUrl)}">🔊 Nghe</button>`
                  : ''
              }
              <button type="button" class="btn btn-ghost btn-sm dict-copy-btn" data-copy="${esc(res.translation || res.query)}" title="Sao chép nghĩa">📋</button>
            </div>
          </div>
          <div class="dict-query-word">${esc(res.query)}</div>
          ${ipa ? `<div class="dict-ipa">${esc(ipa)}</div>` : ''}
          ${
            res.translation
              ? `<div class="dict-translation">${esc(res.translation)}</div>`
              : `<div class="dict-translation dict-muted">Chưa tìm thấy bản dịch phù hợp.</div>`
          }
        </div>
        ${localHtml}
        ${groupsHtml}
        ${lexHtml}
      </div>
    `;
  }

  async function doSearch(raw) {
    const q = String(raw ?? input.value).trim();
    if (!q) {
      input.focus();
      return;
    }
    input.value = q;
    clearBtn.hidden = false;
    miniCloud.bounceAndWink();
    bodyEl.innerHTML = `<div class="dict-loading"><span class="dict-spinner"></span> Cloudy đang tra “${esc(q)}”...</div>`;

    const res = await lookupWord(q, mode);
    if (res && (res.translation || res.localMatches?.length)) {
      history = [q, ...history.filter((h) => h.toLowerCase() !== q.toLowerCase())].slice(0, 10);
      saveHistory(history);
      renderSuggestions();
    }
    renderResult(res);
  }

  function setOpen(next) {
    isOpen = next;
    panel.hidden = !isOpen;
    fab.setAttribute('aria-expanded', String(isOpen));
    root.classList.toggle('is-open', isOpen);
    fabCloud.bounceAndWink();
    if (isOpen) {
      renderSuggestions();
      if (!lastResult) renderWelcome();
      window.setTimeout(() => input.focus(), 60);
    }
  }

  fab.addEventListener('click', () => setOpen(!isOpen));
  closeBtn.addEventListener('click', () => setOpen(false));

  colorBtn.addEventListener('click', () => {
    botColor = botColor === 'blue' ? 'orange' : 'blue';
    try {
      localStorage.setItem(COLOR_KEY, botColor);
    } catch {
      // ignore
    }
    fabCloud.setColor(botColor);
    miniCloud.setColor(botColor);
    fabCloud.bounceAndWink();
    miniCloud.bounceAndWink();
    syncColorDot();
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.dir || 'auto';
      modeBtns.forEach((b) => b.classList.toggle('active', b === btn));
      if (input.value.trim()) doSearch(input.value);
    });
  });

  input.addEventListener('input', () => {
    clearBtn.hidden = !input.value.length;
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    clearBtn.hidden = true;
    lastResult = null;
    renderWelcome();
    input.focus();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    doSearch(input.value);
  });

  // Delegated clicks inside suggestions & results
  panel.addEventListener('click', (e) => {
    const chip = e.target.closest('.dict-chip');
    if (chip && chip.dataset.q) {
      doSearch(chip.dataset.q);
      return;
    }
    const speakBtn = e.target.closest('.dict-speak-btn');
    if (speakBtn && speakBtn.dataset.text) {
      playPronunciation(speakBtn.dataset.text, speakBtn.dataset.audio);
      return;
    }
    const copyBtn = e.target.closest('.dict-copy-btn');
    if (copyBtn && copyBtn.dataset.copy) {
      navigator.clipboard?.writeText(copyBtn.dataset.copy).then(
        () => showToast('✓ Đã sao chép nghĩa!'),
        () => showToast('Không thể sao chép tự động.')
      );
    }
  });

  // Keyboard shortcuts: Alt+D toggles, Esc closes
  document.addEventListener('keydown', (e) => {
    if (e.altKey && (e.key === 'd' || e.key === 'D')) {
      e.preventDefault();
      setOpen(!isOpen);
    } else if (e.key === 'Escape' && isOpen) {
      setOpen(false);
    }
  });

  renderWelcome();
}
