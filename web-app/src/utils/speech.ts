import type { Accent } from '../types';

export type CloudVoiceLang = 'en-GB' | 'en-US' | 'en-AU' | 'en-CA';

export type TtsVoiceProfileId =
  | 'cloud:auto'
  | 'cloud:en-GB'
  | 'cloud:en-US'
  | 'cloud:en-AU'
  | 'cloud:en-CA'
  | 'device:auto';

export interface TtsVoiceProfile {
  id: TtsVoiceProfileId;
  label: string;
  shortLabel: string;
  description: string;
  badge: string;
  isCloud: boolean;
  sampleText: string;
}

export const TTS_VOICE_PROFILES: TtsVoiceProfile[] = [
  {
    id: 'cloud:auto',
    label: 'Cloud Chuẩn (Theo UK/US)',
    shortLabel: 'Cloud UK/US',
    description: 'Đồng bộ 100% PC & iPhone — tự đổi giọng Anh-Anh / Anh-Mỹ theo nút UK/US',
    badge: 'Đồng bộ',
    isCloud: true,
    sampleText: 'Welcome to Vocabulary Studio. Your voice is now synced across every device.',
  },
  {
    id: 'cloud:en-GB',
    label: 'Cloud Anh – Anh (UK)',
    shortLabel: 'Cloud UK',
    description: 'Giọng British English chuẩn IELTS, rõ ràng và êm tai trên mọi thiết bị',
    badge: 'UK',
    isCloud: true,
    sampleText: 'Good evening. This is the British English studio voice for IELTS listening.',
  },
  {
    id: 'cloud:en-US',
    label: 'Cloud Anh – Mỹ (US)',
    shortLabel: 'Cloud US',
    description: 'Giọng American English tự nhiên, chuẩn phát âm Mỹ trên mọi thiết bị',
    badge: 'US',
    isCloud: true,
    sampleText: 'Hello there. This is the American English studio voice for daily practice.',
  },
  {
    id: 'cloud:en-AU',
    label: 'Cloud Anh – Úc (AU)',
    shortLabel: 'Cloud AU',
    description: 'Giọng Australian English — rất hữu ích để luyện IELTS Listening đa giọng',
    badge: 'AU',
    isCloud: true,
    sampleText: 'G’day! Practising with an Australian accent builds real listening confidence.',
  },
  {
    id: 'cloud:en-CA',
    label: 'Cloud Anh – Canada (CA)',
    shortLabel: 'Cloud CA',
    description: 'Giọng Canadian English nhẹ nhàng, rõ chữ và đồng bộ trên mọi thiết bị',
    badge: 'CA',
    isCloud: true,
    sampleText: 'Learning a few meaningful phrases every day helps you speak more naturally.',
  },
  {
    id: 'device:auto',
    label: 'Giọng của thiết bị (Offline)',
    shortLabel: 'Thiết bị',
    description: 'Dùng giọng có sẵn trên máy (tự lọc bỏ giọng robot trên iOS, dùng khi mất mạng)',
    badge: 'Offline',
    isCloud: false,
    sampleText: 'This is the local voice installed on your current browser and device.',
  },
];

export interface SpeakOptions {
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
  /** Fires as each word is spoken (0-based non-whitespace word index in the original text). */
  onWordChange?: (wordIndex: number) => void;
  /** Optional one-shot voice override (used for live voice preview). */
  voiceOverride?: TtsVoiceProfileId;
}

export interface SpeechQueueItem {
  key: string;
  text: string;
}

export interface SpeechQueueCallbacks {
  onItemStart?: (key: string) => void;
  onWordChange?: (key: string, wordIndex: number) => void;
  onComplete?: () => void;
  onError?: () => void;
}

interface WordSpan {
  index: number;
  start: number;
  end: number;
  length: number;
  word: string;
}

interface CloudChunkTiming {
  startMs: number;
  endMs: number;
  startWord: number;
  endWord: number;
}

interface CachedCloudAudio {
  blobUrl: string;
  durationMs: number;
  chunks: CloudChunkTiming[];
}

const VOICE_PROFILE_STORAGE_KEY = 'vocabStudio:ttsVoiceProfile:v1';
const MAX_AUDIO_CACHE_ENTRIES = 80;

// Tiny 44-byte silent PCM WAV to unlock HTML5 Audio on iOS Safari synchronously inside a user tap
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

// Novelty / robotic macOS & iOS voices to blacklist in local SpeechSynthesis fallback
const BAD_LOCAL_VOICE_RE =
  /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|eddy|flo|fred|good news|grandma|grandpa|jester|junior|kathy|organ|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox)\b/i;

const voiceListeners = new Set<() => void>();
let currentVoiceProfile: TtsVoiceProfileId = loadStoredVoiceProfile();

function loadStoredVoiceProfile(): TtsVoiceProfileId {
  if (typeof window === 'undefined') return 'cloud:auto';
  try {
    const raw = localStorage.getItem(VOICE_PROFILE_STORAGE_KEY) as TtsVoiceProfileId | null;
    if (raw && TTS_VOICE_PROFILES.some((p) => p.id === raw)) {
      return raw;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'cloud:auto';
}

export function getVoiceProfile(): TtsVoiceProfileId {
  return currentVoiceProfile;
}

export function setVoiceProfile(profileId: TtsVoiceProfileId): void {
  if (!TTS_VOICE_PROFILES.some((p) => p.id === profileId)) return;
  currentVoiceProfile = profileId;
  try {
    localStorage.setItem(VOICE_PROFILE_STORAGE_KEY, profileId);
  } catch {
    // Ignore storage quota errors
  }
  for (const listener of voiceListeners) {
    listener();
  }
}

export function subscribeVoiceProfile(listener: () => void): () => void {
  voiceListeners.add(listener);
  return () => {
    voiceListeners.delete(listener);
  };
}

let activeSessionId = 0;
let activeFallbackTimer: number | null = null;
let activeRafId: number | null = null;
let activeFetchAbort: AbortController | null = null;
let sharedAudio: HTMLAudioElement | null = null;

const audioCache = new Map<string, CachedCloudAudio>();
const inflightRequests = new Map<string, Promise<CachedCloudAudio>>();

function getSharedAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = 'auto';
    // iOS Safari inline playback hint
    sharedAudio.setAttribute('playsinline', 'true');
  }
  return sharedAudio;
}

function primeAudioForIos(): void {
  const audio = getSharedAudio();
  if (!audio) return;
  // Clear old handlers before priming so silent audio never triggers stale callbacks
  audio.onplay = null;
  audio.onended = null;
  audio.onerror = null;
  try {
    audio.pause();
    audio.src = SILENT_WAV_DATA_URI;
    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        // Ignore silent prime rejection
      });
    }
  } catch {
    // Ignore
  }
}

function clearFallbackTimer(): void {
  if (activeFallbackTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(activeFallbackTimer);
    activeFallbackTimer = null;
  }
}

function clearRaf(): void {
  if (activeRafId !== null && typeof window !== 'undefined') {
    window.cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }
}

function stopAudioElement(): void {
  clearRaf();
  if (activeFetchAbort) {
    activeFetchAbort.abort();
    activeFetchAbort = null;
  }
  if (sharedAudio) {
    sharedAudio.onplay = null;
    sharedAudio.onended = null;
    sharedAudio.onerror = null;
    try {
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
    } catch {
      // Ignore
    }
  }
}

function buildWordSpans(text: string): WordSpan[] {
  const spans: WordSpan[] = [];
  const re = /\S+/g;
  let match: RegExpExecArray | null;
  let idx = 0;
  while ((match = re.exec(text)) !== null) {
    spans.push({
      index: idx++,
      start: match.index,
      end: match.index + match[0].length,
      length: match[0].length,
      word: match[0],
    });
  }
  return spans;
}

function findWordIndexAtChar(spans: WordSpan[], charIndex: number): number {
  if (spans.length === 0) return -1;
  for (let i = 0; i < spans.length; i++) {
    if (charIndex < spans[i].end) return spans[i].index;
  }
  return spans[spans.length - 1].index;
}

function cleanTextForSpeech(text: string): string {
  return text.replace(/\/[^/]+\//g, (m) => ' '.repeat(m.length));
}

function resolveCloudVoice(accent: Accent, override?: TtsVoiceProfileId): CloudVoiceLang | null {
  const profile = override || currentVoiceProfile;
  if (profile === 'device:auto') return null;
  if (profile === 'cloud:auto') return accent === 'en-US' ? 'en-US' : 'en-GB';
  return profile.replace('cloud:', '') as CloudVoiceLang;
}

function base64ToBlobUrl(b64: string, contentType: string): string {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: contentType || 'audio/mpeg' });
  return URL.createObjectURL(blob);
}

function putAudioCache(key: string, entry: CachedCloudAudio): void {
  if (audioCache.has(key)) {
    audioCache.delete(key);
  }
  audioCache.set(key, entry);
  while (audioCache.size > MAX_AUDIO_CACHE_ENTRIES) {
    const oldestKey = audioCache.keys().next().value;
    if (!oldestKey) break;
    const evicted = audioCache.get(oldestKey);
    audioCache.delete(oldestKey);
    if (evicted?.blobUrl) {
      URL.revokeObjectURL(evicted.blobUrl);
    }
  }
}

async function fetchCloudAudio(
  cleanText: string,
  cloudVoice: CloudVoiceLang,
  signal?: AbortSignal
): Promise<CachedCloudAudio> {
  const normalized = cleanText.replace(/\s+/g, ' ').trim();
  const cacheKey = `${cloudVoice}::${normalized}`;
  const cached = audioCache.get(cacheKey);
  if (cached) {
    // Refresh LRU position
    audioCache.delete(cacheKey);
    audioCache.set(cacheKey, cached);
    return cached;
  }

  const existing = inflightRequests.get(cacheKey);
  if (existing) {
    return existing;
  }

  const promise = (async () => {
    const res = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: normalized, voice: cloudVoice }),
      signal,
    });
    if (!res.ok) {
      throw new Error(`Cloud TTS HTTP ${res.status}`);
    }
    const data = await res.json();
    if (!data?.audioBase64) {
      throw new Error('Empty Cloud TTS audio payload');
    }
    const entry: CachedCloudAudio = {
      blobUrl: base64ToBlobUrl(data.audioBase64, data.contentType || 'audio/mpeg'),
      durationMs: typeof data.durationMs === 'number' ? data.durationMs : 1000,
      chunks: Array.isArray(data.chunks) ? data.chunks : [],
    };
    putAudioCache(cacheKey, entry);
    return entry;
  })();

  inflightRequests.set(cacheKey, promise);
  try {
    return await promise;
  } finally {
    inflightRequests.delete(cacheKey);
  }
}

function prefetchCloudAudio(text: string, accent: Accent, voiceOverride?: TtsVoiceProfileId): void {
  const cloudVoice = resolveCloudVoice(accent, voiceOverride);
  if (!cloudVoice) return;
  const clean = cleanTextForSpeech(text).replace(/\s+/g, ' ').trim();
  if (!clean || clean.length > 3000) return;
  const cacheKey = `${cloudVoice}::${clean}`;
  if (audioCache.has(cacheKey) || inflightRequests.has(cacheKey)) return;
  fetchCloudAudio(clean, cloudVoice).catch(() => {
    // Silent best-effort prefetch
  });
}

function computeWordWeights(spans: WordSpan[], startWord: number, endWord: number): number[] {
  const weights: number[] = [];
  for (let i = startWord; i <= endWord && i < spans.length; i++) {
    const w = spans[i].word;
    const alphaLen = w.replace(/[^a-zA-Z0-9]/g, '').length;
    let weight = Math.max(2, alphaLen) + 1.6;
    if (/[.!?]["'”’)\]]*$/.test(w)) weight += 4.2;
    else if (/[,;:—–]["'”’)\]]*$/.test(w)) weight += 2.2;
    weights.push(weight);
  }
  return weights;
}

function resolveWordIndexAtTime(
  timeMs: number,
  spans: WordSpan[],
  chunks: CloudChunkTiming[],
  totalDurationMs: number
): number {
  if (spans.length === 0) return -1;

  let activeChunk: CloudChunkTiming | undefined;
  if (chunks.length > 0) {
    activeChunk = chunks.find((c) => timeMs >= c.startMs && timeMs < c.endMs);
    if (!activeChunk) {
      activeChunk = timeMs < chunks[0].startMs ? chunks[0] : chunks[chunks.length - 1];
    }
  } else {
    activeChunk = {
      startMs: 0,
      endMs: Math.max(150, totalDurationMs),
      startWord: 0,
      endWord: spans.length - 1,
    };
  }

  const startWord = Math.max(0, Math.min(spans.length - 1, activeChunk.startWord));
  const endWord = Math.max(startWord, Math.min(spans.length - 1, activeChunk.endWord));
  if (startWord === endWord) return startWord;

  const chunkDur = Math.max(80, activeChunk.endMs - activeChunk.startMs);
  // Small lead-in/tail-out padding inside each spoken chunk so highlights match vocal onset
  const leadMs = Math.min(110, chunkDur * 0.04);
  const tailMs = Math.min(180, chunkDur * 0.06);
  const effectiveDur = Math.max(60, chunkDur - leadMs - tailMs);
  const progress = Math.max(0, Math.min(0.9999, (timeMs - activeChunk.startMs - leadMs) / effectiveDur));

  const weights = computeWordWeights(spans, startWord, endWord);
  const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;
  let target = progress * totalWeight;

  for (let i = 0; i < weights.length; i++) {
    target -= weights[i];
    if (target <= 0) {
      return startWord + i;
    }
  }
  return endWord;
}

/**
 * Smart local voice picker (used when user selects Offline mode or if Cloud TTS is unreachable).
 * Scores high-quality natural/Siri/Enhanced voices first and filters out iOS novelty/robotic voices.
 */
function pickBestLocalVoice(accent: Accent): SpeechSynthesisVoice | undefined {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return undefined;

  const targetLang = accent.toLowerCase();
  const langPrefix = targetLang.slice(0, 2);

  const candidates = voices.filter((v) => {
    const lang = v.lang.toLowerCase().replace('_', '-');
    if (!lang.startsWith(langPrefix)) return false;
    if (BAD_LOCAL_VOICE_RE.test(v.name)) return false;
    return true;
  });

  const pool = candidates.length > 0 ? candidates : voices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
  if (!pool.length) return undefined;

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    const lang = v.lang.toLowerCase().replace('_', '-');
    let score = 0;
    if (lang === targetLang) score += 60;
    else if (lang.startsWith(langPrefix)) score += 20;

    if (name.includes('premium')) score += 120;
    if (name.includes('enhanced')) score += 105;
    if (name.includes('natural') || name.includes('neural')) score += 100;
    if (name.includes('siri')) score += 95;
    if (name.includes('google')) score += 90;
    if (/\b(libby|sonia|ryan|aria|jenny|andrew|guy|serena|daniel|martha|samantha|ava|allison|karen|moira)\b/i.test(name)) {
      score += 45;
    }
    if (name.includes('compact')) score -= 35;
    if (!v.localService) score += 10;
    return score;
  };

  return [...pool].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
}

export function stopSpeaking(): void {
  activeSessionId += 1;
  clearFallbackTimer();
  stopAudioElement();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Local Web Speech API fallback (upgraded with smart voice scoring & word-by-word highlight).
 */
function speakLocalInternal(
  clean: string,
  spans: WordSpan[],
  accent: Accent,
  rate: number,
  sessionId: number,
  options?: SpeakOptions
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onError?.();
    return;
  }

  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = accent;
  utter.rate = rate;

  const voice = pickBestLocalVoice(accent);
  if (voice) utter.voice = voice;

  let nativeBoundarySeen = false;
  let lastReportedIdx = -1;

  const reportWord = (idx: number) => {
    if (sessionId !== activeSessionId) return;
    if (idx >= 0 && idx < spans.length && idx !== lastReportedIdx) {
      lastReportedIdx = idx;
      options?.onWordChange?.(idx);
    }
  };

  const scheduleFallbackWord = (wordIdx: number) => {
    clearFallbackTimer();
    if (sessionId !== activeSessionId || nativeBoundarySeen || wordIdx >= spans.length) return;
    reportWord(wordIdx);
    const wordLen = spans[wordIdx]?.length || 5;
    const baseMs = Math.max(150, Math.min(620, (130 + wordLen * 36) / Math.max(0.5, rate)));
    activeFallbackTimer = window.setTimeout(() => {
      scheduleFallbackWord(wordIdx + 1);
    }, baseMs);
  };

  utter.onstart = () => {
    if (sessionId !== activeSessionId) return;
    options?.onStart?.();
    if (spans.length > 0) {
      reportWord(0);
      clearFallbackTimer();
      activeFallbackTimer = window.setTimeout(() => {
        if (!nativeBoundarySeen && sessionId === activeSessionId) {
          scheduleFallbackWord(1);
        }
      }, 420);
    }
  };

  utter.onboundary = (event: SpeechSynthesisEvent) => {
    if (sessionId !== activeSessionId) return;
    if (event.name && event.name !== 'word') return;
    nativeBoundarySeen = true;
    clearFallbackTimer();
    const idx = findWordIndexAtChar(spans, event.charIndex);
    reportWord(idx);
  };

  utter.onend = () => {
    clearFallbackTimer();
    if (sessionId !== activeSessionId) return;
    options?.onEnd?.();
  };

  utter.onerror = () => {
    clearFallbackTimer();
    if (sessionId !== activeSessionId) return;
    options?.onError?.();
  };

  window.speechSynthesis.speak(utter);
}

/**
 * Primary synchronized Cloud TTS player (identical audio on PC & iPhone X) with seamless fallback.
 */
async function speakSingleInternal(
  text: string,
  accent: Accent,
  rate: number,
  sessionId: number,
  options?: SpeakOptions
): Promise<void> {
  const clean = cleanTextForSpeech(text);
  if (!clean.trim()) {
    options?.onEnd?.();
    return;
  }

  const spans = buildWordSpans(clean);
  const cloudVoice = resolveCloudVoice(accent, options?.voiceOverride);
  const audio = cloudVoice ? getSharedAudio() : null;

  if (!cloudVoice || !audio) {
    speakLocalInternal(clean, spans, accent, rate, sessionId, options);
    return;
  }

  const abort = new AbortController();
  activeFetchAbort = abort;

  try {
    const cached = await fetchCloudAudio(clean, cloudVoice, abort.signal);
    if (sessionId !== activeSessionId) return;
    if (activeFetchAbort === abort) activeFetchAbort = null;

    let lastReportedIdx = -1;
    const reportWord = (idx: number) => {
      if (sessionId !== activeSessionId) return;
      if (idx >= 0 && idx < spans.length && idx !== lastReportedIdx) {
        lastReportedIdx = idx;
        options?.onWordChange?.(idx);
      }
    };

    const tickHighlight = () => {
      if (sessionId !== activeSessionId) return;
      const curMs = (audio.currentTime || 0) * 1000;
      const totalMs =
        Number.isFinite(audio.duration) && audio.duration > 0
          ? audio.duration * 1000
          : cached.durationMs;
      const idx = resolveWordIndexAtTime(curMs, spans, cached.chunks, totalMs);
      reportWord(idx);
      if (!audio.paused && !audio.ended) {
        activeRafId = window.requestAnimationFrame(tickHighlight);
      }
    };

    audio.onplay = () => {
      if (sessionId !== activeSessionId) return;
      options?.onStart?.();
      if (spans.length > 0) reportWord(0);
      clearRaf();
      activeRafId = window.requestAnimationFrame(tickHighlight);
    };

    audio.onended = () => {
      clearRaf();
      if (sessionId !== activeSessionId) return;
      options?.onEnd?.();
    };

    audio.onerror = () => {
      clearRaf();
      if (sessionId !== activeSessionId) return;
      // Graceful fallback to local device speech if audio playback fails
      speakLocalInternal(clean, spans, accent, rate, sessionId, options);
    };

    audio.src = cached.blobUrl;
    const anyAudio = audio as HTMLAudioElement & {
      preservesPitch?: boolean;
      mozPreservesPitch?: boolean;
      webkitPreservesPitch?: boolean;
    };
    anyAudio.preservesPitch = true;
    anyAudio.mozPreservesPitch = true;
    anyAudio.webkitPreservesPitch = true;
    audio.playbackRate = Math.max(0.5, Math.min(2.0, rate));

    await audio.play();
  } catch {
    if (sessionId !== activeSessionId) return;
    // Graceful fallback to local smart SpeechSynthesis (e.g., offline or blocked autoplay)
    speakLocalInternal(clean, spans, accent, rate, sessionId, options);
  }
}

export function speakText(
  text: string,
  accent: Accent = 'en-GB',
  rate = 1.0,
  options?: SpeakOptions
): void {
  if (typeof window === 'undefined') {
    options?.onError?.();
    return;
  }
  stopSpeaking();
  const sessionId = activeSessionId;
  // Synchronously unlock shared <audio> inside the user click/tap gesture for iOS Safari
  if (resolveCloudVoice(accent, options?.voiceOverride)) {
    primeAudioForIos();
  }
  void speakSingleInternal(text, accent, rate, sessionId, options);
}

/**
 * Speak a list of paragraphs sequentially, prefetching the next paragraph while the current one plays
 * so transitions are gapless on both PC and iPhone X.
 */
export function speakParagraphQueue(
  items: SpeechQueueItem[],
  accent: Accent = 'en-GB',
  rate = 1.0,
  callbacks?: SpeechQueueCallbacks
): void {
  if (typeof window === 'undefined') {
    callbacks?.onError?.();
    return;
  }
  const nonEmpty = items.filter((it) => it.text && it.text.trim().length > 0);
  if (nonEmpty.length === 0) {
    callbacks?.onComplete?.();
    return;
  }

  stopSpeaking();
  const sessionId = activeSessionId;
  if (resolveCloudVoice(accent)) {
    primeAudioForIos();
  }

  const runAt = (i: number) => {
    if (sessionId !== activeSessionId) return;
    if (i >= nonEmpty.length) {
      callbacks?.onComplete?.();
      return;
    }
    const cur = nonEmpty[i];
    callbacks?.onItemStart?.(cur.key);

    // Prefetch next paragraph in the background so playback stays gapless
    if (i + 1 < nonEmpty.length) {
      prefetchCloudAudio(nonEmpty[i + 1].text, accent);
    }

    void speakSingleInternal(cur.text, accent, rate, sessionId, {
      onWordChange: (wIdx) => callbacks?.onWordChange?.(cur.key, wIdx),
      onEnd: () => runAt(i + 1),
      onError: () => callbacks?.onError?.(),
    });
  };

  runAt(0);
}
