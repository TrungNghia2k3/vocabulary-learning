import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Eye,
  EyeOff,
  Keyboard,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Accent } from '../types';
import type { CodeTypingDrill } from '../data/pythonCodeDrillsData';
import { speakText } from '../utils/speech';
import {
  playTypingSound,
  preloadTypingSoundProfile,
  TYPING_SOUND_PROFILES,
  type TypingSoundProfile,
} from '../utils/typingSound';

export type CodeMemoryMode = 'visible' | 'skeleton' | 'hidden';

interface CodeTypingPracticeProps {
  drill: CodeTypingDrill;
  drillIndex: number;
  totalDrills: number;
  practiceCount: number;
  accent: Accent;
  onPrev: () => void;
  onNext: () => void;
  onCompleteDrill: (drillId: string, stats: { accuracy: number; cpm: number }) => void;
}

function normalizeCodeNewlines(raw: string): string {
  return raw.replace(/\r\n/g, '\n').replace(/\t/g, '    ');
}

/** Computes character indices that are the first letter/digit of each identifier/keyword (for Skeleton mode). */
function buildWordStartSet(code: string): Set<number> {
  const starts = new Set<number>();
  let prevIsWord = false;
  for (let i = 0; i < code.length; i++) {
    const isWord = /[A-Za-z0-9_]/.test(code[i]);
    if (isWord && !prevIsWord) starts.add(i);
    prevIsWord = isWord;
  }
  return starts;
}

export function CodeTypingPractice({
  drill,
  drillIndex,
  totalDrills,
  practiceCount,
  accent,
  onPrev,
  onNext,
  onCompleteDrill,
}: CodeTypingPracticeProps) {
  const target = useMemo(() => normalizeCodeNewlines(drill.code), [drill.code]);
  const wordStarts = useMemo(() => buildWordStartSet(target), [target]);
  const targetLines = useMemo(() => target.split('\n'), [target]);

  const [typed, setTyped] = useState('');
  const [memoryMode, setMemoryMode] = useState<CodeMemoryMode>('visible');
  const [peekCode, setPeekCode] = useState(false);
  const [autoIndent, setAutoIndent] = useState(true);
  const [completed, setCompleted] = useState(false);

  // Metrics
  const [startMs, setStartMs] = useState<number | null>(null);
  const [endMs, setEndMs] = useState<number | null>(null);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [mistakeKeystrokes, setMistakeKeystrokes] = useState(0);

  // Shared mechanical keyboard sound profile
  const [soundProfile, setSoundProfile] = useState<TypingSoundProfile>(() => {
    try {
      const saved = localStorage.getItem('vocabStudio:typingSoundProfile');
      if (saved && TYPING_SOUND_PROFILES.some((p) => p.id === saved)) {
        return saved as TypingSoundProfile;
      }
    } catch {
      // ignore
    }
    return 'cherrymx-black-abs';
  });
  const lastActiveProfileRef = useRef<Exclude<TypingSoundProfile, 'off'>>(
    soundProfile === 'off' ? 'cherrymx-black-abs' : soundProfile
  );
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const recallCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (soundProfile !== 'off') {
      preloadTypingSoundProfile(soundProfile);
    }
  }, [soundProfile]);

  // Reset typing state whenever drill changes
  useEffect(() => {
    setTyped('');
    setCompleted(false);
    setPeekCode(false);
    setStartMs(null);
    setEndMs(null);
    setTotalKeystrokes(0);
    setMistakeKeystrokes(0);
    const id = window.setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 40);
    return () => window.clearTimeout(id);
  }, [drill.id]);

  // Press Enter after completion to advance immediately to the next drill
  useEffect(() => {
    if (!completed) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON' || tag === 'SELECT' || tag === 'INPUT') return;
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [completed, onNext]);

  const changeSoundProfile = (next: TypingSoundProfile, preview = true) => {
    if (next !== 'off') lastActiveProfileRef.current = next;
    setSoundProfile(next);
    try {
      localStorage.setItem('vocabStudio:typingSoundProfile', next);
    } catch {
      // ignore
    }
    if (preview && next !== 'off') {
      playTypingSound('key', next);
    }
  };

  const toggleMute = () => {
    if (soundProfile === 'off') {
      changeSoundProfile(lastActiveProfileRef.current, true);
    } else {
      changeSoundProfile('off', false);
    }
  };

  const resetCurrentDrill = (nextMode?: CodeMemoryMode) => {
    if (nextMode) setMemoryMode(nextMode);
    setTyped('');
    setCompleted(false);
    setPeekCode(false);
    setStartMs(null);
    setEndMs(null);
    setTotalKeystrokes(0);
    setMistakeKeystrokes(0);
    window.setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 30);
  };

  const accuracy = useMemo(() => {
    if (totalKeystrokes === 0) return 100;
    return Math.max(0, Math.round(((totalKeystrokes - mistakeKeystrokes) / totalKeystrokes) * 100));
  }, [totalKeystrokes, mistakeKeystrokes]);

  const cpm = useMemo(() => {
    if (!startMs || typed.length < 3) return 0;
    const elapsedSec = Math.max(1, ((endMs ?? Date.now()) - startMs) / 1000);
    return Math.round((typed.length / elapsedSec) * 60);
  }, [startMs, endMs, typed.length]);

  const wpm = Math.round(cpm / 5);

  const matchedPrefixLen = useMemo(() => {
    let i = 0;
    while (i < typed.length && i < target.length && typed[i] === target[i]) {
      i++;
    }
    return i;
  }, [typed, target]);

  const progressPct = Math.min(100, Math.round((matchedPrefixLen / Math.max(1, target.length)) * 100));

  const applyTypedValue = (rawNext: string) => {
    if (completed) return;
    const next = normalizeCodeNewlines(rawNext);
    const now = Date.now();
    if (!startMs && next.length > 0) setStartMs(now);

    if (next.length > typed.length) {
      const addedLen = next.length - typed.length;
      const idx = next.length - 1;
      const lastChar = next[idx];
      const expectedChar = target[idx];
      const isRight = expectedChar !== undefined && lastChar === expectedChar;

      setTotalKeystrokes((k) => k + addedLen);
      if (!isRight) {
        setMistakeKeystrokes((m) => m + 1);
        playTypingSound('error', soundProfile);
      } else if (lastChar === ' ' || lastChar === '\n') {
        playTypingSound('space', soundProfile);
      } else {
        playTypingSound('key', soundProfile);
      }
    }

    setTyped(next);

    if (next === target) {
      const finishTime = Date.now();
      setEndMs(finishTime);
      setCompleted(true);
      playTypingSound('complete', soundProfile);
      const elapsedSec = Math.max(1, (finishTime - (startMs ?? finishTime)) / 1000);
      const finalCpm = Math.round((target.length / elapsedSec) * 60);
      const finalTotal = totalKeystrokes + Math.max(0, next.length - typed.length);
      const finalAcc =
        finalTotal === 0
          ? 100
          : Math.max(0, Math.round(((finalTotal - mistakeKeystrokes) / finalTotal) * 100));
      onCompleteDrill(drill.id, { accuracy: finalAcc, cpm: finalCpm });
      window.setTimeout(() => {
        recallCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 90);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (completed) {
      if (e.key === 'Enter') {
        e.preventDefault();
        onNext();
      }
      return;
    }

    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;

    // Tab inserts 4 spaces cleanly without leaving the textarea
    if (e.key === 'Tab') {
      e.preventDefault();
      const next = typed.slice(0, start) + '    ' + typed.slice(end);
      applyTypedValue(next);
      window.requestAnimationFrame(() => {
        if (inputRef.current) {
          inputRef.current.selectionStart = start + 4;
          inputRef.current.selectionEnd = start + 4;
        }
      });
      return;
    }

    // Smart Auto-Indent on Enter when typing at the end of buffer
    if (e.key === 'Enter' && autoIndent && start === typed.length && end === typed.length) {
      if (target[start] === '\n') {
        e.preventDefault();
        let spaces = '';
        let cursor = start + 1;
        while (cursor < target.length && target[cursor] === ' ') {
          spaces += ' ';
          cursor++;
        }
        const insertion = '\n' + spaces;
        const next = typed + insertion;
        applyTypedValue(next);
        window.requestAnimationFrame(() => {
          if (inputRef.current) {
            const pos = start + insertion.length;
            inputRef.current.selectionStart = pos;
            inputRef.current.selectionEnd = pos;
          }
        });
      }
    }
  };

  // Render target code character by character with line numbers & live diff
  const renderedLines = useMemo(() => {
    const lines: Array<{ lineNum: number; chars: Array<{ ch: string; idx: number; isNewline?: boolean }> }> = [];
    let globalIdx = 0;
    for (let l = 0; l < targetLines.length; l++) {
      const lineStr = targetLines[l];
      const chars: Array<{ ch: string; idx: number; isNewline?: boolean }> = [];
      for (let c = 0; c < lineStr.length; c++) {
        chars.push({ ch: lineStr[c], idx: globalIdx });
        globalIdx++;
      }
      if (l < targetLines.length - 1) {
        chars.push({ ch: '\n', idx: globalIdx, isNewline: true });
        globalIdx++;
      }
      lines.push({ lineNum: l + 1, chars });
    }
    return lines;
  }, [targetLines]);

  const showFullTarget = memoryMode === 'visible' || peekCode || completed;

  return (
    <div className="space-y-4">
      {/* ==================== TOP CONTROL BAR ==================== */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-lg bg-indigo-600 px-2 py-0.5 text-[11px] font-black text-white">
                Bài {drillIndex + 1}/{totalDrills}
              </span>
              <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {drill.category}
              </span>
              <span
                className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${
                  drill.difficulty === 'Cơ bản'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                    : drill.difficulty === 'Trung bình'
                      ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300'
                      : 'bg-violet-100 text-violet-800 dark:bg-violet-950/70 dark:text-violet-300'
                }`}
              >
                {drill.difficulty}
              </span>
              {practiceCount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  Đã gõ {practiceCount} lần
                </span>
              )}
            </div>
            <h2 className="text-base font-black text-slate-900 sm:text-lg dark:text-white">
              {drill.title}
            </h2>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
              🎯 <strong>Yêu cầu bài tập:</strong> {drill.promptVi}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              title="Bài trước"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Trước</span>
            </button>
            <button
              type="button"
              onClick={() => resetCurrentDrill()}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              title="Gõ lại từ đầu"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Làm lại</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-indigo-700"
              title="Bài tiếp theo"
            >
              <span className="hidden sm:inline">Tiếp</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Metrics + Memory Mode + Sound Controls */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-100 pt-3 dark:border-slate-800">
          {/* Live Metrics */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
              Chính xác {accuracy}%
            </span>
            <span className="rounded-lg bg-sky-100 px-2.5 py-1 text-xs font-extrabold text-sky-800 dark:bg-sky-950/70 dark:text-sky-300">
              {wpm} WPM ({cpm} CPM)
            </span>
            <span className="rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-extrabold text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300">
              {progressPct}%
            </span>
          </div>

          {/* Memory Modes */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              Chế độ nhớ:
            </span>
            {(
              [
                { id: 'visible', label: 'Nhìn mẫu gõ theo' },
                { id: 'skeleton', label: 'Gợi ý khung cú pháp' },
                { id: 'hidden', label: 'Ẩn code tự nhớ' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMemoryMode(m.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  memoryMode === m.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mechanical Keyboard Sound & Auto-Indent */}
        <div className="mt-2.5 flex flex-wrap items-center gap-2.5 text-xs">
          <div className="inline-flex items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={toggleMute}
              className="flex items-center justify-center px-2.5 py-1.5 text-slate-600 transition hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-700"
              title={soundProfile === 'off' ? 'Bật tiếng phím cơ' : 'Tắt tiếng phím cơ'}
            >
              {soundProfile === 'off' ? (
                <VolumeX className="h-3.5 w-3.5 text-slate-400" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              )}
            </button>
            <select
              value={soundProfile}
              onChange={(e) => changeSoundProfile(e.target.value as TypingSoundProfile, true)}
              className="bg-transparent py-1.5 pr-2.5 pl-1 text-xs font-bold text-slate-800 outline-none dark:bg-slate-800 dark:text-slate-100"
            >
              {TYPING_SOUND_PROFILES.map((p) => (
                <option key={p.id} value={p.id} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-slate-600 select-none dark:text-slate-300">
            <input
              type="checkbox"
              checked={autoIndent}
              onChange={(e) => setAutoIndent(e.target.checked)}
              className="h-3.5 w-3.5 rounded accent-indigo-600"
            />
            <span>Tự thụt lề khi nhấn Enter</span>
          </label>

          {memoryMode !== 'visible' && !completed && (
            <button
              type="button"
              onMouseDown={() => setPeekCode(true)}
              onMouseUp={() => setPeekCode(false)}
              onMouseLeave={() => setPeekCode(false)}
              onClick={() => setPeekCode((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 transition hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300 dark:hover:bg-amber-900/60"
            >
              {peekCode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{peekCode ? 'Ẩn lại' : 'Xem trộm code'}</span>
            </button>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className={`h-full rounded-full transition-all duration-150 ${
              completed
                ? 'bg-emerald-500'
                : 'bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500'
            }`}
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* ==================== CODE DISPLAY + TYPING AREA ==================== */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-md">
        {/* IDE-like Top Chrome */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
            <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-slate-300">
              <Code2 className="h-3.5 w-3.5 text-sky-400" />
              <span>{drill.id}.py</span>
              <span className="text-slate-500">· {targetLines.length} dòng</span>
            </span>
          </div>
          <span className="text-[11px] font-semibold text-slate-400">
            Tab = 4 spaces · Bấm trực tiếp vào khung dưới để gõ
          </span>
        </div>

        {/* Target Code Overlay with Live Character Diff */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="cursor-text overflow-x-auto px-4 py-4 font-mono text-sm leading-7 select-none sm:text-[15px]"
        >
          {renderedLines.map((line) => (
            <div key={line.lineNum} className="flex items-start">
              <span className="mr-4 w-5 shrink-0 text-right text-xs leading-7 text-slate-600 select-none">
                {line.lineNum}
              </span>
              <div className="min-w-0 flex-1 whitespace-pre">
                {line.chars.map(({ ch, idx, isNewline }) => {
                  const isTyped = idx < typed.length;
                  const isCursor = idx === typed.length && !completed;
                  const isCorrect = isTyped && typed[idx] === ch;
                  const isWrong = isTyped && typed[idx] !== ch;

                  let displayCh = isNewline ? '↵' : ch;
                  if (!isTyped && !showFullTarget) {
                    if (isNewline) {
                      displayCh = '↵';
                    } else if (ch === ' ') {
                      displayCh = ' ';
                    } else if (memoryMode === 'skeleton') {
                      const isWordChar = /[A-Za-z0-9_]/.test(ch);
                      displayCh = !isWordChar || wordStarts.has(idx) ? ch : '·';
                    } else {
                      displayCh = '•';
                    }
                  }

                  let cls = 'text-slate-400';
                  if (isCorrect) {
                    cls = isNewline ? 'text-emerald-500/70' : 'text-emerald-300';
                  } else if (isWrong) {
                    cls = 'rounded-xs bg-rose-500/35 text-rose-200 underline decoration-rose-400';
                  } else if (isCursor) {
                    cls =
                      'rounded-xs bg-indigo-500/45 text-white ring-1 ring-indigo-400 animate-pulse';
                  } else if (!showFullTarget) {
                    cls = isNewline ? 'text-slate-700' : 'text-slate-600';
                  } else if (isNewline) {
                    cls = 'text-slate-700';
                  }

                  return (
                    <span key={idx} className={cls}>
                      {displayCh}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Typing Textarea */}
        <div className="border-t border-slate-800 bg-slate-900/80 p-3.5">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Keyboard className="h-3.5 w-3.5 text-indigo-400" />
              <span>Khung gõ code (đã tắt Copy/Paste để luyện trí nhớ cơ bắp)</span>
            </span>
            {typed.length > matchedPrefixLen && !completed && (
              <span className="text-rose-400">
                ⚠️ Sai ở ký tự thứ {matchedPrefixLen + 1} — hãy Backspace sửa lại nhé!
              </span>
            )}
          </div>
          <textarea
            ref={inputRef}
            value={typed}
            onChange={(e) => applyTypedValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onPaste={(e) => e.preventDefault()}
            onDrop={(e) => e.preventDefault()}
            rows={Math.max(3, Math.min(8, targetLines.length + 1))}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            placeholder="Bắt đầu gõ chính xác đoạn code Python ở trên... (Nhấn Tab để thụt lề 4 khoảng trắng)"
            className={`w-full resize-none rounded-xl border bg-slate-950 p-3 font-mono text-sm leading-6 text-slate-100 outline-none placeholder:text-slate-500 ${
              completed
                ? 'border-emerald-500/80 ring-2 ring-emerald-500/25'
                : typed.length > matchedPrefixLen
                  ? 'border-rose-500/80 focus:border-rose-400'
                  : 'border-slate-700 focus:border-indigo-400'
            }`}
          />
        </div>
      </div>

      {/* ==================== POST-TYPING CONCEPT RECALL CARD ==================== */}
      {completed ? (
        <div
          ref={recallCardRef}
          className="space-y-4 rounded-2xl border-2 border-emerald-400/80 bg-gradient-to-br from-emerald-50 via-white to-sky-50/70 p-5 shadow-md dark:border-emerald-600/80 dark:from-emerald-950/50 dark:via-slate-900 dark:to-sky-950/35"
        >
          {/* Celebration Banner */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                <Brain className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-black tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                  🎉 Chính xác 100%! · {accuracy}% độ chuẩn · {wpm} WPM
                </p>
                <h3 className="text-base font-black text-slate-900 sm:text-lg dark:text-white">
                  Ôn lại khái niệm vừa gõ: {drill.conceptTitleVi}
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => resetCurrentDrill('hidden')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-300 bg-white px-3 py-2 text-xs font-extrabold text-indigo-700 transition hover:bg-indigo-50 dark:border-indigo-700 dark:bg-slate-800 dark:text-indigo-300 dark:hover:bg-indigo-950/60"
              >
                <EyeOff className="h-3.5 w-3.5" />
                <span>Gõ lại (Ẩn code tự nhớ)</span>
              </button>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <span>Bài tiếp theo (Enter)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Core Concept Explanation + Output */}
          <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <div className="rounded-xl border border-emerald-200/80 bg-white/90 p-3.5 dark:border-emerald-900/60 dark:bg-slate-900/90">
                <h4 className="text-[11px] font-extrabold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                  1. Bản chất kiến thức vừa luyện
                </h4>
                <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-slate-800 sm:text-[13.5px] dark:text-slate-200">
                  {drill.conceptSummaryVi}
                </p>
              </div>

              <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/70 p-3.5 dark:border-indigo-900/60 dark:bg-indigo-950/35">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-indigo-800 uppercase dark:text-indigo-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>2. Ứng dụng thực tế trong hành trình AI / Data</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-indigo-950 sm:text-[13px] dark:text-indigo-100">
                  {drill.aiConnectionVi}
                </p>
              </div>

              <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/30">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-amber-800 uppercase dark:text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>3. Mẹo nhớ lâu &amp; Bẫy hay sai</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                  {drill.memoryTipVi}
                </p>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              {/* Output Preview */}
              <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-sky-300">
                <div className="border-b border-slate-800 bg-slate-900 px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">
                  Kết quả khi chạy code (Output)
                </div>
                <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed">
                  <code>{drill.outputPreview}</code>
                </pre>
              </div>

              {/* Syntax Breakdown */}
              <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
                <h4 className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-slate-600 uppercase dark:text-slate-400">
                  <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                  <span>Giải phẫu từng mảnh cú pháp</span>
                </h4>
                <div className="mt-2.5 space-y-2">
                  {drill.syntaxBreakdown.map((item) => (
                    <div key={item.token} className="space-y-0.5">
                      <code className="inline-block rounded bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                        {item.token}
                      </code>
                      <p className="text-xs leading-snug text-slate-700 dark:text-slate-300">
                        {item.meaningVi}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* English Terms TTS */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-emerald-200/70 pt-3 dark:border-emerald-900/60">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              Thuật ngữ tiếng Anh (bấm nghe):
            </span>
            {drill.vocabTerms.map((vt) => (
              <button
                key={vt.en}
                type="button"
                onClick={() => speakText(vt.en, accent)}
                className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 transition hover:bg-emerald-50 dark:border-emerald-800 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-emerald-950/60"
              >
                <Volume2 className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                <span className="font-bold">{vt.en}</span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-500 dark:text-slate-400">{vt.vi}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2.5 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-3 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400">
          <Brain className="h-4 w-4 shrink-0 text-indigo-500" />
          <span>
            Gõ xong chính xác đoạn code phía trên, hệ thống sẽ tự động mở{' '}
            <strong className="text-slate-900 dark:text-slate-200">
              Thẻ Giải phẫu Cú pháp &amp; Ôn tập Khái niệm AI
            </strong>{' '}
            để bạn ghi nhớ sâu hơn!
          </span>
        </div>
      )}
    </div>
  );
}
