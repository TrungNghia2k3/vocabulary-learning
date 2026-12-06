import type { VocabItem } from '../types';

export type GameTabId = 'match' | 'boss' | 'rain' | 'puzzle' | 'story';

export interface WordSrsRecord {
  /** 0 = new/unseen, 1 = 1d, 2 = 3d, 3 = 7d, 4 = 14d (learned), 5 = 30d (mastered) */
  box: number;
  nextDue: number;
  seen: number;
  correct: number;
  wrong: number;
  streak: number;
  lastSeen: number;
  todayKey: string;
  todayCount: number;
  todayCorrect: number;
}

export interface DailyPlanState {
  dateKey: string;
  focusDeck: string;
  focusTopic: string;
  wordIds: string[];
  extraBatches: number;
  attemptsToday: number;
  correctToday: number;
  gamesPlayedToday: GameTabId[];
  topicOffset: number;
}

export interface GameSrsStore {
  records: Record<string, WordSrsRecord>;
  daily: DailyPlanState | null;
  autoPilotEnabled: boolean;
}

export interface DailyStudyPlan {
  dateKey: string;
  focusDeck: string;
  focusTopic: string;
  /** Curated active pool for today (~24-32 words, ordered by SRS urgency) */
  activeItems: VocabItem[];
  /** Items from today's focus topic (for coherent Story Weaver stories) */
  focusTopicItems: VocabItem[];
  /** Breakdown counts inside today's active pool */
  weakCount: number;
  dueCount: number;
  newCount: number;
  inProgressCount: number;
  /** Today's practice stats */
  attemptsToday: number;
  correctToday: number;
  dailyGoalAttempts: number;
  wordsPracticedToday: number;
  wordsRepeated3xToday: number;
  gamesPlayedToday: GameTabId[];
  /** Overall library mastery stats */
  totalLibraryWords: number;
  masteredWords: number; // box >= 4 or learned
  learningWords: number; // box 1..3
  unseenWords: number; // box 0
  dueTotalLibrary: number;
  topicCompletionPct: number;
  totalTopics: number;
  completedTopics: number;
}

const STORAGE_KEY = 'vocabStudio:gameSrs:v1';
const DAY_MS = 24 * 60 * 60 * 1000;
const BOX_INTERVAL_DAYS = [0, 1, 3, 7, 14, 30] as const;

export const ALL_GAME_TABS: GameTabId[] = ['match', 'boss', 'rain', 'puzzle', 'story'];

export function getLocalDateKey(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadGameSrsStore(): GameSrsStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { records: {}, daily: null, autoPilotEnabled: true };
    }
    const parsed = JSON.parse(raw) as Partial<GameSrsStore>;
    return {
      records: parsed.records && typeof parsed.records === 'object' ? parsed.records : {},
      daily: parsed.daily && typeof parsed.daily === 'object' ? parsed.daily : null,
      autoPilotEnabled: parsed.autoPilotEnabled !== false,
    };
  } catch {
    return { records: {}, daily: null, autoPilotEnabled: true };
  }
}

export function saveGameSrsStore(store: GameSrsStore): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage quota errors
  }
}

export function setAutoPilotPreference(enabled: boolean): GameSrsStore {
  const store = loadGameSrsStore();
  const next: GameSrsStore = { ...store, autoPilotEnabled: enabled };
  saveGameSrsStore(next);
  return next;
}

interface TopicBucket {
  deck: string;
  topic: string;
  key: string;
  items: VocabItem[];
}

function buildTopicBuckets(allStudyItems: VocabItem[]): TopicBucket[] {
  const map = new Map<string, TopicBucket>();
  for (const item of allStudyItems) {
    if (!item.word.trim() || !item.meaning.trim()) continue;
    const deck = item.deck || 'Comprehensible Input';
    const topic = (item.section || item.deck || 'General').trim();
    const key = `${deck}::${topic}`;
    const existing = map.get(key);
    if (existing) {
      existing.items.push(item);
    } else {
      map.set(key, { deck, topic, key, items: [item] });
    }
  }
  return Array.from(map.values());
}

function pickFocusTopicBucket(
  buckets: TopicBucket[],
  records: Record<string, WordSrsRecord>,
  learnedIds: Set<string>,
  topicOffset: number
): TopicBucket | null {
  if (buckets.length === 0) return null;
  // Prefer buckets that still have unseen / unlearned words
  const unfinished = buckets.filter((b) =>
    b.items.some((it) => {
      const rec = records[it.id];
      return (!rec || rec.box === 0) && !learnedIds.has(it.id);
    })
  );
  const candidates = unfinished.length > 0 ? unfinished : buckets;
  const idx = ((topicOffset % candidates.length) + candidates.length) % candidates.length;
  return candidates[idx];
}

function composeDailyWordIds(
  allStudyItems: VocabItem[],
  focusBucket: TopicBucket | null,
  records: Record<string, WordSrsRecord>,
  learnedIds: Set<string>,
  nowMs: number,
  extraBatches: number
): string[] {
  const valid = allStudyItems.filter((it) => it.word.trim() && it.meaning.trim());
  const pickedIds: string[] = [];
  const seen = new Set<string>();

  const add = (id: string) => {
    if (seen.has(id)) return false;
    seen.add(id);
    pickedIds.push(id);
    return true;
  };

  // 1. Struggling / Weak words (box 1 with mistakes or streak === 0 after wrong) -> up to 8
  const weak = valid
    .filter((it) => {
      const r = records[it.id];
      return r && r.box <= 1 && r.wrong > 0;
    })
    .sort((a, b) => {
      const ra = records[a.id];
      const rb = records[b.id];
      // Higher wrong ratio & more recent mistakes first
      return rb.wrong - rb.streak - (ra.wrong - ra.streak) || rb.lastSeen - ra.lastSeen;
    });
  for (const it of weak.slice(0, 8)) add(it.id);

  // 2. Due Spaced Repetition reviews (nextDue <= now) -> up to 12
  const due = valid
    .filter((it) => {
      const r = records[it.id];
      return r && r.box >= 1 && r.nextDue <= nowMs && !seen.has(it.id);
    })
    .sort((a, b) => records[a.id].nextDue - records[b.id].nextDue);
  for (const it of due.slice(0, 12)) add(it.id);

  // 3. Active in-progress words (box 1..2 not yet solid) -> up to 6 so they repeat across days
  const inProgress = valid
    .filter((it) => {
      const r = records[it.id];
      return r && r.box >= 1 && r.box <= 2 && !seen.has(it.id);
    })
    .sort((a, b) => records[a.id].seen - records[b.id].seen);
  for (const it of inProgress.slice(0, 6)) add(it.id);

  // 4. Today's Focus Topic new words: 12 base + 10 per extra batch requested
  const newQuota = 12 + extraBatches * 10;
  if (focusBucket) {
    const unseenInTopic = focusBucket.items.filter((it) => {
      const r = records[it.id];
      return (!r || r.box === 0) && !learnedIds.has(it.id) && !seen.has(it.id);
    });
    for (const it of unseenInTopic.slice(0, newQuota)) add(it.id);

    // If focus topic has fewer unseen words than quota, top up with other words in focus topic
    if (pickedIds.length < 18) {
      for (const it of focusBucket.items) {
        if (pickedIds.length >= 24) break;
        add(it.id);
      }
    }
  }

  // 5. Fallback if still < 18 words (e.g., tiny deck or almost all mastered): pull from global unseen/oldest
  if (pickedIds.length < 18) {
    const rest = valid
      .filter((it) => !seen.has(it.id))
      .sort((a, b) => (records[a.id]?.lastSeen || 0) - (records[b.id]?.lastSeen || 0));
    for (const it of rest) {
      if (pickedIds.length >= 24) break;
      add(it.id);
    }
  }

  return pickedIds;
}

/**
 * Ensures today's DailyPlanState exists and returns the rich DailyStudyPlan
 * ready for the Auto-Pilot UI and all 5 mini-games.
 */
export function getOrBuildDailyPlan(
  allStudyItems: VocabItem[],
  learnedIds: Set<string>,
  storeInput?: GameSrsStore
): { store: GameSrsStore; plan: DailyStudyPlan } {
  const store = storeInput ?? loadGameSrsStore();
  const todayKey = getLocalDateKey();
  const nowMs = Date.now();
  const buckets = buildTopicBuckets(allStudyItems);
  const itemById = new Map(allStudyItems.map((it) => [it.id, it]));

  let daily = store.daily;
  let dirty = false;

  if (!daily || daily.dateKey !== todayKey) {
    // Fresh day! Advance topic offset if previous day's topic is now mostly started
    const nextOffset = daily ? daily.topicOffset : 0;
    const focusBucket = pickFocusTopicBucket(buckets, store.records, learnedIds, nextOffset);
    const wordIds = composeDailyWordIds(
      allStudyItems,
      focusBucket,
      store.records,
      learnedIds,
      nowMs,
      0
    );
    daily = {
      dateKey: todayKey,
      focusDeck: focusBucket?.deck || 'Comprehensible Input',
      focusTopic: focusBucket?.topic || 'ALL',
      wordIds,
      extraBatches: 0,
      attemptsToday: 0,
      correctToday: 0,
      gamesPlayedToday: [],
      topicOffset: nextOffset,
    };
    dirty = true;
  } else {
    // Validate existing wordIds still exist in current library
    const validIds = daily.wordIds.filter((id) => itemById.has(id));
    if (validIds.length < Math.min(12, allStudyItems.length)) {
      const focusBucket =
        buckets.find((b) => b.deck === daily!.focusDeck && b.topic === daily!.focusTopic) ||
        pickFocusTopicBucket(buckets, store.records, learnedIds, daily.topicOffset);
      const refreshedIds = composeDailyWordIds(
        allStudyItems,
        focusBucket,
        store.records,
        learnedIds,
        nowMs,
        daily.extraBatches
      );
      daily = {
        ...daily,
        focusDeck: focusBucket?.deck || daily.focusDeck,
        focusTopic: focusBucket?.topic || daily.focusTopic,
        wordIds: refreshedIds,
      };
      dirty = true;
    }
  }

  const nextStore: GameSrsStore = dirty ? { ...store, daily } : store;
  if (dirty) saveGameSrsStore(nextStore);

  // Order today's active items by live SRS urgency so missed & under-repeated words surface first!
  const activeRaw = daily.wordIds
    .map((id) => itemById.get(id))
    .filter((it): it is VocabItem => Boolean(it));

  const activeItems = [...activeRaw].sort((a, b) => {
    const ra = nextStore.records[a.id];
    const rb = nextStore.records[b.id];
    const aToday = ra?.todayKey === todayKey ? ra.todayCount : 0;
    const bToday = rb?.todayKey === todayKey ? rb.todayCount : 0;
    const aMissed = ra && ra.wrong > 0 && ra.streak === 0 ? 1 : 0;
    const bMissed = rb && rb.wrong > 0 && rb.streak === 0 ? 1 : 0;
    if (aMissed !== bMissed) return bMissed - aMissed; // Missed words ALWAYS first
    if (aToday !== bToday) return aToday - bToday; // Least practiced today next
    return (ra?.box || 0) - (rb?.box || 0);
  });

  // Compute counts inside today's active pool
  let weakCount = 0;
  let dueCount = 0;
  let newCount = 0;
  let inProgressCount = 0;
  let wordsPracticedToday = 0;
  let wordsRepeated3xToday = 0;

  for (const it of activeItems) {
    const r = nextStore.records[it.id];
    const tc = r?.todayKey === todayKey ? r.todayCount : 0;
    if (tc > 0) wordsPracticedToday += 1;
    if (tc >= 3) wordsRepeated3xToday += 1;

    if (!r || r.box === 0) {
      newCount += 1;
    } else if (r.box <= 1 && r.wrong > 0) {
      weakCount += 1;
    } else if (r.nextDue <= nowMs) {
      dueCount += 1;
    } else {
      inProgressCount += 1;
    }
  }

  // Focus topic items (for Story Weaver coherence!)
  const focusBucket = buckets.find(
    (b) => b.deck === daily!.focusDeck && b.topic === daily!.focusTopic
  );
  const focusTopicItems = focusBucket
    ? [...focusBucket.items].sort((a, b) => {
        const aInToday = daily!.wordIds.includes(a.id) ? 0 : 1;
        const bInToday = daily!.wordIds.includes(b.id) ? 0 : 1;
        return aInToday - bInToday;
      })
    : activeItems;

  // Library-wide mastery stats
  let masteredWords = 0;
  let learningWords = 0;
  let unseenWords = 0;
  let dueTotalLibrary = 0;
  for (const it of allStudyItems) {
    const r = nextStore.records[it.id];
    if (learnedIds.has(it.id) || (r && r.box >= 4)) {
      masteredWords += 1;
    } else if (r && r.box >= 1) {
      learningWords += 1;
    } else {
      unseenWords += 1;
    }
    if (r && r.box >= 1 && r.nextDue <= nowMs) {
      dueTotalLibrary += 1;
    }
  }

  let completedTopics = 0;
  for (const b of buckets) {
    const doneInBucket = b.items.filter(
      (it) => learnedIds.has(it.id) || (nextStore.records[it.id]?.box || 0) >= 3
    ).length;
    if (b.items.length > 0 && doneInBucket >= b.items.length * 0.8) {
      completedTopics += 1;
    }
  }

  const focusDone = focusBucket
    ? focusBucket.items.filter(
        (it) => learnedIds.has(it.id) || (nextStore.records[it.id]?.box || 0) >= 2
      ).length
    : 0;
  const topicCompletionPct =
    focusBucket && focusBucket.items.length > 0
      ? Math.round((focusDone / focusBucket.items.length) * 100)
      : 0;

  const dailyGoalAttempts = Math.max(24, Math.min(45, activeItems.length * 2));

  return {
    store: nextStore,
    plan: {
      dateKey: todayKey,
      focusDeck: daily.focusDeck,
      focusTopic: daily.focusTopic,
      activeItems,
      focusTopicItems,
      weakCount,
      dueCount,
      newCount,
      inProgressCount,
      attemptsToday: daily.attemptsToday,
      correctToday: daily.correctToday,
      dailyGoalAttempts,
      wordsPracticedToday,
      wordsRepeated3xToday,
      gamesPlayedToday: daily.gamesPlayedToday,
      totalLibraryWords: allStudyItems.length,
      masteredWords,
      learningWords,
      unseenWords,
      dueTotalLibrary,
      topicCompletionPct,
      totalTopics: buckets.length,
      completedTopics,
    },
  };
}

/**
 * Records a single word practice outcome from ANY mini-game.
 * Returns updated store and whether the word just reached mastery (box >= 4)
 * so the caller can auto-sync to `learnedIds`.
 */
export function recordSrsWordAttempt(
  wordId: string,
  isCorrect: boolean,
  gameTab: GameTabId
): { store: GameSrsStore; newlyMastered: boolean } {
  const store = loadGameSrsStore();
  const todayKey = getLocalDateKey();
  const nowMs = Date.now();

  const prev: WordSrsRecord = store.records[wordId] || {
    box: 0,
    nextDue: 0,
    seen: 0,
    correct: 0,
    wrong: 0,
    streak: 0,
    lastSeen: 0,
    todayKey,
    todayCount: 0,
    todayCorrect: 0,
  };

  const isSameDay = prev.todayKey === todayKey;
  const nextTodayCount = (isSameDay ? prev.todayCount : 0) + 1;
  const nextTodayCorrect = (isSameDay ? prev.todayCorrect : 0) + (isCorrect ? 1 : 0);

  let nextBox = prev.box;
  let nextDue = prev.nextDue;
  let nextStreak = prev.streak;

  if (isCorrect) {
    nextStreak = prev.streak + 1;
    if (prev.box === 0) {
      // First successful recall -> enters Box 1 (review tomorrow)
      nextBox = 1;
      nextDue = nowMs + BOX_INTERVAL_DAYS[1] * DAY_MS;
    } else if (nowMs >= prev.nextDue) {
      // Spaced review was actually due -> promote!
      nextBox = Math.min(5, prev.box + 1);
      nextDue = nowMs + BOX_INTERVAL_DAYS[nextBox] * DAY_MS;
    } else if (prev.box === 1 && nextTodayCorrect >= 3 && nextStreak >= 3) {
      // Solidly drilled 3x cleanly in one day -> graduate from Box 1 to Box 2 (3 days)
      nextBox = 2;
      nextDue = nowMs + BOX_INTERVAL_DAYS[2] * DAY_MS;
    }
  } else {
    // Missed! Drop back to Box 1 and mark immediately due so it repeats right away
    nextStreak = 0;
    nextBox = 1;
    nextDue = nowMs;
  }

  const nextRec: WordSrsRecord = {
    box: nextBox,
    nextDue,
    seen: prev.seen + 1,
    correct: prev.correct + (isCorrect ? 1 : 0),
    wrong: prev.wrong + (isCorrect ? 0 : 1),
    streak: nextStreak,
    lastSeen: nowMs,
    todayKey,
    todayCount: nextTodayCount,
    todayCorrect: nextTodayCorrect,
  };

  const nextRecords = { ...store.records, [wordId]: nextRec };
  let nextDaily = store.daily;
  if (nextDaily && nextDaily.dateKey === todayKey) {
    const gamesPlayed = nextDaily.gamesPlayedToday.includes(gameTab)
      ? nextDaily.gamesPlayedToday
      : [...nextDaily.gamesPlayedToday, gameTab];
    // If missed word wasn't in today's pool, add it so it repeats!
    const wordIds =
      !isCorrect && !nextDaily.wordIds.includes(wordId)
        ? [wordId, ...nextDaily.wordIds]
        : nextDaily.wordIds;
    nextDaily = {
      ...nextDaily,
      wordIds,
      attemptsToday: nextDaily.attemptsToday + 1,
      correctToday: nextDaily.correctToday + (isCorrect ? 1 : 0),
      gamesPlayedToday: gamesPlayed,
    };
  }

  const nextStore: GameSrsStore = {
    ...store,
    records: nextRecords,
    daily: nextDaily,
  };
  saveGameSrsStore(nextStore);

  const newlyMastered = isCorrect && prev.box < 4 && nextBox >= 4;
  return { store: nextStore, newlyMastered };
}

/**
 * Adds +10 fresh words from today's focus topic (or next topic if finished)
 * when the user wants to keep going beyond today's default quota.
 */
export function expandTodayPlan(
  allStudyItems: VocabItem[],
  learnedIds: Set<string>
): GameSrsStore {
  const store = loadGameSrsStore();
  const todayKey = getLocalDateKey();
  const nowMs = Date.now();
  const buckets = buildTopicBuckets(allStudyItems);
  const current = store.daily;
  const nextExtra = (current?.dateKey === todayKey ? current.extraBatches : 0) + 1;
  const offset = current?.dateKey === todayKey ? current.topicOffset : 0;
  const focusBucket = pickFocusTopicBucket(buckets, store.records, learnedIds, offset);

  const existingIds = current?.dateKey === todayKey ? [...current.wordIds] : [];
  const seen = new Set(existingIds);

  // Pull up to 10 fresh unseen words from focusBucket (or next unfinished bucket)
  let added = 0;
  const addFromBucket = (b: TopicBucket) => {
    for (const it of b.items) {
      if (added >= 10) break;
      const r = store.records[it.id];
      if ((!r || r.box === 0) && !learnedIds.has(it.id) && !seen.has(it.id)) {
        seen.add(it.id);
        existingIds.push(it.id);
        added += 1;
      }
    }
  };
  if (focusBucket) addFromBucket(focusBucket);
  if (added < 10) {
    for (const b of buckets) {
      if (added >= 10) break;
      addFromBucket(b);
    }
  }
  if (added === 0) {
    // Fallback: pull overdue or oldest reviewed words
    const fallback = allStudyItems
      .filter((it) => !seen.has(it.id))
      .sort((a, b) => (store.records[a.id]?.lastSeen || 0) - (store.records[b.id]?.lastSeen || 0));
    for (const it of fallback.slice(0, 10)) {
      seen.add(it.id);
      existingIds.push(it.id);
    }
  }

  const nextStore: GameSrsStore = {
    ...store,
    daily: {
      dateKey: todayKey,
      focusDeck: focusBucket?.deck || current?.focusDeck || 'Comprehensible Input',
      focusTopic: focusBucket?.topic || current?.focusTopic || 'ALL',
      wordIds: existingIds.length > 0
        ? existingIds
        : composeDailyWordIds(allStudyItems, focusBucket, store.records, learnedIds, nowMs, nextExtra),
      extraBatches: nextExtra,
      attemptsToday: current?.dateKey === todayKey ? current.attemptsToday : 0,
      correctToday: current?.dateKey === todayKey ? current.correctToday : 0,
      gamesPlayedToday: current?.dateKey === todayKey ? current.gamesPlayedToday : [],
      topicOffset: offset,
    },
  };
  saveGameSrsStore(nextStore);
  return nextStore;
}

/**
 * Cycles today's focus topic to the next unfinished topic in the curriculum.
 */
export function rotateTodayFocusTopic(
  allStudyItems: VocabItem[],
  learnedIds: Set<string>
): GameSrsStore {
  const store = loadGameSrsStore();
  const todayKey = getLocalDateKey();
  const nowMs = Date.now();
  const buckets = buildTopicBuckets(allStudyItems);
  const current = store.daily;
  const nextOffset = (current?.dateKey === todayKey ? current.topicOffset : 0) + 1;
  const focusBucket = pickFocusTopicBucket(buckets, store.records, learnedIds, nextOffset);
  const wordIds = composeDailyWordIds(
    allStudyItems,
    focusBucket,
    store.records,
    learnedIds,
    nowMs,
    0
  );

  const nextStore: GameSrsStore = {
    ...store,
    daily: {
      dateKey: todayKey,
      focusDeck: focusBucket?.deck || 'Comprehensible Input',
      focusTopic: focusBucket?.topic || 'ALL',
      wordIds,
      extraBatches: 0,
      attemptsToday: current?.dateKey === todayKey ? current.attemptsToday : 0,
      correctToday: current?.dateKey === todayKey ? current.correctToday : 0,
      gamesPlayedToday: current?.dateKey === todayKey ? current.gamesPlayedToday : [],
      topicOffset: nextOffset,
    },
  };
  saveGameSrsStore(nextStore);
  return nextStore;
}

/**
 * Picks a fun random next mini-game, preferring games not yet played today
 * and never repeating the currently active game.
 */
export function pickSmartRandomGame(
  currentGame: GameTabId,
  gamesPlayedToday: GameTabId[]
): GameTabId {
  const unplayedOthers = ALL_GAME_TABS.filter(
    (g) => g !== currentGame && !gamesPlayedToday.includes(g)
  );
  const pool =
    unplayedOthers.length > 0
      ? unplayedOthers
      : ALL_GAME_TABS.filter((g) => g !== currentGame);
  return pool[Math.floor(Math.random() * pool.length)];
}
