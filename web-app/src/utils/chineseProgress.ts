import { scheduleCloudProgressPush } from './cloudProgressSync';

export const CHINESE_PROGRESS_STORAGE_KEY = 'vocabStudio:chineseProgress:v1';
export const CHINESE_PROGRESS_UPDATED_EVENT = 'vocabStudio:chineseProgressUpdated';

export type DailyStudyBudget = 60 | 90 | 120;

export interface ChineseProgressStore {
  startDate: string; // YYYY-MM-DD
  dailyMinutes: DailyStudyBudget;
  completedWeeks: number[]; // 1..52
  masteredRadicals: string[]; // radical ids
  masteredWords: string[]; // hsk vocab ids
  updatedAt: number;
}

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createDefaultChineseProgress(): ChineseProgressStore {
  return {
    startDate: todayIsoDate(),
    dailyMinutes: 90,
    completedWeeks: [],
    masteredRadicals: [],
    masteredWords: [],
    updatedAt: 0,
  };
}

export function loadChineseProgress(): ChineseProgressStore {
  try {
    const raw = localStorage.getItem(CHINESE_PROGRESS_STORAGE_KEY);
    if (!raw) return createDefaultChineseProgress();
    const parsed = JSON.parse(raw) as Partial<ChineseProgressStore>;
    const minutes =
      parsed.dailyMinutes === 60 || parsed.dailyMinutes === 90 || parsed.dailyMinutes === 120
        ? parsed.dailyMinutes
        : 90;
    return {
      startDate:
        typeof parsed.startDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.startDate)
          ? parsed.startDate
          : todayIsoDate(),
      dailyMinutes: minutes,
      completedWeeks: Array.isArray(parsed.completedWeeks)
        ? Array.from(
            new Set(parsed.completedWeeks.filter((w) => typeof w === 'number' && w >= 1 && w <= 52))
          ).sort((a, b) => a - b)
        : [],
      masteredRadicals: Array.isArray(parsed.masteredRadicals)
        ? Array.from(new Set(parsed.masteredRadicals.filter((id) => typeof id === 'string' && id)))
        : [],
      masteredWords: Array.isArray(parsed.masteredWords)
        ? Array.from(new Set(parsed.masteredWords.filter((id) => typeof id === 'string' && id)))
        : [],
      updatedAt: Number(parsed.updatedAt) || 0,
    };
  } catch {
    return createDefaultChineseProgress();
  }
}

export function saveChineseProgress(
  store: ChineseProgressStore,
  options?: { syncCloud?: boolean }
): void {
  const next: ChineseProgressStore = {
    ...store,
    updatedAt: store.updatedAt || Date.now(),
  };
  try {
    localStorage.setItem(CHINESE_PROGRESS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(CHINESE_PROGRESS_UPDATED_EVENT));
  }
  if (options?.syncCloud !== false) {
    scheduleCloudProgressPush();
  }
}

export function mergeChineseProgress(
  local: ChineseProgressStore,
  cloud: Partial<ChineseProgressStore>
): ChineseProgressStore {
  const completedWeeks = Array.from(
    new Set([
      ...local.completedWeeks,
      ...(Array.isArray(cloud.completedWeeks)
        ? cloud.completedWeeks.filter((w) => typeof w === 'number' && w >= 1 && w <= 52)
        : []),
    ])
  ).sort((a, b) => a - b);

  const masteredRadicals = Array.from(
    new Set([
      ...local.masteredRadicals,
      ...(Array.isArray(cloud.masteredRadicals)
        ? cloud.masteredRadicals.filter((id) => typeof id === 'string' && id)
        : []),
    ])
  );

  const masteredWords = Array.from(
    new Set([
      ...local.masteredWords,
      ...(Array.isArray(cloud.masteredWords)
        ? cloud.masteredWords.filter((id) => typeof id === 'string' && id)
        : []),
    ])
  );

  const preferCloudSettings = (Number(cloud.updatedAt) || 0) > (local.updatedAt || 0);
  const cloudMinutes =
    cloud.dailyMinutes === 60 || cloud.dailyMinutes === 90 || cloud.dailyMinutes === 120
      ? cloud.dailyMinutes
      : local.dailyMinutes;
  const cloudStart =
    typeof cloud.startDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(cloud.startDate)
      ? cloud.startDate
      : local.startDate;

  return {
    startDate: preferCloudSettings ? cloudStart : local.startDate,
    dailyMinutes: preferCloudSettings ? cloudMinutes : local.dailyMinutes,
    completedWeeks,
    masteredRadicals,
    masteredWords,
    updatedAt: Math.max(local.updatedAt || 0, Number(cloud.updatedAt) || 0),
  };
}

export function toggleChineseWeekCompleted(week: number): ChineseProgressStore {
  const cur = loadChineseProgress();
  const set = new Set(cur.completedWeeks);
  if (set.has(week)) set.delete(week);
  else set.add(week);
  const next: ChineseProgressStore = {
    ...cur,
    completedWeeks: Array.from(set).sort((a, b) => a - b),
    updatedAt: Date.now(),
  };
  saveChineseProgress(next);
  return next;
}

export function toggleChineseRadicalMastered(id: string): ChineseProgressStore {
  const cur = loadChineseProgress();
  const set = new Set(cur.masteredRadicals);
  if (set.has(id)) set.delete(id);
  else set.add(id);
  const next: ChineseProgressStore = {
    ...cur,
    masteredRadicals: Array.from(set),
    updatedAt: Date.now(),
  };
  saveChineseProgress(next);
  return next;
}

export function toggleChineseWordMastered(id: string): ChineseProgressStore {
  const cur = loadChineseProgress();
  const set = new Set(cur.masteredWords);
  if (set.has(id)) set.delete(id);
  else set.add(id);
  const next: ChineseProgressStore = {
    ...cur,
    masteredWords: Array.from(set),
    updatedAt: Date.now(),
  };
  saveChineseProgress(next);
  return next;
}

export function setChineseStartDate(startDate: string): ChineseProgressStore {
  const cur = loadChineseProgress();
  const next: ChineseProgressStore = {
    ...cur,
    startDate,
    updatedAt: Date.now(),
  };
  saveChineseProgress(next);
  return next;
}

export function setChineseDailyMinutes(dailyMinutes: DailyStudyBudget): ChineseProgressStore {
  const cur = loadChineseProgress();
  const next: ChineseProgressStore = {
    ...cur,
    dailyMinutes,
    updatedAt: Date.now(),
  };
  saveChineseProgress(next);
  return next;
}

export function computeCurrentStudyWeek(startDate: string): number {
  const start = new Date(`${startDate}T00:00:00`);
  if (Number.isNaN(start.getTime())) return 1;
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - start.getTime()) / 86400000);
  if (diffDays < 0) return 1;
  return Math.min(52, Math.floor(diffDays / 7) + 1);
}
