import Papa from 'papaparse';
import { loadSharedWebhookConfig } from './bookStorage';
import {
  loadGameSrsStore,
  saveGameSrsStore,
  type DailyPlanState,
  type GameSrsStore,
  type GameTabId,
  type WordSrsRecord,
} from './gameSrsEngine';
import { fetchLiveSheetCsv } from './liveSheetSync';
import { loadHighScore, loadLearnedSet, saveHighScore, saveLearnedSet } from './storage';
import {
  loadChineseProgress,
  mergeChineseProgress,
  saveChineseProgress,
  type ChineseProgressStore,
} from './chineseProgress';

export const CLOUD_PROGRESS_UPDATED_EVENT = 'vocabStudio:cloudProgressUpdated';

const RPG_PROFILE_KEY = 'vocabStudio:rpgDungeonProfile:v1';
const QUANTIFIERS_MASTERED_KEY = 'vocabStudio:quantifiersMastered:v1';
const STREAK_KEY = 'vocabStudio:streak';
const LAST_STUDY_DATE_KEY = 'vocabStudio:lastStudyDate';
const CHUNK_CHAR_LIMIT = 38000;

export type CloudSyncState =
  | 'idle'
  | 'syncing'
  | 'synced'
  | 'local-only'
  | 'needs-script-update'
  | 'error';

export interface CloudSyncStatusSnapshot {
  state: CloudSyncState;
  serverConfigured: boolean;
  webhookConfigured: boolean;
  lastSyncedAt: string | null;
  errorMessage: string | null;
}

interface ProgressRow {
  key: string;
  chunk: number;
  payload: string;
  updatedAt?: string;
}

interface SyncedRpgBundle {
  xp: number;
  wins: number;
  bestCombo: number;
  bossesSlain: number;
  highScore: number;
  streak: number;
  lastStudyDate: string;
}

let currentStatus: CloudSyncStatusSnapshot = {
  state: 'idle',
  serverConfigured: false,
  webhookConfigured: Boolean(loadSharedWebhookConfig().url.trim()),
  lastSyncedAt: null,
  errorMessage: null,
};

const statusListeners = new Set<(s: CloudSyncStatusSnapshot) => void>();
let debounceTimer: number | null = null;
let pendingPush = false;
let isSyncingNow = false;
let initializedLifecycle = false;

function emitStatus(patch: Partial<CloudSyncStatusSnapshot>): void {
  currentStatus = { ...currentStatus, ...patch };
  for (const fn of statusListeners) {
    try {
      fn(currentStatus);
    } catch {
      // ignore listener errors
    }
  }
}

export function getCloudSyncStatus(): CloudSyncStatusSnapshot {
  return currentStatus;
}

export function subscribeCloudSyncStatus(
  cb: (s: CloudSyncStatusSnapshot) => void
): () => void {
  statusListeners.add(cb);
  cb(currentStatus);
  return () => {
    statusListeners.delete(cb);
  };
}

function notifyProgressUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(CLOUD_PROGRESS_UPDATED_EVENT));
  }
}

function chunkString(key: string, data: string, updatedAt: string): ProgressRow[] {
  if (data.length <= CHUNK_CHAR_LIMIT) {
    return [{ key, chunk: 0, payload: data, updatedAt }];
  }
  const rows: ProgressRow[] = [];
  let idx = 0;
  for (let i = 0; i < data.length; i += CHUNK_CHAR_LIMIT) {
    rows.push({
      key,
      chunk: idx,
      payload: data.slice(i, i + CHUNK_CHAR_LIMIT),
      updatedAt,
    });
    idx += 1;
  }
  return rows;
}

function reassembleRows(rows: ProgressRow[]): Map<string, string> {
  const grouped = new Map<string, ProgressRow[]>();
  for (const r of rows) {
    const k = String(r.key || '').trim();
    if (!k) continue;
    const arr = grouped.get(k);
    if (arr) arr.push(r);
    else grouped.set(k, [r]);
  }
  const out = new Map<string, string>();
  for (const [k, list] of grouped.entries()) {
    list.sort((a, b) => (a.chunk || 0) - (b.chunk || 0));
    out.set(k, list.map((x) => x.payload || '').join(''));
  }
  return out;
}

function loadLocalQuantifiersMastered(): Set<string> {
  try {
    const raw = localStorage.getItem(QUANTIFIERS_MASTERED_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr)
      ? new Set(arr.filter((x): x is string => typeof x === 'string'))
      : new Set();
  } catch {
    return new Set();
  }
}

function saveLocalQuantifiersMastered(set: Set<string>): void {
  try {
    localStorage.setItem(QUANTIFIERS_MASTERED_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // ignore
  }
}

function loadLocalRpgBundle(): SyncedRpgBundle {
  let xp = 0;
  let wins = 0;
  let bestCombo = 0;
  let bossesSlain = 0;
  try {
    const raw = localStorage.getItem(RPG_PROFILE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      xp = Number(p.xp) || 0;
      wins = Number(p.wins) || 0;
      bestCombo = Number(p.bestCombo) || 0;
      bossesSlain = Number(p.bossesSlain) || 0;
    }
  } catch {
    // ignore
  }
  return {
    xp,
    wins,
    bestCombo,
    bossesSlain,
    highScore: loadHighScore(),
    streak: Number(localStorage.getItem(STREAK_KEY) || 0) || 0,
    lastStudyDate: localStorage.getItem(LAST_STUDY_DATE_KEY) || '',
  };
}

function saveLocalRpgBundle(bundle: SyncedRpgBundle): void {
  try {
    localStorage.setItem(
      RPG_PROFILE_KEY,
      JSON.stringify({
        xp: bundle.xp,
        wins: bundle.wins,
        bestCombo: bundle.bestCombo,
        bossesSlain: bundle.bossesSlain,
      })
    );
    saveHighScore(bundle.highScore);
    if (bundle.streak > 0) {
      localStorage.setItem(STREAK_KEY, String(bundle.streak));
    }
    if (bundle.lastStudyDate) {
      localStorage.setItem(LAST_STUDY_DATE_KEY, bundle.lastStudyDate);
    }
  } catch {
    // ignore
  }
}

function buildLocalProgressRows(): ProgressRow[] {
  const nowIso = new Date().toISOString();
  const srs = loadGameSrsStore();
  const learned = Array.from(loadLearnedSet());
  const quantifiers = Array.from(loadLocalQuantifiersMastered());
  const rpg = loadLocalRpgBundle();
  const chinese = loadChineseProgress();

  return [
    ...chunkString('learned_ids', JSON.stringify(learned), nowIso),
    ...chunkString('quantifiers_mastered', JSON.stringify(quantifiers), nowIso),
    ...chunkString('rpg_profile', JSON.stringify(rpg), nowIso),
    ...chunkString('chinese_progress', JSON.stringify(chinese), nowIso),
    ...chunkString(
      'srs_meta',
      JSON.stringify({
        autoPilotEnabled: srs.autoPilotEnabled,
        daily: srs.daily,
      }),
      nowIso
    ),
    ...chunkString('srs_records', JSON.stringify(srs.records), nowIso),
  ];
}

function mergeDailyPlans(
  local: DailyPlanState | null,
  cloud: DailyPlanState | null
): DailyPlanState | null {
  if (!local) return cloud;
  if (!cloud) return local;
  if (cloud.dateKey > local.dateKey) return cloud;
  if (local.dateKey > cloud.dateKey) return local;

  // Same calendar day: merge progress without losing words or attempts from either device
  const preferCloud = cloud.attemptsToday >= local.attemptsToday;
  const primary = preferCloud ? cloud : local;
  const secondary = preferCloud ? local : cloud;

  const mergedWordIds = Array.from(new Set([...primary.wordIds, ...secondary.wordIds]));
  const mergedGames = Array.from(
    new Set([...primary.gamesPlayedToday, ...secondary.gamesPlayedToday])
  ) as GameTabId[];

  return {
    dateKey: primary.dateKey,
    focusDeck: primary.focusDeck,
    focusTopic: primary.focusTopic,
    wordIds: mergedWordIds,
    extraBatches: Math.max(local.extraBatches || 0, cloud.extraBatches || 0),
    attemptsToday: Math.max(local.attemptsToday || 0, cloud.attemptsToday || 0),
    correctToday: Math.max(local.correctToday || 0, cloud.correctToday || 0),
    gamesPlayedToday: mergedGames,
    topicOffset: primary.topicOffset || 0,
  };
}

function mergeSrsRecords(
  local: Record<string, WordSrsRecord>,
  cloud: Record<string, WordSrsRecord>
): Record<string, WordSrsRecord> {
  const merged: Record<string, WordSrsRecord> = { ...local };
  for (const [wordId, cRec] of Object.entries(cloud)) {
    if (!cRec || typeof cRec !== 'object') continue;
    const lRec = merged[wordId];
    if (!lRec) {
      merged[wordId] = cRec;
      continue;
    }
    const cTime = Number(cRec.lastSeen) || 0;
    const lTime = Number(lRec.lastSeen) || 0;
    if (cTime > lTime) {
      merged[wordId] = {
        ...cRec,
        seen: Math.max(cRec.seen || 0, lRec.seen || 0),
        correct: Math.max(cRec.correct || 0, lRec.correct || 0),
        wrong: Math.max(cRec.wrong || 0, lRec.wrong || 0),
      };
    } else if (cTime === lTime && (cRec.seen || 0) > (lRec.seen || 0)) {
      merged[wordId] = cRec;
    }
  }
  return merged;
}

function applyMergedCloudRows(rows: ProgressRow[]): boolean {
  if (rows.length === 0) return false;
  const assembled = reassembleRows(rows);
  let changed = false;

  // 1. Merge learned_ids
  const learnedRaw = assembled.get('learned_ids');
  if (learnedRaw) {
    try {
      const parsed = JSON.parse(learnedRaw);
      if (Array.isArray(parsed)) {
        const localSet = loadLearnedSet();
        const prevSize = localSet.size;
        for (const id of parsed) {
          if (typeof id === 'string' && id) localSet.add(id);
        }
        if (localSet.size !== prevSize) {
          saveLearnedSet(localSet);
          changed = true;
        }
      }
    } catch {
      // ignore malformed JSON
    }
  }

  // 2. Merge quantifiers_mastered
  const quantRaw = assembled.get('quantifiers_mastered');
  if (quantRaw) {
    try {
      const parsed = JSON.parse(quantRaw);
      if (Array.isArray(parsed)) {
        const localSet = loadLocalQuantifiersMastered();
        const prevSize = localSet.size;
        for (const id of parsed) {
          if (typeof id === 'string' && id) localSet.add(id);
        }
        if (localSet.size !== prevSize) {
          saveLocalQuantifiersMastered(localSet);
          changed = true;
        }
      }
    } catch {
      // ignore
    }
  }

  // 3. Merge rpg_profile + highScore + streak
  const rpgRaw = assembled.get('rpg_profile');
  if (rpgRaw) {
    try {
      const cloudRpg = JSON.parse(rpgRaw) as Partial<SyncedRpgBundle>;
      const localRpg = loadLocalRpgBundle();
      const mergedRpg: SyncedRpgBundle = {
        xp: Math.max(localRpg.xp, Number(cloudRpg.xp) || 0),
        wins: Math.max(localRpg.wins, Number(cloudRpg.wins) || 0),
        bestCombo: Math.max(localRpg.bestCombo, Number(cloudRpg.bestCombo) || 0),
        bossesSlain: Math.max(localRpg.bossesSlain, Number(cloudRpg.bossesSlain) || 0),
        highScore: Math.max(localRpg.highScore, Number(cloudRpg.highScore) || 0),
        streak: Math.max(localRpg.streak, Number(cloudRpg.streak) || 0),
        lastStudyDate:
          (cloudRpg.lastStudyDate || '') > localRpg.lastStudyDate
            ? String(cloudRpg.lastStudyDate)
            : localRpg.lastStudyDate,
      };
      if (JSON.stringify(mergedRpg) !== JSON.stringify(localRpg)) {
        saveLocalRpgBundle(mergedRpg);
        changed = true;
      }
    } catch {
      // ignore
    }
  }

  // 4. Merge SRS store (meta + records)
  const metaRaw = assembled.get('srs_meta');
  const recordsRaw = assembled.get('srs_records');
  if (metaRaw || recordsRaw) {
    const localSrs = loadGameSrsStore();
    let cloudDaily: DailyPlanState | null = null;
    let cloudAutoPilot = localSrs.autoPilotEnabled;
    let cloudRecords: Record<string, WordSrsRecord> = {};

    if (metaRaw) {
      try {
        const parsedMeta = JSON.parse(metaRaw) as {
          autoPilotEnabled?: boolean;
          daily?: DailyPlanState | null;
        };
        if (typeof parsedMeta.autoPilotEnabled === 'boolean') {
          cloudAutoPilot = parsedMeta.autoPilotEnabled;
        }
        if (parsedMeta.daily && typeof parsedMeta.daily === 'object') {
          cloudDaily = parsedMeta.daily;
        }
      } catch {
        // ignore
      }
    }

    if (recordsRaw) {
      try {
        const parsedRecs = JSON.parse(recordsRaw);
        if (parsedRecs && typeof parsedRecs === 'object' && !Array.isArray(parsedRecs)) {
          cloudRecords = parsedRecs as Record<string, WordSrsRecord>;
        }
      } catch {
        // ignore
      }
    }

    const mergedSrs: GameSrsStore = {
      autoPilotEnabled: cloudAutoPilot,
      daily: mergeDailyPlans(localSrs.daily, cloudDaily),
      records: mergeSrsRecords(localSrs.records, cloudRecords),
    };

    if (JSON.stringify(mergedSrs) !== JSON.stringify(localSrs)) {
      saveGameSrsStore(mergedSrs);
      changed = true;
    }
  }

  // 5. Merge chinese_progress (1-year roadmap weeks, mastered radicals & HSK words)
  const chineseRaw = assembled.get('chinese_progress');
  if (chineseRaw) {
    try {
      const cloudChinese = JSON.parse(chineseRaw) as Partial<ChineseProgressStore>;
      if (cloudChinese && typeof cloudChinese === 'object') {
        const localChinese = loadChineseProgress();
        const mergedChinese = mergeChineseProgress(localChinese, cloudChinese);
        if (JSON.stringify(mergedChinese) !== JSON.stringify(localChinese)) {
          saveChineseProgress(mergedChinese, { syncCloud: false });
          changed = true;
        }
      }
    } catch {
      // ignore malformed JSON
    }
  }

  return changed;
}

async function fetchRowsFromPublicCsvFallback(): Promise<ProgressRow[] | null> {
  const csv = await fetchLiveSheetCsv('Study Progress');
  if (!csv) return null;
  const parsed = Papa.parse<string[]>(csv, { skipEmptyLines: true });
  const matrix = parsed.data || [];
  if (matrix.length < 2) return [];
  const rows: ProgressRow[] = [];
  for (let i = 1; i < matrix.length; i++) {
    const r = matrix[i];
    if (!Array.isArray(r)) continue;
    const key = String(r[0] || '').trim();
    if (!key) continue;
    rows.push({
      key,
      chunk: parseInt(String(r[1] || '0'), 10) || 0,
      payload: String(r[2] || ''),
      updatedAt: String(r[3] || '').trim(),
    });
  }
  return rows;
}

async function checkServerWebhookConfigured(): Promise<boolean> {
  try {
    const res = await fetch('/api/save-vocab', { method: 'GET', cache: 'no-store' });
    if (!res.ok) return false;
    const data = (await res.json()) as { serverConfigured?: boolean };
    return Boolean(data.serverConfigured);
  } catch {
    return false;
  }
}

function isOldScriptError(msg: string): boolean {
  return /Không có từ vựng nào để lưu/i.test(msg);
}

/**
 * Pulls cloud progress from Google Sheets (`Study Progress` tab), merges cleanly
 * with local progress, and if local had newer progress pushes the merged result back!
 */
export async function pullCloudProgress(options?: {
  pushIfLocalHasData?: boolean;
}): Promise<CloudSyncStatusSnapshot> {
  const cfg = loadSharedWebhookConfig();
  const hasClientUrl = Boolean(cfg.url.trim());
  const serverConfigured = await checkServerWebhookConfigured();
  const canWriteViaWebhook = serverConfigured || hasClientUrl;

  emitStatus({
    state: 'syncing',
    serverConfigured,
    webhookConfigured: hasClientUrl,
    errorMessage: null,
  });

  let rows: ProgressRow[] | null = null;
  let needsUpdate = false;

  if (canWriteViaWebhook) {
    try {
      const res = await fetch('/api/save-vocab', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'get_study_progress',
          webhookUrl: cfg.url.trim() || undefined,
          secret: cfg.secret.trim() || undefined,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        rows?: ProgressRow[];
        error?: string;
      };
      if (res.ok && data.ok !== false && Array.isArray(data.rows)) {
        rows = data.rows;
      } else if (data.error && isOldScriptError(data.error)) {
        needsUpdate = true;
      }
    } catch {
      // Fall back to public CSV read below
    }
  }

  if (rows === null) {
    rows = await fetchRowsFromPublicCsvFallback();
  }

  if (rows && rows.length > 0) {
    const changed = applyMergedCloudRows(rows);
    if (changed) {
      notifyProgressUpdated();
    }
  }

  if (needsUpdate) {
    emitStatus({
      state: 'needs-script-update',
      serverConfigured,
      webhookConfigured: hasClientUrl,
      errorMessage:
        'Apps Script trên Google Sheets cần được cập nhật bản mới để ghi tiến độ đa thiết bị.',
    });
    return currentStatus;
  }

  if (!canWriteViaWebhook) {
    emitStatus({
      state: 'local-only',
      serverConfigured: false,
      webhookConfigured: false,
      lastSyncedAt: rows ? new Date().toISOString() : currentStatus.lastSyncedAt,
      errorMessage: null,
    });
    return currentStatus;
  }

  // If cloud was empty or local has progress, push merged snapshot so other devices see it right away
  if (options?.pushIfLocalHasData !== false) {
    const localSrs = loadGameSrsStore();
    const hasLocalProgress =
      Object.keys(localSrs.records).length > 0 ||
      loadLearnedSet().size > 0 ||
      loadLocalQuantifiersMastered().size > 0 ||
      loadLocalRpgBundle().xp > 0;
    if (hasLocalProgress && (!rows || rows.length === 0)) {
      await pushCloudProgressNow();
      return currentStatus;
    }
  }

  emitStatus({
    state: 'synced',
    serverConfigured,
    webhookConfigured: hasClientUrl,
    lastSyncedAt: new Date().toISOString(),
    errorMessage: null,
  });
  return currentStatus;
}

/**
 * Immediately pushes all local study progress (SRS, Learned, Quantifiers, RPG XP, Streak)
 * to the `Study Progress` tab on Google Sheets via Apps Script webhook.
 */
export async function pushCloudProgressNow(options?: {
  keepalive?: boolean;
}): Promise<boolean> {
  const cfg = loadSharedWebhookConfig();
  const hasClientUrl = Boolean(cfg.url.trim());
  const canTry = currentStatus.serverConfigured || hasClientUrl;

  if (!canTry) {
    // Re-check server config once in case pull hasn't finished yet
    const srv = await checkServerWebhookConfigured();
    if (!srv) {
      emitStatus({ state: 'local-only', serverConfigured: false, webhookConfigured: false });
      return false;
    }
    emitStatus({ serverConfigured: true });
  }

  if (isSyncingNow && !options?.keepalive) {
    pendingPush = true;
    return false;
  }

  isSyncingNow = true;
  pendingPush = false;
  emitStatus({ state: 'syncing', errorMessage: null });

  try {
    const progressRows = buildLocalProgressRows();
    const res = await fetch('/api/save-vocab', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: Boolean(options?.keepalive),
      body: JSON.stringify({
        action: 'save_study_progress',
        webhookUrl: cfg.url.trim() || undefined,
        secret: cfg.secret.trim() || undefined,
        progressRows,
      }),
    });

    if (options?.keepalive) {
      isSyncingNow = false;
      return res.ok;
    }

    const data = (await res.json()) as { ok?: boolean; error?: string; updatedAt?: string };
    if (!res.ok || data.ok === false) {
      const errMsg = data.error || `Lỗi đồng bộ (HTTP ${res.status})`;
      if (isOldScriptError(errMsg)) {
        emitStatus({
          state: 'needs-script-update',
          errorMessage:
            'Apps Script hiện tại là bản cũ — hãy dán bản Apps Script mới và Deploy lại để bật đồng bộ tiến độ.',
        });
      } else {
        emitStatus({ state: 'error', errorMessage: errMsg });
      }
      isSyncingNow = false;
      return false;
    }

    emitStatus({
      state: 'synced',
      lastSyncedAt: data.updatedAt || new Date().toISOString(),
      errorMessage: null,
    });
    isSyncingNow = false;

    if (pendingPush) {
      pendingPush = false;
      void pushCloudProgressNow();
    }
    return true;
  } catch (err) {
    isSyncingNow = false;
    emitStatus({
      state: 'error',
      errorMessage: err instanceof Error ? err.message : 'Không thể kết nối máy chủ đồng bộ.',
    });
    return false;
  }
}

/**
 * Debounced push (1.8s) called automatically whenever the user plays a Mini-Game,
 * marks a word/quantifier learned, earns XP, or updates today's SRS plan.
 */
export function scheduleCloudProgressPush(): void {
  if (typeof window === 'undefined') return;
  if (debounceTimer !== null) {
    window.clearTimeout(debounceTimer);
  }
  debounceTimer = window.setTimeout(() => {
    debounceTimer = null;
    void pushCloudProgressNow();
  }, 1800);
}

/**
 * Installs pagehide / visibilitychange listeners once so unsaved progress is flushed
 * immediately when switching apps on mobile or closing the browser tab.
 */
export function initCloudSyncLifecycle(): () => void {
  if (typeof window === 'undefined' || initializedLifecycle) return () => {};
  initializedLifecycle = true;

  const flushIfPending = () => {
    if (debounceTimer !== null) {
      window.clearTimeout(debounceTimer);
      debounceTimer = null;
      void pushCloudProgressNow({ keepalive: true });
    }
  };

  const onVisibilityChange = () => {
    if (document.visibilityState === 'hidden') {
      flushIfPending();
    } else if (document.visibilityState === 'visible') {
      // Pull fresh progress when returning to tab (e.g. switched from phone to PC!)
      void pullCloudProgress({ pushIfLocalHasData: false });
    }
  };

  window.addEventListener('pagehide', flushIfPending);
  document.addEventListener('visibilitychange', onVisibilityChange);

  return () => {
    window.removeEventListener('pagehide', flushIfPending);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    initializedLifecycle = false;
  };
}
