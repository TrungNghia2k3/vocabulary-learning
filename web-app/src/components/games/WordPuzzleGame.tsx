import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Delete,
  Flame,
  Lightbulb,
  Puzzle,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { Accent, VocabItem } from '../../types';
import { speakText } from '../../utils/speech';
import {
  playCritHit,
  playErrorThud,
  playMatchChime,
  playTileTap,
  playVictoryFanfare,
} from '../../utils/gameSfx';

interface WordPuzzleGameProps {
  items: VocabItem[];
  learnedIds: Set<string>;
  onToggleLearned: (id: string) => void;
  accent: Accent;
  onEarnXp: (amount: number, combo: number) => void;
  onWordResult?: (wordId: string, correct: boolean) => void;
}

type PuzzleSubMode = 'wordle' | 'scramble';
type LetterStatus = 'correct' | 'present' | 'absent';

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
];

const MAX_WORDLE_ROWS = 6;

function evaluateGuess(guess: string, target: string): LetterStatus[] {
  const g = guess.toUpperCase().split('');
  const t = target.toUpperCase().split('');
  const result: LetterStatus[] = new Array(t.length).fill('absent');
  const remaining: Record<string, number> = {};

  // Pass 1: exact matches
  for (let i = 0; i < t.length; i++) {
    if (g[i] === t[i]) {
      result[i] = 'correct';
    } else {
      remaining[t[i]] = (remaining[t[i]] || 0) + 1;
    }
  }
  // Pass 2: present in wrong spot
  for (let i = 0; i < t.length; i++) {
    if (result[i] === 'correct') continue;
    const ch = g[i];
    if (remaining[ch] && remaining[ch] > 0) {
      result[i] = 'present';
      remaining[ch] -= 1;
    }
  }
  return result;
}

function maskWord(sentence: string, word: string): string {
  const escaped = word.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (!escaped) return sentence;
  return sentence.replace(new RegExp(`\\b${escaped}[a-z]*\\b`, 'gi'), '_______');
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function WordPuzzleGame({
  items,
  learnedIds,
  onToggleLearned,
  accent,
  onEarnXp,
  onWordResult,
}: WordPuzzleGameProps) {
  const [subMode, setSubMode] = useState<PuzzleSubMode>('wordle');
  const [prioritizeUnlearned, setPrioritizeUnlearned] = useState(true);
  const [streak, setStreak] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);

  // Wordle-eligible single words (3..10 pure letters)
  const wordlePool = useMemo(() => {
    const clean = items.filter((it) => {
      const w = it.word.trim();
      return /^[a-zA-Z]{3,10}$/.test(w) && it.meaning.trim().length > 0;
    });
    if (!prioritizeUnlearned) return clean;
    const unlearned = clean.filter((it) => !learnedIds.has(it.id));
    return unlearned.length >= 3 ? unlearned : clean;
  }, [items, learnedIds, prioritizeUnlearned]);

  // Scramble-eligible words (single words 3..14 letters or short phrases up to 4 words)
  const scramblePool = useMemo(() => {
    const clean = items.filter((it) => {
      const w = it.word.trim();
      return w.length >= 3 && w.length <= 24 && it.meaning.trim().length > 0;
    });
    if (!prioritizeUnlearned) return clean;
    const unlearned = clean.filter((it) => !learnedIds.has(it.id));
    return unlearned.length >= 3 ? unlearned : clean;
  }, [items, learnedIds, prioritizeUnlearned]);

  // ---------------- WORDLE STATE ----------------
  const [wordleTarget, setWordleTarget] = useState<VocabItem | null>(null);
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [wordleStatus, setWordleStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [revealedHintPositions, setRevealedHintPositions] = useState<Record<number, string>>({});
  const [wordleNotice, setWordleNotice] = useState<string | null>(null);

  const startNewWordle = useCallback(
    (avoidId?: string) => {
      if (wordlePool.length === 0) {
        setWordleTarget(null);
        return;
      }
      const candidates = wordlePool.filter((w) => w.id !== avoidId);
      const list = candidates.length > 0 ? candidates : wordlePool;
      const chosen = list[Math.floor(Math.random() * list.length)];
      setWordleTarget(chosen);
      setGuesses([]);
      setCurrentGuess('');
      setWordleStatus('playing');
      setRevealedHintPositions({});
      setWordleNotice(null);
    },
    [wordlePool]
  );

  useEffect(() => {
    if (subMode === 'wordle') {
      startNewWordle();
    }
  }, [subMode, wordlePool.length]);

  const targetUpper = wordleTarget ? wordleTarget.word.trim().toUpperCase() : '';

  const keyStatuses = useMemo(() => {
    const map: Record<string, LetterStatus> = {};
    const rank: Record<LetterStatus, number> = { absent: 1, present: 2, correct: 3 };
    for (const g of guesses) {
      const evals = evaluateGuess(g, targetUpper);
      g.split('').forEach((ch, idx) => {
        const st = evals[idx];
        if (!map[ch] || rank[st] > rank[map[ch]]) {
          map[ch] = st;
        }
      });
    }
    return map;
  }, [guesses, targetUpper]);

  const handleWordleKey = useCallback(
    (key: string) => {
      if (subMode !== 'wordle' || wordleStatus !== 'playing' || !wordleTarget) return;
      const len = targetUpper.length;

      if (key === 'BACK') {
        setCurrentGuess((prev) => prev.slice(0, -1));
        return;
      }
      if (key === 'ENTER') {
        if (currentGuess.length < len) {
          playErrorThud();
          setWordleNotice(`Cần nhập đủ ${len} chữ cái!`);
          window.setTimeout(() => setWordleNotice(null), 1300);
          return;
        }
        const nextGuesses = [...guesses, currentGuess];
        setGuesses(nextGuesses);
        setCurrentGuess('');

        if (currentGuess === targetUpper) {
          setWordleStatus('won');
          const nextStreak = streak + 1;
          setStreak(nextStreak);
          setSolvedCount((c) => c + 1);
          playVictoryFanfare();
          speakText(wordleTarget.word, accent);
          onWordResult?.(wordleTarget.id, true);
          onEarnXp(Math.max(20, (7 - nextGuesses.length) * 10), nextStreak);
        } else if (nextGuesses.length >= MAX_WORDLE_ROWS) {
          setWordleStatus('lost');
          setStreak(0);
          playErrorThud();
          speakText(wordleTarget.word, accent);
          onWordResult?.(wordleTarget.id, false);
        } else {
          playTileTap();
        }
        return;
      }
      if (/^[A-Z]$/.test(key) && currentGuess.length < len) {
        playTileTap();
        setCurrentGuess((prev) => prev + key);
      }
    },
    [accent, currentGuess, guesses, onEarnXp, onWordResult, streak, subMode, targetUpper, wordleStatus, wordleTarget]
  );

  // Physical keyboard support for Wordle (Enter #1 submits guess; Enter #2 advances to next word!)
  useEffect(() => {
    if (subMode !== 'wordle') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'Enter') {
        e.preventDefault();
        if (wordleStatus !== 'playing' && wordleTarget) {
          startNewWordle(wordleTarget.id);
        } else {
          handleWordleKey('ENTER');
        }
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleWordleKey('BACK');
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleWordleKey(e.key.toUpperCase());
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [subMode, handleWordleKey, wordleStatus, wordleTarget, startNewWordle]);

  const handleRevealOneLetter = () => {
    if (!wordleTarget || wordleStatus !== 'playing') return;
    const locked = new Set<number>(Object.keys(revealedHintPositions).map(Number));
    // Also skip already green positions
    for (const g of guesses) {
      const ev = evaluateGuess(g, targetUpper);
      ev.forEach((st, idx) => {
        if (st === 'correct') locked.add(idx);
      });
    }
    const openIndices = targetUpper
      .split('')
      .map((_, i) => i)
      .filter((i) => !locked.has(i));
    if (openIndices.length === 0) return;
    const pick = openIndices[0];
    setRevealedHintPositions((prev) => ({ ...prev, [pick]: targetUpper[pick] }));
    playMatchChime(2);
  };

  // ---------------- SCRAMBLE STATE ----------------
  const [scrambleTarget, setScrambleTarget] = useState<VocabItem | null>(null);
  const [scrambleBank, setScrambleBank] = useState<Array<{ uid: number; text: string; used: boolean }>>([]);
  const [scramblePicked, setScramblePicked] = useState<Array<{ uid: number; text: string }>>([]);
  const [scrambleStatus, setScrambleStatus] = useState<'playing' | 'won' | 'wrong'>('playing');

  const startNewScramble = useCallback(
    (avoidId?: string) => {
      if (scramblePool.length === 0) {
        setScrambleTarget(null);
        return;
      }
      const candidates = scramblePool.filter((w) => w.id !== avoidId);
      const list = candidates.length > 0 ? candidates : scramblePool;
      const chosen = list[Math.floor(Math.random() * list.length)];
      const cleanWord = chosen.word.trim();
      const parts = cleanWord.includes(' ')
        ? cleanWord.split(/\s+/)
        : cleanWord.length <= 10
          ? cleanWord.split('')
          : cleanWord.match(/.{1,2}/g) || cleanWord.split('');

      let shuffledParts = shuffle(parts.map((text, idx) => ({ uid: idx, text, used: false })));
      if (shuffledParts.map((p) => p.text).join('') === parts.join('') && parts.length > 1) {
        shuffledParts = [...shuffledParts.slice(1), shuffledParts[0]];
      }

      setScrambleTarget(chosen);
      setScrambleBank(shuffledParts);
      setScramblePicked([]);
      setScrambleStatus('playing');
    },
    [scramblePool]
  );

  useEffect(() => {
    if (subMode === 'scramble') {
      startNewScramble();
    }
  }, [subMode, scramblePool.length]);

  const isMultiWordScramble = scrambleTarget ? scrambleTarget.word.trim().includes(' ') : false;

  const handlePickScrambleTile = (uid: number) => {
    if (!scrambleTarget || scrambleStatus === 'won') return;
    const tile = scrambleBank.find((t) => t.uid === uid && !t.used);
    if (!tile) return;

    playTileTap();
    const nextBank = scrambleBank.map((t) => (t.uid === uid ? { ...t, used: true } : t));
    const nextPicked = [...scramblePicked, { uid: tile.uid, text: tile.text }];
    setScrambleBank(nextBank);
    setScramblePicked(nextPicked);
    setScrambleStatus('playing');

    if (nextPicked.length === scrambleBank.length) {
      const built = nextPicked.map((p) => p.text).join(isMultiWordScramble ? ' ' : '').toLowerCase();
      const expected = scrambleTarget.word.trim().toLowerCase();
      if (built === expected) {
        setScrambleStatus('won');
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        setSolvedCount((c) => c + 1);
        playCritHit();
        speakText(scrambleTarget.word, accent);
        onWordResult?.(scrambleTarget.id, true);
        onEarnXp(25, nextStreak);
      } else {
        setScrambleStatus('wrong');
        setStreak(0);
        playErrorThud();
        onWordResult?.(scrambleTarget.id, false);
      }
    }
  };

  const handleRemoveScrambleTile = (uid: number) => {
    if (scrambleStatus === 'won') return;
    playTileTap();
    setScramblePicked((prev) => prev.filter((p) => p.uid !== uid));
    setScrambleBank((prev) => prev.map((t) => (t.uid === uid ? { ...t, used: false } : t)));
    setScrambleStatus('playing');
  };

  const handleScrambleHintNext = () => {
    if (!scrambleTarget || scrambleStatus === 'won') return;
    const cleanWord = scrambleTarget.word.trim();
    const expectedParts = cleanWord.includes(' ')
      ? cleanWord.split(/\s+/)
      : cleanWord.length <= 10
        ? cleanWord.split('')
        : cleanWord.match(/.{1,2}/g) || cleanWord.split('');

    // Find first mismatch or next slot
    const validPrefixLen = scramblePicked.findIndex((p, idx) => p.text !== expectedParts[idx]);
    const keepLen = validPrefixLen === -1 ? scramblePicked.length : validPrefixLen;
    const trimmed = scramblePicked.slice(0, keepLen);
    const usedIds = new Set(trimmed.map((x) => x.uid));
    const neededText = expectedParts[keepLen];
    const nextTile = scrambleBank.find((t) => !usedIds.has(t.uid) && t.text === neededText);
    if (!nextTile) return;

    const nextPicked = [...trimmed, { uid: nextTile.uid, text: nextTile.text }];
    usedIds.add(nextTile.uid);
    setScramblePicked(nextPicked);
    setScrambleBank((prev) => prev.map((t) => ({ ...t, used: usedIds.has(t.uid) })));
    setScrambleStatus('playing');
    playMatchChime(1);

    if (nextPicked.length === expectedParts.length) {
      setScrambleStatus('won');
      setSolvedCount((c) => c + 1);
      playCritHit();
      speakText(scrambleTarget.word, accent);
      onEarnXp(15, streak);
    }
  };

  // Physical keyboard support for Scramble (type matching tiles, Backspace to undo, Enter to advance when solved!)
  useEffect(() => {
    if (subMode !== 'scramble' || !scrambleTarget) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'Enter') {
        e.preventDefault();
        if (scrambleStatus === 'won') {
          startNewScramble(scrambleTarget.id);
        }
        return;
      }
      if (scrambleStatus === 'won') return;
      if (e.key === 'Backspace') {
        e.preventDefault();
        const last = scramblePicked[scramblePicked.length - 1];
        if (last) handleRemoveScrambleTile(last.uid);
        return;
      }
      if (/^[a-zA-Z]$/.test(e.key)) {
        const ch = e.key.toLowerCase();
        const matchTile = scrambleBank.find(
          (t) => !t.used && t.text.toLowerCase() === ch
        );
        if (matchTile) {
          e.preventDefault();
          handlePickScrambleTile(matchTile.uid);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    subMode,
    scrambleTarget,
    scrambleStatus,
    scramblePicked,
    scrambleBank,
    startNewScramble,
  ]);

  return (
    <div className="space-y-4" style={{ overflowAnchor: 'none' }}>
      {/* Sub-mode & Stats Strip */}
      <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSubMode('wordle')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
              subMode === 'wordle'
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Puzzle className="h-3.5 w-3.5" /> Wordle 6 lượt
          </button>
          <button
            type="button"
            onClick={() => setSubMode('scramble')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
              subMode === 'scramble'
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Shuffle className="h-3.5 w-3.5" /> Ghép mảnh từ
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
            ✓ Đã giải: {solvedCount}
          </span>
          {streak >= 2 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
              <Flame className="h-3.5 w-3.5 text-orange-500" /> Chuỗi {streak}
            </span>
          )}
          <button
            type="button"
            onClick={() => setPrioritizeUnlearned((v) => !v)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            {prioritizeUnlearned ? '🎯 Từ chưa thuộc' : '🎲 Toàn bộ'}
          </button>
        </div>
      </div>

      {/* ================================================================= */}
      {/* SUB-MODE A: WORDLE                                                */}
      {/* ================================================================= */}
      {subMode === 'wordle' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          {!wordleTarget ? (
            <div className="py-10 text-center text-sm text-slate-500">
              Bộ từ này chưa có từ đơn 3–10 chữ cái cho Wordle. Hãy chuyển sang tab{' '}
              <button
                type="button"
                onClick={() => setSubMode('scramble')}
                className="font-bold text-emerald-600 underline"
              >
                Ghép mảnh từ
              </button>
              !
            </div>
          ) : (
            <div className="mx-auto max-w-xl space-y-4">
              {/* Clue Box */}
              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-3.5 text-center dark:border-emerald-900/60 dark:bg-emerald-950/25">
                <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-bold">
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-emerald-700 ring-1 ring-emerald-200 dark:bg-slate-900 dark:text-emerald-300 dark:ring-emerald-900">
                    {targetUpper.length} chữ cái
                  </span>
                  {wordleTarget.partOfSpeech && (
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700">
                      {wordleTarget.partOfSpeech}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-base font-black text-slate-900 sm:text-lg dark:text-white">
                  🇻🇳 {wordleTarget.meaning}
                </p>
                {wordleTarget.examples?.[0] && (
                  <p className="mt-1 text-xs italic text-slate-600 dark:text-slate-300">
                    “{maskWord(wordleTarget.examples[0], wordleTarget.word)}”
                  </p>
                )}

                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakText(wordleTarget.word, accent, 0.92)}
                    className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-indigo-700 shadow-2xs ring-1 ring-indigo-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 dark:bg-slate-900 dark:text-indigo-300 dark:ring-indigo-900"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> Nghe phát âm
                  </button>
                  {wordleStatus === 'playing' && (
                    <button
                      type="button"
                      onClick={handleRevealOneLetter}
                      className="inline-flex items-center gap-1 rounded-xl bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-200 dark:hover:bg-amber-900/60 dark:bg-amber-950 dark:text-amber-300"
                    >
                      <Lightbulb className="h-3.5 w-3.5" /> Hé lộ 1 chữ
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => startNewWordle(wordleTarget.id)}
                    className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Đổi từ
                  </button>
                </div>
              </div>

              <div className="h-5 text-center">
                {wordleNotice && (
                  <p className="text-xs font-extrabold text-rose-600 dark:text-rose-400">
                    {wordleNotice}
                  </p>
                )}
              </div>

              {/* 6-Row Wordle Grid */}
              <div className="flex flex-col items-center gap-1.5">
                {Array.from({ length: MAX_WORDLE_ROWS }).map((_, rIdx) => {
                  const submitted = guesses[rIdx];
                  const isCurrent = rIdx === guesses.length && wordleStatus === 'playing';
                  const evals = submitted ? evaluateGuess(submitted, targetUpper) : null;

                  return (
                    <div key={rIdx} className="flex justify-center gap-1 sm:gap-1.5">
                      {Array.from({ length: targetUpper.length }).map((__, cIdx) => {
                        const ch = submitted
                          ? submitted[cIdx]
                          : isCurrent
                            ? currentGuess[cIdx] || ''
                            : '';
                        const hintGhost = isCurrent && !ch ? revealedHintPositions[cIdx] : '';

                        let tileCls =
                          'border-slate-200 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white';
                        if (evals) {
                          if (evals[cIdx] === 'correct') {
                            tileCls = 'border-emerald-600 bg-emerald-600 text-white';
                          } else if (evals[cIdx] === 'present') {
                            tileCls = 'border-amber-500 bg-amber-500 text-white';
                          } else {
                            tileCls = 'border-slate-400 bg-slate-500 text-white dark:border-slate-600 dark:bg-slate-700';
                          }
                        } else if (isCurrent && ch) {
                          tileCls =
                            'border-indigo-500 bg-indigo-50/50 text-indigo-950 dark:border-indigo-400 dark:bg-indigo-950/50 dark:text-white';
                        } else if (hintGhost) {
                          tileCls =
                            'border-amber-300 bg-amber-50/70 text-amber-500 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-400';
                        }

                        const compact = targetUpper.length >= 8;
                        return (
                          <div
                            key={cIdx}
                            className={`flex items-center justify-center rounded-lg border-2 font-black uppercase transition-colors ${
                              compact
                                ? 'h-9 w-8 text-sm sm:h-11 sm:w-10 sm:text-base'
                                : 'h-11 w-10 text-base sm:h-12 sm:w-12 sm:text-lg'
                            } ${tileCls}`}
                          >
                            {ch || hintGhost}
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Slot: Result Banner replaces QWERTY keyboard when finished so viewport never jumps */}
              {wordleStatus !== 'playing' ? (
                <div
                  className={`min-h-[148px] rounded-2xl border p-4 text-center flex flex-col justify-center ${
                    wordleStatus === 'won'
                      ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/30'
                      : 'border-rose-200 bg-rose-50/70 dark:border-rose-900 dark:bg-rose-950/30'
                  }`}
                >
                  <p className="text-sm font-black text-slate-900 dark:text-white">
                    {wordleStatus === 'won'
                      ? `🎉 Đỉnh quá! Giải ra "${wordleTarget.word}" chỉ trong ${guesses.length} lượt!`
                      : `Đáp án là: "${wordleTarget.word}"`}
                  </p>
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={(e) => {
                        e.currentTarget.blur();
                        onToggleLearned(wordleTarget.id);
                      }}
                      className={`inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                        learnedIds.has(wordleTarget.id)
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                      {learnedIds.has(wordleTarget.id) ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}
                    </button>
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={(e) => {
                        e.currentTarget.blur();
                        startNewWordle(wordleTarget.id);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-indigo-700"
                    >
                      Từ tiếp theo (Enter) <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="min-h-[148px] space-y-1.5 pt-1 select-none">
                  {KEYBOARD_ROWS.map((row, rIdx) => (
                    <div key={rIdx} className="flex justify-center gap-1">
                      {row.map((key) => {
                        const st = keyStatuses[key];
                        const isAction = key === 'ENTER' || key === 'BACK';
                        let cls =
                          'bg-slate-100 text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700';
                        if (st === 'correct') cls = 'bg-emerald-600 text-white';
                        else if (st === 'present') cls = 'bg-amber-500 text-white';
                        else if (st === 'absent') cls = 'bg-slate-400 text-white opacity-60 dark:bg-slate-700';
                        if (key === 'ENTER') cls = 'bg-indigo-600 text-white hover:bg-indigo-700';

                        return (
                          <button
                            key={key}
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={(e) => {
                              e.currentTarget.blur();
                              handleWordleKey(key);
                            }}
                            className={`flex h-11 items-center justify-center rounded-lg font-extrabold transition active:scale-95 ${
                              isAction ? 'px-2.5 text-[11px] sm:px-3.5' : 'flex-1 max-w-[40px] text-xs sm:text-sm'
                            } ${cls}`}
                          >
                            {key === 'BACK' ? <Delete className="h-4 w-4" /> : key}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* SUB-MODE B: LETTER / CHUNK SCRAMBLE                               */}
      {/* ================================================================= */}
      {subMode === 'scramble' && scrambleTarget && (
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto max-w-xl space-y-5">
            <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/50 p-4 text-center dark:border-indigo-900/60 dark:bg-indigo-950/25">
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                Chạm từng mảnh để ghép thành từ tiếng Anh đúng
              </p>
              <p className="mt-2 text-lg font-black text-slate-900 dark:text-white">
                🇻🇳 {scrambleTarget.meaning}
              </p>
              {scrambleTarget.examples?.[0] && (
                <p className="mt-1 text-xs italic text-slate-600 dark:text-slate-300">
                  “{maskWord(scrambleTarget.examples[0], scrambleTarget.word)}”
                </p>
              )}
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => speakText(scrambleTarget.word, accent, 0.92)}
                  className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-indigo-700 ring-1 ring-indigo-200 dark:bg-slate-900 dark:text-indigo-300 dark:ring-indigo-900"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Nghe phát âm
                </button>
                {scrambleStatus !== 'won' && (
                  <button
                    type="button"
                    onClick={handleScrambleHintNext}
                    className="inline-flex items-center gap-1 rounded-xl bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                  >
                    <Lightbulb className="h-3.5 w-3.5" /> Gợi ý mảnh kế
                  </button>
                )}
              </div>
            </div>

            {/* Answer Assembly Tray */}
            <div
              className={`flex min-h-[72px] flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-3 transition ${
                scrambleStatus === 'won'
                  ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30'
                  : scrambleStatus === 'wrong'
                    ? 'border-rose-400 bg-rose-50/60 dark:bg-rose-950/30'
                    : 'border-slate-300 bg-slate-50/60 dark:border-slate-700 dark:bg-slate-800/40'
              }`}
            >
              {scramblePicked.length === 0 ? (
                <span className="text-xs font-semibold text-slate-400">
                  Chạm các mảnh bên dưới để xếp vào đây...
                </span>
              ) : (
                scramblePicked.map((p) => (
                  <button
                    key={p.uid}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      handleRemoveScrambleTile(p.uid);
                    }}
                    className={`rounded-xl px-3.5 py-2 text-base font-black shadow-xs transition active:scale-95 ${
                      scrambleStatus === 'won'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    {p.text}
                  </button>
                ))
              )}
            </div>

            {/* Scrambled Tile Bank */}
            <div className="flex flex-wrap justify-center gap-2">
              {scrambleBank.map((tile) => (
                <button
                  key={tile.uid}
                  type="button"
                  disabled={tile.used}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    handlePickScrambleTile(tile.uid);
                  }}
                  className={`rounded-xl border-2 px-4 py-2.5 text-base font-black transition active:scale-95 ${
                    tile.used
                      ? 'border-dashed border-slate-200 bg-slate-100 text-transparent dark:border-slate-800 dark:bg-slate-800/30'
                      : 'border-slate-200 bg-white text-slate-900 shadow-xs hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
                  }`}
                >
                  {tile.text}
                </button>
              ))}
            </div>

            {/* Fixed-height Status / Next Footer (zero layout shift on win/wrong) */}
            <div className="flex min-h-[48px] flex-wrap items-center justify-center gap-2">
              {scrambleStatus === 'wrong' && (
                <p className="text-center text-xs font-bold text-rose-600 dark:text-rose-400">
                  Chưa đúng thứ tự rồi — chạm vào mảnh ở trên để gỡ ra xếp lại nhé!
                </p>
              )}
              {scrambleStatus === 'won' && (
                <>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    <Sparkles className="h-3.5 w-3.5" /> Chính xác: {scrambleTarget.word}
                  </span>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      onToggleLearned(scrambleTarget.id);
                    }}
                    className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                      learnedIds.has(scrambleTarget.id)
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                    {learnedIds.has(scrambleTarget.id) ? 'Đã thuộc' : 'Thuộc'}
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      startNewScramble(scrambleTarget.id);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-1.5 text-xs font-extrabold text-white hover:bg-indigo-700"
                  >
                    Từ tiếp theo (Enter) <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
