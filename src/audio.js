let currentAudio = null;
let toastTimer = null;
let playingCallback = null;
let speechQueueId = 0;
let preferredVoiceURI = '';

try {
  preferredVoiceURI = localStorage.getItem('tn2_preferred_voice') || '';
} catch {
  preferredVoiceURI = '';
}

export function onPlaybackChange(cb) {
  playingCallback = cb;
}

function notifyPlayback(isPlaying) {
  if (typeof playingCallback === 'function') {
    playingCallback(isPlaying);
  }
}

export function showToast(message, isError = false) {
  let toast = document.getElementById('audio-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'audio-toast';
    toast.className = 'audio-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.toggle('error', isError);
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('visible');
  }, 2600);
}

export function stopSpeaking() {
  speechQueueId += 1;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.src = '';
    currentAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  notifyPlayback(false);
}

function scoreEnglishVoice(v) {
  const name = (v.name || '').toLowerCase();
  const lang = (v.lang || '').toLowerCase();
  if (!lang.startsWith('en')) return -1;

  let score = 0;
  // Prefer natural / neural online voices (Edge / Chrome / Safari)
  if (name.includes('natural')) score += 100;
  if (name.includes('neural')) score += 90;
  if (name.includes('online')) score += 40;
  if (name.includes('google us english')) score += 80;
  if (name.includes('google uk english')) score += 75;
  if (name.includes('google')) score += 60;
  if (name.includes('enhanced') || name.includes('premium')) score += 65;
  if (name.includes('samantha') || name.includes('ava') || name.includes('daniel') || name.includes('karen')) score += 45;
  if (name.includes('aria') || name.includes('jenny') || name.includes('guy') || name.includes('sonia')) score += 35;

  // Prefer clear US/GB accents
  if (lang === 'en-us') score += 20;
  else if (lang === 'en-gb') score += 16;
  else if (lang === 'en-au' || lang === 'en-ca') score += 10;

  // Demote old robotic Windows desktop SAPI voices when better options exist
  if (name.includes('desktop') || name.includes('david') || name.includes('zira') || name.includes('mark')) {
    score -= 20;
  }
  return score;
}

export function getEnglishVoices() {
  if (!('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices() || [];
  return all
    .filter((v) => (v.lang || '').toLowerCase().startsWith('en'))
    .sort((a, b) => scoreEnglishVoice(b) - scoreEnglishVoice(a));
}

export function setPreferredVoice(uri) {
  preferredVoiceURI = uri || '';
  try {
    if (preferredVoiceURI) localStorage.setItem('tn2_preferred_voice', preferredVoiceURI);
    else localStorage.removeItem('tn2_preferred_voice');
  } catch {
    // Ignore storage errors
  }
}

export function getPreferredVoiceURI() {
  return preferredVoiceURI;
}

function getSelectedVoice(voices) {
  if (!voices.length) return null;
  if (preferredVoiceURI) {
    const found = voices.find((v) => v.voiceURI === preferredVoiceURI);
    if (found) return found;
  }
  return voices[0];
}

function splitDialogueSegments(text, maxLen = 190) {
  const lines = text
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const segments = [];
  for (const line of lines) {
    const speakerMatch = line.match(/^([A-Za-z][A-Za-z.\s]{0,18}):\s*(.+)$/);
    const speaker = speakerMatch ? speakerMatch[1].trim() : '';
    const content = speakerMatch ? speakerMatch[2].trim() : line;

    const sentences = content
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    let buf = '';
    for (const s of sentences) {
      if ((buf + ' ' + s).trim().length <= maxLen) {
        buf = (buf + ' ' + s).trim();
      } else {
        if (buf) segments.push({ speaker, text: buf, pauseMs: 130 });
        buf = s;
      }
    }
    if (buf) segments.push({ speaker, text: buf, pauseMs: 260 });
  }
  return segments.length ? segments : [{ speaker: '', text, pauseMs: 0 }];
}

function waitForVoices(timeoutMs = 700) {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) {
      resolve([]);
      return;
    }
    const existing = getEnglishVoices();
    if (existing.length > 0) {
      resolve(existing);
      return;
    }
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      window.speechSynthesis.removeEventListener('voiceschanged', done);
      resolve(getEnglishVoices());
    };
    window.speechSynthesis.addEventListener('voiceschanged', done);
    setTimeout(done, timeoutMs);
  });
}

async function speakWithWebSpeech(text, rate = 1.0) {
  if (!('speechSynthesis' in window) || !text) {
    showToast('Trình duyệt không hỗ trợ phát âm.', true);
    notifyPlayback(false);
    return;
  }

  const voices = await waitForVoices();
  const primaryVoice = getSelectedVoice(voices);
  const secondaryVoice =
    !preferredVoiceURI && voices.length >= 2 && scoreEnglishVoice(voices[1]) >= 40 ? voices[1] : primaryVoice;

  window.speechSynthesis.cancel();
  window.speechSynthesis.resume();

  const myQueueId = ++speechQueueId;
  const segments = text.length > 190 || text.includes('\n') ? splitDialogueSegments(text, 190) : [{ speaker: '', text, pauseMs: 0 }];

  // Map distinct speakers to alternating natural voices so dialogues are easier to follow
  const speakerOrder = [];
  const voiceForSpeaker = (spk) => {
    if (!spk) return primaryVoice;
    let idx = speakerOrder.indexOf(spk);
    if (idx === -1) {
      speakerOrder.push(spk);
      idx = speakerOrder.length - 1;
    }
    return idx % 2 === 0 ? primaryVoice : secondaryVoice;
  };

  let idx = 0;
  notifyPlayback(true);

  const speakNext = () => {
    if (myQueueId !== speechQueueId) return;
    if (idx >= segments.length) {
      notifyPlayback(false);
      return;
    }
    const seg = segments[idx++];
    const utterance = new SpeechSynthesisUtterance(seg.text);
    const chosenVoice = voiceForSpeaker(seg.speaker);
    utterance.lang = chosenVoice?.lang || 'en-US';
    utterance.rate = rate;
    utterance.pitch = 1.0;
    if (chosenVoice) utterance.voice = chosenVoice;

    utterance.onend = () => {
      if (myQueueId !== speechQueueId) return;
      setTimeout(speakNext, seg.pauseMs || 120);
    };
    utterance.onerror = (e) => {
      if (myQueueId !== speechQueueId || e?.error === 'canceled' || e?.error === 'interrupted') return;
      notifyPlayback(false);
      showToast('Không thể phát âm thanh trên trình duyệt này.', true);
    };
    window.speechSynthesis.speak(utterance);
  };

  setTimeout(speakNext, 40);
}

export async function speakEnglish(text, rate = 1.0, label = '') {
  const cleanText = String(text || '').trim();
  if (!cleanText) return;

  stopSpeaking();

  const shortPreview = label || (cleanText.length > 42 ? `${cleanText.slice(0, 42)}…` : cleanText);

  const isLocalServer =
    window.location.protocol.startsWith('http') &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  // If the user explicitly picked a browser voice, honor it instead of local SAPI
  if (isLocalServer && !preferredVoiceURI) {
    try {
      const url = `/api/tts?text=${encodeURIComponent(cleanText)}&rate=${encodeURIComponent(rate)}`;
      const audio = new Audio(url);
      currentAudio = audio;
      audio.addEventListener('ended', () => {
        if (currentAudio === audio) {
          currentAudio = null;
          notifyPlayback(false);
        }
      });
      audio.addEventListener('error', () => {
        if (currentAudio === audio) {
          currentAudio = null;
          notifyPlayback(false);
        }
      });
      showToast(`🔊 Đang đọc: ${shortPreview}`);
      notifyPlayback(true);
      await audio.play();
      return;
    } catch {
      currentAudio = null;
      notifyPlayback(false);
    }
  }

  showToast(`🔊 Đang đọc: ${shortPreview}`);
  speakWithWebSpeech(cleanText, rate);
}

export function createVoiceRecorder({ onStateChange, onRecordingReady, onError }) {
  let mediaRecorder = null;
  let stream = null;
  let chunks = [];
  let timerId = null;
  let seconds = 0;

  function clearTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  return {
    async start() {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        onError('Trình duyệt hiện tại chưa hỗ trợ thu âm micro.');
        return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = [];
        seconds = 0;
        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) chunks.push(e.data);
        };
        mediaRecorder.onstop = () => {
          clearTimer();
          if (stream) {
            stream.getTracks().forEach((t) => t.stop());
            stream = null;
          }
          const blob = new Blob(chunks, { type: mediaRecorder.mimeType || 'audio/webm' });
          const url = URL.createObjectURL(blob);
          onRecordingReady(url, seconds);
          onStateChange(false, seconds);
        };
        mediaRecorder.start();
        onStateChange(true, 0);
        timerId = setInterval(() => {
          seconds += 1;
          onStateChange(true, seconds);
        }, 1000);
      } catch {
        onError('Chưa cấp quyền micro hoặc không tìm thấy micro trên máy.');
      }
    },
    stop() {
      if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
      }
    },
    isRecording() {
      return Boolean(mediaRecorder && mediaRecorder.state === 'recording');
    },
  };
}
