import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Brain,
  Check,
  ChevronDown,
  ChevronUp,
  CloudRain,
  Crown,
  Dices,
  Flame,
  Gamepad2,
  Heart,
  Lightbulb,
  Palette,
  Play,
  Plus,
  Puzzle,
  RefreshCw,
  RotateCcw,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Swords,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import type { Accent, VocabItem } from '../types';
import { speakText, stopSpeaking } from '../utils/speech';
import { getUrlParam, syncUrlParams } from '../utils/urlParams';
import {
  isSfxMuted,
  playAttackHit,
  playCritHit,
  playErrorThud,
  playLevelUp,
  playMatchChime,
  playPlayerHurt,
  playTileTap,
  playVictoryFanfare,
  setSfxMuted,
} from '../utils/gameSfx';
import {
  expandTodayPlan,
  getOrBuildDailyPlan,
  loadGameSrsStore,
  pickSmartRandomGame,
  recordSrsWordAttempt,
  rotateTodayFocusTopic,
  setAutoPilotPreference,
  type GameSrsStore,
  type GameTabId,
} from '../utils/gameSrsEngine';
import {
  CLOUD_PROGRESS_UPDATED_EVENT,
  scheduleCloudProgressPush,
} from '../utils/cloudProgressSync';
import { addVocabXp, VOCAB_XP_UPDATED_EVENT } from '../utils/vocabXp';
import {
  MASTERPIECE_ARTWORKS,
  getNextLockedArtwork,
  getUnlockedArtworks,
} from '../data/artGalleryData';
import {
  FOOTBALL_LEGENDS,
  getNextLockedFootballLegend,
  getUnlockedFootballLegends,
} from '../data/footballLegendsData';
import { WordRainGame } from './games/WordRainGame';
import { WordPuzzleGame } from './games/WordPuzzleGame';
import { StoryWeaverGame } from './games/StoryWeaverGame';

interface VocabGamesViewProps {
  items: VocabItem[];
  allStudyItems?: VocabItem[];
  learnedIds: Set<string>;
  onToggleLearned: (id: string) => void;
  onMarkLearned?: (id: string) => void;
  onOpenGallery?: () => void;
  accent: Accent;
  deckLabel: string;
  selectedDeck?: string;
  selectedTopic?: string;
}

type GameTab = GameTabId;

// ============================================================================
// SHARED HELPERS & PERSISTENCE
// ============================================================================

const MATCH_BEST_KEY = 'vocabStudio:matchBlitzBest:v1';
const RPG_PROFILE_KEY = 'vocabStudio:rpgDungeonProfile:v1';

interface RpgProfile {
  xp: number;
  wins: number;
  bestCombo: number;
  bossesSlain: number;
}

const DEFAULT_RPG_PROFILE: RpgProfile = {
  xp: 0,
  wins: 0,
  bestCombo: 0,
  bossesSlain: 0,
};

function loadRpgProfile(): RpgProfile {
  try {
    const raw = localStorage.getItem(RPG_PROFILE_KEY);
    if (!raw) return DEFAULT_RPG_PROFILE;
    const parsed = JSON.parse(raw) as Partial<RpgProfile>;
    return {
      xp: Number(parsed.xp) || 0,
      wins: Number(parsed.wins) || 0,
      bestCombo: Number(parsed.bestCombo) || 0,
      bossesSlain: Number(parsed.bossesSlain) || 0,
    };
  } catch {
    return DEFAULT_RPG_PROFILE;
  }
}

function saveRpgProfile(p: RpgProfile): void {
  try {
    localStorage.setItem(RPG_PROFILE_KEY, JSON.stringify(p));
  } catch {
    // ignore
  }
}

function getLevelInfo(xp: number) {
  // Smooth curve: Lv 1 = 0..119, Lv 2 = 120..279, etc.
  let level = 1;
  let remaining = xp;
  let need = 120;
  while (remaining >= need) {
    remaining -= need;
    level += 1;
    need = Math.round(120 + (level - 1) * 45);
  }
  const titles = [
    'Tân binh Từ vựng',
    'Người gác chữ',
    'Thợ săn Collocation',
    'Kiếm sĩ Ngữ cảnh',
    'Hiệp sĩ Band 7.0',
    'Pháp sư Từ vựng',
    'Đại cao thủ IELTS',
    'Huyền thoại Ngôn ngữ',
  ];
  const title = titles[Math.min(Math.floor((level - 1) / 2), titles.length - 1)];
  return { level, currentXp: remaining, nextLevelXp: need, title };
}

function loadBestTimes(): Record<string, number> {
  try {
    const raw = localStorage.getItem(MATCH_BEST_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function saveBestTime(key: string, sec: number): void {
  try {
    const map = loadBestTimes();
    map[key] = sec;
    localStorage.setItem(MATCH_BEST_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shortMeaning(meaning: string): string {
  const clean = meaning.replace(/\s+/g, ' ').trim();
  if (clean.length <= 52) return clean;
  const cut = clean.split(/[;•\n]/)[0]?.trim() || clean;
  return cut.length <= 58 ? cut : `${cut.slice(0, 55)}…`;
}

function maskWordInSentence(sentence: string, word: string): string {
  const escaped = word.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (!escaped) return sentence;
  const rx = new RegExp(`\\b${escaped}[a-z]*\\b`, 'gi');
  return sentence.replace(rx, '_______');
}

function pickPrioritizedWords(
  items: VocabItem[],
  learnedIds: Set<string>,
  count: number,
  prioritizeUnlearned: boolean,
  preserveOrder = false
): VocabItem[] {
  const valid = items.filter((it) => it.word.trim() && it.meaning.trim());
  if (valid.length <= count) return shuffleArray(valid);
  if (preserveOrder) {
    // Take from top urgent window (slightly wider than count for variety) then shuffle
    const windowSize = Math.min(valid.length, Math.max(count + 4, Math.ceil(count * 1.5)));
    return shuffleArray(valid.slice(0, windowSize)).slice(0, count);
  }
  if (!prioritizeUnlearned) {
    return shuffleArray(valid).slice(0, count);
  }
  const unlearned = shuffleArray(valid.filter((it) => !learnedIds.has(it.id)));
  const learned = shuffleArray(valid.filter((it) => learnedIds.has(it.id)));
  return [...unlearned, ...learned].slice(0, count);
}

// ============================================================================
// GAME 1: WORD MATCH BLITZ (NỐI CẶP TỐC ĐỘ)
// ============================================================================

interface MatchTile {
  uid: string;
  wordId: string;
  side: 'en' | 'vi';
  label: string;
  sublabel?: string;
  imageUrl?: string;
  item: VocabItem;
}

function WordMatchBlitz({
  items,
  learnedIds,
  onToggleLearned,
  accent,
  deckLabel,
  onEarnXp,
  onWordResult,
  preserveOrder = false,
}: {
  items: VocabItem[];
  learnedIds: Set<string>;
  onToggleLearned: (id: string) => void;
  accent: Accent;
  deckLabel: string;
  onEarnXp: (amount: number, combo: number) => void;
  onWordResult?: (wordId: string, correct: boolean) => void;
  preserveOrder?: boolean;
}) {
  const [pairCount, setPairCount] = useState<6 | 8 | 10>(6);
  const [prioritizeUnlearned, setPrioritizeUnlearned] = useState(true);
  const [autoSpeakMatch, setAutoSpeakMatch] = useState(true);

  const [roundItems, setRoundItems] = useState<VocabItem[]>([]);
  const [tiles, setTiles] = useState<MatchTile[]>([]);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [wrongPair, setWrongPair] = useState<[string, string] | null>(null);
  const [justMatchedId, setJustMatchedId] = useState<string | null>(null);
  const [missedWordIds, setMissedWordIds] = useState<Set<string>>(new Set());

  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [penaltySec, setPenaltySec] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [status, setStatus] = useState<'ready' | 'playing' | 'won'>('ready');
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [popBanner, setPopBanner] = useState<{ text: string; tone: 'good' | 'bad' } | null>(null);
  const [bestTimes, setBestTimes] = useState<Record<string, number>>(() => loadBestTimes());

  const startTimeRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);
  const popTimerRef = useRef<number | null>(null);

  const bestKey = `${deckLabel}::${pairCount}`;
  const currentBest = bestTimes[bestKey];

  const showBanner = (text: string, tone: 'good' | 'bad') => {
    setPopBanner({ text, tone });
    if (popTimerRef.current) window.clearTimeout(popTimerRef.current);
    popTimerRef.current = window.setTimeout(() => setPopBanner(null), 900);
  };

  const stopTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopTimer();
      if (popTimerRef.current) window.clearTimeout(popTimerRef.current);
      stopSpeaking();
    };
  }, [stopTimer]);

  const startRound = useCallback(
    (reuseItems?: VocabItem[]) => {
      stopTimer();
      stopSpeaking();
      const chosen =
        reuseItems && reuseItems.length >= 2
          ? reuseItems
          : pickPrioritizedWords(items, learnedIds, pairCount, prioritizeUnlearned, preserveOrder);

      const newTiles: MatchTile[] = shuffleArray(
        chosen.flatMap((it) => [
          {
            uid: `${it.id}::en`,
            wordId: it.id,
            side: 'en' as const,
            label: it.word,
            sublabel: accent === 'en-GB' ? it.phoneticUk || it.phoneticUs : it.phoneticUs || it.phoneticUk,
            item: it,
          },
          {
            uid: `${it.id}::vi`,
            wordId: it.id,
            side: 'vi' as const,
            label: shortMeaning(it.meaning),
            sublabel: it.partOfSpeech,
            imageUrl: it.imageUrl,
            item: it,
          },
        ])
      );

      setRoundItems(chosen);
      setTiles(newTiles);
      setMatchedIds(new Set());
      setSelectedUid(null);
      setWrongPair(null);
      setJustMatchedId(null);
      setMissedWordIds(new Set());
      setCombo(0);
      setMaxCombo(0);
      setScore(0);
      setMistakes(0);
      setPenaltySec(0);
      setElapsedMs(0);
      setIsNewRecord(false);
      setPopBanner(null);
      setStatus('playing');

      startTimeRef.current = performance.now();
      timerRef.current = window.setInterval(() => {
        setElapsedMs(performance.now() - startTimeRef.current);
      }, 100);
    },
    [accent, items, learnedIds, pairCount, preserveOrder, prioritizeUnlearned, stopTimer]
  );

  // Reset to ready when deck or pairCount changes
  useEffect(() => {
    stopTimer();
    setStatus('ready');
  }, [deckLabel, pairCount, stopTimer]);

  const handleTileClick = (tile: MatchTile) => {
    if (status !== 'playing') return;
    if (matchedIds.has(tile.wordId)) return;
    if (wrongPair) return;

    if (!selectedUid) {
      playTileTap();
      setSelectedUid(tile.uid);
      return;
    }

    if (selectedUid === tile.uid) {
      setSelectedUid(null);
      return;
    }

    const first = tiles.find((t) => t.uid === selectedUid);
    if (!first) {
      setSelectedUid(tile.uid);
      return;
    }

    // If user tapped two cards of the SAME side (EN + EN or VI + VI), smoothly switch selection!
    if (first.side === tile.side) {
      playTileTap();
      setSelectedUid(tile.uid);
      return;
    }

    if (first.wordId === tile.wordId) {
      // MATCH!
      const nextCombo = combo + 1;
      const points = 100 + Math.min(nextCombo - 1, 8) * 25;
      playMatchChime(nextCombo);
      if (autoSpeakMatch) {
        speakText(tile.item.word, accent, 1.0);
      }

      const nextMatched = new Set(matchedIds);
      nextMatched.add(tile.wordId);
      setMatchedIds(nextMatched);
      setSelectedUid(null);
      setJustMatchedId(tile.wordId);
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));
      setScore((s) => s + points);
      if (!missedWordIds.has(tile.wordId)) {
        onWordResult?.(tile.wordId, true);
      }
      showBanner(
        nextCombo >= 2 ? `+${points} · COMBO x${nextCombo}! 🔥` : `+${points} Chuẩn xác!`,
        'good'
      );
      window.setTimeout(() => setJustMatchedId(null), 320);

      // Check win
      if (nextMatched.size === roundItems.length) {
        stopTimer();
        const finalSec = Number(
          (((performance.now() - startTimeRef.current) / 1000) + penaltySec).toFixed(1)
        );
        setElapsedMs((finalSec - penaltySec) * 1000);
        setStatus('won');
        playVictoryFanfare();

        const prevBest = bestTimes[bestKey];
        if (prevBest === undefined || finalSec < prevBest) {
          saveBestTime(bestKey, finalSec);
          setBestTimes(loadBestTimes());
          setIsNewRecord(true);
        }
        const xpEarned = Math.max(25, roundItems.length * 8 + Math.max(0, 15 - mistakes * 3));
        onEarnXp(xpEarned, Math.max(maxCombo, nextCombo));
      }
    } else {
      // MISMATCH!
      playErrorThud();
      setWrongPair([first.uid, tile.uid]);
      setSelectedUid(null);
      setCombo(0);
      setMistakes((m) => m + 1);
      setPenaltySec((p) => p + 1.5);
      setMissedWordIds((prev) => {
        const next = new Set(prev);
        next.add(first.wordId);
        next.add(tile.wordId);
        return next;
      });
      onWordResult?.(first.wordId, false);
      if (tile.wordId !== first.wordId) {
        onWordResult?.(tile.wordId, false);
      }
      showBanner('Trật nhịp! +1.5s', 'bad');
      window.setTimeout(() => setWrongPair(null), 420);
    }
  };

  const totalSecDisplay = ((elapsedMs / 1000) + penaltySec).toFixed(1);

  if (items.length < 4) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
        Bộ từ hiện tại cần tối thiểu <strong>4 từ</strong> để chơi Nối cặp tốc độ. Hãy chọn bộ từ lớn hơn hoặc “Tất cả chủ đề”.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Control & Settings Bar */}
      <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-slate-500">Số cặp:</span>
          {([6, 8, 10] as const).map((cnt) => (
            <button
              key={cnt}
              type="button"
              disabled={items.length < cnt}
              onClick={() => setPairCount(cnt)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition disabled:opacity-40 ${
                pairCount === cnt
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {cnt} cặp
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setPrioritizeUnlearned((v) => !v)}
            className={`rounded-lg border px-2.5 py-1 font-bold transition ${
              prioritizeUnlearned
                ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {prioritizeUnlearned ? '🎯 Ưu tiên từ chưa thuộc' : '🎲 Trộn ngẫu nhiên'}
          </button>

          <button
            type="button"
            onClick={() => setAutoSpeakMatch((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-bold transition ${
              autoSpeakMatch
                ? 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300'
                : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
            }`}
          >
            <Volume2 className="h-3.5 w-3.5" />
            {autoSpeakMatch ? 'Đọc khi khớp' : 'Tắt đọc'}
          </button>
        </div>
      </div>

      {/* READY STATE */}
      {status === 'ready' && (
        <div className="rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-6 text-center shadow-xs sm:p-10 dark:border-indigo-900/60 dark:from-indigo-950/40 dark:via-slate-900 dark:to-slate-900">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-500 text-white shadow-md">
            <Zap className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-xl font-black text-slate-900 sm:text-2xl dark:text-white">
            Nối Cặp Tốc Độ (Word Match Blitz)
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
            Chạm 1 thẻ <strong>Tiếng Anh</strong> và 1 thẻ <strong>Nghĩa Việt</strong> khớp nhau càng nhanh càng tốt! Mỗi chuỗi đúng liên tiếp sẽ nhân Combo & phát âm giúp não tự ghi nhớ.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs font-bold">
            <span className="rounded-full bg-white px-3 py-1.5 text-slate-700 shadow-2xs ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700">
              📚 Bộ từ: {deckLabel} ({items.length} từ)
            </span>
            {currentBest !== undefined && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1.5 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                <Trophy className="h-3.5 w-3.5" /> Kỷ lục {pairCount} cặp: {currentBest}s
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => startRound()}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-sky-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:scale-[1.02] hover:from-indigo-700 hover:to-sky-700 active:scale-[0.98]"
          >
            <Play className="h-4 w-4 fill-current" /> Bắt đầu ngay ({pairCount} cặp)
          </button>
        </div>
      )}

      {/* PLAYING STATE */}
      {status === 'playing' && (
        <div className="space-y-3">
          {/* Live HUD */}
          <div className="relative flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 font-mono text-base font-black text-indigo-700 dark:text-indigo-300">
                <Timer className="h-4 w-4" />
                <span>{totalSecDisplay}s</span>
              </div>
              {currentBest !== undefined && (
                <span className="hidden text-[11px] font-bold text-slate-400 sm:inline">
                  (Kỷ lục: {currentBest}s)
                </span>
              )}
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-extrabold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                {matchedIds.size}/{roundItems.length} cặp
              </span>
            </div>

            <div className="flex items-center gap-2">
              {combo >= 2 && (
                <span className="inline-flex animate-bounce items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-black text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  <Flame className="h-3.5 w-3.5 text-orange-500" /> x{combo}
                </span>
              )}
              <span className="text-xs font-black text-slate-700 dark:text-slate-200">
                {score} điểm
              </span>
              <button
                type="button"
                onClick={() => startRound()}
                title="Đổi ván mới"
                className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            {popBanner && (
              <div
                className={`pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-0.5 text-xs font-black shadow-md ${
                  popBanner.tone === 'good'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-rose-600 text-white'
                }`}
              >
                {popBanner.text}
              </div>
            )}
          </div>

          {/* Card Board */}
          <div
            className={`grid gap-2 sm:gap-2.5 ${
              pairCount === 6
                ? 'grid-cols-3 sm:grid-cols-4'
                : 'grid-cols-3 sm:grid-cols-4 lg:grid-cols-5'
            }`}
          >
            {tiles.map((tile) => {
              const isMatched = matchedIds.has(tile.wordId);
              const isSelected = selectedUid === tile.uid;
              const isWrong = wrongPair?.includes(tile.uid) ?? false;
              const isJustMatched = justMatchedId === tile.wordId;

              if (isMatched && !isJustMatched) {
                return (
                  <div
                    key={tile.uid}
                    aria-hidden="true"
                    className="min-h-[84px] rounded-2xl border border-dashed border-emerald-200/50 bg-emerald-50/20 opacity-30 sm:min-h-[96px] dark:border-emerald-900/30 dark:bg-emerald-950/10"
                  />
                );
              }

              return (
                <button
                  key={tile.uid}
                  type="button"
                  onClick={() => handleTileClick(tile)}
                  className={`relative flex min-h-[84px] flex-col items-center justify-center rounded-2xl border-2 p-2.5 text-center transition duration-150 select-none sm:min-h-[96px] sm:p-3 ${
                    isJustMatched
                      ? 'scale-95 border-emerald-500 bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-100'
                      : isWrong
                        ? 'animate-pulse border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200'
                        : isSelected
                          ? 'scale-[1.03] border-indigo-500 bg-indigo-50 text-indigo-950 shadow-md ring-4 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-white'
                          : tile.side === 'en'
                            ? 'border-indigo-100 bg-white text-slate-900 shadow-2xs hover:border-indigo-300 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/60 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:border-indigo-700'
                            : 'border-emerald-100 bg-emerald-50/35 text-slate-800 shadow-2xs hover:border-emerald-300 hover:bg-emerald-50/80 dark:hover:bg-emerald-950/60 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-emerald-700'
                  }`}
                >
                  <span
                    className={`absolute top-1.5 left-1.5 rounded px-1 py-0.2 text-[9px] font-black tracking-wide uppercase ${
                      tile.side === 'en'
                        ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                        : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    {tile.side === 'en' ? 'EN' : 'VI'}
                  </span>

                  {tile.imageUrl && tile.side === 'vi' && (
                    <img
                      src={tile.imageUrl}
                      alt=""
                      className="mb-1 h-8 w-10 rounded object-cover shadow-2xs"
                      loading="lazy"
                    />
                  )}

                  <span
                    className={`line-clamp-3 leading-snug ${
                      tile.side === 'en'
                        ? 'text-xs font-black sm:text-sm'
                        : 'text-[11px] font-bold sm:text-xs'
                    }`}
                  >
                    {tile.label}
                  </span>

                  {tile.sublabel && (
                    <span className="mt-0.5 max-w-full truncate text-[10px] text-slate-400">
                      {tile.sublabel}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* VICTORY SCREEN */}
      {status === 'won' && (
        <div className="space-y-4 rounded-3xl border border-emerald-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-900/60 dark:bg-slate-900">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-md">
              <Trophy className="h-7 w-7" />
            </div>
            {isNewRecord && (
              <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                <Sparkles className="h-3.5 w-3.5" /> KỶ LỤC CÁ NHÂN MỚI!
              </span>
            )}
            <h3 className="mt-2 text-2xl font-black text-slate-900 dark:text-white">
              Hoàn thành trong {totalSecDisplay} giây!
            </h3>
            <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs font-bold">
              <span className="rounded-xl bg-indigo-50 px-3 py-1.5 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                Điểm: {score}
              </span>
              <span className="rounded-xl bg-amber-50 px-3 py-1.5 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                Combo tối đa: x{maxCombo}
              </span>
              <span className="rounded-xl bg-slate-100 px-3 py-1.5 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                Sai: {mistakes} lần
              </span>
            </div>

            <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => startRound(roundItems)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-xs font-extrabold text-indigo-700 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300"
              >
                <RefreshCw className="h-4 w-4" /> Chơi lại đúng bộ này (Phá kỷ lục!)
              </button>
              <button
                type="button"
                onClick={() => startRound()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:from-indigo-700 hover:to-sky-700"
              >
                <Zap className="h-4 w-4" /> Ván mới (Bộ từ khác)
              </button>
            </div>
          </div>

          {/* Quick Review & Mark Learned */}
          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <p className="mb-2.5 text-xs font-extrabold text-slate-600 dark:text-slate-300">
              Ôn nhanh {roundItems.length} từ vừa nối (bấm ✓ để đánh dấu đã thuộc):
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {roundItems.map((it) => {
                const isLearned = learnedIds.has(it.id);
                const wasMissed = missedWordIds.has(it.id);
                return (
                  <div
                    key={it.id}
                    className={`flex items-center justify-between gap-2 rounded-xl border p-2.5 text-xs ${
                      wasMissed
                        ? 'border-amber-300 bg-amber-50/50 dark:border-amber-900 dark:bg-amber-950/20'
                        : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/40'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-extrabold text-slate-900 dark:text-white">
                          {it.word}
                        </span>
                        {wasMissed && (
                          <span className="rounded bg-amber-200/80 px-1.5 py-0.5 text-[10px] font-bold text-amber-900 dark:bg-amber-900 dark:text-amber-200">
                            Vừa nhầm
                          </span>
                        )}
                      </div>
                      <p className="truncate text-slate-500 dark:text-slate-400">{it.meaning}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => speakText(it.word, accent)}
                        className="rounded-lg bg-white p-1.5 text-slate-600 hover:text-indigo-600 dark:bg-slate-900 dark:text-slate-300"
                        title="Nghe phát âm"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleLearned(it.id)}
                        className={`inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-bold transition ${
                          isLearned
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white text-slate-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 hover:text-emerald-700 dark:hover:text-emerald-300 dark:bg-slate-900 dark:text-slate-300'
                        }`}
                      >
                        <Check className="h-3 w-3" /> {isLearned ? 'Đã thuộc' : 'Thuộc'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// GAME 2: VOCAB DUNGEON (ĐÁNH BOSS RPG)
// ============================================================================

interface MonsterDef {
  id: string;
  name: string;
  subtitle: string;
  emoji: string;
  maxHp: number;
  xpReward: number;
  isBoss?: boolean;
  bgGradient: string;
}

const DUNGEON_STAGES: MonsterDef[] = [
  {
    id: 'slime',
    name: 'Slime Nghĩa Đen',
    subtitle: 'Ải 1 · Khởi động nhẹ nhàng (4–5 đòn)',
    emoji: '🟢',
    maxHp: 100,
    xpReward: 45,
    bgGradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'goblin',
    name: 'Goblin Phản Xạ',
    subtitle: 'Ải 2 · Đánh ngược Việt ↔ Anh (5–6 đòn)',
    emoji: '👺',
    maxHp: 145,
    xpReward: 70,
    bgGradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 'golem',
    name: 'Golem Nghe Hiểu',
    subtitle: 'Ải 3 · Luyện tai nghe & ngữ cảnh (6–7 đòn)',
    emoji: '🗿',
    maxHp: 185,
    xpReward: 95,
    bgGradient: 'from-indigo-500 to-violet-600',
  },
  {
    id: 'dragon',
    name: 'Hắc Long Từ Vựng (BOSS)',
    subtitle: 'Trùm cuối · Hỗn hợp tốc độ & nghe hiểu',
    emoji: '🐉',
    maxHp: 240,
    xpReward: 150,
    isBoss: true,
    bgGradient: 'from-rose-600 to-purple-700',
  },
];

type AttackKind = 'en-to-vi' | 'vi-to-en' | 'audio-to-vi';

interface BattleQuestion {
  target: VocabItem;
  kind: AttackKind;
  options: VocabItem[];
  correctIdx: number;
  promptHint?: string;
}

function generateBattleQuestion(
  pool: VocabItem[],
  stageIdx: number,
  lastWordId?: string
): BattleQuestion {
  const candidates = pool.filter((w) => w.id !== lastWordId);
  const target = (candidates.length > 0 ? candidates : pool)[
    Math.floor(Math.random() * (candidates.length > 0 ? candidates.length : pool.length))
  ];
  const distractors = shuffleArray(pool.filter((w) => w.id !== target.id)).slice(0, 3);
  const options = shuffleArray([target, ...distractors]);
  const correctIdx = options.findIndex((o) => o.id === target.id);

  // Pick attack variety based on stage
  let kind: AttackKind = 'en-to-vi';
  const r = Math.random();
  if (stageIdx === 0) {
    kind = r < 0.7 ? 'en-to-vi' : 'vi-to-en';
  } else if (stageIdx === 1) {
    kind = r < 0.4 ? 'en-to-vi' : r < 0.85 ? 'vi-to-en' : 'audio-to-vi';
  } else if (stageIdx === 2) {
    kind = r < 0.45 ? 'audio-to-vi' : r < 0.75 ? 'vi-to-en' : 'en-to-vi';
  } else {
    kind = r < 0.34 ? 'en-to-vi' : r < 0.67 ? 'vi-to-en' : 'audio-to-vi';
  }

  const rawExample = target.examples?.[0] || target.definitions?.[0]?.example;
  const promptHint = rawExample ? maskWordInSentence(rawExample, target.word) : undefined;

  return { target, kind, options, correctIdx, promptHint };
}

function VocabDungeonRpg({
  items,
  learnedIds,
  onToggleLearned,
  accent,
  profile,
  onRecordVictory,
  onWordResult,
}: {
  items: VocabItem[];
  learnedIds: Set<string>;
  onToggleLearned: (id: string) => void;
  accent: Accent;
  profile: RpgProfile;
  onRecordVictory: (xpGain: number, maxCombo: number, isBoss: boolean) => boolean;
  onWordResult?: (wordId: string, correct: boolean) => void;
}) {
  const [stageIdx, setStageIdx] = useState(0);
  const [prioritizeUnlearned, setPrioritizeUnlearned] = useState(true);
  const [phase, setPhase] = useState<'select' | 'battle' | 'win' | 'lose'>('select');

  const stage = DUNGEON_STAGES[stageIdx] || DUNGEON_STAGES[0];

  const [monsterHp, setMonsterHp] = useState(stage.maxHp);
  const [playerHearts, setPlayerHearts] = useState(3);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [ultCharge, setUltCharge] = useState(0); // 0..3
  const [question, setQuestion] = useState<BattleQuestion | null>(null);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [eliminatedOpts, setEliminatedOpts] = useState<Set<number>>(new Set());
  const [usedFiftyFifty, setUsedFiftyFifty] = useState(false);
  const [usedHint, setUsedHint] = useState(false);
  const [showHintBox, setShowHintBox] = useState(false);

  const [monsterHitAnim, setMonsterHitAnim] = useState(false);
  const [playerHitAnim, setPlayerHitAnim] = useState(false);
  const [floatingDmg, setFloatingDmg] = useState<{ text: string; tone: 'hit' | 'crit' | 'ult' | 'hurt' } | null>(null);
  const [leveledUp, setLeveledUp] = useState(false);

  const [crushedWords, setCrushedWords] = useState<VocabItem[]>([]);
  const [missedWords, setMissedWords] = useState<VocabItem[]>([]);

  const questionStartRef = useRef<number>(0);

  const battlePool = useMemo(() => {
    const valid = items.filter((it) => it.word.trim() && it.meaning.trim());
    if (!prioritizeUnlearned) return valid;
    const unlearned = valid.filter((it) => !learnedIds.has(it.id));
    return unlearned.length >= 6 ? unlearned : valid;
  }, [items, learnedIds, prioritizeUnlearned]);

  const spawnNextQuestion = useCallback(
    (sIdx: number, prevWordId?: string) => {
      if (battlePool.length < 4) return;
      const q = generateBattleQuestion(battlePool, sIdx, prevWordId);
      setQuestion(q);
      setSelectedOpt(null);
      setEliminatedOpts(new Set());
      setShowHintBox(false);
      questionStartRef.current = performance.now();
      if (q.kind === 'audio-to-vi') {
        window.setTimeout(() => speakText(q.target.word, accent, 0.95), 140);
      }
    },
    [accent, battlePool]
  );

  const startBattle = (idx: number) => {
    stopSpeaking();
    const st = DUNGEON_STAGES[idx] || DUNGEON_STAGES[0];
    setStageIdx(idx);
    setMonsterHp(st.maxHp);
    setPlayerHearts(st.isBoss ? 4 : 3);
    setCombo(0);
    setMaxCombo(0);
    setUltCharge(0);
    setUsedFiftyFifty(false);
    setUsedHint(false);
    setCrushedWords([]);
    setMissedWords([]);
    setLeveledUp(false);
    setFloatingDmg(null);
    setPhase('battle');
    spawnNextQuestion(idx);
  };

  const triggerFloating = (text: string, tone: 'hit' | 'crit' | 'ult' | 'hurt') => {
    setFloatingDmg({ text, tone });
    window.setTimeout(() => setFloatingDmg(null), 950);
  };

  const handleAnswer = (optIdx: number) => {
    if (phase !== 'battle' || !question || selectedOpt !== null) return;
    setSelectedOpt(optIdx);

    const isCorrect = optIdx === question.correctIdx;
    const answerSec = (performance.now() - questionStartRef.current) / 1000;

    if (isCorrect) {
      const isUlt = ultCharge >= 3;
      const isFastCrit = !isUlt && answerSec <= 4.5;
      const baseDmg = 28;
      const dmg = isUlt ? 64 : isFastCrit ? 42 : baseDmg;

      const nextHp = Math.max(0, monsterHp - dmg);
      const nextCombo = combo + 1;
      const nextMaxCombo = Math.max(maxCombo, nextCombo);

      setMonsterHp(nextHp);
      setCombo(nextCombo);
      setMaxCombo(nextMaxCombo);
      setUltCharge(isUlt ? 0 : Math.min(3, ultCharge + 1));
      if (isUlt) {
        setPlayerHearts((h) => Math.min(stage.isBoss ? 4 : 3, h + 1));
      }

      setCrushedWords((prev) =>
        prev.some((w) => w.id === question.target.id) ? prev : [...prev, question.target]
      );
      onWordResult?.(question.target.id, true);

      setMonsterHitAnim(true);
      window.setTimeout(() => setMonsterHitAnim(false), 320);

      if (isUlt) {
        playCritHit();
        triggerFloating(`-${dmg} 🔥 CHIÊU CUỐI! (+1 ❤️)`, 'ult');
      } else if (isFastCrit) {
        playCritHit();
        triggerFloating(`-${dmg} ⚡ CHÍ MẠNG!`, 'crit');
      } else {
        playAttackHit();
        triggerFloating(`-${dmg}`, 'hit');
      }

      if (question.kind !== 'audio-to-vi') {
        speakText(question.target.word, accent, 1.0);
      }

      if (nextHp <= 0) {
        window.setTimeout(() => {
          const didLevelUp = onRecordVictory(stage.xpReward, nextMaxCombo, Boolean(stage.isBoss));
          setLeveledUp(didLevelUp);
          if (didLevelUp) playLevelUp();
          else playVictoryFanfare();
          setPhase('win');
        }, 550);
      } else {
        window.setTimeout(() => spawnNextQuestion(stageIdx, question.target.id), 650);
      }
    } else {
      playPlayerHurt();
      const nextHearts = Math.max(0, playerHearts - 1);
      setPlayerHearts(nextHearts);
      setCombo(0);
      setUltCharge(0);
      setMissedWords((prev) =>
        prev.some((w) => w.id === question.target.id) ? prev : [...prev, question.target]
      );
      onWordResult?.(question.target.id, false);
      setPlayerHitAnim(true);
      window.setTimeout(() => setPlayerHitAnim(false), 380);
      triggerFloating('Bị phản đòn! -1 ❤️', 'hurt');
      speakText(question.target.word, accent, 0.95);

      if (nextHearts <= 0) {
        window.setTimeout(() => setPhase('lose'), 900);
      } else {
        window.setTimeout(() => spawnNextQuestion(stageIdx, question.target.id), 1100);
      }
    }
  };

  const handleUseFiftyFifty = () => {
    if (usedFiftyFifty || !question || selectedOpt !== null) return;
    const wrongIndices = question.options
      .map((_, i) => i)
      .filter((i) => i !== question.correctIdx);
    const toRemove = shuffleArray(wrongIndices).slice(0, 2);
    setEliminatedOpts(new Set(toRemove));
    setUsedFiftyFifty(true);
    playTileTap();
  };

  const handleUseHint = () => {
    if (!question || selectedOpt !== null) return;
    setUsedHint(true);
    setShowHintBox(true);
    speakText(question.target.word, accent, 0.9);
  };

  const lvl = getLevelInfo(profile.xp);

  if (items.length < 4) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
        Cần tối thiểu <strong>4 từ</strong> trong bộ từ hiện tại để vào ải Đánh Boss RPG.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Hero Profile Strip */}
      <div className="flex flex-col gap-3 rounded-2xl border border-violet-200/80 bg-gradient-to-r from-violet-50 via-white to-indigo-50 p-3.5 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-violet-900/60 dark:from-violet-950/30 dark:via-slate-900 dark:to-indigo-950/30">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-lg font-black text-white shadow-sm">
            Lv.{lvl.level}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-sm font-black text-slate-900 dark:text-white">{lvl.title}</span>
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                🏆 {profile.wins} trận thắng
              </span>
              {profile.bossesSlain > 0 && (
                <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-extrabold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                  🐉 {profile.bossesSlain} Boss
                </span>
              )}
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="h-2 w-36 overflow-hidden rounded-full bg-slate-200 sm:w-48 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.round((lvl.currentXp / lvl.nextLevelXp) * 100))}%` }}
                />
              </div>
              <span className="text-[11px] font-bold text-slate-500">
                {lvl.currentXp}/{lvl.nextLevelXp} XP
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPrioritizeUnlearned((v) => !v)}
          className={`self-start rounded-xl border px-3 py-1.5 text-xs font-bold transition sm:self-auto ${
            prioritizeUnlearned
              ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
              : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          {prioritizeUnlearned ? '🎯 Quái mang từ chưa thuộc' : '🎲 Quái mang toàn bộ từ'}
        </button>
      </div>

      {/* STAGE SELECTOR */}
      {phase === 'select' && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {DUNGEON_STAGES.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => startBattle(idx)}
              className="group flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-violet-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-600"
            >
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-3xl shadow-sm ${m.bgGradient}`}
              >
                {m.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-black text-slate-900 dark:text-white">{m.name}</span>
                  {m.isBoss && (
                    <Crown className="h-4 w-4 text-amber-500" />
                  )}
                </div>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{m.subtitle}</p>
                <div className="mt-2 flex items-center gap-2 text-[11px] font-bold">
                  <span className="rounded bg-rose-50 px-2 py-0.5 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                    HP {m.maxHp}
                  </span>
                  <span className="rounded bg-violet-50 px-2 py-0.5 text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                    +{m.xpReward} XP
                  </span>
                </div>
              </div>
              <Swords className="h-5 w-5 shrink-0 text-slate-300 transition group-hover:text-violet-600" />
            </button>
          ))}
        </div>
      )}

      {/* LIVE BATTLE ARENA */}
      {phase === 'battle' && question && (
        <div className="space-y-3">
          {/* Monster Arena Card */}
          <div
            className={`relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 p-4 text-white shadow-md sm:p-5 dark:border-slate-700 ${
              playerHitAnim ? 'ring-4 ring-rose-500/70' : ''
            }`}
          >
            {/* Top HUD: Hearts & Ult */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {Array.from({ length: stage.isBoss ? 4 : 3 }).map((_, i) => (
                  <Heart
                    key={i}
                    className={`h-5 w-5 transition ${
                      i < playerHearts
                        ? 'fill-rose-500 text-rose-500 drop-shadow-xs'
                        : 'text-slate-600'
                    }`}
                  />
                ))}
                {combo >= 2 && (
                  <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2 py-0.5 text-[11px] font-black text-amber-300">
                    <Flame className="h-3 w-3" /> Combo x{combo}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <div
                  className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-black transition ${
                    ultCharge >= 3
                      ? 'animate-pulse bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-sm'
                      : 'bg-white/10 text-slate-200'
                  }`}
                >
                  <Zap className="h-3 w-3" />
                  {ultCharge >= 3 ? 'CHIÊU CUỐI SẴN SÀNG!' : `Nộ khí ${ultCharge}/3`}
                </div>
                <button
                  type="button"
                  onClick={() => setPhase('select')}
                  className="rounded-lg bg-white/10 px-2 py-1 text-[11px] font-bold text-slate-200 hover:bg-white/20"
                >
                  Đổi ải
                </button>
              </div>
            </div>

            {/* Monster Center */}
            <div className="mt-4 flex items-center gap-4">
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-4xl shadow-lg transition duration-150 sm:h-20 sm:w-20 sm:text-5xl ${
                  stage.bgGradient
                } ${monsterHitAnim ? 'translate-x-2 scale-90 brightness-150' : ''}`}
              >
                {stage.emoji}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="truncate text-base font-black sm:text-lg">{stage.name}</h4>
                  <span className="font-mono text-xs font-extrabold text-rose-300">
                    {monsterHp}/{stage.maxHp} HP
                  </span>
                </div>
                <div className="mt-2 h-3.5 w-full overflow-hidden rounded-full bg-slate-700/80 p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-rose-500 via-orange-400 to-amber-400 transition-all duration-300"
                    style={{ width: `${Math.round((monsterHp / stage.maxHp) * 100)}%` }}
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-slate-300">
                  Trả lời nhanh (&lt;4.5s) để tung đòn <strong>⚡ Chí mạng</strong> · 3 đòn đúng liên tiếp mở <strong>🔥 Chiêu cuối (+1 ❤️)</strong>!
                </p>
              </div>
            </div>

            {/* Floating Damage Pop */}
            {floatingDmg && (
              <div
                className={`pointer-events-none absolute top-1/2 right-6 -translate-y-1/2 rounded-xl px-3 py-1.5 text-sm font-black shadow-lg ${
                  floatingDmg.tone === 'ult'
                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950'
                    : floatingDmg.tone === 'crit'
                      ? 'bg-yellow-400 text-slate-950'
                      : floatingDmg.tone === 'hurt'
                        ? 'bg-rose-600 text-white'
                        : 'bg-emerald-500 text-white'
                }`}
              >
                {floatingDmg.text}
              </div>
            )}
          </div>

          {/* Combat Question Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-extrabold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                {question.kind === 'en-to-vi'
                  ? '⚔️ Đòn Anh → Việt'
                  : question.kind === 'vi-to-en'
                    ? '🛡️ Đòn Việt → Anh'
                    : '🔊 Đòn Nghe Hiểu'}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={usedFiftyFifty || selectedOpt !== null}
                  onClick={handleUseFiftyFifty}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 transition hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-700 dark:hover:text-indigo-300 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Shield className="h-3.5 w-3.5" /> 50/50
                </button>
                <button
                  type="button"
                  disabled={usedHint || selectedOpt !== null}
                  onClick={handleUseHint}
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 transition hover:bg-amber-100 dark:hover:bg-amber-900/60 disabled:opacity-40 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300"
                >
                  <Lightbulb className="h-3.5 w-3.5" /> Gợi ý
                </button>
              </div>
            </div>

            {/* Prompt Display */}
            <div className="mt-4 text-center">
              {question.kind === 'en-to-vi' && (
                <>
                  <div className="inline-flex items-center gap-2">
                    <span className="text-2xl font-black text-slate-900 sm:text-3xl dark:text-white">
                      {question.target.word}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakText(question.target.word, accent)}
                      className="rounded-xl bg-indigo-50 p-2 text-indigo-600 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 dark:bg-indigo-950 dark:text-indigo-300"
                    >
                      <Volume2 className="h-5 w-5" />
                    </button>
                  </div>
                  {(question.target.phoneticUk || question.target.phoneticUs) && (
                    <p className="mt-1 text-xs font-medium text-slate-400">
                      {accent === 'en-GB'
                        ? question.target.phoneticUk || question.target.phoneticUs
                        : question.target.phoneticUs || question.target.phoneticUk}{' '}
                      {question.target.partOfSpeech ? `· ${question.target.partOfSpeech}` : ''}
                    </p>
                  )}
                </>
              )}

              {question.kind === 'vi-to-en' && (
                <>
                  <p className="text-lg font-black text-indigo-700 sm:text-xl dark:text-indigo-300">
                    {question.target.meaning}
                  </p>
                  {question.promptHint && (
                    <p className="mt-1.5 text-xs italic text-slate-500 dark:text-slate-400">
                      “{question.promptHint}”
                    </p>
                  )}
                </>
              )}

              {question.kind === 'audio-to-vi' && (
                <div className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => speakText(question.target.word, accent, 0.92)}
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-extrabold text-white shadow-md hover:from-indigo-700 hover:to-violet-700"
                  >
                    <Volume2 className="h-5 w-5" /> Bấm nghe lại phát âm
                  </button>
                  <p className="mt-2 text-xs text-slate-500">
                    Nghe kỹ và chọn nghĩa tiếng Việt chính xác!
                  </p>
                </div>
              )}

              {showHintBox && (
                <div className="mx-auto mt-3 max-w-lg rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                  💡{' '}
                  {question.target.memoryTip
                    ? question.target.memoryTip
                    : question.promptHint
                      ? `Ví dụ: "${question.promptHint}"`
                      : `Từ loại: ${question.target.partOfSpeech || 'Từ vựng'} · Bắt đầu bằng "${question.target.word[0].toUpperCase()}..."`}
                </div>
              )}
            </div>

            {/* 4 Attack Options */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {question.options.map((opt, idx) => {
                if (eliminatedOpts.has(idx)) {
                  return (
                    <div
                      key={opt.id}
                      className="rounded-xl border border-dashed border-slate-200 p-3.5 text-center text-xs text-slate-300 dark:border-slate-800 dark:text-slate-700"
                    >
                      Đã loại bỏ (50/50)
                    </div>
                  );
                }

                const isPicked = selectedOpt === idx;
                const isCorrect = idx === question.correctIdx;
                const label = question.kind === 'vi-to-en' ? opt.word : shortMeaning(opt.meaning);

                let cls =
                  'border-slate-200 bg-slate-50/70 text-slate-900 hover:border-violet-400 hover:bg-violet-50/40 dark:hover:bg-violet-950/60 dark:border-slate-700 dark:bg-slate-800/60 dark:text-white';
                if (selectedOpt !== null) {
                  if (isCorrect) {
                    cls =
                      'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20 dark:bg-emerald-950/50 dark:text-emerald-200';
                  } else if (isPicked && !isCorrect) {
                    cls =
                      'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
                  } else {
                    cls = 'border-slate-200 bg-slate-50/30 text-slate-400 opacity-60 dark:border-slate-800';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={selectedOpt !== null}
                    onClick={() => handleAnswer(idx)}
                    className={`flex items-center gap-2.5 rounded-xl border-2 p-3.5 text-left text-sm font-bold transition active:scale-[0.99] ${cls}`}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-black text-slate-700 shadow-2xs dark:bg-slate-900 dark:text-slate-200">
                      {idx + 1}
                    </span>
                    <span className="flex-1 leading-snug">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* VICTORY / DEFEAT REPORT */}
      {(phase === 'win' || phase === 'lose') && (
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-center">
            <div
              className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl text-3xl shadow-md ${
                phase === 'win'
                  ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white'
                  : 'bg-gradient-to-br from-rose-500 to-slate-700 text-white'
              }`}
            >
              {phase === 'win' ? '🏆' : '💔'}
            </div>

            {leveledUp && phase === 'win' && (
              <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-violet-100 px-3 py-1 text-xs font-black text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                <Award className="h-3.5 w-3.5" /> LÊN CẤP! Lv.{lvl.level} — {lvl.title}
              </span>
            )}

            <h3 className="mt-2 text-2xl font-black text-slate-900 dark:text-white">
              {phase === 'win' ? `Đã hạ gục ${stage.name}!` : `Hụt hơi trước ${stage.name}!`}
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {phase === 'win'
                ? `Bạn nhận được +${stage.xpReward} XP · Combo tối đa x${maxCombo}`
                : 'Không sao cả — xem lại nhanh mấy từ vừa đánh trượt rồi vào phục thù ngay!'}
            </p>

            <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => startBattle(stageIdx)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-extrabold text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <RotateCcw className="h-4 w-4" />{' '}
                {phase === 'win' ? 'Đánh lại ải này' : '🔥 Thử lại phục thù!'}
              </button>
              {phase === 'win' && stageIdx < DUNGEON_STAGES.length - 1 ? (
                <button
                  type="button"
                  onClick={() => startBattle(stageIdx + 1)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:from-violet-700 hover:to-indigo-700"
                >
                  <Swords className="h-4 w-4" /> Khiêu chiến {DUNGEON_STAGES[stageIdx + 1].name}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPhase('select')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-indigo-700"
                >
                  Chọn ải khác
                </button>
              )}
            </div>
          </div>

          {/* Missed Words Spotlight */}
          {missedWords.length > 0 && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-3.5 dark:border-amber-900 dark:bg-amber-950/20">
              <p className="mb-2 text-xs font-extrabold text-amber-800 dark:text-amber-300">
                ⚡ Từ khiến bạn mất máu ({missedWords.length} từ — nghe lại 1 lượt cho nhớ):
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {missedWords.map((w) => (
                  <div
                    key={w.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-white p-2.5 text-xs shadow-2xs dark:bg-slate-900"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-extrabold text-slate-900 dark:text-white">{w.word}</p>
                      <p className="truncate text-slate-500 dark:text-slate-400">{w.meaning}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(w.word, accent)}
                      className="rounded-lg bg-amber-100 p-1.5 text-amber-800 hover:bg-amber-200 dark:hover:bg-amber-900/60 dark:bg-amber-900 dark:text-amber-200"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Crushed Words (1-tap Mark Learned) */}
          {crushedWords.length > 0 && (
            <div className="border-t border-slate-100 pt-3 dark:border-slate-800">
              <p className="mb-2 text-xs font-extrabold text-slate-600 dark:text-slate-300">
                ✓ Từ bạn đã hạ gục đẹp ({crushedWords.length} từ):
              </p>
              <div className="flex flex-wrap gap-2">
                {crushedWords.map((w) => {
                  const isLearned = learnedIds.has(w.id);
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => onToggleLearned(w.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                        isLearned
                          ? 'border-emerald-500 bg-emerald-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <Check className="h-3 w-3" />
                      <span>{w.word}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MAIN ARCADE HUB
// ============================================================================

export function VocabGamesView({
  items,
  allStudyItems,
  learnedIds,
  onToggleLearned,
  onMarkLearned,
  onOpenGallery,
  accent,
  deckLabel,
  selectedDeck,
  selectedTopic,
}: VocabGamesViewProps) {
  const [srsStore, setSrsStore] = useState<GameSrsStore>(() => loadGameSrsStore());
  const [autoPilot, setAutoPilot] = useState<boolean>(() => loadGameSrsStore().autoPilotEnabled);
  const [planOrderVersion, setPlanOrderVersion] = useState(0);
  const [showTodayWords, setShowTodayWords] = useState(false);

  const studyPool = useMemo(
    () => (allStudyItems && allStudyItems.length > 0 ? allStudyItems : items),
    [allStudyItems, items]
  );

  // Live SRS plan (counters & mastery bars update immediately after every word!)
  const { plan } = useMemo(
    () => getOrBuildDailyPlan(studyPool, learnedIds, srsStore),
    [studyPool, learnedIds, srsStore]
  );

  // Default to a smart random game when opening Mini-Game with no explicit ?game= param!
  const [activeGame, setActiveGame] = useState<GameTab>(() => {
    const g = getUrlParam('game');
    if (g === 'match' || g === 'boss' || g === 'rain' || g === 'puzzle' || g === 'story') {
      return g;
    }
    const initStore = loadGameSrsStore();
    if (initStore.autoPilotEnabled) {
      const played = initStore.daily?.gamesPlayedToday || [];
      return pickSmartRandomGame('story', played);
    }
    return 'match';
  });
  const [sfxMuted, setMutedState] = useState<boolean>(() => isSfxMuted());
  const [rpgProfile, setRpgProfile] = useState<RpgProfile>(() => loadRpgProfile());

  // Keep a STABLE array reference for the active game session so mid-game animations
  // (e.g. Word Rain wave / Wordle grid / Story Cloze) NEVER reset when SRS stats update live.
  // Refreshes whenever the user switches games, clicks random next game, adds +10 words, or rotates topic.
  const latestActiveItemsRef = useRef<VocabItem[]>(plan.activeItems);
  const latestFocusTopicItemsRef = useRef<VocabItem[]>(plan.focusTopicItems);
  latestActiveItemsRef.current = plan.activeItems;
  latestFocusTopicItemsRef.current = plan.focusTopicItems;

  const sessionAutoItems = useMemo(
    () => latestActiveItemsRef.current,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [plan.dateKey, plan.focusDeck, plan.focusTopic, plan.activeItems.length, planOrderVersion, autoPilot]
  );
  const sessionFocusTopicItems = useMemo(
    () => latestFocusTopicItemsRef.current,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [plan.dateKey, plan.focusDeck, plan.focusTopic, plan.focusTopicItems.length, planOrderVersion, autoPilot]
  );

  useEffect(() => {
    syncUrlParams({ game: activeGame });
  }, [activeGame]);

  // Refresh SRS & RPG state live whenever progress arrives from another device or XP updates
  useEffect(() => {
    const onCloudUpdated = () => {
      const fresh = loadGameSrsStore();
      setSrsStore(fresh);
      setAutoPilot(fresh.autoPilotEnabled);
      setRpgProfile(loadRpgProfile());
    };
    const onXpUpdated = () => {
      setRpgProfile(loadRpgProfile());
    };
    window.addEventListener(CLOUD_PROGRESS_UPDATED_EVENT, onCloudUpdated);
    window.addEventListener(VOCAB_XP_UPDATED_EVENT, onXpUpdated);
    return () => {
      window.removeEventListener(CLOUD_PROGRESS_UPDATED_EVENT, onCloudUpdated);
      window.removeEventListener(VOCAB_XP_UPDATED_EVENT, onXpUpdated);
    };
  }, []);

  const activeGameRef = useRef<GameTab>(activeGame);
  activeGameRef.current = activeGame;

  const handleWordResult = useCallback(
    (wordId: string, correct: boolean) => {
      const { store: nextStore, newlyMastered } = recordSrsWordAttempt(
        wordId,
        correct,
        activeGameRef.current
      );
      setSrsStore(nextStore);
      if (newlyMastered && onMarkLearned) {
        onMarkLearned(wordId);
      }
      scheduleCloudProgressPush();
    },
    [onMarkLearned]
  );

  const toggleAutoPilot = (next: boolean) => {
    playTileTap();
    stopSpeaking();
    const updated = setAutoPilotPreference(next);
    setSrsStore(updated);
    setAutoPilot(next);
    setPlanOrderVersion((v) => v + 1);
    scheduleCloudProgressPush();
  };

  const handleRandomNextGame = () => {
    stopSpeaking();
    playMatchChime(2);
    const nextGame = pickSmartRandomGame(activeGame, plan.gamesPlayedToday);
    setPlanOrderVersion((v) => v + 1);
    setActiveGame(nextGame);
  };

  const handleExpandToday = () => {
    playTileTap();
    const updated = expandTodayPlan(studyPool, learnedIds);
    setSrsStore(updated);
    setPlanOrderVersion((v) => v + 1);
    scheduleCloudProgressPush();
  };

  const handleRotateTopic = () => {
    playTileTap();
    stopSpeaking();
    const updated = rotateTodayFocusTopic(studyPool, learnedIds);
    setSrsStore(updated);
    setPlanOrderVersion((v) => v + 1);
    scheduleCloudProgressPush();
  };

  const toggleMute = () => {
    const next = !sfxMuted;
    setSfxMuted(next);
    setMutedState(next);
    if (!next) playTileTap();
  };

  const handleEarnXp = useCallback((amount: number, comboVal: number) => {
    const next = addVocabXp(amount, { combo: comboVal, source: 'minigame' });
    setRpgProfile(next);
  }, []);

  const handleRecordBossVictory = useCallback(
    (xpGain: number, maxCombo: number, isBoss: boolean): boolean => {
      const prevLevel = getLevelInfo(loadRpgProfile().xp).level;
      const nextProfile = addVocabXp(xpGain, {
        combo: maxCombo,
        win: true,
        bossSlain: isBoss,
        source: 'dungeon',
      });
      setRpgProfile(nextProfile);
      return getLevelInfo(nextProfile.xp).level > prevLevel;
    },
    []
  );

  const lvl = getLevelInfo(rpgProfile.xp);
  const totalGalleryItems = MASTERPIECE_ARTWORKS.length + FOOTBALL_LEGENDS.length;
  const unlockedArtCount = useMemo(
    () => getUnlockedArtworks(rpgProfile.xp).length + getUnlockedFootballLegends(rpgProfile.xp).length,
    [rpgProfile.xp]
  );
  const nextArt = useMemo(() => {
    const a = getNextLockedArtwork(rpgProfile.xp);
    const f = getNextLockedFootballLegend(rpgProfile.xp);
    if (!a) return f;
    if (!f) return a;
    return a.requiredXp <= f.requiredXp ? a : f;
  }, [rpgProfile.xp]);

  const effectiveItems = autoPilot ? sessionAutoItems : items;
  const effectiveStoryItems = autoPilot ? sessionFocusTopicItems : items;
  const effectiveDeckLabel = autoPilot
    ? `Lộ trình SRS · ${plan.focusTopic}`
    : deckLabel;
  const effectiveSelectedDeck = autoPilot ? plan.focusDeck : selectedDeck;
  const effectiveSelectedTopic = autoPilot ? plan.focusTopic : selectedTopic;

  const dailyPct = Math.min(
    100,
    Math.round((plan.attemptsToday / Math.max(1, plan.dailyGoalAttempts)) * 100)
  );
  const libraryMasteredPct =
    plan.totalLibraryWords > 0
      ? Math.round((plan.masteredWords / plan.totalLibraryWords) * 100)
      : 0;
  const libraryLearningPct =
    plan.totalLibraryWords > 0
      ? Math.round((plan.learningWords / plan.totalLibraryWords) * 100)
      : 0;

  return (
    <div className="space-y-4" style={{ overflowAnchor: 'none' }}>
      {/* Top Arcade Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs sm:p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-white shadow-sm">
              <Gamepad2 className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-black text-slate-900 dark:text-white">
                  Khu Vui Chơi Từ Vựng (5 Trò)
                </h2>
                <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-extrabold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                  Lv.{lvl.level} · {rpgProfile.xp} XP
                </span>
              </div>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                {autoPilot ? (
                  <>
                    Chế độ <strong>Tự động SRS</strong> · Gói hôm nay{' '}
                    <strong>{plan.activeItems.length} từ</strong> (Chủ đề: {plan.focusTopic})
                  </>
                ) : (
                  <>
                    Đang dùng bộ <strong>{deckLabel}</strong> ({items.length} từ)
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Auto-Pilot vs Manual Toggle */}
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => toggleAutoPilot(true)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                  autoPilot
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <Brain className="h-3.5 w-3.5" />
                Tự động (SRS)
              </button>
              <button
                type="button"
                onClick={() => toggleAutoPilot(false)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                  !autoPilot
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Tự chọn
              </button>
            </div>

            <button
              type="button"
              onClick={toggleMute}
              title={sfxMuted ? 'Bật âm thanh game (SFX)' : 'Tắt âm thanh game (SFX)'}
              className={`shrink-0 rounded-xl border p-2 transition ${
                sfxMuted
                  ? 'border-slate-200 bg-slate-100 text-slate-400 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700'
                  : 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300 dark:hover:bg-indigo-950'
              }`}
            >
              {sfxMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Fine Art Museum Next-Masterpiece Motivation Strip */}
        {onOpenGallery && (
          <button
            type="button"
            onClick={onOpenGallery}
            className="mt-3 flex w-full flex-col gap-2 rounded-xl border border-amber-200/90 bg-gradient-to-r from-amber-50/90 via-orange-50/70 to-yellow-50/90 px-3.5 py-2.5 text-left transition hover:border-amber-400 hover:shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-amber-900/60 dark:from-amber-950/35 dark:via-slate-900 dark:to-amber-950/25 dark:hover:border-amber-700"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                <Palette className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                {nextArt ? (
                  <>
                    <p className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                      Kiệt tác tiếp theo:{' '}
                      <span className="text-amber-700 dark:text-amber-300">
                        {nextArt.title}
                      </span>{' '}
                      <span className="font-semibold text-slate-500 dark:text-slate-400">
                        ({nextArt.artist})
                      </span>
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">
                      <strong>{rpgProfile.xp.toLocaleString('vi-VN')}</strong> /{' '}
                      {nextArt.requiredXp.toLocaleString('vi-VN')} XP · Còn thiếu{' '}
                      <strong className="text-amber-700 dark:text-amber-300">
                        {Math.max(0, nextArt.requiredXp - rpgProfile.xp).toLocaleString('vi-VN')} XP
                      </strong>
                    </p>
                  </>
                ) : (
                  <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                    👑 Đã mở khóa trọn bộ {totalGalleryItems} danh họa &amp; danh thủ huyền thoại!
                  </p>
                )}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              {nextArt && (
                <div className="h-2 w-24 overflow-hidden rounded-full bg-amber-200/70 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-500 to-rose-500 transition-all duration-300"
                    style={{
                      width: `${Math.min(100, Math.round((rpgProfile.xp / nextArt.requiredXp) * 100))}%`,
                    }}
                  />
                </div>
              )}
              <span className="shrink-0 rounded-lg bg-amber-600 px-2.5 py-1 text-[11px] font-extrabold text-white">
                Phòng tranh ({unlockedArtCount}/{totalGalleryItems}) →
              </span>
            </div>
          </button>
        )}

        {/* SMART AUTO-PILOT SRS PANEL */}
        {autoPilot && (
          <div className="mt-3 rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/90 via-white to-violet-50/80 p-3.5 dark:border-indigo-900/60 dark:from-indigo-950/40 dark:via-slate-900 dark:to-violet-950/30">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-2.5 py-0.5 text-[11px] font-extrabold text-white shadow-2xs">
                    <Sparkles className="h-3 w-3" /> Lộ trình tự động hôm nay
                  </span>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    Chủ đề mới:{' '}
                    <span className="text-indigo-700 dark:text-indigo-300">{plan.focusTopic}</span>
                  </span>
                  <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-slate-500 ring-1 ring-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700">
                    {plan.focusDeck} · {plan.topicCompletionPct}%
                  </span>
                </div>

                {/* Word mix pills */}
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                  {plan.weakCount > 0 && (
                    <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300">
                      🔥 {plan.weakCount} từ hay sai (ưu tiên lặp)
                    </span>
                  )}
                  {plan.dueCount > 0 && (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                      🔄 {plan.dueCount} từ đến hạn ôn
                    </span>
                  )}
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                    🌱 {plan.newCount} từ mới
                  </span>
                  {plan.inProgressCount > 0 && (
                    <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300">
                      📚 {plan.inProgressCount} đang củng cố
                    </span>
                  )}
                </div>

                {/* Two compact progress bars: Today's Repetition + Full Library Mastery */}
                <div className="grid grid-cols-1 gap-2 pt-0.5 sm:grid-cols-2">
                  <div>
                    <div className="mb-1 flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-slate-600 dark:text-slate-300">
                        Hôm nay: <strong>{plan.attemptsToday}</strong>/{plan.dailyGoalAttempts} lượt
                        · Đã gặp {plan.wordsPracticedToday}/{plan.activeItems.length} từ
                      </span>
                      <span className="font-extrabold text-indigo-600 dark:text-indigo-400">
                        {dailyPct}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 transition-all duration-300"
                        style={{ width: `${dailyPct}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-slate-600 dark:text-slate-300">
                        Toàn kho ({plan.totalLibraryWords} từ):{' '}
                        <strong className="text-emerald-600 dark:text-emerald-400">
                          {plan.masteredWords} thuộc
                        </strong>{' '}
                        · {plan.learningWords} đang lặp
                      </span>
                      <span className="font-bold text-slate-500 dark:text-slate-400">
                        {plan.completedTopics}/{plan.totalTopics} chủ đề
                      </span>
                    </div>
                    <div className="flex h-2 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300"
                        style={{ width: `${libraryMasteredPct}%` }}
                        title="Đã thuộc / Thành thạo"
                      />
                      <div
                        className="h-full bg-amber-400 transition-all duration-300"
                        style={{ width: `${libraryLearningPct}%` }}
                        title="Đang trong vòng lặp SRS"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Big Random Game CTA + Quick Controls */}
              <div className="flex flex-wrap items-center gap-2 lg:shrink-0 lg:flex-col lg:items-stretch">
                <button
                  type="button"
                  onClick={handleRandomNextGame}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-2.5 text-xs font-black text-white shadow-sm transition hover:brightness-110 active:scale-[0.98] lg:flex-none"
                >
                  <Dices className="h-4 w-4" />
                  Đổi trò ngẫu nhiên ({plan.gamesPlayedToday.length}/5 trò)
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleExpandToday}
                    title="Nạp thêm 10 từ mới vào gói luyện hôm nay"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 transition hover:bg-slate-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-indigo-300"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    +10 từ mới
                  </button>
                  <button
                    type="button"
                    onClick={handleRotateTopic}
                    title="Chuyển sang chủ đề mới tiếp theo trong lộ trình"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 transition hover:bg-slate-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-indigo-300"
                  >
                    <RefreshCw className="h-3 w-3" />
                    Đổi chủ đề
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTodayWords((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 transition hover:bg-slate-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-indigo-300"
                  >
                    {plan.activeItems.length} từ
                    {showTodayWords ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Collapsible peek at today's curated SRS word pack */}
            {showTodayWords && (
              <div className="mt-3 border-t border-indigo-200/70 pt-3 dark:border-indigo-900/50">
                <p className="mb-2 text-[11px] text-slate-500 dark:text-slate-400">
                  Mỗi từ sẽ tự lặp lại qua nhiều Mini-Game và các chu kỳ <strong>1 → 3 → 7 → 14 → 30 ngày</strong> (từ sai tự quay về Hộp 1 để ôn ngay; đạt Hộp 4 tự đánh dấu đã thuộc).
                </p>
                <div className="grid max-h-56 grid-cols-1 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
                  {plan.activeItems.map((it) => {
                    const rec = srsStore.records[it.id];
                    const box = rec?.box || 0;
                    const todayHits = rec?.todayKey === plan.dateKey ? rec.todayCount : 0;
                    const isWeak = rec && rec.box <= 1 && rec.wrong > 0;
                    return (
                      <div
                        key={it.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white/90 px-2.5 py-1.5 text-xs dark:border-slate-800 dark:bg-slate-900/90"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => speakText(it.word, accent)}
                              className="shrink-0 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300"
                              title="Nghe phát âm"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                            <span className="truncate font-bold text-slate-900 dark:text-white">
                              {it.word}
                            </span>
                          </div>
                          <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {shortMeaning(it.meaning)}
                          </p>
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-0.5">
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                              isWeak
                                ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                                : box >= 4
                                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                  : box >= 1
                                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                    : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                            }`}
                          >
                            {isWeak ? 'Hay sai' : box === 0 ? 'Mới' : `Hộp ${box}/5`}
                          </span>
                          {todayHits > 0 && (
                            <span className="text-[10px] font-semibold text-slate-400">
                              ×{todayHits} hôm nay
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 5-Game Arcade Selector */}
        <div className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 pt-3 pb-0.5 sm:grid sm:grid-cols-5 sm:overflow-visible dark:border-slate-800">
          {(
            [
              {
                id: 'match',
                label: 'Nối cặp',
                sub: 'Tốc độ',
                icon: Zap,
                activeCls: 'bg-indigo-600 text-white shadow-xs',
              },
              {
                id: 'boss',
                label: 'Đánh Boss',
                sub: 'Nhập vai RPG',
                icon: Swords,
                activeCls: 'bg-violet-600 text-white shadow-xs',
              },
              {
                id: 'rain',
                label: 'Mưa từ vựng',
                sub: 'Phòng thủ',
                icon: CloudRain,
                activeCls: 'bg-sky-600 text-white shadow-xs',
              },
              {
                id: 'puzzle',
                label: 'Wordle & Ghép',
                sub: 'Giải đố',
                icon: Puzzle,
                activeCls: 'bg-emerald-600 text-white shadow-xs',
              },
              {
                id: 'story',
                label: 'Truyện cài từ',
                sub: 'Đọc & Điền',
                icon: BookOpen,
                activeCls: 'bg-amber-500 text-white shadow-xs',
              },
            ] as const
          ).map((g) => {
            const Icon = g.icon;
            const active = activeGame === g.id;
            const playedToday = plan.gamesPlayedToday.includes(g.id);
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setPlanOrderVersion((v) => v + 1);
                  setActiveGame(g.id);
                }}
                className={`relative inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold whitespace-nowrap transition sm:flex-col sm:gap-0.5 sm:py-2 ${
                  active
                    ? g.activeCls
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {playedToday && (
                  <span
                    title="Đã chơi hôm nay"
                    className={`absolute top-1 right-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full text-[9px] font-black ${
                      active
                        ? 'bg-white/25 text-white'
                        : 'bg-emerald-500/15 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400'
                    }`}
                  >
                    <Check className="h-2.5 w-2.5" />
                  </span>
                )}
                <div className="flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{g.label}</span>
                </div>
                <span
                  className={`hidden text-[10px] font-semibold sm:inline ${
                    active ? 'text-white/85' : 'text-slate-400'
                  }`}
                >
                  {g.sub}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {activeGame === 'match' && (
        <WordMatchBlitz
          items={effectiveItems}
          learnedIds={learnedIds}
          onToggleLearned={onToggleLearned}
          accent={accent}
          deckLabel={effectiveDeckLabel}
          onEarnXp={handleEarnXp}
          onWordResult={handleWordResult}
          preserveOrder={autoPilot}
        />
      )}
      {activeGame === 'boss' && (
        <VocabDungeonRpg
          items={effectiveItems}
          learnedIds={learnedIds}
          onToggleLearned={onToggleLearned}
          accent={accent}
          profile={rpgProfile}
          onRecordVictory={handleRecordBossVictory}
          onWordResult={handleWordResult}
        />
      )}
      {activeGame === 'rain' && (
        <WordRainGame
          items={effectiveItems}
          learnedIds={learnedIds}
          onToggleLearned={onToggleLearned}
          accent={accent}
          deckLabel={effectiveDeckLabel}
          onEarnXp={handleEarnXp}
          onWordResult={handleWordResult}
        />
      )}
      {activeGame === 'puzzle' && (
        <WordPuzzleGame
          items={effectiveItems}
          learnedIds={learnedIds}
          onToggleLearned={onToggleLearned}
          accent={accent}
          onEarnXp={handleEarnXp}
          onWordResult={handleWordResult}
        />
      )}
      {activeGame === 'story' && (
        <StoryWeaverGame
          items={effectiveStoryItems}
          learnedIds={learnedIds}
          onToggleLearned={onToggleLearned}
          accent={accent}
          selectedDeck={effectiveSelectedDeck}
          selectedTopic={effectiveSelectedTopic}
          onEarnXp={handleEarnXp}
          onWordResult={handleWordResult}
        />
      )}
    </div>
  );
}
