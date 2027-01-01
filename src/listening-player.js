import { getEnglishVoices, getPreferredVoiceURI, showToast } from './audio.js?v=11';

function splitTextToSentences(script) {
  const lines = String(script || '')
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const items = [];
  for (const line of lines) {
    const speakerMatch = line.match(/^([A-Za-z][A-Za-z.\s]{0,18}):\s*(.+)$/);
    const speaker = speakerMatch ? speakerMatch[1].trim() : '';
    const body = speakerMatch ? speakerMatch[2].trim() : line;

    const sents = body
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    sents.forEach((sent, i) => {
      const words = sent.split(/\s+/).filter(Boolean).length;
      items.push({
        speaker,
        text: sent,
        words: Math.max(words, 1),
        isTurnEnd: i === sents.length - 1,
      });
    });
  }
  return items;
}

export function formatTime(totalSeconds) {
  const sec = Math.max(0, Math.round(totalSeconds || 0));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function createListeningPlayer({ onStateChange }) {
  let allSentences = [];
  let segments = []; // 5 segments: arrays of sentence indices
  let activeSegment = 0; // 0 = all, 1..5 = specific part
  let activeIndices = [];
  let rate = 0.92;
  let loop = false;

  let cursor = 0; // index inside activeIndices
  let elapsedInSentence = 0;
  let sentenceStartedAt = 0;
  let isPlaying = false;
  let isPaused = false;
  let queueToken = 0;
  let tickTimer = null;

  function secondsForSentence(s) {
    const wpm = 138 * Math.max(0.5, rate);
    const pauseSec = s.isTurnEnd ? 0.35 : 0.16;
    return (s.words / wpm) * 60 + pauseSec;
  }

  function getActiveTimeline() {
    let total = 0;
    const offsets = activeIndices.map((sIdx) => {
      const start = total;
      const dur = secondsForSentence(allSentences[sIdx]);
      total += dur;
      return { start, dur, sIdx };
    });
    return { offsets, total };
  }

  function getCurrentSec() {
    const { offsets, total } = getActiveTimeline();
    if (!offsets.length) return { current: 0, total: 0 };
    const slot = offsets[Math.min(cursor, offsets.length - 1)];
    const extra = isPlaying && !isPaused ? Math.min(elapsedInSentence, slot.dur) : elapsedInSentence;
    return { current: Math.min(slot.start + extra, total), total };
  }

  function emit() {
    const { current, total } = getCurrentSec();
    onStateChange({
      currentSec: current,
      totalSec: total,
      cursor,
      count: activeIndices.length,
      segment: activeSegment,
      segmentCount: segments.length,
      rate,
      loop,
      isPlaying,
      isPaused,
    });
  }

  function clearTick() {
    if (tickTimer) {
      clearInterval(tickTimer);
      tickTimer = null;
    }
  }

  function startTick() {
    clearTick();
    sentenceStartedAt = performance.now() - elapsedInSentence * 1000;
    tickTimer = setInterval(() => {
      if (!isPlaying || isPaused) return;
      elapsedInSentence = (performance.now() - sentenceStartedAt) / 1000;
      emit();
    }, 200);
  }

  function pickVoiceForSpeaker(speaker, speakerOrder) {
    const voices = getEnglishVoices();
    if (!voices.length) return null;
    const pref = getPreferredVoiceURI();
    const primary = (pref && voices.find((v) => v.voiceURI === pref)) || voices[0];
    if (pref || !speaker || voices.length < 2) return primary;

    let idx = speakerOrder.indexOf(speaker);
    if (idx === -1) {
      speakerOrder.push(speaker);
      idx = speakerOrder.length - 1;
    }
    return idx % 2 === 0 ? primary : voices[1];
  }

  function stop(resetCursor = false) {
    queueToken += 1;
    clearTick();
    isPlaying = false;
    isPaused = false;
    elapsedInSentence = 0;
    if (resetCursor) cursor = 0;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    emit();
  }

  function speakCurrent() {
    if (!('speechSynthesis' in window)) {
      showToast('Trình duyệt không hỗ trợ phát âm.', true);
      return;
    }
    if (!activeIndices.length) return;

    const myToken = ++queueToken;
    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();

    const speakerOrder = [];
    allSentences.forEach((s) => {
      if (s.speaker && !speakerOrder.includes(s.speaker)) speakerOrder.push(s.speaker);
    });

    const playStep = () => {
      if (myToken !== queueToken) return;
      if (cursor >= activeIndices.length) {
        if (loop) {
          cursor = 0;
          elapsedInSentence = 0;
          playStep();
          return;
        }
        clearTick();
        isPlaying = false;
        isPaused = false;
        cursor = 0;
        elapsedInSentence = 0;
        emit();
        return;
      }

      const sent = allSentences[activeIndices[cursor]];
      const utterance = new SpeechSynthesisUtterance(sent.text);
      const voice = pickVoiceForSpeaker(sent.speaker, speakerOrder);
      utterance.lang = voice?.lang || 'en-US';
      utterance.rate = rate;
      utterance.pitch = 1.0;
      if (voice) utterance.voice = voice;

      elapsedInSentence = 0;
      isPlaying = true;
      isPaused = false;
      startTick();
      emit();

      utterance.onend = () => {
        if (myToken !== queueToken) return;
        cursor += 1;
        elapsedInSentence = 0;
        setTimeout(playStep, sent.isTurnEnd ? 260 : 120);
      };

      utterance.onerror = (e) => {
        if (myToken !== queueToken || e?.error === 'canceled' || e?.error === 'interrupted') return;
        clearTick();
        isPlaying = false;
        isPaused = false;
        emit();
        showToast('Không thể phát âm thanh trên trình duyệt này.', true);
      };

      window.speechSynthesis.speak(utterance);
    };

    setTimeout(playStep, 40);
  }

  function buildSegments() {
    const total = allSentences.length;
    const partCount = Math.min(5, Math.max(1, total));
    segments = [];
    for (let p = 0; p < partCount; p += 1) {
      const start = Math.floor((p * total) / partCount);
      const end = Math.floor(((p + 1) * total) / partCount);
      const idxs = [];
      for (let i = start; i < end; i += 1) idxs.push(i);
      segments.push(idxs);
    }
  }

  function updateActiveIndices() {
    if (activeSegment === 0 || !segments[activeSegment - 1]) {
      activeIndices = allSentences.map((_, i) => i);
    } else {
      activeIndices = [...segments[activeSegment - 1]];
    }
    cursor = 0;
    elapsedInSentence = 0;
  }

  return {
    load(script) {
      stop(true);
      allSentences = splitTextToSentences(script);
      buildSegments();
      activeSegment = 0;
      updateActiveIndices();
      emit();
    },
    togglePlay() {
      if (!activeIndices.length) return;
      if (isPlaying && !isPaused) {
        // Pause cleanly using cancel + keep cursor so resume works reliably on Chrome
        queueToken += 1;
        clearTick();
        isPaused = true;
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        emit();
      } else {
        speakCurrent();
      }
    },
    stop() {
      stop(true);
    },
    prev() {
      if (!activeIndices.length) return;
      cursor = Math.max(0, cursor - 1);
      elapsedInSentence = 0;
      if (isPlaying && !isPaused) speakCurrent();
      else emit();
    },
    next() {
      if (!activeIndices.length) return;
      cursor = Math.min(activeIndices.length - 1, cursor + 1);
      elapsedInSentence = 0;
      if (isPlaying && !isPaused) speakCurrent();
      else emit();
    },
    seekTo(targetSeconds) {
      const { offsets } = getActiveTimeline();
      if (!offsets.length) return;
      const clamped = Math.max(0, targetSeconds);
      let targetIdx = offsets.length - 1;
      for (let i = 0; i < offsets.length; i += 1) {
        if (clamped < offsets[i].start + offsets[i].dur) {
          targetIdx = i;
          break;
        }
      }
      cursor = targetIdx;
      elapsedInSentence = 0;
      if (isPlaying && !isPaused) speakCurrent();
      else emit();
    },
    setSegment(segNumber) {
      const wasPlaying = isPlaying && !isPaused;
      stop(true);
      activeSegment = segNumber;
      updateActiveIndices();
      if (wasPlaying) speakCurrent();
      else emit();
    },
    setRate(newRate) {
      const wasPlaying = isPlaying && !isPaused;
      rate = newRate;
      if (wasPlaying) speakCurrent();
      else emit();
    },
    toggleLoop() {
      loop = !loop;
      emit();
    },
    getSegmentInfo() {
      return segments.map((idxs, i) => {
        const dur = idxs.reduce((sum, sIdx) => sum + secondsForSentence(allSentences[sIdx]), 0);
        return { number: i + 1, count: idxs.length, durationSec: dur };
      });
    },
  };
}
