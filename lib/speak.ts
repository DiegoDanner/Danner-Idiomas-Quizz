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

// Long text (stories): speak sentence by sentence so Android/Chrome
// do not cut the utterance off, with a stop handle.
let longSession = 0;

export function speakLong(text: string, onDone?: () => void) {
  if (typeof window === 'undefined' || !window.speechSynthesis) { onDone?.(); return; }
  const session = ++longSession;
  const sentences = text.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]+["']?|[^.!?]+$/g)?.map(s => s.trim()).filter(Boolean) ?? [];
  if (!sentences.length) { onDone?.(); return; }
  window.speechSynthesis.cancel();
  let i = 0;
  const next = () => {
    if (session !== longSession) return;
    if (i >= sentences.length) { onDone?.(); return; }
    const utterance = new SpeechSynthesisUtterance(sentences[i++]);
    utterance.lang = 'en-US';
    utterance.rate = 0.92;
    const voice = pickVoice();
    if (voice) utterance.voice = voice;
    utterance.onend = next;
    utterance.onerror = next;
    window.speechSynthesis.speak(utterance);
    window.speechSynthesis.resume();
  };
  next();
}

export function stopSpeaking() {
  longSession++;
  if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
}

// Expressive story reading: vary pitch/rate by sentence type, like a
// person reading aloud — questions rise, exclamations get energy,
// dialogue gets a slightly different voice, ellipses slow down.
export function speakExpressive(text: string, onDone?: () => void) {
  if (typeof window === 'undefined' || !window.speechSynthesis) { onDone?.(); return; }
  const session = ++longSession;
  const parts = text.replace(/\s+/g, ' ').match(/[^.!?…]+[.!?…]+["”']?|[^.!?…]+$/g)?.map(s => s.trim()).filter(Boolean) ?? [];
  if (!parts.length) { onDone?.(); return; }
  window.speechSynthesis.cancel();
  let i = 0;
  const next = () => {
    if (session !== longSession) return;
    if (i >= parts.length) { onDone?.(); return; }
    const sentence = parts[i++];
    const utterance = new SpeechSynthesisUtterance(sentence.replace(/["“”]/g, ''));
    utterance.lang = 'en-US';
    const voice = pickVoice();
    if (voice) utterance.voice = voice;
    const isDialogue = /["“]/.test(sentence);
    if (sentence.includes('!')) { utterance.rate = 1.02; utterance.pitch = 1.25; }
    else if (sentence.includes('?')) { utterance.rate = 0.9; utterance.pitch = 1.2; }
    else if (sentence.includes('…') || sentence.includes('...')) { utterance.rate = 0.8; utterance.pitch = 0.9; }
    else if (isDialogue) { utterance.rate = 0.95; utterance.pitch = 1.15; }
    else { utterance.rate = 0.92; utterance.pitch = 1.0; }
    utterance.onend = () => setTimeout(next, sentence.includes('!') || sentence.includes('?') ? 450 : 300);
    utterance.onerror = next;
    window.speechSynthesis.speak(utterance);
    window.speechSynthesis.resume();
  };
  next();
}
