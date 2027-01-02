import { STUDY_PLAN_WEEKS, TOP_NOTCH_2_UNITS } from './data/topnotch2.js?v=28';
import { GRAMMAR_BANK } from './data/grammar-bank.js?v=28';
import { GRAMMAR_FOCUS_GUIDES } from './data/grammar-focus-guides.js?v=28';
import { LISTENING_BANK, LISTENING_SETS } from './data/listening-bank.js?v=28';
import { SPEAKING_BANK } from './data/speaking-bank.js?v=28';
import { READING_BANK } from './data/reading-bank.js?v=28';
import { createVoiceRecorder, getEnglishVoices, getPreferredVoiceURI, onPlaybackChange, setPreferredVoice, showToast, speakEnglish, stopSpeaking } from './audio.js?v=28';
import { createListeningPlayer, formatTime } from './listening-player.js?v=28';
import { initDictBot } from './dict-bot.js?v=28';

const STORAGE_KEY = 'topnotch2_4skills_v1';

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const saved = loadSaved();

const state = {
  unitId: saved?.unitId ?? 1,
  mode: 'vocab',
  xp: saved?.xp ?? 0,
  theme: saved?.theme ?? 'light',
  masteredWords: new Set(saved?.masteredWords ?? []),
  // skillProgress[unitId] = { listening: bool, speaking: bool, reading: bool, writing: bool }
  skillProgress: saved?.skillProgress ?? {},
  grammarAnswers: saved?.grammarAnswers ?? {},
  grammarBatch: 0, // 0..4 => batches of 10, -1 => all 50
  listeningIndex: 0, // 0..4 => 5 passages per unit
  listeningSetDone: saved?.listeningSetDone ?? {},
  writingDrafts: saved?.writingDrafts ?? {},
  fcIndex: 0,
  dictIndex: 0,
};

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        unitId: state.unitId,
        xp: state.xp,
        theme: state.theme,
        masteredWords: [...state.masteredWords],
        skillProgress: state.skillProgress,
        grammarAnswers: state.grammarAnswers,
        listeningSetDone: state.listeningSetDone,
        writingDrafts: state.writingDrafts,
      })
    );
  } catch {
    // Ignore storage quota issues
  }
}

function getUnit() {
  return TOP_NOTCH_2_UNITS.find((u) => u.id === state.unitId) || TOP_NOTCH_2_UNITS[0];
}

function getUnitProgress(unitId) {
  return state.skillProgress[unitId] || { listening: false, speaking: false, reading: false, writing: false };
}

function markSkillDone(unitId, skill, xpGain = 20) {
  const cur = getUnitProgress(unitId);
  if (!cur[skill]) {
    state.skillProgress[unitId] = { ...cur, [skill]: true };
    state.xp += xpGain;
    saveState();
    renderHeaderAndUnits();
    showToast(`🎉 Hoàn thành ${skill.toUpperCase()} Unit ${unitId}! +${xpGain} XP`);
  }
}

function addXp(points) {
  state.xp += points;
  saveState();
  renderStats();
}

const els = {
  stopAudioBtn: document.getElementById('global-stop-audio'),
  statXp: document.getElementById('stat-xp'),
  statSkills: document.getElementById('stat-skills'),
  themeToggle: document.getElementById('theme-toggle'),
  themeIcon: document.getElementById('theme-icon'),
  unitPills: document.getElementById('unit-pills'),
  unitBadge: document.getElementById('unit-badge'),
  unitTitle: document.getElementById('unit-title'),
  unitViTitle: document.getElementById('unit-vi-title'),
  unitGoals: document.getElementById('unit-goals'),
  unitSkillBadges: document.getElementById('unit-skill-badges'),
  tabButtons: document.querySelectorAll('.tab-btn'),
  views: {
    vocab: document.getElementById('view-vocab'),
    listening: document.getElementById('view-listening'),
    speaking: document.getElementById('view-speaking'),
    reading: document.getElementById('view-reading'),
    writing: document.getElementById('view-writing'),
    plan: document.getElementById('view-plan'),
  },
  // Flashcards & Grammar
  flashcard: document.getElementById('flashcard'),
  fcCounter: document.getElementById('fc-counter'),
  fcStatus: document.getElementById('fc-status'),
  fcPos: document.getElementById('fc-pos'),
  fcWord: document.getElementById('fc-word'),
  fcPhonetic: document.getElementById('fc-phonetic'),
  fcMeaning: document.getElementById('fc-meaning'),
  fcExample: document.getElementById('fc-example'),
  fcSpeak: document.getElementById('fc-speak'),
  fcSpeakSlow: document.getElementById('fc-speak-slow'),
  fcSpeakExample: document.getElementById('fc-speak-example'),
  fcPrev: document.getElementById('fc-prev'),
  fcNext: document.getElementById('fc-next'),
  fcToggleMaster: document.getElementById('fc-toggle-master'),
  grammarTitle: document.getElementById('grammar-title'),
  grammarGuide: document.getElementById('grammar-guide'),
  grammarBatchTabs: document.getElementById('grammar-batch-tabs'),
  grammarProgressBadge: document.getElementById('grammar-progress-badge'),
  grammarResetBtn: document.getElementById('grammar-reset-btn'),
  grammarQuiz: document.getElementById('grammar-quiz'),
  // Listening
  listenSetTabs: document.getElementById('listen-set-tabs'),
  listenSetProgress: document.getElementById('listen-set-progress'),
  listenDurationBadge: document.getElementById('listen-duration-badge'),
  listenDialogueTitle: document.getElementById('listen-dialogue-title'),
  listenDoneBadge: document.getElementById('listen-done-badge'),
  listenRateSelect: document.getElementById('listen-rate-select'),
  lpSegments: document.getElementById('lp-segments'),
  lpPrev: document.getElementById('lp-prev'),
  lpPlay: document.getElementById('lp-play'),
  lpIconPlay: document.getElementById('lp-icon-play'),
  lpIconPause: document.getElementById('lp-icon-pause'),
  lpNext: document.getElementById('lp-next'),
  lpLoop: document.getElementById('lp-loop'),
  lpCurrent: document.getElementById('lp-current'),
  lpSeek: document.getElementById('lp-seek'),
  lpTotal: document.getElementById('lp-total'),
  lpSentInfo: document.getElementById('lp-sent-info'),
  lpStop: document.getElementById('lp-stop'),
  listenToggleClues: document.getElementById('listen-toggle-clues'),
  listenToggleScript: document.getElementById('listen-toggle-script'),
  listenScriptBox: document.getElementById('listen-script-box'),
  listenBlanksForm: document.getElementById('listen-blanks-form'),
  listenBlanks: document.getElementById('listen-blanks'),
  listenResetBlanks: document.getElementById('listen-reset-blanks'),
  listenBlanksFeedback: document.getElementById('listen-blanks-feedback'),
  voiceSelect: document.getElementById('voice-select'),
  dialogueTitle: document.getElementById('dialogue-title'),
  dialogueCountBadge: document.getElementById('dialogue-count-badge'),
  dialoguePlay: document.getElementById('dialogue-play'),
  dialogueStop: document.getElementById('dialogue-stop'),
  dialogueToggleScript: document.getElementById('dialogue-toggle-script'),
  dialogueScriptBox: document.getElementById('dialogue-script-box'),
  dialogueQuestions: document.getElementById('dialogue-questions'),
  // Speaking
  speakDoneBadge: document.getElementById('speak-done-badge'),
  spImage: document.getElementById('sp-image'),
  spImageLoading: document.getElementById('sp-image-loading'),
  spCaption: document.getElementById('sp-caption'),
  spShuffleImg: document.getElementById('sp-shuffle-img'),
  speakingPrompts: document.getElementById('speaking-prompts'),
  recTimer: document.getElementById('rec-timer'),
  recToggle: document.getElementById('rec-toggle'),
  recPlayback: document.getElementById('rec-playback'),
  recError: document.getElementById('rec-error'),
  speakCompleteBtn: document.getElementById('speak-complete-btn'),
  // Reading
  readingTitle: document.getElementById('reading-title'),
  readingDoneBadge: document.getElementById('reading-done-badge'),
  readingFocusRoot: document.getElementById('reading-focus-root'),
  readingPassage: document.getElementById('reading-passage'),
  readingCounter: document.getElementById('u368-counter'),
  readingTotal: document.getElementById('u368-total'),
  readingToggleFocus: document.getElementById('u368-toggle'),
  readingBar: document.getElementById('u368-bar'),
  readingQuestions: document.getElementById('reading-questions'),
  // Writing
  writingDoneBadge: document.getElementById('writing-done-badge'),
  writingTask: document.getElementById('writing-task'),
  writingBooster: document.getElementById('writing-booster'),
  writingKeywords: document.getElementById('writing-keywords'),
  writingEditor: document.getElementById('writing-editor'),
  writingWordCount: document.getElementById('writing-word-count'),
  writingToggleModel: document.getElementById('writing-toggle-model'),
  writingCheck: document.getElementById('writing-check'),
  writingFeedback: document.getElementById('writing-feedback'),
  writingModelBox: document.getElementById('writing-model-box'),
  writingModelText: document.getElementById('writing-model-text'),
  writingListenModel: document.getElementById('writing-listen-model'),
  // Plan
  skillBars: document.getElementById('skill-bars'),
  studyRoadmap: document.getElementById('study-roadmap'),
};

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const isDark = state.theme === 'dark';
  if (els.themeToggle) {
    els.themeToggle.setAttribute('aria-checked', String(isDark));
  }
  if (els.themeIcon) {
    els.themeIcon.textContent = isDark ? '☀️' : '🌙';
  }
}

function renderStats() {
  let completedSkills = 0;
  for (const unit of TOP_NOTCH_2_UNITS) {
    const p = getUnitProgress(unit.id);
    completedSkills += Number(p.listening) + Number(p.speaking) + Number(p.reading) + Number(p.writing);
  }
  els.statXp.textContent = String(state.xp);
  els.statSkills.textContent = `${completedSkills}/${TOP_NOTCH_2_UNITS.length * 4}`;
}

function renderUnitPills() {
  els.unitPills.innerHTML = '';
  for (const unit of TOP_NOTCH_2_UNITS) {
    const p = getUnitProgress(unit.id);
    const doneCount = Number(p.listening) + Number(p.speaking) + Number(p.reading) + Number(p.writing);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `unit-pill${unit.id === state.unitId ? ' active' : ''}`;

    const dot = document.createElement('span');
    dot.className = `unit-dot${doneCount === 4 ? ' done' : doneCount > 0 ? ' partial' : ''}`;
    btn.appendChild(dot);

    const label = document.createElement('span');
    label.textContent = `${unit.code}: ${unit.title}`;
    btn.appendChild(label);

    btn.addEventListener('click', () => selectUnit(unit.id));
    els.unitPills.appendChild(btn);
  }
}

function renderUnitBanner() {
  const unit = getUnit();
  const p = getUnitProgress(unit.id);

  els.unitBadge.textContent = `${unit.code} · ${unit.level}`;
  els.unitTitle.textContent = unit.title;
  els.unitViTitle.textContent = unit.viTitle;

  els.unitGoals.innerHTML = '';
  for (const goal of unit.goals) {
    const chip = document.createElement('span');
    chip.className = 'goal-chip';
    chip.textContent = `• ${goal}`;
    els.unitGoals.appendChild(chip);
  }

  const skillItems = [
    ['Listening', p.listening],
    ['Speaking', p.speaking],
    ['Reading', p.reading],
    ['Writing', p.writing],
  ];
  els.unitSkillBadges.innerHTML = '';
  for (const [name, done] of skillItems) {
    const b = document.createElement('span');
    b.className = `badge ${done ? 'badge-success' : 'badge-muted'}`;
    b.textContent = `${done ? '✓' : '○'} ${name}`;
    els.unitSkillBadges.appendChild(b);
  }
}

function renderHeaderAndUnits() {
  renderStats();
  renderUnitPills();
  renderUnitBanner();
}

function stopAllAudio() {
  stopSpeaking();
  if (typeof listeningPlayer !== 'undefined' && listeningPlayer) {
    listeningPlayer.stop();
  }
}

function selectUnit(unitId) {
  stopAllAudio();
  state.unitId = unitId;
  state.fcIndex = 0;
  state.dictIndex = 0;
  state.grammarBatch = 0;
  state.listeningIndex = 0;
  saveState();
  renderHeaderAndUnits();
  renderActiveView();
}

function setMode(mode) {
  stopAllAudio();
  state.mode = mode;
  els.tabButtons.forEach((btn) => {
    const active = btn.dataset.mode === mode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  Object.entries(els.views).forEach(([key, section]) => {
    section.classList.toggle('active', key === mode);
  });
  renderActiveView();
}

function renderActiveView() {
  if (state.mode === 'vocab') renderVocabAndGrammar();
  if (state.mode === 'listening') renderListening();
  if (state.mode === 'speaking') renderSpeaking();
  if (state.mode === 'reading') renderReading();
  if (state.mode === 'writing') renderWriting();
  if (state.mode === 'plan') renderPlan();
}

// Reusable MCQ renderer
function renderQuestionList(container, questions, onAllAnswered) {
  container.innerHTML = '';
  const answered = new Set();

  questions.forEach((item, qIdx) => {
    const card = document.createElement('div');
    card.className = 'q-card';

    const prompt = document.createElement('p');
    prompt.className = 'q-prompt';
    prompt.textContent = `${qIdx + 1}. ${item.q}`;
    card.appendChild(prompt);

    const optWrap = document.createElement('div');
    optWrap.className = 'q-options';

    const explain = document.createElement('p');
    explain.className = 'q-explain hidden';

    item.options.forEach((optText, oIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.textContent = optText;
      btn.addEventListener('click', () => {
        if (answered.has(qIdx)) return;
        answered.add(qIdx);

        const siblings = optWrap.querySelectorAll('.option-btn');
        siblings.forEach((b, i) => {
          b.disabled = true;
          if (i === item.answer) b.classList.add('correct');
          else if (i === oIdx && oIdx !== item.answer) b.classList.add('wrong');
        });

        const isCorrect = oIdx === item.answer;
        if (isCorrect) addXp(10);
        explain.textContent = `${isCorrect ? '✓ Chính xác (+10 XP): ' : '✗ Chưa đúng: '}${item.explain}`;
        explain.classList.remove('hidden');

        if (answered.size === questions.length && typeof onAllAnswered === 'function') {
          onAllAnswered();
        }
      });
      optWrap.appendChild(btn);
    });

    card.appendChild(optWrap);
    card.appendChild(explain);
    container.appendChild(card);
  });
}

// 1. VOCAB & GRAMMAR
function wordKey(unitId, word) {
  return `u${unitId}:${word.toLowerCase()}`;
}

function renderFlashcard() {
  const unit = getUnit();
  const list = unit.vocabulary;
  if (!list.length) return;
  if (state.fcIndex >= list.length) state.fcIndex = 0;
  if (state.fcIndex < 0) state.fcIndex = list.length - 1;

  const item = list[state.fcIndex];
  const key = wordKey(unit.id, item.word);
  const mastered = state.masteredWords.has(key);

  els.flashcard.classList.remove('flipped');
  els.fcCounter.textContent = `${state.fcIndex + 1} / ${list.length}`;
  els.fcStatus.textContent = mastered ? 'Đã thuộc' : 'Chưa thuộc';
  els.fcStatus.className = `badge ${mastered ? 'badge-success' : 'badge-muted'}`;
  els.fcPos.textContent = item.pos;
  els.fcWord.textContent = item.word;
  els.fcPhonetic.textContent = item.phonetic;
  els.fcMeaning.textContent = item.meaning;
  els.fcExample.textContent = item.example;

  els.fcToggleMaster.textContent = mastered ? '↺ Bỏ đánh dấu thuộc' : '✓ Đánh dấu đã thuộc';
  els.fcToggleMaster.className = `btn ${mastered ? 'btn-outline' : 'btn-success'}`;
}

function getGrammarQuestions(unit) {
  return GRAMMAR_BANK[unit.id] || unit.grammar.questions;
}

function getGrammarBatchRange(total) {
  if (state.grammarBatch === -1) return [0, total];
  const start = state.grammarBatch * 10;
  return [start, Math.min(start + 10, total)];
}

function updateGrammarProgressBadge(unit, questions) {
  const answers = state.grammarAnswers[unit.id] || {};
  let done = 0;
  let correct = 0;
  questions.forEach((q, idx) => {
    if (answers[idx] !== undefined) {
      done += 1;
      if (answers[idx] === q.answer) correct += 1;
    }
  });
  els.grammarProgressBadge.textContent = `Đã làm: ${done}/${questions.length} · Đúng: ${correct}`;
}

function renderGrammarBatchTabs(unit, questions) {
  const batchCount = Math.ceil(questions.length / 10);
  els.grammarBatchTabs.innerHTML = '';

  const makeBtn = (label, value) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `batch-btn${state.grammarBatch === value ? ' active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(state.grammarBatch === value));
    btn.textContent = label;
    btn.addEventListener('click', () => {
      state.grammarBatch = value;
      renderGrammarQuiz(unit);
    });
    return btn;
  };

  for (let i = 0; i < batchCount; i += 1) {
    const start = i * 10 + 1;
    const end = Math.min((i + 1) * 10, questions.length);
    els.grammarBatchTabs.appendChild(makeBtn(`Câu ${start}–${end}`, i));
  }
  els.grammarBatchTabs.appendChild(makeBtn(`Tất cả (${questions.length})`, -1));
}

function renderGrammarQuiz(unit) {
  const questions = getGrammarQuestions(unit);
  if (!state.grammarAnswers[unit.id]) state.grammarAnswers[unit.id] = {};
  const savedAns = state.grammarAnswers[unit.id];

  renderGrammarBatchTabs(unit, questions);
  updateGrammarProgressBadge(unit, questions);

  const [start, end] = getGrammarBatchRange(questions.length);
  els.grammarQuiz.innerHTML = '';

  for (let qIdx = start; qIdx < end; qIdx += 1) {
    const item = questions[qIdx];
    const card = document.createElement('div');
    card.className = 'q-card';

    const prompt = document.createElement('p');
    prompt.className = 'q-prompt';
    prompt.textContent = `${qIdx + 1}. ${item.q}`;
    card.appendChild(prompt);

    const optWrap = document.createElement('div');
    optWrap.className = 'q-options';

    const explain = document.createElement('p');
    explain.className = 'q-explain hidden';

    const prevChoice = savedAns[qIdx];
    const alreadyDone = prevChoice !== undefined;

    item.options.forEach((optText, oIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.textContent = optText;

      if (alreadyDone) {
        btn.disabled = true;
        if (oIdx === item.answer) btn.classList.add('correct');
        else if (oIdx === prevChoice && prevChoice !== item.answer) btn.classList.add('wrong');
      }

      btn.addEventListener('click', () => {
        if (savedAns[qIdx] !== undefined) return;
        savedAns[qIdx] = oIdx;
        saveState();

        const siblings = optWrap.querySelectorAll('.option-btn');
        siblings.forEach((b, i) => {
          b.disabled = true;
          if (i === item.answer) b.classList.add('correct');
          else if (i === oIdx && oIdx !== item.answer) b.classList.add('wrong');
        });

        const isCorrect = oIdx === item.answer;
        if (isCorrect) addXp(10);
        explain.textContent = `${isCorrect ? '✓ Chính xác (+10 XP): ' : '✗ Chưa đúng: '}${item.explain}`;
        explain.classList.remove('hidden');
        updateGrammarProgressBadge(unit, questions);
      });
      optWrap.appendChild(btn);
    });

    if (alreadyDone) {
      const isCorrect = prevChoice === item.answer;
      explain.textContent = `${isCorrect ? '✓ Chính xác: ' : '✗ Chưa đúng: '}${item.explain}`;
      explain.classList.remove('hidden');
    }

    card.appendChild(optWrap);
    card.appendChild(explain);
    els.grammarQuiz.appendChild(card);
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function highlightKeywords(str, cls = 'gf-kw') {
  return escapeHtml(str).replace(/==([^=]+)==/g, `<mark class="${cls}">$1</mark>`);
}

function renderVocabAndGrammar() {
  renderFlashcard();
  const unit = getUnit();
  els.grammarTitle.textContent = unit.grammar.title;

  const guide = GRAMMAR_FOCUS_GUIDES[unit.id];
  if (!guide) {
    els.grammarGuide.innerHTML = `<p class="body-text grammar-summary-box">${escapeHtml(unit.grammar.summary)}</p>`;
  } else {
    const formulasHtml = guide.formulas
      .map(
        (f) => `
      <div class="gf-formula">
        <span class="gf-formula-label">${escapeHtml(f.label)}</span>
        <div class="gf-formula-pattern">${highlightKeywords(f.pattern)}</div>
        ${f.note ? `<span class="gf-formula-note">${escapeHtml(f.note)}</span>` : ''}
      </div>`
      )
      .join('');

    const keywordsHtml = guide.keywords
      .map(
        (g) => `
      <div class="gf-kw-group gf-tone-${escapeHtml(g.tone)}">
        <span class="gf-kw-group-label">${escapeHtml(g.group)}</span>
        <div class="gf-kw-chips">
          ${g.items
            .map(
              (item) => `<span class="gf-chip"><strong>${escapeHtml(item.kw)}</strong>${item.hint ? ` <em>${escapeHtml(item.hint)}</em>` : ''}</span>`
            )
            .join('')}
        </div>
      </div>`
      )
      .join('');

    const trapHtml = guide.trap
      ? `
      <div class="gf-trap">
        <div class="gf-trap-hd">⚠️ Bẫy hay gặp</div>
        <div class="gf-trap-rows">
          <div class="gf-trap-row gf-trap-bad"><span class="gf-mark-x">✗</span><span>${highlightKeywords(guide.trap.bad, 'gf-kw-bad')}</span></div>
          <div class="gf-trap-row gf-trap-good"><span class="gf-mark-ok">✓</span><span>${highlightKeywords(guide.trap.good, 'gf-kw-good')}</span></div>
        </div>
        <p class="gf-trap-why">→ ${escapeHtml(guide.trap.why)}</p>
      </div>`
      : '';

    const examplesHtml = guide.examples
      .map(
        (ex) => `
      <li>
        <div class="gf-ex-en">${highlightKeywords(ex.en)}</div>
        <div class="gf-ex-vi">${escapeHtml(ex.vi)}</div>
      </li>`
      )
      .join('');

    const situationHtml = guide.situation
      ? `<div class="gf-situation">${guide.situation}</div>`
      : '';

    els.grammarGuide.innerHTML = `
      <div class="gf-hook">
        <span class="gf-hook-icon" aria-hidden="true">💡</span>
        <div>
          <span class="gf-hook-label">Hiểu nhanh trong 5 giây</span>
          <p class="gf-hook-text">${guide.hook}</p>
        </div>
      </div>
      ${situationHtml}
      <div class="gf-formulas">${formulasHtml}</div>
      <div class="gf-kw-board">
        <div class="gf-sub-label">Nhìn thấy từ khóa → Chọn ngay</div>
        <div class="gf-kw-grid">${keywordsHtml}</div>
      </div>
      ${trapHtml}
      <div class="gf-examples-wrap">
        <div class="gf-sub-label">Ví dụ đời thường (đã tô màu Keyword)</div>
        <ul class="gf-examples">${examplesHtml}</ul>
      </div>
    `;
  }

  renderGrammarQuiz(unit);
}

// 2. LISTENING (5 Long passages per Unit + Fill-in-the-Blank)
function getListeningSet(unit) {
  return LISTENING_SETS[unit.id] || [
    LISTENING_BANK[unit.id] || {
      title: unit.listening.title,
      duration: '~2 phút',
      script: unit.listening.script,
      blanks: [],
    },
  ];
}

function getListeningData(unit) {
  const set = getListeningSet(unit);
  const idx = Math.max(0, Math.min(state.listeningIndex, set.length - 1));
  return set[idx];
}

function renderListeningSetTabs(unit) {
  if (!els.listenSetTabs) return;
  const set = getListeningSet(unit);
  const doneMap = state.listeningSetDone[unit.id] || {};
  let doneCount = 0;
  els.listenSetTabs.innerHTML = '';

  set.forEach((item, idx) => {
    const isDone = Boolean(doneMap[idx]);
    if (isDone) doneCount += 1;
    const active = idx === state.listeningIndex;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `batch-btn${active ? ' active' : ''}${isDone ? ' is-done' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(active));
    btn.title = item.title;
    btn.textContent = `${isDone ? '✓ ' : ''}Bài ${idx + 1}`;
    btn.addEventListener('click', () => {
      if (state.listeningIndex === idx) return;
      stopAllAudio();
      state.listeningIndex = idx;
      renderListening();
    });
    els.listenSetTabs.appendChild(btn);
  });

  if (els.listenSetProgress) {
    els.listenSetProgress.textContent = `Đã xong: ${doneCount}/${set.length}`;
  }
}

let isSeeking = false;

const listeningPlayer = createListeningPlayer({
  onStateChange(info) {
    const playing = info.isPlaying && !info.isPaused;
    els.lpIconPlay.classList.toggle('hidden', playing);
    els.lpIconPause.classList.toggle('hidden', !playing);
    els.lpLoop.classList.toggle('active', info.loop);
    els.lpLoop.setAttribute('aria-pressed', String(info.loop));
    els.lpTotal.textContent = formatTime(info.totalSec);
    if (!isSeeking) {
      els.lpCurrent.textContent = formatTime(info.currentSec);
      els.lpSeek.max = String(Math.max(1, Math.round(info.totalSec)));
      els.lpSeek.value = String(Math.min(info.currentSec, info.totalSec));
    }
    const segLabel = info.segment === 0 ? 'Toàn bài' : `Đoạn ${info.segment}`;
    const shownIdx = info.count ? Math.min(info.cursor + 1, info.count) : 0;
    els.lpSentInfo.textContent = `${segLabel} · Câu ${shownIdx} / ${info.count}`;
    els.stopAudioBtn.classList.toggle('hidden', !playing);
  },
});

function renderListeningSegments() {
  if (!els.lpSegments) return;
  const info = listeningPlayer.getSegmentInfo();
  els.lpSegments.innerHTML = '';

  const makeSegBtn = (label, segNum, active) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `lp-seg-btn${active ? ' active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(active));
    btn.textContent = label;
    btn.addEventListener('click', () => {
      listeningPlayer.setSegment(segNum);
      els.lpSegments.querySelectorAll('.lp-seg-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      // Highlight matching blank row below
      els.listenBlanks.querySelectorAll('.blank-row').forEach((row, idx) => {
        row.classList.toggle('is-active-seg', segNum > 0 && idx === segNum - 1);
      });
    });
    return btn;
  };

  els.lpSegments.appendChild(makeSegBtn('Toàn bài', 0, true));
  info.forEach((seg) => {
    els.lpSegments.appendChild(makeSegBtn(`Câu ${seg.number} (${formatTime(seg.durationSec)})`, seg.number, false));
  });
}

function renderListening() {
  const unit = getUnit();
  const data = getListeningData(unit);
  const done = getUnitProgress(unit.id).listening;

  renderListeningSetTabs(unit);
  listeningPlayer.load(data.script, data.blanks);
  renderListeningSegments();

  els.listenDialogueTitle.textContent = data.title;
  els.listenDurationBadge.textContent = data.duration;
  els.listenDoneBadge.textContent = done ? '✓ Đã hoàn thành' : 'Chưa hoàn thành';
  els.listenDoneBadge.className = `badge ${done ? 'badge-success' : 'badge-muted'}`;
  els.listenScriptBox.textContent = data.script;
  els.listenScriptBox.classList.add('hidden');
  els.listenToggleScript.textContent = 'Hiện Script';
  els.listenToggleClues.textContent = 'Hiện gợi ý';
  els.listenBlanksFeedback.className = 'feedback-box hidden';
  els.listenBlanksFeedback.textContent = '';

  els.listenBlanks.innerHTML = '';
  data.blanks.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = 'blank-row';

    const sentence = document.createElement('div');
    sentence.className = 'blank-sentence';

    const num = document.createElement('span');
    num.className = 'blank-num';
    num.textContent = `${idx + 1}.`;
    sentence.appendChild(num);

    sentence.appendChild(document.createTextNode(`${item.before} `));

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'blank-input';
    input.dataset.index = String(idx);
    input.placeholder = 'điền từ...';
    input.setAttribute('aria-label', `Chỗ trống câu ${idx + 1}`);
    sentence.appendChild(input);

    sentence.appendChild(document.createTextNode(` ${item.after}`));
    row.appendChild(sentence);

    const meta = document.createElement('div');
    meta.className = 'blank-meta';

    const clue = document.createElement('span');
    clue.className = 'blank-clue hidden';
    clue.textContent = `Gợi ý: ${item.clue}`;
    meta.appendChild(clue);

    const ansTag = document.createElement('span');
    ansTag.className = 'blank-answer-tag hidden';
    meta.appendChild(ansTag);

    row.appendChild(meta);
    els.listenBlanks.appendChild(row);
  });

  renderDialogueQuiz();
}

function renderDialogueQuiz() {
  const unit = getUnit();
  const questions = (unit.listening.questions || []).map((item) => ({
    ...item,
    options: item.options.map((opt, idx) => `${String.fromCharCode(65 + idx)}. ${opt}`),
  }));

  if (els.dialogueTitle) els.dialogueTitle.textContent = unit.listening.title;
  if (els.dialogueCountBadge) els.dialogueCountBadge.textContent = `${questions.length} câu`;
  if (els.dialogueScriptBox) {
    els.dialogueScriptBox.textContent = unit.listening.script;
    els.dialogueScriptBox.classList.add('hidden');
  }
  if (els.dialogueToggleScript) els.dialogueToggleScript.textContent = 'Hiện Script';

  if (els.dialogueQuestions) {
    renderQuestionList(els.dialogueQuestions, questions, () => {
      markSkillDone(unit.id, 'listening', 20);
      els.listenDoneBadge.textContent = '✓ Đã hoàn thành';
      els.listenDoneBadge.className = 'badge badge-success';
    });
  }
}

function normalizeText(str) {
  return str
    .toLowerCase()
    .replace(/[.,!?;:'"’`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// 3. SPEAKING (Photo Prompt + Questions below)
let spRandomCount = 0;

function loadSpeakingImage(url) {
  if (!els.spImage) return;
  els.spImage.classList.add('loading');
  if (els.spImageLoading) els.spImageLoading.classList.remove('hidden');
  els.spImage.onload = () => {
    els.spImage.classList.remove('loading');
    if (els.spImageLoading) els.spImageLoading.classList.add('hidden');
  };
  els.spImage.onerror = () => {
    els.spImage.classList.remove('loading');
    if (els.spImageLoading) els.spImageLoading.classList.add('hidden');
  };
  els.spImage.src = url;
}

function renderSpeaking() {
  const unit = getUnit();
  const done = getUnitProgress(unit.id).speaking;
  const bank = SPEAKING_BANK[unit.id];

  els.speakDoneBadge.textContent = done ? '✓ Đã hoàn thành' : 'Chưa hoàn thành';
  els.speakDoneBadge.className = `badge ${done ? 'badge-success' : 'badge-muted'}`;

  if (bank) {
    loadSpeakingImage(bank.image);
    if (els.spCaption) els.spCaption.textContent = bank.caption;
  }

  els.speakingPrompts.innerHTML = '';

  const card = document.createElement('div');
  card.className = 'speak-card';

  const title = document.createElement('h4');
  title.textContent = 'Câu hỏi trả lời theo ảnh';
  card.appendChild(title);

  const qList = document.createElement('ol');
  qList.className = 'sp-q-list';
  const questions = bank?.questions || unit.speaking.map((t) => t.prompt);
  questions.forEach((qText) => {
    const li = document.createElement('li');
    li.textContent = qText;
    qList.appendChild(li);
  });
  card.appendChild(qList);

  const phrases = bank?.phrases || unit.speaking[0]?.phrases || [];
  if (phrases.length) {
    const chips = document.createElement('div');
    chips.className = 'phrase-chips';
    phrases.forEach((ph) => {
      const span = document.createElement('span');
      span.className = 'phrase-chip';
      span.textContent = ph;
      chips.appendChild(span);
    });
    card.appendChild(chips);
  }

  const sampleText = bank?.sample || unit.speaking[0]?.sample || '';
  if (sampleText) {
    const bar = document.createElement('div');
    bar.className = 'audio-bar';

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'btn btn-soft';
    playBtn.textContent = 'Nghe câu trả lời mẫu';
    playBtn.addEventListener('click', () => speakEnglish(sampleText, 0.92, `Unit ${unit.id} Speaking`));
    bar.appendChild(playBtn);

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'btn btn-outline';
    toggleBtn.textContent = 'Hiện câu trả lời mẫu';

    const sampleBox = document.createElement('div');
    sampleBox.className = 'sample-box hidden';
    sampleBox.textContent = sampleText;

    toggleBtn.addEventListener('click', () => {
      const hidden = sampleBox.classList.toggle('hidden');
      toggleBtn.textContent = hidden ? 'Hiện câu trả lời mẫu' : 'Ẩn câu trả lời mẫu';
    });
    bar.appendChild(toggleBtn);

    card.appendChild(bar);
    card.appendChild(sampleBox);
  }

  els.speakingPrompts.appendChild(card);

  document.querySelectorAll('.speak-check').forEach((cb) => {
    cb.checked = done;
  });
}

// 4. READING (Lucian UX/UI Prompt #368 Focus Reading Mode)
let readingSpans = [];
let readingCur = 0;
let readingFocusOn = true;

function placeReadingBar() {
  if (!readingSpans.length || !els.readingBar || !els.readingPassage) return;
  const s = readingSpans[readingCur];
  if (!s) return;
  const rects = s.getClientRects();
  const pr = els.readingPassage.getBoundingClientRect();
  if (!rects.length || !pr.height) return;
  const k = els.readingPassage.offsetHeight / (pr.height || 1);
  const top = (rects[0].top - pr.top) * k;
  const bottom = (rects[rects.length - 1].bottom - pr.top) * k;
  els.readingBar.style.transform = `translateY(${(top + 3).toFixed(1)}px)`;
  els.readingBar.style.height = `${Math.max(8, bottom - top - 6).toFixed(1)}px`;
}

function setReadingSentence(idx) {
  if (!readingSpans.length) return;
  readingCur = Math.max(0, Math.min(readingSpans.length - 1, idx));
  readingSpans.forEach((span, k) => {
    span.classList.toggle('on', k === readingCur);
  });
  if (els.readingCounter) {
    els.readingCounter.style.transform = `translateY(${-16 * readingCur}px)`;
  }
  placeReadingBar();
}

function renderReading() {
  const unit = getUnit();
  const reading = READING_BANK[unit.id] || unit.reading;
  const done = getUnitProgress(unit.id).reading;

  els.readingTitle.textContent = reading.title;
  els.readingDoneBadge.textContent = done ? '✓ Đã hoàn thành' : 'Chưa hoàn thành';
  els.readingDoneBadge.className = `badge ${done ? 'badge-success' : 'badge-muted'}`;

  // Build paragraph + interactive sentence spans while keeping the sliding bar element
  els.readingPassage.innerHTML = '';
  els.readingPassage.appendChild(els.readingBar);

  readingSpans = [];
  const paragraphs = reading.passage
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  paragraphs.forEach((paraText) => {
    const pEl = document.createElement('p');
    pEl.className = 'u368-para';
    const sentences = paraText
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    sentences.forEach((sent, sIdx) => {
      if (sIdx > 0) pEl.appendChild(document.createTextNode(' '));
      const spanIdx = readingSpans.length;
      const span = document.createElement('span');
      span.className = 'u368-s';
      span.textContent = sent;
      span.addEventListener('pointerenter', () => setReadingSentence(spanIdx));
      span.addEventListener('click', () => setReadingSentence(spanIdx));
      pEl.appendChild(span);
      readingSpans.push(span);
    });
    els.readingPassage.appendChild(pEl);
  });

  if (els.readingCounter) {
    els.readingCounter.innerHTML = readingSpans
      .map((_, i) => `<b style="display:block;font-weight:inherit">${i + 1}</b>`)
      .join('');
  }
  if (els.readingTotal) {
    els.readingTotal.textContent = ` / ${readingSpans.length}`;
  }

  readingCur = 0;
  requestAnimationFrame(() => setReadingSentence(0));

  renderQuestionList(els.readingQuestions, reading.questions, () => {
    markSkillDone(unit.id, 'reading', 20);
    els.readingDoneBadge.textContent = '✓ Đã hoàn thành';
    els.readingDoneBadge.className = 'badge badge-success';
  });
}

// 5. WRITING
function countWords(text) {
  const cleaned = text.trim();
  return cleaned ? cleaned.split(/\s+/).length : 0;
}

function updateWritingLiveStats() {
  const unit = getUnit();
  const text = els.writingEditor.value;
  const words = countWords(text);
  els.writingWordCount.textContent = `${words} / ${unit.writing.targetWords} từ`;

  const lower = text.toLowerCase();
  els.writingKeywords.innerHTML = '';
  unit.writing.keywords.forEach((kw) => {
    const chip = document.createElement('span');
    const used = lower.includes(kw.toLowerCase());
    chip.className = `kw-chip${used ? ' used' : ''}`;
    chip.textContent = `${used ? '✓ ' : ''}${kw}`;
    els.writingKeywords.appendChild(chip);
  });
}

function renderWriting() {
  const unit = getUnit();
  const done = getUnitProgress(unit.id).writing;

  els.writingDoneBadge.textContent = done ? '✓ Đã hoàn thành' : 'Chưa hoàn thành';
  els.writingDoneBadge.className = `badge ${done ? 'badge-success' : 'badge-muted'}`;
  els.writingTask.textContent = unit.writing.task;
  els.writingBooster.textContent = unit.writing.booster;
  els.writingEditor.value = state.writingDrafts[unit.id] || '';
  els.writingFeedback.className = 'feedback-box hidden';
  els.writingModelBox.classList.add('hidden');
  els.writingModelText.textContent = unit.writing.model;
  els.writingToggleModel.textContent = '📄 Xem bài mẫu';

  updateWritingLiveStats();
}

// 6. STUDY PLAN & PROGRESS
function renderPlan() {
  const totals = { listening: 0, speaking: 0, reading: 0, writing: 0 };
  for (const u of TOP_NOTCH_2_UNITS) {
    const p = getUnitProgress(u.id);
    if (p.listening) totals.listening += 1;
    if (p.speaking) totals.speaking += 1;
    if (p.reading) totals.reading += 1;
    if (p.writing) totals.writing += 1;
  }

  const totalVocab = TOP_NOTCH_2_UNITS.reduce((sum, u) => sum + u.vocabulary.length, 0);
  const bars = [
    { label: '🎧 Listening', done: totals.listening, total: TOP_NOTCH_2_UNITS.length },
    { label: '🗣️ Speaking', done: totals.speaking, total: TOP_NOTCH_2_UNITS.length },
    { label: '📖 Reading', done: totals.reading, total: TOP_NOTCH_2_UNITS.length },
    { label: '✍️ Writing', done: totals.writing, total: TOP_NOTCH_2_UNITS.length },
    { label: '📚 Từ vựng đã thuộc', done: state.masteredWords.size, total: totalVocab },
  ];

  els.skillBars.innerHTML = '';
  for (const item of bars) {
    const pct = item.total ? Math.round((item.done / item.total) * 100) : 0;
    const card = document.createElement('div');
    card.className = 'skill-bar-card';

    const head = document.createElement('div');
    head.className = 'skill-bar-head';
    head.innerHTML = `<span></span><strong></strong>`;
    head.querySelector('span').textContent = item.label;
    head.querySelector('strong').textContent = `${item.done}/${item.total} (${pct}%)`;

    const track = document.createElement('div');
    track.className = 'progress-track';
    const fill = document.createElement('div');
    fill.className = 'progress-fill';
    fill.style.width = `${pct}%`;
    track.appendChild(fill);

    card.appendChild(head);
    card.appendChild(track);
    els.skillBars.appendChild(card);
  }

  els.studyRoadmap.innerHTML = '';
  for (const wk of STUDY_PLAN_WEEKS) {
    const card = document.createElement('div');
    card.className = 'roadmap-card';

    const info = document.createElement('div');
    const h4 = document.createElement('h4');
    h4.textContent = `${wk.week} — Units ${wk.units.join(' & ')}`;
    const focus = document.createElement('p');
    focus.className = 'body-text';
    focus.textContent = `Trọng tâm: ${wk.focus}`;
    const routine = document.createElement('p');
    routine.className = 'muted-small';
    routine.textContent = wk.routine;

    info.appendChild(h4);
    info.appendChild(focus);
    info.appendChild(routine);

    const btns = document.createElement('div');
    btns.className = 'roadmap-btns';
    wk.units.forEach((uid) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-outline';
      btn.textContent = `Học Unit ${uid}`;
      btn.addEventListener('click', () => {
        state.unitId = uid;
        state.fcIndex = 0;
        state.dictIndex = 0;
        saveState();
        renderHeaderAndUnits();
        setMode('vocab');
      });
      btns.appendChild(btn);
    });

    card.appendChild(info);
    card.appendChild(btns);
    els.studyRoadmap.appendChild(card);
  }
}

// ---------- EVENTS ----------
onPlaybackChange((isPlaying) => {
  els.stopAudioBtn.classList.toggle('hidden', !isPlaying);
});

els.stopAudioBtn.addEventListener('click', stopAllAudio);

els.grammarResetBtn.addEventListener('click', () => {
  const unit = getUnit();
  const questions = getGrammarQuestions(unit);
  if (!state.grammarAnswers[unit.id]) return;
  const [start, end] = getGrammarBatchRange(questions.length);
  for (let i = start; i < end; i += 1) {
    delete state.grammarAnswers[unit.id][i];
  }
  saveState();
  renderGrammarQuiz(unit);
  showToast('↺ Đã đặt lại câu trả lời cho đợt hiện tại.');
});

els.themeToggle.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  saveState();
});

els.tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => setMode(btn.dataset.mode));
});

// Flashcards
els.flashcard.addEventListener('click', (e) => {
  if (e.target.closest('button')) return;
  els.flashcard.classList.toggle('flipped');
});

els.fcSpeak.addEventListener('click', (e) => {
  e.stopPropagation();
  const item = getUnit().vocabulary[state.fcIndex];
  if (item) speakEnglish(item.word, 1.0, item.word);
});

els.fcSpeakSlow.addEventListener('click', (e) => {
  e.stopPropagation();
  const item = getUnit().vocabulary[state.fcIndex];
  if (item) speakEnglish(item.word, 0.7, item.word);
});

els.fcSpeakExample.addEventListener('click', (e) => {
  e.stopPropagation();
  const item = getUnit().vocabulary[state.fcIndex];
  if (item) speakEnglish(item.example, 0.95, 'Câu ví dụ');
});

els.fcPrev.addEventListener('click', () => {
  state.fcIndex -= 1;
  renderFlashcard();
});

els.fcNext.addEventListener('click', () => {
  state.fcIndex += 1;
  renderFlashcard();
});

els.fcToggleMaster.addEventListener('click', () => {
  const unit = getUnit();
  const item = unit.vocabulary[state.fcIndex];
  if (!item) return;
  const key = wordKey(unit.id, item.word);
  if (state.masteredWords.has(key)) {
    state.masteredWords.delete(key);
  } else {
    state.masteredWords.add(key);
    addXp(5);
  }
  saveState();
  renderFlashcard();
});

document.addEventListener('keydown', (e) => {
  if (state.mode !== 'vocab') return;
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
  if (e.code === 'Space') {
    e.preventDefault();
    els.flashcard.classList.toggle('flipped');
  } else if (e.key === 'ArrowRight') {
    state.fcIndex += 1;
    renderFlashcard();
  } else if (e.key === 'ArrowLeft') {
    state.fcIndex -= 1;
    renderFlashcard();
  }
});

// Listening events
els.lpPlay.addEventListener('click', () => {
  stopSpeaking();
  listeningPlayer.togglePlay();
});
els.lpPrev.addEventListener('click', () => listeningPlayer.prev());
els.lpNext.addEventListener('click', () => listeningPlayer.next());
els.lpLoop.addEventListener('click', () => listeningPlayer.toggleLoop());
els.lpStop.addEventListener('click', () => listeningPlayer.stop());

els.lpSeek.addEventListener('input', () => {
  isSeeking = true;
  els.lpCurrent.textContent = formatTime(Number(els.lpSeek.value));
});
els.lpSeek.addEventListener('change', () => {
  isSeeking = false;
  listeningPlayer.seekTo(Number(els.lpSeek.value));
});

els.listenRateSelect.addEventListener('change', () => {
  listeningPlayer.setRate(Number(els.listenRateSelect.value) || 0.92);
  renderListeningSegments();
});

els.listenToggleClues.addEventListener('click', () => {
  const clues = els.listenBlanks.querySelectorAll('.blank-clue');
  const shouldShow = clues.length > 0 && clues[0].classList.contains('hidden');
  clues.forEach((el) => el.classList.toggle('hidden', !shouldShow));
  els.listenToggleClues.textContent = shouldShow ? 'Ẩn gợi ý' : 'Hiện gợi ý';
});

els.listenToggleScript.addEventListener('click', () => {
  const hidden = els.listenScriptBox.classList.toggle('hidden');
  els.listenToggleScript.textContent = hidden ? 'Hiện Script' : 'Ẩn Script';
});

els.listenResetBlanks.addEventListener('click', () => {
  renderListening();
  showToast('↺ Đã đặt lại phần điền từ Listening.');
});

els.listenBlanksForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const unit = getUnit();
  const data = getListeningData(unit);
  const inputs = els.listenBlanks.querySelectorAll('.blank-input');
  let correctCount = 0;

  data.blanks.forEach((item, idx) => {
    const input = inputs[idx];
    const row = input.closest('.blank-row');
    const ansTag = row.querySelector('.blank-answer-tag');
    const val = normalizeText(input.value);
    const validAnswers = (item.accept || [item.answer]).map(normalizeText);
    const isCorrect = val.length > 0 && validAnswers.includes(val);

    input.classList.remove('correct', 'wrong');
    input.classList.add(isCorrect ? 'correct' : 'wrong');

    if (isCorrect) {
      correctCount += 1;
      ansTag.textContent = '✓ Chính xác';
      ansTag.classList.remove('hidden');
    } else {
      ansTag.textContent = `Đáp án đúng: ${item.answer}`;
      ansTag.classList.remove('hidden');
    }
  });

  const total = data.blanks.length;
  const markSetDone = () => {
    if (!state.listeningSetDone[unit.id]) state.listeningSetDone[unit.id] = {};
    state.listeningSetDone[unit.id][state.listeningIndex] = true;
    saveState();
    renderListeningSetTabs(unit);
  };
  if (correctCount === total) {
    markSetDone();
    markSkillDone(unit.id, 'listening', 25);
    els.listenDoneBadge.textContent = '✓ Đã hoàn thành';
    els.listenDoneBadge.className = 'badge badge-success';
    els.listenBlanksFeedback.className = 'feedback-box correct';
    els.listenBlanksFeedback.textContent = `Xuất sắc! Bài ${state.listeningIndex + 1}: đúng ${correctCount}/${total} từ (+25 XP).`;
  } else if (correctCount >= Math.ceil(total * 0.6)) {
    markSetDone();
    markSkillDone(unit.id, 'listening', 20);
    els.listenDoneBadge.textContent = '✓ Đã hoàn thành';
    els.listenDoneBadge.className = 'badge badge-success';
    els.listenBlanksFeedback.className = 'feedback-box info';
    els.listenBlanksFeedback.textContent = `Khá tốt! Bài ${state.listeningIndex + 1}: đúng ${correctCount}/${total} từ. Xem đáp án gợi ý ở từng dòng và nghe lại đoạn chưa rõ nhé.`;
  } else {
    els.listenBlanksFeedback.className = 'feedback-box wrong';
    els.listenBlanksFeedback.textContent = `Bạn đúng ${correctCount}/${total} từ. Thử bấm "Hiện gợi ý" hoặc nghe chậm 0.78x rồi điền lại nhé!`;
  }
});

// Dialogue A/B/C/D events (uses the exact voice & speed selected above)
els.dialoguePlay.addEventListener('click', () => {
  listeningPlayer.stop();
  const unit = getUnit();
  const rate = Number(els.listenRateSelect?.value) || 0.92;
  speakEnglish(unit.listening.script, rate, unit.listening.title);
});

els.dialogueStop.addEventListener('click', () => {
  stopSpeaking();
});

els.dialogueToggleScript.addEventListener('click', () => {
  const hidden = els.dialogueScriptBox.classList.toggle('hidden');
  els.dialogueToggleScript.textContent = hidden ? 'Hiện Script' : 'Ẩn Script';
});

// Speaking Voice Recorder
const recorder = createVoiceRecorder({
  onStateChange(recording, secs) {
    const mm = String(Math.floor(secs / 60)).padStart(2, '0');
    const ss = String(secs % 60).padStart(2, '0');
    els.recTimer.textContent = `${mm}:${ss}`;
    els.recToggle.textContent = recording ? '⏹ Dừng thu âm' : '🎙️ Bắt đầu thu âm';
    els.recToggle.className = `btn ${recording ? 'btn-danger-soft' : 'btn-primary'}`;
  },
  onRecordingReady(url) {
    els.recError.classList.add('hidden');
    els.recPlayback.src = url;
    els.recPlayback.classList.remove('hidden');
    showToast('✓ Đã lưu bản thu! Bấm Play để nghe lại.');
  },
  onError(msg) {
    els.recError.textContent = msg;
    els.recError.classList.remove('hidden');
  },
});

els.recToggle.addEventListener('click', () => {
  els.recError.classList.add('hidden');
  if (recorder.isRecording()) {
    recorder.stop();
  } else {
    recorder.start();
  }
});

if (els.spShuffleImg) {
  els.spShuffleImg.addEventListener('click', () => {
    spRandomCount += 1;
    const url = `https://picsum.photos/960/540?random=${Date.now()}_${spRandomCount}`;
    loadSpeakingImage(url);
    showToast('✓ Đã đổi sang ảnh ngẫu nhiên mới!');
  });
}

els.speakCompleteBtn.addEventListener('click', () => {
  const unit = getUnit();
  markSkillDone(unit.id, 'speaking', 20);
  els.speakDoneBadge.textContent = '✓ Đã hoàn thành';
  els.speakDoneBadge.className = 'badge badge-success';
});

// Reading events (Focus Mode #368)
els.readingPassage.addEventListener('keydown', (e) => {
  const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
  if (!d) return;
  e.preventDefault();
  setReadingSentence(readingCur + d);
});

els.readingToggleFocus.addEventListener('click', () => {
  readingFocusOn = !readingFocusOn;
  els.readingFocusRoot.classList.toggle('is-f', readingFocusOn);
  els.readingToggleFocus.textContent = readingFocusOn ? 'Focus off' : 'Focus on';
  els.readingToggleFocus.setAttribute('aria-pressed', String(!readingFocusOn));
  if (readingFocusOn) requestAnimationFrame(placeReadingBar);
});

window.addEventListener('resize', () => {
  if (state.mode === 'reading' && readingFocusOn) placeReadingBar();
});

// Writing events
els.writingEditor.addEventListener('input', () => {
  state.writingDrafts[state.unitId] = els.writingEditor.value;
  saveState();
  updateWritingLiveStats();
});

els.writingToggleModel.addEventListener('click', () => {
  const hidden = els.writingModelBox.classList.toggle('hidden');
  els.writingToggleModel.textContent = hidden ? '📄 Xem bài mẫu' : '🙈 Ẩn bài mẫu';
});

els.writingListenModel.addEventListener('click', () => {
  const unit = getUnit();
  speakEnglish(unit.writing.model, 0.95, 'Bài viết mẫu');
});

els.writingCheck.addEventListener('click', () => {
  const unit = getUnit();
  const text = els.writingEditor.value.trim();
  const words = countWords(text);
  const target = unit.writing.targetWords;

  if (words < 20) {
    els.writingFeedback.className = 'feedback-box wrong';
    els.writingFeedback.textContent = `Bài viết mới có ${words} từ. Hãy viết ít nhất ${Math.round(target * 0.6)}–${target} từ để hoàn thành nhiệm vụ nhé!`;
    return;
  }

  const lower = text.toLowerCase();
  const usedKw = unit.writing.keywords.filter((k) => lower.includes(k.toLowerCase()));
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const avgLen = sentences.length ? Math.round(words / sentences.length) : words;

  const notes = [];
  if (words >= target) {
    notes.push(`✓ Đạt độ dài mục tiêu (${words} từ).`);
  } else {
    notes.push(`• Hiện có ${words}/${target} từ — bạn có thể phát triển thêm 1–2 câu ví dụ.`);
  }
  notes.push(`• Từ khóa Unit đã dùng: ${usedKw.length}/${unit.writing.keywords.length}.`);
  if (avgLen > 28) {
    notes.push('• Lưu ý: Câu trung bình khá dài, hãy kiểm tra dấu chấm để tránh lỗi run-on sentences.');
  } else {
    notes.push(`✓ Độ dài câu cân đối (~${avgLen} từ/câu).`);
  }

  if (words >= Math.round(target * 0.65)) {
    markSkillDone(unit.id, 'writing', 25);
    els.writingDoneBadge.textContent = '✓ Đã hoàn thành';
    els.writingDoneBadge.className = 'badge badge-success';
    els.writingFeedback.className = 'feedback-box correct';
  } else {
    els.writingFeedback.className = 'feedback-box info';
  }

  els.writingFeedback.textContent = notes.join(' ');
});

// Init
function populateVoiceSelect() {
  if (!els.voiceSelect) return;
  const voices = getEnglishVoices();
  const savedUri = getPreferredVoiceURI();
  els.voiceSelect.innerHTML = '';

  const autoOpt = document.createElement('option');
  autoOpt.value = '';
  autoOpt.textContent = voices.length ? `Tự động (${voices[0].name.replace(/Microsoft |Online \(Natural\) - /g, '').trim()})` : 'Giọng tự động (Tốt nhất)';
  els.voiceSelect.appendChild(autoOpt);

  voices.slice(0, 12).forEach((v) => {
    const opt = document.createElement('option');
    opt.value = v.voiceURI;
    opt.textContent = `${v.name.replace(/Microsoft /g, '')} (${v.lang})`;
    if (v.voiceURI === savedUri) opt.selected = true;
    els.voiceSelect.appendChild(opt);
  });
}

if (els.voiceSelect) {
  populateVoiceSelect();
  if ('speechSynthesis' in window) {
    window.speechSynthesis.addEventListener('voiceschanged', populateVoiceSelect);
  }
  els.voiceSelect.addEventListener('change', () => {
    setPreferredVoice(els.voiceSelect.value);
    showToast('✓ Đã đổi giọng đọc tiếng Anh.');
  });
}

applyTheme();
renderHeaderAndUnits();
renderActiveView();
initDictBot({ getCurrentUnit: getUnit });
