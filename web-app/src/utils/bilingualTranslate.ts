/**
 * Shared full-paragraph EN -> VI translator & session cache for
 * Bilingual Book Reader and Bilingual Live News Reader.
 */

export type BilingualLayout = 'side-by-side' | 'stacked';

export function loadBilingualPrefs(storageKey: string): {
  enabled: boolean;
  layout: BilingualLayout;
} {
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        enabled: Boolean(p.enabled),
        layout: p.layout === 'stacked' ? 'stacked' : 'side-by-side',
      };
    }
  } catch {
    // ignore storage errors
  }
  return { enabled: false, layout: 'side-by-side' };
}

export function saveBilingualPrefs(
  storageKey: string,
  enabled: boolean,
  layout: BilingualLayout
): void {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ enabled, layout }));
  } catch {
    // ignore
  }
}

export function loadTranslationCache(
  storageKey: string,
  entryKey: string
): Record<number, string> {
  try {
    const raw = sessionStorage.getItem(storageKey);
    if (!raw) return {};
    const store = JSON.parse(raw) as Record<string, Record<number, string>>;
    return store[entryKey] || {};
  } catch {
    return {};
  }
}

export function saveTranslationCache(
  storageKey: string,
  entryKey: string,
  map: Record<number, string>,
  maxEntries = 60
): void {
  try {
    const raw = sessionStorage.getItem(storageKey);
    const store: Record<string, Record<number, string>> = raw ? JSON.parse(raw) : {};
    store[entryKey] = map;
    const keys = Object.keys(store);
    if (keys.length > maxEntries) {
      for (const oldKey of keys.slice(0, keys.length - maxEntries)) {
        delete store[oldKey];
      }
    }
    sessionStorage.setItem(storageKey, JSON.stringify(store));
  } catch {
    // ignore quota errors
  }
}

/** Splits long paragraphs cleanly at sentence boundaries so MyMemory translates 100% without 480-char cutoff. */
export function splitIntoTranslationChunks(text: string, maxLen = 450): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const sentences = clean.match(/[^.!?]+[.!?]+["'”’]?|[^.!?]+$/g) || [clean];
  const chunks: string[] = [];
  let buf = '';

  for (const s of sentences) {
    const piece = s.trim();
    if (!piece) continue;
    if (buf && buf.length + 1 + piece.length <= maxLen) {
      buf += ' ' + piece;
    } else {
      if (buf) chunks.push(buf);
      if (piece.length <= maxLen) {
        buf = piece;
      } else {
        let rest = piece;
        while (rest.length > maxLen) {
          let cut = rest.lastIndexOf(' ', maxLen);
          if (cut < 120) cut = maxLen;
          chunks.push(rest.slice(0, cut).trim());
          rest = rest.slice(cut).trim();
        }
        buf = rest;
      }
    }
  }
  if (buf) chunks.push(buf);
  return chunks;
}

const memoryTranslationCache = new Map<string, string>();

async function tryApiTranslate(text: string, signal?: AbortSignal): Promise<string> {
  const res = await fetch('/api/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, sl: 'en', tl: 'vi' }),
    signal,
  });
  if (!res.ok) throw new Error(`api/translate HTTP ${res.status}`);
  const data = await res.json();
  const out = String(data?.translatedText || '').trim();
  if (!out) throw new Error('api/translate empty');
  return out;
}

async function tryDirectGoogleClients5(text: string, signal?: AbortSignal): Promise<string> {
  const chunks = splitIntoTranslationChunks(text, 1200);
  const parts: string[] = [];
  for (const chunk of chunks) {
    const res = await fetch(
      `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=vi&q=${encodeURIComponent(
        chunk
      )}`,
      { signal }
    );
    if (!res.ok) throw new Error(`clients5 HTTP ${res.status}`);
    const data = await res.json();
    const first = Array.isArray(data) ? data[0] : null;
    const out =
      typeof first === 'string'
        ? first.trim()
        : Array.isArray(first) && typeof first[0] === 'string'
          ? first[0].trim()
          : '';
    if (!out) throw new Error('clients5 empty');
    parts.push(out);
  }
  return parts.join(' ');
}

async function tryDirectMyMemory(text: string, signal?: AbortSignal): Promise<string> {
  const chunks = splitIntoTranslationChunks(text, 450);
  const parts: string[] = [];
  for (const chunk of chunks) {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        chunk
      )}&langpair=en|vi&de=vocabstudio.reader@gmail.com`,
      { signal }
    );
    if (!res.ok) throw new Error(`mymemory HTTP ${res.status}`);
    const json = await res.json();
    const out = String(json?.responseData?.translatedText || '').trim();
    if (!out || /MYMEMORY WARNING/i.test(out)) {
      throw new Error('mymemory quota');
    }
    parts.push(out);
  }
  return parts.join(' ');
}

export async function translateEnToViFull(
  text: string,
  signal?: AbortSignal
): Promise<string> {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return '';

  const cached = memoryTranslationCache.get(clean);
  if (cached) return cached;

  const providers: Array<() => Promise<string>> = [
    () => tryApiTranslate(clean, signal),
    () => tryDirectGoogleClients5(clean, signal),
    () => tryDirectMyMemory(clean, signal),
  ];

  let lastErr: unknown = null;
  for (const fn of providers) {
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    try {
      const out = await fn();
      if (out) {
        if (memoryTranslationCache.size > 500) {
          const firstKey = memoryTranslationCache.keys().next().value;
          if (firstKey) memoryTranslationCache.delete(firstKey);
        }
        memoryTranslationCache.set(clean, out);
        return out;
      }
    } catch (err) {
      if (signal?.aborted) throw err;
      lastErr = err;
    }
  }

  throw lastErr instanceof Error ? lastErr : new Error('Lỗi kết nối dịch nhanh.');
}
