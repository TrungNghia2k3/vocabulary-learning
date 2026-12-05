import Papa from 'papaparse';

export const LIVE_SPREADSHEET_ID = '1qrOo0UCkwjf_GqGEWJAZmwlTNc4G-VpQ6GRx8nMAPnI';
export const SHEET_UPDATED_EVENT = 'vocabStudio:sheetUpdated';

export interface LiveBookWordRow {
  word: string;
  partOfSpeech?: string;
  phonetic?: string;
  meaning: string;
  context: string;
  bookTitle: string;
  page: number;
  savedAt: string;
  syncStatus: 'synced';
}

export interface LiveNewsWordRow {
  word: string;
  partOfSpeech?: string;
  phonetic?: string;
  meaning: string;
  context: string;
  topic?: string;
  articleTitle: string;
  savedAt: string;
  syncStatus: 'synced';
}

export interface LiveVideoWordRow {
  word: string;
  partOfSpeech?: string;
  phonetic?: string;
  meaning: string;
  context: string;
  videoTitle: string;
  timestamp: string;
  savedAt: string;
  syncStatus: 'synced';
}

export function notifySheetUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(SHEET_UPDATED_EVENT));
  }
}

export async function fetchLiveSheetCsv(sheetName: string): Promise<string | null> {
  try {
    const url =
      `https://docs.google.com/spreadsheets/d/${LIVE_SPREADSHEET_ID}/gviz/tq` +
      `?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}&_t=${Date.now()}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return null;
    const text = (await res.text()).replace(/^\uFEFF/, '');
    if (!text.trim() || /^\s*<!doctype html|^\s*<html/i.test(text)) {
      return null;
    }
    return text;
  } catch {
    return null;
  }
}

function parseCsvToMatrix(csvText: string): string[][] {
  const parsed = Papa.parse<string[]>(csvText, {
    skipEmptyLines: true,
  });
  return (parsed.data || []).map((row) =>
    (Array.isArray(row) ? row : []).map((cell) => String(cell ?? '').trim())
  );
}

function colIndexOf(header: string[], pattern: RegExp, fallback: number): number {
  const idx = header.findIndex((h) => pattern.test(h || ''));
  return idx >= 0 ? idx : fallback;
}

function parsePageNumber(raw: string): number {
  const m = String(raw || '').match(/\d+/);
  return m ? Math.max(1, parseInt(m[0], 10)) : 1;
}

function normalizeIsoDate(raw: string): string {
  const s = String(raw || '').trim();
  if (!s) return new Date().toISOString();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return `${s}T00:00:00.000Z`;
  const ms = Date.parse(s);
  return Number.isNaN(ms) ? new Date().toISOString() : new Date(ms).toISOString();
}

export async function fetchLiveBookVocab(): Promise<LiveBookWordRow[] | null> {
  const csv = await fetchLiveSheetCsv('Book Vocab');
  if (!csv) return null;
  const rows = parseCsvToMatrix(csv);
  if (rows.length < 2) return [];
  const header = rows[0];
  const wordCol = colIndexOf(header, /^word|từ/i, 0);
  const posCol = colIndexOf(header, /part of speech|pos|loại từ/i, 1);
  const phonCol = colIndexOf(header, /phonetic|phiên âm/i, 2);
  const meanCol = colIndexOf(header, /meaning|nghĩa/i, 3);
  const exCol = colIndexOf(header, /example|context|ví dụ/i, 4);
  const topicCol = colIndexOf(header, /topic|book|sách/i, 5);
  const pageCol = colIndexOf(header, /page|trang/i, 6);
  const dateCol = colIndexOf(header, /saved date|date|ngày/i, 8);

  const out: LiveBookWordRow[] = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const word = (r[wordCol] || '').trim();
    if (!word) continue;
    out.push({
      word,
      partOfSpeech: (r[posCol] || '').trim() || undefined,
      phonetic: (r[phonCol] || '').trim() || undefined,
      meaning: (r[meanCol] || '').trim(),
      context: (r[exCol] || '').trim(),
      bookTitle: (r[topicCol] || '').trim() || 'Book',
      page: parsePageNumber(r[pageCol] || ''),
      savedAt: normalizeIsoDate(r[dateCol] || ''),
      syncStatus: 'synced',
    });
  }
  return out.reverse(); // Newest rows at top
}

export async function fetchLiveNewsVocab(): Promise<LiveNewsWordRow[] | null> {
  const csv = await fetchLiveSheetCsv('News Vocab');
  if (!csv) return null;
  const rows = parseCsvToMatrix(csv);
  if (rows.length < 2) return [];
  const header = rows[0];
  const wordCol = colIndexOf(header, /^word|từ/i, 0);
  const posCol = colIndexOf(header, /part of speech|pos|loại từ/i, 1);
  const phonCol = colIndexOf(header, /phonetic|phiên âm/i, 2);
  const meanCol = colIndexOf(header, /meaning|nghĩa/i, 3);
  const exCol = colIndexOf(header, /example|context|ví dụ/i, 4);
  const topicCol = colIndexOf(header, /topic|chủ đề/i, 5);
  const srcCol = colIndexOf(header, /source article|article|bài báo/i, 7);
  const dateCol = colIndexOf(header, /saved date|date|ngày/i, 8);

  const out: LiveNewsWordRow[] = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const word = (r[wordCol] || '').trim();
    if (!word) continue;
    out.push({
      word,
      partOfSpeech: (r[posCol] || '').trim() || undefined,
      phonetic: (r[phonCol] || '').trim() || undefined,
      meaning: (r[meanCol] || '').trim(),
      context: (r[exCol] || '').trim(),
      topic: (r[topicCol] || '').trim() || 'News',
      articleTitle: (r[srcCol] || '').trim() || 'News',
      savedAt: normalizeIsoDate(r[dateCol] || ''),
      syncStatus: 'synced',
    });
  }
  return out.reverse();
}

export async function fetchLiveVideoVocab(): Promise<LiveVideoWordRow[] | null> {
  const csv = await fetchLiveSheetCsv('Video Vocab');
  if (!csv) return null;
  const rows = parseCsvToMatrix(csv);
  if (rows.length < 2) return [];
  const header = rows[0];
  const wordCol = colIndexOf(header, /^word|từ/i, 0);
  const posCol = colIndexOf(header, /part of speech|pos|loại từ/i, 1);
  const phonCol = colIndexOf(header, /phonetic|phiên âm/i, 2);
  const meanCol = colIndexOf(header, /meaning|nghĩa/i, 3);
  const exCol = colIndexOf(header, /example|context|ví dụ/i, 4);
  const topicCol = colIndexOf(header, /topic|video/i, 5);
  const tsCol = colIndexOf(header, /timestamp|time|mốc/i, 6);
  const dateCol = colIndexOf(header, /saved date|date|ngày/i, 8);

  const out: LiveVideoWordRow[] = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const word = (r[wordCol] || '').trim();
    if (!word) continue;
    out.push({
      word,
      partOfSpeech: (r[posCol] || '').trim() || undefined,
      phonetic: (r[phonCol] || '').trim() || undefined,
      meaning: (r[meanCol] || '').trim(),
      context: (r[exCol] || '').trim(),
      videoTitle: (r[topicCol] || '').trim() || 'YouTube',
      timestamp: (r[tsCol] || '').trim() || '0:00',
      savedAt: normalizeIsoDate(r[dateCol] || ''),
      syncStatus: 'synced',
    });
  }
  return out.reverse();
}

/**
 * Merge live Google Sheets rows with localStorage entries:
 * - Preserves any unsynced local-only entries (local / syncing / error) at the top
 * - Shows every synced row from Google Sheets across all devices (newest first)
 * - Deduplicates case-insensitively by `word`
 */
export function mergeSyncedSavedWords<
  T extends { word: string; syncStatus?: 'synced' | 'syncing' | 'local' | 'error' }
>(
  localWords: T[],
  remoteWords: T[],
  keyFn: (item: T) => string = (item) => item.word.trim().toLowerCase()
): T[] {
  const remoteMap = new Map<string, T>();
  for (const r of remoteWords) {
    const k = keyFn(r);
    if (k && !remoteMap.has(k)) {
      remoteMap.set(k, r);
    }
  }

  const unsyncedLocal: T[] = [];
  const seen = new Set<string>();
  for (const lw of localWords) {
    const k = keyFn(lw);
    if (!k) continue;
    if (!remoteMap.has(k) && lw.syncStatus !== 'synced') {
      unsyncedLocal.push(lw);
      seen.add(k);
    }
  }

  const merged: T[] = [...unsyncedLocal];
  for (const r of remoteWords) {
    const k = keyFn(r);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    merged.push(r);
  }
  return merged;
}

/**
 * Fetch live CSV overrides for the dynamic user-editable tabs
 * so Dashboard, Browse, Flashcards, Quiz & News reflect every new entry from all devices immediately.
 */
export async function fetchLiveDynamicSheetOverrides(): Promise<Record<string, string>> {
  const tabs = ['Book Vocab', 'News Vocab', 'Video Vocab', 'News'];
  const entries = await Promise.all(
    tabs.map(async (tab) => [tab, await fetchLiveSheetCsv(tab)] as const)
  );
  const overrides: Record<string, string> = {};
  for (const [tab, csv] of entries) {
    if (csv) {
      overrides[`${tab}.csv`] = csv;
    }
  }
  return overrides;
}
