// Cross-device synchronized Mandarin Chinese Audio Engine (PC & iPhone X)
// - Pinyin syllables (tone 1..4): plays native studio-recorded MP3s from jsDelivr CDN
// - Hanzi words & sentences / fallback: plays Cloud Mandarin TTS via /api/tts (voice: 'zh-CN')
// - Uses a single persistent <audio> element with synchronous iOS Safari unlock

const PINYIN_CDN_BASE =
  'https://cdn.jsdelivr.net/gh/davinfifield/mp3-chinese-pinyin-sound@master/mp3';

const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

let zhAudio: HTMLAudioElement | null = null;
let activeZhSessionId = 0;

const ttsBlobCache = new Map<string, string>();
const MAX_ZH_CACHE = 80;

function getZhAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
  if (!zhAudio) {
    zhAudio = new Audio();
    zhAudio.preload = 'auto';
    zhAudio.setAttribute('playsinline', 'true');
  }
  return zhAudio;
}

function primeZhAudioForIos(): void {
  const audio = getZhAudio();
  if (!audio) return;
  audio.onended = null;
  audio.onerror = null;
  try {
    audio.pause();
    audio.src = SILENT_WAV_DATA_URI;
    const p = audio.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch {
    // Ignore
  }
}

export function stopMandarinAudio(): void {
  activeZhSessionId += 1;
  if (zhAudio) {
    zhAudio.onended = null;
    zhAudio.onerror = null;
    try {
      zhAudio.pause();
      zhAudio.currentTime = 0;
    } catch {
      // Ignore
    }
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Convert standard Pinyin syllable into the exact filename slug used by `mp3-chinese-pinyin-sound`:
 * - `lü` -> `luu`, `nü` -> `nuu`, `lüe` -> `luue`, `nüe` -> `nuue`
 */
export function toPinyinAudioSlug(syllable: string): string {
  return syllable
    .trim()
    .toLowerCase()
    .replace(/ü/g, 'uu')
    .replace(/v/g, 'uu');
}

export function getPinyinMp3Url(syllable: string, tone: 1 | 2 | 3 | 4): string {
  const slug = toPinyinAudioSlug(syllable);
  return `${PINYIN_CDN_BASE}/${encodeURIComponent(`${slug}${tone}`)}.mp3`;
}

function base64ToBlobUrl(b64: string, contentType: string): string {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const blob = new Blob([bytes], { type: contentType || 'audio/mpeg' });
  return URL.createObjectURL(blob);
}

async function fetchMandarinTtsUrl(hanziText: string): Promise<string> {
  const key = hanziText.trim();
  const cached = ttsBlobCache.get(key);
  if (cached) return cached;

  const res = await fetch('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: key, voice: 'zh-CN' }),
  });
  if (!res.ok) throw new Error(`Mandarin TTS HTTP ${res.status}`);
  const data = await res.json();
  if (!data?.audioBase64) throw new Error('Empty Mandarin audio');

  const blobUrl = base64ToBlobUrl(data.audioBase64, data.contentType || 'audio/mpeg');
  ttsBlobCache.set(key, blobUrl);
  while (ttsBlobCache.size > MAX_ZH_CACHE) {
    const oldest = ttsBlobCache.keys().next().value;
    if (!oldest) break;
    const oldUrl = ttsBlobCache.get(oldest);
    ttsBlobCache.delete(oldest);
    if (oldUrl) URL.revokeObjectURL(oldUrl);
  }
  return blobUrl;
}

function applyAudioRate(audio: HTMLAudioElement, rate: number): void {
  const anyAudio = audio as HTMLAudioElement & {
    preservesPitch?: boolean;
    mozPreservesPitch?: boolean;
    webkitPreservesPitch?: boolean;
  };
  anyAudio.preservesPitch = true;
  anyAudio.mozPreservesPitch = true;
  anyAudio.webkitPreservesPitch = true;
  audio.playbackRate = Math.max(0.5, Math.min(1.5, rate));
}

function fallbackLocalMandarin(text: string, rate: number, onEnd?: () => void): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'zh-CN';
  utter.rate = rate;
  const voices = window.speechSynthesis.getVoices();
  const zhVoice =
    voices.find((v) => v.lang.toLowerCase() === 'zh-cn') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
  if (zhVoice) utter.voice = zhVoice;
  utter.onend = () => onEnd?.();
  utter.onerror = () => onEnd?.();
  window.speechSynthesis.speak(utter);
}

function playUrlOnSharedAudio(
  url: string,
  rate: number,
  sessionId: number
): Promise<boolean> {
  return new Promise((resolve) => {
    const audio = getZhAudio();
    if (!audio || sessionId !== activeZhSessionId) {
      resolve(false);
      return;
    }

    audio.onended = () => resolve(true);
    audio.onerror = () => resolve(false);
    audio.src = url;
    applyAudioRate(audio, rate);

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => resolve(false));
    }
  });
}

/**
 * Play a single Mandarin Pinyin syllable + tone (1..4) using authentic studio MP3 recordings,
 * with automatic fallback to Cloud zh-CN TTS (using fallbackHanzi if provided).
 */
export function playPinyinSyllable(
  syllable: string,
  tone: 1 | 2 | 3 | 4,
  options?: {
    rate?: number;
    fallbackHanzi?: string;
    onStart?: () => void;
    onEnd?: () => void;
  }
): void {
  stopMandarinAudio();
  const sessionId = activeZhSessionId;
  const rate = options?.rate ?? 1.0;

  // Directly play CDN MP3 inside user gesture for instant iOS Safari response
  const mp3Url = getPinyinMp3Url(syllable, tone);
  options?.onStart?.();

  void (async () => {
    const ok = await playUrlOnSharedAudio(mp3Url, rate, sessionId);
    if (sessionId !== activeZhSessionId) return;
    if (ok) {
      options?.onEnd?.();
      return;
    }
    // Fallback to Cloud zh-CN TTS if this rare tone isn't in the studio MP3 set
    const fallbackText = options?.fallbackHanzi || syllable;
    try {
      const ttsUrl = await fetchMandarinTtsUrl(fallbackText);
      if (sessionId !== activeZhSessionId) return;
      const ttsOk = await playUrlOnSharedAudio(ttsUrl, rate, sessionId);
      if (sessionId !== activeZhSessionId) return;
      if (ttsOk) {
        options?.onEnd?.();
        return;
      }
    } catch {
      // Fall through to local speech
    }
    if (sessionId !== activeZhSessionId) return;
    fallbackLocalMandarin(fallbackText, rate, options?.onEnd);
  })();
}

/**
 * Play all 4 tones (1 -> 2 -> 3 -> 4) sequentially for a Pinyin syllable,
 * highlighting each tone in real time!
 */
export function playPinyinFourTones(
  syllable: string,
  options?: {
    rate?: number;
    onToneStart?: (tone: 1 | 2 | 3 | 4) => void;
    onComplete?: () => void;
  }
): void {
  stopMandarinAudio();
  const sessionId = activeZhSessionId;
  const rate = options?.rate ?? 1.0;
  primeZhAudioForIos();

  const tones: Array<1 | 2 | 3 | 4> = [1, 2, 3, 4];

  void (async () => {
    for (const t of tones) {
      if (sessionId !== activeZhSessionId) return;
      options?.onToneStart?.(t);
      await playUrlOnSharedAudio(getPinyinMp3Url(syllable, t), rate, sessionId);
      if (sessionId !== activeZhSessionId) return;
      await new Promise((r) => window.setTimeout(r, 220));
    }
    if (sessionId === activeZhSessionId) {
      options?.onComplete?.();
    }
  })();
}

/**
 * Speak any Mandarin Hanzi word or sentence via synchronized Cloud zh-CN TTS (/api/tts),
 * with local zh-CN fallback when offline.
 */
export function speakMandarinHanzi(
  hanzi: string,
  options?: {
    rate?: number;
    onStart?: () => void;
    onEnd?: () => void;
  }
): void {
  const clean = hanzi.trim();
  if (!clean) {
    options?.onEnd?.();
    return;
  }
  stopMandarinAudio();
  const sessionId = activeZhSessionId;
  const rate = options?.rate ?? 0.95;

  const cachedUrl = ttsBlobCache.get(clean);
  if (!cachedUrl) {
    primeZhAudioForIos();
  }
  options?.onStart?.();

  void (async () => {
    try {
      const url = cachedUrl || (await fetchMandarinTtsUrl(clean));
      if (sessionId !== activeZhSessionId) return;
      const ok = await playUrlOnSharedAudio(url, rate, sessionId);
      if (sessionId !== activeZhSessionId) return;
      if (ok) {
        options?.onEnd?.();
        return;
      }
    } catch {
      // Fallback below
    }
    if (sessionId !== activeZhSessionId) return;
    fallbackLocalMandarin(clean, rate, options?.onEnd);
  })();
}
