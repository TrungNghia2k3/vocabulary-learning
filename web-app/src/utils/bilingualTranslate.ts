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

export async function translateEnToViFull(
  text: string,
  signal?: AbortSignal
): Promise<string> {
  const chunks = splitIntoTranslationChunks(text, 450);
  if (chunks.length === 0) return '';
  const translatedParts: string[] = [];

  for (const chunk of chunks) {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(chunk)}&langpair=en|vi`,
      { signal }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    const out = String(json?.responseData?.translatedText || '').trim();
    if (!out || /MYMEMORY WARNING/i.test(out)) {
      throw new Error('Dịch vụ dịch tạm quá tải, hãy thử lại sau giây lát.');
    }
    translatedParts.push(out);
  }
  return translatedParts.join(' ');
}
