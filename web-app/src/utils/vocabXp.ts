import { scheduleCloudProgressPush } from './cloudProgressSync';

export const RPG_PROFILE_KEY = 'vocabStudio:rpgDungeonProfile:v1';
export const VOCAB_XP_UPDATED_EVENT = 'vocabStudio:xpUpdated';

export interface VocabXpProfile {
  xp: number;
  wins: number;
  bestCombo: number;
  bossesSlain: number;
}

export const DEFAULT_XP_PROFILE: VocabXpProfile = {
  xp: 0,
  wins: 0,
  bestCombo: 0,
  bossesSlain: 0,
};

export function loadVocabXpProfile(): VocabXpProfile {
  try {
    const raw = localStorage.getItem(RPG_PROFILE_KEY);
    if (!raw) return { ...DEFAULT_XP_PROFILE };
    const parsed = JSON.parse(raw) as Partial<VocabXpProfile>;
    return {
      xp: Number(parsed.xp) || 0,
      wins: Number(parsed.wins) || 0,
      bestCombo: Number(parsed.bestCombo) || 0,
      bossesSlain: Number(parsed.bossesSlain) || 0,
    };
  } catch {
    return { ...DEFAULT_XP_PROFILE };
  }
}

export function saveVocabXpProfile(profile: VocabXpProfile): void {
  try {
    localStorage.setItem(RPG_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage quota errors
  }
}

export interface XpGainDetail {
  prevXp: number;
  nextXp: number;
  delta: number;
  source?: string;
}

/**
 * Adds XP to the unified cross-device Vocab XP balance (shared across Mini-Games,
 * Quizzes, Flashcards, Spelling, and the Grand Fine Art Museum), notifies listeners,
 * and schedules Google Sheets cloud sync.
 */
export function addVocabXp(
  amount: number,
  options?: {
    combo?: number;
    win?: boolean;
    bossSlain?: boolean;
    source?: string;
  }
): VocabXpProfile {
  const delta = Math.max(0, Math.round(amount));
  const prev = loadVocabXpProfile();
  const next: VocabXpProfile = {
    xp: prev.xp + delta,
    wins: prev.wins + (options?.win ? 1 : 0),
    bestCombo: Math.max(prev.bestCombo, options?.combo || 0),
    bossesSlain: prev.bossesSlain + (options?.bossSlain ? 1 : 0),
  };
  saveVocabXpProfile(next);

  if (typeof window !== 'undefined' && delta > 0) {
    window.dispatchEvent(
      new CustomEvent<XpGainDetail>(VOCAB_XP_UPDATED_EVENT, {
        detail: { prevXp: prev.xp, nextXp: next.xp, delta, source: options?.source },
      })
    );
  }
  scheduleCloudProgressPush();
  return next;
}
