// Instant text-to-speech using the device voice.
// The previous implementation called the Gemini TTS API on every tap,
// which was slow and often failed silently (quota / key / network).
let cachedVoice: SpeechSynthesisVoice | null = null;

function pickVoice(): SpeechSynthesisVoice | null {
  if (cachedVoice) return cachedVoice;
  const voices = window.speechSynthesis.getVoices();
  cachedVoice =
    voices.find(v => v.lang === 'en-US' && /google/i.test(v.name)) ||
    voices.find(v => v.lang === 'en-US') ||
    voices.find(v => v.lang.startsWith('en')) ||
    null;
  return cachedVoice;
}

export function speak(text: string, onDone?: () => void) {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    onDone?.();
    return;
  }
  const clean = text.replace(/\.\.\./g, ' ').replace(/\s+/g, ' ').trim();
  if (!clean) { onDone?.(); return; }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(clean);
  utterance.lang = 'en-US';
  utterance.rate = 0.95;
  const voice = pickVoice();
  if (voice) utterance.voice = voice;
  utterance.onend = () => onDone?.();
  utterance.onerror = () => onDone?.();
  window.speechSynthesis.speak(utterance);
  // Chrome/Android sometimes leaves synthesis paused after cancel().
  window.speechSynthesis.resume();
}
