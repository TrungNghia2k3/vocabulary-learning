import type { VocabItem } from '../types';
import { translateEnToViFull } from './bilingualTranslate';

export interface ReaderLookupResult {
  raw: string;
  cleaned: string;
  isPhrase: boolean;
  contextSentence: string;
  /** Token index range within the source paragraph (for ← / → / Full Sentence expand buttons) */
  paraKey?: string;
  wordStartIdx?: number;
  wordEndIdx?: number;
  paragraphWords?: string[];
  loading: boolean;
  phonetic?: string;
  partOfSpeech?: string;
  definitions: Array<{ def: string; example?: string }>;
  viMeaning?: string;
  sheetMatch?: VocabItem;
  error?: string;
}

export function cleanPhraseText(raw: string): string {
  return raw
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^[^A-Za-z0-9“"'(]+|[^A-Za-z0-9”"')?!.%]+$/g, '')
    .trim();
}

export function getCambridgeUrl(term: string): string {
  const clean = term.trim().toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '');
  if (clean.includes(' ')) {
    return `https://dictionary.cambridge.org/search/direct/?datasetsearch=english&q=${encodeURIComponent(clean)}`;
  }
  return `https://dictionary.cambridge.org/dictionary/english/${encodeURIComponent(clean)}`;
}

/**
 * Find the word index bounds `[start, end]` of the full English sentence containing
 * `[wordStartIdx..wordEndIdx]` within `paragraphWords`.
 */
export function getSentenceWordRange(
  paragraphWords: string[],
  wordStartIdx: number,
  wordEndIdx: number
): { start: number; end: number } {
  const len = paragraphWords.length;
  if (len === 0) return { start: 0, end: 0 };

  const isSentenceEnd = (tok: string): boolean => {
    const t = tok.trim();
    if (!/[.!?]["'”’)\]]*$/.test(t)) return false;
    // Ignore common abbreviations like Mr., Mrs., Dr., Ms., Prof., St., U.S., etc.
    if (/^(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|e\.g|i\.e|U\.S|U\.K|No|Fig)\.?$/i.test(t.replace(/["'”’)\]]+$/g, ''))) {
      return false;
    }
    return true;
  };

  let start = Math.max(0, Math.min(len - 1, wordStartIdx));
  while (start > 0 && !isSentenceEnd(paragraphWords[start - 1])) {
    start -= 1;
  }

  let end = Math.max(start, Math.min(len - 1, wordEndIdx));
  while (end < len - 1 && !isSentenceEnd(paragraphWords[end])) {
    end += 1;
  }

  return { start, end };
}

/**
 * Look up either a single English word (Free Dictionary API + Cloud EN->VI)
 * or a multi-word English phrase / full sentence (Cloud EN->VI up to 1200 chars).
 */
export async function lookupTermOnline(cleaned: string): Promise<{
  phonetic?: string;
  partOfSpeech?: string;
  definitions: Array<{ def: string; example?: string }>;
  viMeaning?: string;
  error?: string;
}> {
  const isPhrase = cleaned.includes(' ');
  const query = cleaned.slice(0, 1200);
  const wordCount = query.split(/\s+/).filter(Boolean).length;

  try {
    const transPromise = translateEnToViFull(query).catch(() => undefined);
    const dictWord = query.replace(/^[^A-Za-z0-9'-]+|[^A-Za-z0-9'-]+$/g, '');
    const dictPromise =
      !isPhrase && dictWord
        ? fetch(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(dictWord.toLowerCase())}`
          ).catch(() => null)
        : Promise.resolve(null);

    const [viResult, dictRes] = await Promise.all([transPromise, dictPromise]);
    const viMeaning = viResult && viResult.trim() ? viResult.trim() : undefined;

    let phonetic: string | undefined;
    let partOfSpeech: string | undefined = isPhrase
      ? wordCount > 6
        ? 'sentence'
        : 'phrase'
      : undefined;
    const definitions: Array<{ def: string; example?: string }> = [];

    if (dictRes && dictRes.ok) {
      const dictJson = await dictRes.json();
      const entry = Array.isArray(dictJson) ? dictJson[0] : null;
      if (entry) {
        phonetic =
          entry.phonetic ||
          entry.phonetics?.find((p: { text?: string }) => p.text)?.text ||
          undefined;
        const firstMeaning = entry.meanings?.[0];
        if (firstMeaning) {
          partOfSpeech = firstMeaning.partOfSpeech;
          for (const d of (firstMeaning.definitions || []).slice(0, 2)) {
            if (d.definition) {
              definitions.push({ def: d.definition, example: d.example });
            }
          }
        }
      }
    }

    return { phonetic, partOfSpeech, definitions, viMeaning };
  } catch {
    return {
      partOfSpeech: isPhrase ? (wordCount > 6 ? 'sentence' : 'phrase') : undefined,
      definitions: [],
      error: 'Không kết nối được từ điển / dịch trực tuyến.',
    };
  }
}

export interface ReaderSelectionInfo {
  text: string;
  wordCount: number;
  contextText: string;
  cueStart?: number;
}

function findSelectableHost(node: Node | null): HTMLElement | null {
  let cur: Node | null = node;
  while (cur) {
    if (cur instanceof HTMLElement && cur.dataset.readerSelectable === 'true') {
      return cur;
    }
    cur = cur.parentNode;
  }
  return null;
}

/**
 * Extract selected English phrase or full sentence from native browser selection
 * (works on Desktop mouse drag AND iPhone/iOS Safari blue selection handles).
 * Supports phrases and long sentences up to 120 words / 1200 characters.
 */
export function getSelectedPhraseFromWindow(requireReaderHost = false): string | null {
  const info = getReaderSelectionFromWindow(requireReaderHost);
  return info ? info.text : null;
}

export function getReaderSelectionFromWindow(
  requireReaderHost = true
): ReaderSelectionInfo | null {
  if (typeof window === 'undefined') return null;
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed) return null;

  const host = findSelectableHost(sel.anchorNode) || findSelectableHost(sel.focusNode);
  if (requireReaderHost && !host) return null;

  const text = cleanPhraseText(sel.toString());
  if (!text || !text.includes(' ')) return null;
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < 2 || words.length > 120 || text.length > 1200) return null;

  const rawCueStart = host?.dataset.cueStart;
  const cueStart = rawCueStart !== undefined && rawCueStart !== '' ? Number(rawCueStart) : undefined;

  return {
    text,
    wordCount: words.length,
    contextText: (host?.textContent || text).replace(/\s+/g, ' ').trim().slice(0, 600),
    cueStart: Number.isFinite(cueStart) ? cueStart : undefined,
  };
}
