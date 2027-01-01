let currentAudio = null;
let toastTimer = null;
let playingCallback = null;
let speechQueueId = 0;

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

function splitIntoChunks(text, maxLen = 190) {
  const sentences = text
    .replace(/\n+/g, ' ')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const chunks = [];
  let buf = '';
  for (const s of sentences) {
    if ((buf + ' ' + s).trim().length <= maxLen) {
      buf = (buf + ' ' + s).trim();
    } else {
      if (buf) chunks.push(buf);
      buf = s;
    }
  }
  if (buf) chunks.push(buf);
  return chunks.length ? chunks : [text];
}

function speakWithWebSpeech(text, rate = 1.0) {
  if (!('speechSynthesis' in window) || !text) {
    showToast('Trình duyệt không hỗ trợ phát âm.', true);
    notifyPlayback(false);
    return;
  }
  window.speechSynthesis.cancel();
  window.speechSynthesis.resume();

  const myQueueId = ++speechQueueId;
  const chunks = text.length > 190 ? splitIntoChunks(text, 190) : [text];
  const voices = window.speechSynthesis.getVoices();
  const enVoice =
    voices.find((v) => v.lang.toLowerCase().startsWith('en-us')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en'));

  let idx = 0;
  notifyPlayback(true);

  const speakNext = () => {
    if (myQueueId !== speechQueueId) return;
    if (idx >= chunks.length) {
      notifyPlayback(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(chunks[idx++]);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    if (enVoice) utterance.voice = enVoice;
    utterance.onend = () => {
      if (myQueueId !== speechQueueId) return;
      setTimeout(speakNext, 120);
    };
    utterance.onerror = () => {
      if (myQueueId !== speechQueueId) return;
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

  if (isLocalServer) {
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
