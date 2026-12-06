import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bomb,
  Check,
  Flame,
  Heart,
  Keyboard,
  MousePointerClick,
  Play,
  RotateCcw,
  Snowflake,
  Sparkles,
  Trophy,
  Volume2,
} from 'lucide-react';
import type { Accent, VocabItem } from '../../types';
import { speakText, stopSpeaking } from '../../utils/speech';
import {
  playCritHit,
  playErrorThud,
  playMatchChime,
  playPlayerHurt,
  playTileTap,
  playVictoryFanfare,
} from '../../utils/gameSfx';

interface WordRainGameProps {
  items: VocabItem[];
  learnedIds: Set<string>;
  onToggleLearned: (id: string) => void;
  accent: Accent;
  deckLabel: string;
  onEarnXp: (amount: number, combo: number) => void;
  onWordResult?: (wordId: string, correct: boolean) => void;
}

type RainControlMode = 'tap' | 'type';

interface FallingWord {
  uid: number;
  item: VocabItem;
  xPct: number; // 12..82
  yPct: number; // 0..100
  speedPerSec: number; // % per second
}

const RAIN_BEST_KEY = 'vocabStudio:wordRainBest:v1';

function loadRainBest(): Record<string, number> {
  try {
    const raw = localStorage.getItem(RAIN_BEST_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function saveRainBest(key: string, score: number): void {
  try {
    const map = loadRainBest();
    map[key] = score;
    localStorage.setItem(RAIN_BEST_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

function shortMeaning(m: string): string {
  const clean = m.replace(/\s+/g, ' ').trim();
  const cut = clean.split(/[;•\n]/)[0]?.trim() || clean;
  return cut.length <= 44 ? cut : `${cut.slice(0, 41)}…`;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function WordRainGame({
  items,
  learnedIds,
  onToggleLearned,
  accent,
  deckLabel,
  onEarnXp,
  onWordResult,
}: WordRainGameProps) {
  const [controlMode, setControlMode] = useState<RainControlMode>(() =>
    typeof window !== 'undefined' && window.innerWidth >= 1024 ? 'tap' : 'tap'
  );
  const [prioritizeUnlearned, setPrioritizeUnlearned] = useState(true);
  const [status, setStatus] = useState<'ready' | 'playing' | 'over'>('ready');

  const [falling, setFalling] = useState<FallingWord[]>([]);
  const [lockedUid, setLockedUid] = useState<number | null>(null);
  const [lives, setLives] = useState(4);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [destroyedCount, setDestroyedCount] = useState(0);
  const [wave, setWave] = useState(1);

  const [freezeLeft, setFreezeLeft] = useState(2);
  const [bombLeft, setBombLeft] = useState(1);
  const [frozenUntil, setFrozenUntil] = useState(0);
  const [flashMsg, setFlashMsg] = useState<{ text: string; tone: 'good' | 'bad' | 'ice' } | null>(null);
  const [typeInput, setTypeInput] = useState('');
  const [missedWords, setMissedWords] = useState<VocabItem[]>([]);
  const [destroyedWords, setDestroyedWords] = useState<VocabItem[]>([]);
  const [isNewBest, setIsNewBest] = useState(false);
  const [bestMap, setBestMap] = useState<Record<string, number>>(() => loadRainBest());

  const uidCounterRef = useRef(1);
  const lastFrameRef = useRef(0);
  const lastSpawnRef = useRef(0);
  const frozenUntilRef = useRef(0);
  const waveRef = useRef(1);
  const livesRef = useRef(4);
  const scoreRef = useRef(0);
  const maxComboRef = useRef(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const onWordResultRef = useRef(onWordResult);
  onWordResultRef.current = onWordResult;

  const validPool = useMemo(() => {
    const clean = items.filter((it) => it.word.trim() && it.meaning.trim());
    if (!prioritizeUnlearned) return clean;
    const unlearned = clean.filter((it) => !learnedIds.has(it.id));
    return unlearned.length >= 6 ? unlearned : clean;
  }, [items, learnedIds, prioritizeUnlearned]);

  const bestKey = `${deckLabel}::${controlMode}`;
  const currentBest = bestMap[bestKey] || 0;

  const showToast = useCallback((text: string, tone: 'good' | 'bad' | 'ice') => {
    setFlashMsg({ text, tone });
    window.setTimeout(() => setFlashMsg(null), 850);
  }, []);

  const endGame = useCallback(() => {
    setStatus('over');
    const finalScore = scoreRef.current;
    const prevBest = loadRainBest()[bestKey] || 0;
    if (finalScore > prevBest && finalScore > 0) {
      saveRainBest(bestKey, finalScore);
      setBestMap(loadRainBest());
      setIsNewBest(true);
      playVictoryFanfare();
    }
    if (finalScore > 0) {
      onEarnXp(Math.min(120, Math.max(15, Math.round(finalScore / 18))), maxComboRef.current);
    }
  }, [bestKey, onEarnXp]);

  const spawnWord = useCallback(
    (currentList: FallingWord[]): FallingWord | null => {
      if (validPool.length === 0) return null;
      const activeIds = new Set(currentList.map((f) => f.item.id));
      const candidates = validPool.filter((it) => !activeIds.has(it.id));
      const pool = candidates.length > 0 ? candidates : validPool;
      const picked = pool[Math.floor(Math.random() * pool.length)];

      // Spread X positions nicely so badges don't stack on top of each other
      const lanes = [16, 36, 56, 76];
      const recentXs = currentList.slice(-2).map((f) => f.xPct);
      const openLanes = lanes.filter((lx) => !recentXs.some((rx) => Math.abs(rx - lx) < 12));
      const baseLane = (openLanes.length > 0 ? openLanes : lanes)[
        Math.floor(Math.random() * (openLanes.length > 0 ? openLanes.length : lanes.length))
      ];
      const jitter = (Math.random() - 0.5) * 8;
      const w = waveRef.current;
      const baseSpeed = controlMode === 'type' ? 6.2 : 7.8;
      const speedPerSec = baseSpeed + Math.min(w - 1, 8) * 1.15 + Math.random() * 1.4;

      return {
        uid: uidCounterRef.current++,
        item: picked,
        xPct: Math.max(13, Math.min(82, baseLane + jitter)),
        yPct: 2,
        speedPerSec,
      };
    },
    [controlMode, validPool]
  );

  const startGame = () => {
    stopSpeaking();
    uidCounterRef.current = 1;
    waveRef.current = 1;
    livesRef.current = 4;
    scoreRef.current = 0;
    maxComboRef.current = 0;
    frozenUntilRef.current = 0;

    setLives(4);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setDestroyedCount(0);
    setWave(1);
    setFreezeLeft(2);
    setBombLeft(1);
    setFrozenUntil(0);
    setTypeInput('');
    setMissedWords([]);
    setDestroyedWords([]);
    setIsNewBest(false);
    setFlashMsg(null);

    const first = spawnWord([]);
    setFalling(first ? [first] : []);
    setLockedUid(first ? first.uid : null);
    lastFrameRef.current = performance.now();
    lastSpawnRef.current = performance.now();
    setStatus('playing');
    if (controlMode === 'type') {
      window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 60);
    }
  };

  // Main animation loop
  useEffect(() => {
    if (status !== 'playing') return;
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      const isFrozen = now < frozenUntilRef.current;
      const speedMul = isFrozen ? 0.18 : 1;
      const spawnIntervalMs = Math.max(1550, 3200 - (waveRef.current - 1) * 240);
      const maxOnScreen = Math.min(5, 3 + Math.floor(waveRef.current / 2));

      setFalling((prev) => {
        const survived: FallingWord[] = [];
        const hitGround: VocabItem[] = [];

        for (const fw of prev) {
          const nextY = fw.yPct + fw.speedPerSec * speedMul * dt;
          if (nextY >= 91) {
            hitGround.push(fw.item);
          } else {
            survived.push({ ...fw, yPct: nextY });
          }
        }

        if (hitGround.length > 0) {
          playPlayerHurt();
          setCombo(0);
          for (const item of hitGround) {
            onWordResultRef.current?.(item.id, false);
          }
          setMissedWords((mPrev) => {
            const seen = new Set(mPrev.map((x) => x.id));
            const next = [...mPrev];
            for (const item of hitGround) {
              if (!seen.has(item.id)) {
                seen.add(item.id);
                next.push(item);
              }
            }
            return next;
          });
          livesRef.current = Math.max(0, livesRef.current - hitGround.length);
          setLives(livesRef.current);
          showToast(`Rơi mất "${hitGround[0].word}"! -${hitGround.length} ❤️`, 'bad');
          if (livesRef.current <= 0) {
            endGame();
            return [];
          }
        }

        // Spawn next word if needed
        if (
          survived.length === 0 ||
          (!isFrozen && survived.length < maxOnScreen && now - lastSpawnRef.current >= spawnIntervalMs)
        ) {
          const nw = spawnWord(survived);
          if (nw) {
            lastSpawnRef.current = now;
            survived.push(nw);
          }
        }

        return survived;
      });

      if (livesRef.current > 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [status, spawnWord, endGame, showToast]);

  // Keep locked target pointed at lowest falling word if current lock disappears
  const targetWord = useMemo(() => {
    if (falling.length === 0) return null;
    const found = falling.find((f) => f.uid === lockedUid);
    if (found) return found;
    return falling.reduce((lowest, cur) => (cur.yPct > lowest.yPct ? cur : lowest), falling[0]);
  }, [falling, lockedUid]);

  // Generate 4 meaning choices for the currently targeted falling word (in Tap Mode)
  const tapChoices = useMemo(() => {
    if (!targetWord) return [];
    const distractors = shuffle(items.filter((it) => it.id !== targetWord.item.id && it.meaning.trim())).slice(0, 3);
    return shuffle([targetWord.item, ...distractors]);
  }, [targetWord?.uid, items]);

  const destroyFallingWord = useCallback(
    (fw: FallingWord) => {
      const nextCombo = combo + 1;
      const pts = 50 + Math.min(nextCombo - 1, 10) * 15;
      scoreRef.current += pts;
      maxComboRef.current = Math.max(maxComboRef.current, nextCombo);

      setFalling((prev) => {
        const remaining = prev.filter((x) => x.uid !== fw.uid);
        if (remaining.length === 0) {
          const immediate = spawnWord([]);
          if (immediate) {
            lastSpawnRef.current = performance.now();
            return [immediate];
          }
        }
        return remaining;
      });
      setScore(scoreRef.current);
      setCombo(nextCombo);
      setMaxCombo(maxComboRef.current);
      setDestroyedCount((c) => {
        const nextC = c + 1;
        const nextWave = 1 + Math.floor(nextC / 7);
        if (nextWave > waveRef.current) {
          waveRef.current = nextWave;
          setWave(nextWave);
          playCritHit();
          showToast(`🌊 WAVE ${nextWave}! Tốc độ tăng!`, 'good');
        } else {
          playMatchChime(nextCombo);
          showToast(nextCombo >= 3 ? `💥 +${pts} · COMBO x${nextCombo}!` : `💥 +${pts}`, 'good');
        }
        return nextC;
      });
      setDestroyedWords((prev) =>
        prev.some((w) => w.id === fw.item.id) ? prev : [...prev, fw.item]
      );
      onWordResultRef.current?.(fw.item.id, true);
      speakText(fw.item.word, accent, 1.05);
    },
    [accent, combo, showToast, spawnWord]
  );

  const handleTapChoice = (choice: VocabItem) => {
    if (status !== 'playing' || !targetWord) return;
    if (choice.id === targetWord.item.id) {
      destroyFallingWord(targetWord);
    } else {
      playErrorThud();
      setCombo(0);
      onWordResultRef.current?.(targetWord.item.id, false);
      showToast('Bắn hụt! Thử lại nhanh!', 'bad');
    }
  };

  const handleTypeChange = (val: string) => {
    setTypeInput(val);
    if (status !== 'playing') return;
    const norm = val.trim().toLowerCase();
    if (!norm) return;
    const hit = falling.find((fw) => fw.item.word.trim().toLowerCase() === norm);
    if (hit) {
      destroyFallingWord(hit);
      setTypeInput('');
    }
  };

  const handleUseFreeze = () => {
    if (status !== 'playing' || freezeLeft <= 0) return;
    const until = performance.now() + 6000;
    frozenUntilRef.current = until;
    setFrozenUntil(until);
    setFreezeLeft((f) => f - 1);
    playTileTap();
    showToast('❄️ ĐÓNG BĂNG 6 GIÂY!', 'ice');
  };

  const handleUseBomb = () => {
    if (status !== 'playing' || bombLeft <= 0 || falling.length === 0) return;
    setBombLeft((b) => b - 1);
    playCritHit();
    const count = falling.length;
    const pts = count * 40;
    scoreRef.current += pts;
    setScore(scoreRef.current);
    setDestroyedWords((prev) => {
      const seen = new Set(prev.map((x) => x.id));
      const next = [...prev];
      for (const f of falling) {
        if (!seen.has(f.item.id)) {
          seen.add(f.item.id);
          next.push(f.item);
        }
      }
      return next;
    });
    setFalling([]);
    showToast(`💣 BOM QUÉT SẠCH ${count} TỪ! +${pts}`, 'good');
  };

  const isFrozenNow = status === 'playing' && performance.now() < frozenUntil;

  if (items.length < 4) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
        Cần tối thiểu <strong>4 từ</strong> để chơi Mưa Từ Vựng.
      </div>
    );
  }

  return (
    <div className="space-y-4" style={{ overflowAnchor: 'none' }}>
      {/* Control Mode Bar */}
      <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-bold text-slate-500">Cách bắn:</span>
          <button
            type="button"
            disabled={status === 'playing'}
            onClick={() => setControlMode('tap')}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition disabled:opacity-60 ${
              controlMode === 'tap'
                ? 'bg-sky-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <MousePointerClick className="h-3.5 w-3.5" /> Chạm nghĩa (iPhone / Nhanh)
          </button>
          <button
            type="button"
            disabled={status === 'playing'}
            onClick={() => setControlMode('type')}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition disabled:opacity-60 ${
              controlMode === 'type'
                ? 'bg-sky-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Keyboard className="h-3.5 w-3.5" /> Gõ bắn nổ (Laptop)
          </button>
        </div>

        <button
          type="button"
          disabled={status === 'playing'}
          onClick={() => setPrioritizeUnlearned((v) => !v)}
          className={`self-start rounded-lg border px-2.5 py-1 text-xs font-bold transition disabled:opacity-60 sm:self-auto ${
            prioritizeUnlearned
              ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
              : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          {prioritizeUnlearned ? '🎯 Ưu tiên từ chưa thuộc' : '🎲 Trộn toàn bộ'}
        </button>
      </div>

      {/* READY */}
      {status === 'ready' && (
        <div className="rounded-3xl border border-sky-200/80 bg-gradient-to-br from-sky-50 via-white to-indigo-50 p-6 text-center shadow-xs sm:p-10 dark:border-sky-900/60 dark:from-sky-950/40 dark:via-slate-900 dark:to-slate-900">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-2xl text-white shadow-md">
            🌧️
          </div>
          <h3 className="mt-4 text-xl font-black text-slate-900 sm:text-2xl dark:text-white">
            Mưa Từ Vựng (Word Rain Arcade)
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
            {controlMode === 'tap'
              ? 'Các từ tiếng Anh rơi từ trên xuống — bấm đúng nghĩa tiếng Việt bên dưới để bắn nổ từ đang bị khóa mục tiêu 🎯 trước khi nó rơi chạm đất!'
              : 'Nghĩa tiếng Việt rơi từ trên xuống — gõ đúng từ tiếng Anh tương ứng để bắn nổ ngay lập tức!'}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs font-bold">
            <span className="rounded-full bg-white px-3 py-1.5 text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700">
              ❄️ 2 Đóng băng · 💣 1 Bom xóa sóng
            </span>
            {currentBest > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1.5 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                <Trophy className="h-3.5 w-3.5" /> Kỷ lục: {currentBest} điểm
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={startGame}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-600 to-blue-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:scale-[1.02] active:scale-[0.98]"
          >
            <Play className="h-4 w-4 fill-current" /> Vào phòng thủ ngay
          </button>
        </div>
      )}

      {/* PLAYING */}
      {status === 'playing' && (
        <div className="space-y-3">
          {/* HUD (Fixed single-row height to prevent layout shifts) */}
          <div className="flex min-h-[46px] flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-3.5 py-2 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Heart
                    key={i}
                    className={`h-4 w-4 ${
                      i < lives ? 'fill-rose-500 text-rose-500' : 'text-slate-300 dark:text-slate-700'
                    }`}
                  />
                ))}
              </div>
              <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-black text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                Wave {wave}
              </span>
              <span className="text-xs font-black text-slate-800 dark:text-white">
                {score} điểm
              </span>
              <span
                className={`inline-flex items-center gap-0.5 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-black text-amber-800 transition-opacity dark:bg-amber-950 dark:text-amber-300 ${
                  combo >= 2 ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <Flame className="h-3 w-3 text-orange-500" /> x{Math.max(2, combo)}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={freezeLeft <= 0}
                onClick={handleUseFreeze}
                className="inline-flex items-center gap-1 rounded-lg bg-cyan-50 px-2.5 py-1 text-xs font-extrabold text-cyan-700 ring-1 ring-cyan-200 transition hover:bg-cyan-100 dark:hover:bg-cyan-900/60 disabled:opacity-40 dark:bg-cyan-950/50 dark:text-cyan-300 dark:ring-cyan-900"
              >
                <Snowflake className="h-3.5 w-3.5" /> ({freezeLeft})
              </button>
              <button
                type="button"
                disabled={bombLeft <= 0}
                onClick={handleUseBomb}
                className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-extrabold text-rose-700 ring-1 ring-rose-200 transition hover:bg-rose-100 dark:hover:bg-rose-900/60 disabled:opacity-40 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-900"
              >
                <Bomb className="h-3.5 w-3.5" /> ({bombLeft})
              </button>
              <button
                type="button"
                onClick={() => endGame()}
                className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                Dừng
              </button>
            </div>
          </div>

          {/* Sky Playfield */}
          <div
            className={`relative h-[290px] overflow-hidden rounded-3xl border-2 transition-colors sm:h-[330px] ${
              isFrozenNow
                ? 'border-cyan-400 bg-gradient-to-b from-cyan-950 via-sky-900 to-slate-900'
                : 'border-slate-700 bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-900'
            }`}
          >
            {/* Subtle Danger Floor Line */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-rose-600/35 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-7 border-b border-dashed border-rose-400/50" />

            {flashMsg && (
              <div
                className={`pointer-events-none absolute top-3 left-1/2 z-20 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-black shadow-lg ${
                  flashMsg.tone === 'good'
                    ? 'bg-emerald-500 text-white'
                    : flashMsg.tone === 'ice'
                      ? 'bg-cyan-400 text-slate-950'
                      : 'bg-rose-600 text-white'
                }`}
              >
                {flashMsg.text}
              </div>
            )}

            {falling.map((fw) => {
              const isLocked = targetWord?.uid === fw.uid;
              const isDanger = fw.yPct >= 66;
              return (
                <button
                  key={fw.uid}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    setLockedUid(fw.uid);
                    playTileTap();
                  }}
                  style={{
                    left: `${fw.xPct}%`,
                    top: `${fw.yPct}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className={`absolute z-10 max-w-[165px] rounded-xl border-2 px-3 py-1.5 text-center shadow-lg transition-transform select-none ${
                    isLocked
                      ? 'scale-105 border-amber-400 bg-amber-400 text-slate-950 ring-4 ring-amber-400/30'
                      : isDanger
                        ? 'border-rose-400 bg-rose-950/90 text-rose-100'
                        : 'border-sky-400/60 bg-slate-900/90 text-white hover:border-sky-300'
                  }`}
                >
                  <div className="flex items-center justify-center gap-1">
                    {isLocked && <span className="text-[11px]">🎯</span>}
                    <span className="truncate text-xs font-black sm:text-sm">
                      {controlMode === 'tap' ? fw.item.word : shortMeaning(fw.item.meaning)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom Firing Dock */}
          {controlMode === 'tap' ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-500">
                  Mục tiêu 🎯:{' '}
                  <strong className="text-indigo-700 dark:text-indigo-300">
                    {targetWord?.item.word || '...'}
                  </strong>
                </span>
                {targetWord && (
                  <button
                    type="button"
                    onClick={() => speakText(targetWord.item.word, accent)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Volume2 className="h-3 w-3" /> Nghe
                  </button>
                )}
              </div>
              <div className="grid min-h-[124px] grid-cols-2 gap-2">
                {tapChoices.map((ch, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      handleTapChoice(ch);
                    }}
                    className="flex h-[58px] items-center rounded-xl border-2 border-slate-200 bg-slate-50 px-3 text-left text-xs font-extrabold text-slate-800 transition hover:border-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/60 active:scale-[0.98] sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-sky-500"
                  >
                    <span className="line-clamp-2 leading-snug">{shortMeaning(ch.meaning)}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={typeInput}
                  onChange={(e) => handleTypeChange(e.target.value)}
                  placeholder="Gõ từ tiếng Anh khớp bất kỳ đám mây nào để bắn nổ ngay..."
                  className="flex-1 rounded-xl border-2 border-sky-300 bg-slate-50 px-3.5 py-2.5 text-base font-bold text-slate-900 outline-none focus:border-sky-500 focus:bg-white dark:focus:bg-slate-900 dark:border-sky-800 dark:bg-slate-800 dark:text-white"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
                {typeInput && (
                  <button
                    type="button"
                    onClick={() => setTypeInput('')}
                    className="rounded-xl bg-slate-100 px-3 py-2.5 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  >
                    Xóa
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* GAME OVER SUMMARY */}
      {status === 'over' && (
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-3xl text-white shadow-md">
              🌧️
            </div>
            {isNewBest && (
              <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                <Sparkles className="h-3.5 w-3.5" /> KỶ LỤC MỚI!
              </span>
            )}
            <h3 className="mt-2 text-2xl font-black text-slate-900 dark:text-white">
              Tổng điểm: {score} · Wave {wave}
            </h3>
            <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Bắn hạ {destroyedCount} từ · Combo tối đa x{maxCombo}
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-6 py-2.5 text-xs font-extrabold text-white shadow-sm hover:from-sky-700 hover:to-blue-700"
            >
              <RotateCcw className="h-4 w-4" /> Chơi ván mới
            </button>
          </div>

          {missedWords.length > 0 && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-3.5 dark:border-amber-900 dark:bg-amber-950/20">
              <p className="mb-2 text-xs font-extrabold text-amber-800 dark:text-amber-300">
                Từ rơi chạm đất ({missedWords.length} từ — nghe lại để nhớ ngay):
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {missedWords.map((w) => (
                  <div
                    key={w.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-white p-2.5 text-xs dark:bg-slate-900"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-extrabold text-slate-900 dark:text-white">{w.word}</p>
                      <p className="truncate text-slate-500 dark:text-slate-400">{w.meaning}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(w.word, accent)}
                      className="rounded-lg bg-amber-100 p-1.5 text-amber-800 dark:bg-amber-900 dark:text-amber-200"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {destroyedWords.length > 0 && (
            <div className="border-t border-slate-100 pt-3 dark:border-slate-800">
              <p className="mb-2 text-xs font-extrabold text-slate-600 dark:text-slate-300">
                ✓ Bắn trúng ({destroyedWords.length} từ — chạm để đánh dấu Đã thuộc):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {destroyedWords.slice(0, 20).map((w) => {
                  const isLearned = learnedIds.has(w.id);
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => onToggleLearned(w.id)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition ${
                        isLearned
                          ? 'border-emerald-500 bg-emerald-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <Check className="h-3 w-3" /> {w.word}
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
