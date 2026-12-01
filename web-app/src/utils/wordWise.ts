export type WordWiseMode = 'show' | 'blur' | 'off';

export interface WordWiseSourceEntry {
  word: string;
  meaning: string;
}

export interface WordWiseSpanMatch {
  startIdx: number;
  endIdx: number;
  word: string;
  key: string;
  meaning: string;
  gloss: string;
  isFamiliar: boolean;
  isPhrase: boolean;
}

export interface WordWiseMatcher {
  singleMap: Map<string, { word: string; key: string; meaning: string }>;
  phrases: Array<{ tokens: string[]; word: string; key: string; meaning: string }>;
  familiarSet: Set<string>;
}

const WORD_WISE_MODE_KEY = 'vocabStudio:wordWiseMode:v1';
const FAMILIAR_WORDS_KEY = 'vocabStudio:familiarWords:v1';
export const WORD_WISE_CHANGED_EVENT = 'vocabStudio:wordWiseChanged';

export function normalizeWordWiseToken(raw: string): string {
  return String(raw || '')
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '')
    .trim();
}

export function getWordWiseLemmas(raw: string): string[] {
  const w = normalizeWordWiseToken(raw);
  if (!w) return [];
  const out = [w];
  if (w.endsWith('ies') && w.length > 4) out.push(w.slice(0, -3) + 'y');
  if (w.endsWith('ied') && w.length > 4) out.push(w.slice(0, -3) + 'y');
  if (w.endsWith('es') && w.length > 4) out.push(w.slice(0, -2));
  if (w.endsWith('s') && !w.endsWith('ss') && w.length > 4) out.push(w.slice(0, -1));
  if (w.endsWith('ed') && w.length > 4) {
    out.push(w.slice(0, -2));
    out.push(w.slice(0, -1));
  }
  if (w.endsWith('ing') && w.length > 5) {
    out.push(w.slice(0, -3));
    out.push(w.slice(0, -3) + 'e');
  }
  if (w.endsWith('ly') && w.length > 5) out.push(w.slice(0, -2));
  return out;
}

export function normalizeWordKey(word: string): string {
  return String(word || '')
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function loadWordWiseMode(): WordWiseMode {
  if (typeof window === 'undefined') return 'show';
  try {
    const raw = localStorage.getItem(WORD_WISE_MODE_KEY);
    if (raw === 'show' || raw === 'blur' || raw === 'off') return raw;
  } catch {
    // Ignore storage issues
  }
  return 'show';
}

export function saveWordWiseMode(mode: WordWiseMode): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(WORD_WISE_MODE_KEY, mode);
    window.dispatchEvent(new Event(WORD_WISE_CHANGED_EVENT));
  } catch {
    // Ignore storage issues
  }
}

export function cycleWordWiseMode(cur: WordWiseMode): WordWiseMode {
  if (cur === 'show') return 'blur';
  if (cur === 'blur') return 'off';
  return 'show';
}

export function getWordWiseLabel(mode: WordWiseMode): string {
  if (mode === 'show') return 'Word Wise: Hiện nghĩa';
  if (mode === 'blur') return 'Word Wise: Tự nhớ';
  return 'Word Wise: Tắt';
}

export function loadFamiliarWords(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(FAMILIAR_WORDS_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return new Set();
    return new Set(arr.map((w) => normalizeWordKey(String(w))).filter(Boolean));
  } catch {
    return new Set();
  }
}

export function toggleFamiliarWord(word: string): Set<string> {
  const key = normalizeWordKey(word);
  const next = loadFamiliarWords();
  if (key) {
    if (next.has(key)) next.delete(key);
    else next.add(key);
  }
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(FAMILIAR_WORDS_KEY, JSON.stringify(Array.from(next)));
      window.dispatchEvent(new Event(WORD_WISE_CHANGED_EVENT));
    } catch {
      // Ignore storage issues
    }
  }
  return next;
}

export function compactGlossMeaning(rawMeaning: string, isPhrase: boolean): string {
  const clean = String(rawMeaning || '')
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean) return '';

  // For single words, keep concise first gloss before ';' or '(' when long
  const maxChars = isPhrase ? 54 : 28;
  if (clean.length <= maxChars) return clean;

  if (!isPhrase) {
    const firstPart = clean.split(/[;•(]/)[0]?.trim() || clean;
    if (firstPart.length >= 2 && firstPart.length <= maxChars) return firstPart;
  }

  const sliced = clean.slice(0, maxChars - 1).trimEnd();
  const lastSpace = sliced.lastIndexOf(' ');
  const niceCut = lastSpace > maxChars * 0.55 ? sliced.slice(0, lastSpace) : sliced;
  return `${niceCut}…`;
}

export function buildWordWiseMatcher(
  entries: WordWiseSourceEntry[],
  familiarSet: Set<string>
): WordWiseMatcher {
  const singleMap = new Map<string, { word: string; key: string; meaning: string }>();
  const phrases: Array<{ tokens: string[]; word: string; key: string; meaning: string }> = [];
  const seenPhraseKeys = new Set<string>();

  for (const item of entries) {
    const rawWord = String(item.word || '').trim();
    if (!rawWord) continue;
    const key = normalizeWordKey(rawWord);
    const meaning = String(item.meaning || '').trim();
    const tokens = rawWord
      .split(/\s+/)
      .map(normalizeWordWiseToken)
      .filter(Boolean);

    if (tokens.length === 0) continue;

    if (tokens.length === 1) {
      const tok = tokens[0];
      if (!singleMap.has(tok)) {
        singleMap.set(tok, { word: rawWord, key, meaning });
      }
      for (const lemma of getWordWiseLemmas(tok)) {
        if (lemma.length >= 3 && !singleMap.has(lemma)) {
          singleMap.set(lemma, { word: rawWord, key, meaning });
        }
      }
    } else {
      const phraseSig = tokens.join(' ');
      if (seenPhraseKeys.has(phraseSig)) continue;
      seenPhraseKeys.add(phraseSig);
      phrases.push({ tokens, word: rawWord, key, meaning });
    }
  }

  // Match longest saved phrases first so multi-word idioms/sentences highlight cleanly as one unit
  phrases.sort((a, b) => b.tokens.length - a.tokens.length);

  return { singleMap, phrases, familiarSet };
}

/**
 * Scan `paragraphWords` and return non-overlapping saved-word & saved-phrase matches
 * keyed by `startIdx`.
 */
export function matchParagraphWordWise(
  paragraphWords: string[],
  matcher: WordWiseMatcher
): Map<number, WordWiseSpanMatch> {
  const result = new Map<number, WordWiseSpanMatch>();
  if (
    paragraphWords.length === 0 ||
    (matcher.singleMap.size === 0 && matcher.phrases.length === 0)
  ) {
    return result;
  }

  const normWords = paragraphWords.map(normalizeWordWiseToken);
  let i = 0;

  while (i < normWords.length) {
    const cur = normWords[i];
    if (!cur) {
      i += 1;
      continue;
    }

    // 1. Try matching saved multi-word phrases starting at index i (longest first)
    let matchedPhrase: WordWiseSpanMatch | null = null;
    for (const p of matcher.phrases) {
      if (p.tokens[0] !== cur) continue;
      if (i + p.tokens.length > normWords.length) continue;
      let allMatch = true;
      for (let k = 1; k < p.tokens.length; k++) {
        if (normWords[i + k] !== p.tokens[k]) {
          allMatch = false;
          break;
        }
      }
      if (allMatch) {
        const isFamiliar = matcher.familiarSet.has(p.key);
        matchedPhrase = {
          startIdx: i,
          endIdx: i + p.tokens.length - 1,
          word: p.word,
          key: p.key,
          meaning: p.meaning,
          gloss: compactGlossMeaning(p.meaning, true),
          isFamiliar,
          isPhrase: true,
        };
        break;
      }
    }

    if (matchedPhrase) {
      result.set(i, matchedPhrase);
      i = matchedPhrase.endIdx + 1;
      continue;
    }

    // 2. Try matching single saved words (exact or lemma)
    let singleHit = matcher.singleMap.get(cur);
    if (!singleHit) {
      for (const lemma of getWordWiseLemmas(cur)) {
        singleHit = matcher.singleMap.get(lemma);
        if (singleHit) break;
      }
    }
    if (singleHit) {
      const isFamiliar = matcher.familiarSet.has(singleHit.key);
      result.set(i, {
        startIdx: i,
        endIdx: i,
        word: singleHit.word,
        key: singleHit.key,
        meaning: singleHit.meaning,
        gloss: compactGlossMeaning(singleHit.meaning, false),
        isFamiliar,
        isPhrase: false,
      });
    }

    i += 1;
  }

  return result;
}

export function countWordWiseMatches(
  paragraphs: string[],
  matcher: WordWiseMatcher
): { totalActive: number; totalSaved: number } {
  const activeKeys = new Set<string>();
  const allKeys = new Set<string>();
  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    const hits = matchParagraphWordWise(words, matcher);
    for (const hit of hits.values()) {
      allKeys.add(hit.key);
      if (!hit.isFamiliar) activeKeys.add(hit.key);
    }
  }
  return { totalActive: activeKeys.size, totalSaved: allKeys.size };
}
