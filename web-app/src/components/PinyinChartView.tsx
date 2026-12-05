import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AudioLines,
  BookOpen,
  CheckCircle2,
  Ear,
  Grid3X3,
  Languages,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import {
  ALL_VALID_SYLLABLES,
  applyToneMark,
  CONFUSABLE_PAIRS,
  INITIAL_GROUPS,
  PINYIN_FINALS,
  PINYIN_INITIALS,
  PINYIN_MATRIX,
  QUIZ_CORE_SYLLABLES,
  SYLLABLE_EXAMPLES,
  TONE_GUIDE,
  TONE_SANDHI_RULES,
  type FinalGroupId,
  type InitialGroupId,
  type PinyinTone,
} from '../data/pinyinData';
import {
  playPinyinFourTones,
  playPinyinSyllable,
  speakMandarinHanzi,
  stopMandarinAudio,
} from '../utils/mandarinAudio';
import { getUrlParam, syncUrlParams } from '../utils/urlParams';
import { HorizontalScrollStrip } from './HorizontalScrollStrip';

type PinyinSubTab = 'chart' | 'parts' | 'tones' | 'quiz';
type QuizKind = 'tone' | 'syllable';

interface QuizQuestion {
  kind: QuizKind;
  syllable: string;
  tone: PinyinTone;
  options: Array<{ label: string; sub?: string; value: string }>;
  correctValue: string;
}

const TONES: PinyinTone[] = [1, 2, 3, 4];

const TONE_BADGE_COLORS: Record<PinyinTone, string> = {
  1: 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800',
  2: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800',
  3: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800',
  4: 'bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-300 dark:border-indigo-800',
};

const TONE_ACTIVE_COLORS: Record<PinyinTone, string> = {
  1: 'bg-rose-600 text-white border-rose-600 shadow-xs',
  2: 'bg-amber-500 text-white border-amber-500 shadow-xs',
  3: 'bg-emerald-600 text-white border-emerald-600 shadow-xs',
  4: 'bg-indigo-600 text-white border-indigo-600 shadow-xs',
};

const FINAL_GROUP_TABS: Array<{ id: 'all' | FinalGroupId; label: string }> = [
  { id: 'all', label: 'Tất cả vận mẫu (36)' },
  { id: 'a', label: 'Nhóm a / o / e' },
  { id: 'i', label: 'Nhóm i' },
  { id: 'u', label: 'Nhóm u' },
  { id: 'ü', label: 'Nhóm ü' },
];

function TonePitchSvg({ tone, active }: { tone: PinyinTone; active?: boolean }) {
  const stroke = active
    ? '#ffffff'
    : tone === 1
      ? '#e11d48'
      : tone === 2
        ? '#d97706'
        : tone === 3
          ? '#059669'
          : '#4f46e5';

  const paths: Record<PinyinTone, string> = {
    1: 'M 6 9 L 42 9', // 5 -> 5 high level
    2: 'M 6 22 Q 24 18 42 8', // 3 -> 5 rising
    3: 'M 6 23 Q 18 32 25 30 Q 34 27 42 15', // 2 -> 1 -> 4 dipping
    4: 'M 6 8 Q 22 14 42 31', // 5 -> 1 falling
  };

  return (
    <svg viewBox="0 0 48 36" className="h-7 w-11 shrink-0" aria-hidden="true">
      <line x1="4" y1="8" x2="44" y2="8" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
      <line x1="4" y1="20" x2="44" y2="20" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
      <line x1="4" y1="31" x2="44" y2="31" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
      <path d={paths[tone]} fill="none" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

const CONFUSABLE_QUIZ_SETS: string[][] = [
  ['ba', 'pa', 'da', 'ta'],
  ['bo', 'po', 'mo', 'fo'],
  ['ge', 'ke', 'he', 'de'],
  ['ji', 'qi', 'xi', 'zhi'],
  ['ju', 'qu', 'xu', 'yu'],
  ['zhi', 'chi', 'shi', 'ri'],
  ['zi', 'ci', 'si', 'shi'],
  ['zhi', 'zi', 'chi', 'ci'],
  ['lu', 'lü', 'nu', 'nü'],
  ['xue', 'jue', 'que', 'yue'],
  ['zhong', 'chong', 'zong', 'cong'],
  ['shui', 'sui', 'zhui', 'zui'],
];

function createQuizQuestion(kind: QuizKind): QuizQuestion {
  if (kind === 'tone') {
    const syllable =
      QUIZ_CORE_SYLLABLES[Math.floor(Math.random() * QUIZ_CORE_SYLLABLES.length)] || 'ma';
    const tone = TONES[Math.floor(Math.random() * 4)];
    return {
      kind: 'tone',
      syllable,
      tone,
      correctValue: String(tone),
      options: TONES.map((t) => ({
        value: String(t),
        label: applyToneMark(syllable, t),
        sub: `Thanh ${t} (${TONE_GUIDE[t - 1].pitch})`,
      })),
    };
  }

  const pool =
    CONFUSABLE_QUIZ_SETS[Math.floor(Math.random() * CONFUSABLE_QUIZ_SETS.length)] ||
    CONFUSABLE_QUIZ_SETS[0];
  const targetSyllable = pool[Math.floor(Math.random() * pool.length)];
  const tone = TONES[Math.floor(Math.random() * 4)];
  const shuffled = [...pool].sort(() => Math.random() - 0.5);

  return {
    kind: 'syllable',
    syllable: targetSyllable,
    tone,
    correctValue: targetSyllable,
    options: shuffled.map((syl) => ({
      value: syl,
      label: applyToneMark(syl, tone),
      sub: syl,
    })),
  };
}

export function PinyinChartView() {
  const [subTab, setSubTab] = useState<PinyinSubTab>(() => {
    const t = getUrlParam('tab');
    return t === 'parts' || t === 'tones' || t === 'quiz' ? t : 'chart';
  });

  const [audioRate, setAudioRate] = useState<number>(1.0);
  const [defaultTone, setDefaultTone] = useState<PinyinTone>(1);
  const [initialGroup, setInitialGroup] = useState<InitialGroupId>('all');
  const [finalGroup, setFinalGroup] = useState<'all' | FinalGroupId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [selectedCell, setSelectedCell] = useState<{
    syllable: string;
    initialId: string;
    finalId: string;
  }>({ syllable: 'ma', initialId: 'm', finalId: 'a' });

  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [playingToneIdx, setPlayingToneIdx] = useState<PinyinTone | null>(null);

  // Quiz state
  const [quizKind, setQuizKind] = useState<QuizKind>('tone');
  const [quizQ, setQuizQ] = useState<QuizQuestion>(() => createQuizQuestion('tone'));
  const [quizPicked, setQuizPicked] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState<{ correct: number; total: number; streak: number }>({
    correct: 0,
    total: 0,
    streak: 0,
  });

  useEffect(() => {
    syncUrlParams({
      tab: subTab !== 'chart' ? subTab : null,
    });
  }, [subTab]);

  useEffect(() => {
    return () => stopMandarinAudio();
  }, []);

  const initialMap = useMemo(
    () => new Map(PINYIN_INITIALS.map((i) => [i.id, i])),
    []
  );
  const finalMap = useMemo(
    () => new Map(PINYIN_FINALS.map((f) => [f.id, f])),
    []
  );

  const visibleInitials = useMemo(() => {
    if (initialGroup === 'all') return PINYIN_INITIALS;
    return PINYIN_INITIALS.filter((i) => i.group === initialGroup);
  }, [initialGroup]);

  const visibleFinals = useMemo(() => {
    if (finalGroup === 'all') return PINYIN_FINALS;
    return PINYIN_FINALS.filter((f) => f.group === finalGroup);
  }, [finalGroup]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase().replace(/v/g, 'ü');
    if (!q) return [];
    return ALL_VALID_SYLLABLES.filter(
      (item) =>
        item.syllable.includes(q) ||
        item.syllable.replace(/ü/g, 'u').includes(q) ||
        item.initialId === q ||
        item.finalId === q
    ).slice(0, 36);
  }, [searchQuery]);

  const handlePlaySyllable = useCallback(
    (syllable: string, tone: PinyinTone, key?: string) => {
      const k = key || `${syllable}-${tone}`;
      const ex = SYLLABLE_EXAMPLES[syllable]?.[tone];
      setPlayingKey(k);
      setPlayingToneIdx(tone);
      playPinyinSyllable(syllable, tone, {
        rate: audioRate,
        fallbackHanzi: ex?.hanzi,
        onEnd: () => {
          setPlayingKey((cur) => (cur === k ? null : cur));
          setPlayingToneIdx((cur) => (cur === tone ? null : cur));
        },
      });
    },
    [audioRate]
  );

  const handleSelectCell = (syllable: string, initialId: string, finalId: string) => {
    setSelectedCell({ syllable, initialId, finalId });
    handlePlaySyllable(syllable, defaultTone, `cell-${syllable}`);
  };

  const handlePlayAll4Tones = (syllable: string) => {
    const k = `all4-${syllable}`;
    setPlayingKey(k);
    playPinyinFourTones(syllable, {
      rate: audioRate,
      onToneStart: (t) => setPlayingToneIdx(t),
      onComplete: () => {
        setPlayingKey((cur) => (cur === k ? null : cur));
        setPlayingToneIdx(null);
      },
    });
  };

  const handlePlayHanzi = (hanzi: string, key: string) => {
    setPlayingKey(key);
    speakMandarinHanzi(hanzi, {
      rate: audioRate,
      onEnd: () => setPlayingKey((cur) => (cur === key ? null : cur)),
    });
  };

  const startNextQuiz = (nextKind: QuizKind = quizKind) => {
    const q = createQuizQuestion(nextKind);
    setQuizKind(nextKind);
    setQuizQ(q);
    setQuizPicked(null);
    handlePlaySyllable(q.syllable, q.tone, 'quiz-audio');
  };

  const handleAnswerQuiz = (val: string) => {
    if (quizPicked !== null) return;
    setQuizPicked(val);
    const isCorrect = val === quizQ.correctValue;
    setQuizScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
      streak: isCorrect ? prev.streak + 1 : 0,
    }));
  };

  const selectedInitInfo = initialMap.get(selectedCell.initialId);
  const selectedFinalInfo = finalMap.get(selectedCell.finalId);
  const selectedExamples = SYLLABLE_EXAMPLES[selectedCell.syllable];
  const isApicalI =
    selectedCell.finalId === 'i' &&
    ['zh', 'ch', 'sh', 'r', 'z', 'c', 's'].includes(selectedCell.initialId);
  const isPalatalU =
    ['ü', 'üe', 'üan', 'ün'].includes(selectedCell.finalId) &&
    ['j', 'q', 'x', ''].includes(selectedCell.initialId);

  return (
    <div className="space-y-4">
      {/* Studio Header */}
      <div className="rounded-2xl border border-rose-200/80 bg-white p-3.5 shadow-xs sm:p-4 dark:border-rose-900/50 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-600 to-red-600 text-white shadow-sm shadow-rose-500/30">
              <Languages className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
                  Mandarin Pinyin Studio
                </h1>
                <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-extrabold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                  {ALL_VALID_SYLLABLES.length} âm tiết · Audio bản xứ
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Bảng phát âm Pinyin tiếng Trung phổ thông chuẩn Bắc Kinh — chạm ô bất kỳ để nghe 4 thanh điệu đồng bộ trên PC &amp; iPhone.
              </p>
            </div>
          </div>

          {/* Speed toggle */}
          <div className="flex shrink-0 items-center gap-1.5 self-start sm:self-center">
            <span className="text-[11px] font-bold text-slate-400">Tốc độ:</span>
            {[
              { rate: 0.75, label: '0.75x Chậm' },
              { rate: 1.0, label: '1.0x Chuẩn' },
            ].map((opt) => (
              <button
                key={opt.rate}
                type="button"
                onClick={() => setAudioRate(opt.rate)}
                className={`rounded-xl px-2.5 py-1 text-xs font-bold transition ${
                  audioRate === opt.rate
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Sub-tabs */}
        <div className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 pt-3 dark:border-slate-800">
          {(
            [
              { id: 'chart', label: 'Bảng Pinyin đầy đủ', icon: Grid3X3 },
              { id: 'parts', label: 'Thanh mẫu & Vận mẫu', icon: BookOpen },
              { id: 'tones', label: '4 Thanh điệu & Biến điệu', icon: AudioLines },
              { id: 'quiz', label: 'Luyện nghe Pinyin', icon: Ear },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                  active
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================== TAB 1: FULL INTERACTIVE PINYIN CHART ==================== */}
      {subTab === 'chart' && (
        <div className="space-y-4">
          {/* Active Syllable 4-Tone Studio Inspector */}
          <div className="rounded-2xl border border-rose-200/80 bg-gradient-to-br from-rose-50/70 via-white to-amber-50/40 p-4 shadow-xs dark:border-rose-900/50 dark:from-rose-950/30 dark:via-slate-900 dark:to-amber-950/20">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-xl bg-rose-600 px-3 py-1 text-lg font-black tracking-wide text-white shadow-xs">
                  {selectedCell.syllable}
                </span>
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  {selectedInitInfo ? (
                    <>
                      Thanh mẫu <code className="rounded bg-white px-1.5 py-0.5 font-extrabold text-rose-700 dark:bg-slate-800 dark:text-rose-300">{selectedInitInfo.label}</code>
                    </>
                  ) : null}
                  {' + '}
                  {selectedFinalInfo ? (
                    <>
                      Vận mẫu <code className="rounded bg-white px-1.5 py-0.5 font-extrabold text-amber-700 dark:bg-slate-800 dark:text-amber-300">{selectedFinalInfo.label}</code>
                    </>
                  ) : null}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handlePlayAll4Tones(selectedCell.syllable)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                  playingKey === `all4-${selectedCell.syllable}`
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'bg-rose-600 text-white shadow-xs hover:bg-rose-700'
                }`}
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Nghe cả 4 thanh (1→4)</span>
              </button>
            </div>

            {/* 4 Interactive Tone Cards */}
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {TONES.map((t) => {
                const marked = applyToneMark(selectedCell.syllable, t);
                const ex = selectedExamples?.[t];
                const isPlaying =
                  playingToneIdx === t &&
                  (playingKey === `all4-${selectedCell.syllable}` ||
                    playingKey === `detail-${selectedCell.syllable}-${t}` ||
                    playingKey === `cell-${selectedCell.syllable}`);
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() =>
                      handlePlaySyllable(
                        selectedCell.syllable,
                        t,
                        `detail-${selectedCell.syllable}-${t}`
                      )
                    }
                    className={`group flex flex-col justify-between rounded-xl border p-3 text-left transition ${
                      isPlaying
                        ? TONE_ACTIVE_COLORS[t]
                        : 'border-slate-200 bg-white hover:border-rose-300 hover:shadow-xs dark:border-slate-800 dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                          isPlaying ? 'bg-white/20 text-white' : TONE_BADGE_COLORS[t]
                        }`}
                      >
                        Thanh {t} · {TONE_GUIDE[t - 1].pitch}
                      </span>
                      <Volume2
                        className={`h-3.5 w-3.5 ${
                          isPlaying
                            ? 'animate-pulse text-white'
                            : 'text-slate-400 group-hover:text-rose-600'
                        }`}
                      />
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-1">
                      <span
                        className={`text-2xl font-black tracking-tight ${
                          isPlaying ? 'text-white' : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {marked}
                      </span>
                      <TonePitchSvg tone={t} active={isPlaying} />
                    </div>

                    {ex ? (
                      <div
                        className={`mt-1.5 flex items-baseline gap-1.5 text-xs ${
                          isPlaying ? 'text-white/95' : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <span className="text-base font-bold">{ex.hanzi}</span>
                        <span className="truncate font-semibold">{ex.meaningVi}</span>
                      </div>
                    ) : (
                      <p
                        className={`mt-1.5 text-[11px] ${
                          isPlaying ? 'text-white/80' : 'text-slate-400'
                        }`}
                      >
                        Chạm để nghe thanh {t}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Vietnamese Pronunciation Tips for this exact Initial + Final */}
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {selectedInitInfo && (
                <div className="rounded-xl border border-slate-200/70 bg-white/85 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900/70">
                  <p className="font-extrabold text-slate-800 dark:text-slate-100">
                    Thanh mẫu <span className="text-rose-600 dark:text-rose-400">{selectedInitInfo.label}</span>{' '}
                    <span className="font-mono text-[11px] text-slate-400">{selectedInitInfo.ipa}</span>
                    {selectedInitInfo.aspirated && (
                      <span className="ml-1.5 rounded-full bg-amber-100 px-1.5 py-0.5 text-[9.5px] font-extrabold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        Bật hơi mạnh!
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                    {selectedInitInfo.viHint}. <span className="text-slate-500 dark:text-slate-400">{selectedInitInfo.mouthTip}</span>
                  </p>
                </div>
              )}
              {selectedFinalInfo && (
                <div className="rounded-xl border border-slate-200/70 bg-white/85 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900/70">
                  <p className="font-extrabold text-slate-800 dark:text-slate-100">
                    Vận mẫu <span className="text-amber-600 dark:text-amber-400">{selectedFinalInfo.label}</span>{' '}
                    <span className="font-mono text-[11px] text-slate-400">{selectedFinalInfo.ipa}</span>
                  </p>
                  <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                    {selectedFinalInfo.viHint}
                    {isApicalI && (
                      <span className="ml-1 font-bold text-rose-600 dark:text-rose-400">
                        — Lưu ý: sau {selectedCell.initialId}, chữ “i” đọc gần như “ư”!
                      </span>
                    )}
                    {isPalatalU && (
                      <span className="ml-1 font-bold text-indigo-600 dark:text-indigo-400">
                        — Lưu ý: bỏ 2 chấm nhưng vẫn đọc là “ü” tròn môi!
                      </span>
                    )}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Chart Filter Controls */}
          <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              {/* Click-to-play Tone selector */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Chạm ô phát:
                </span>
                {TONES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setDefaultTone(t)}
                    className={`rounded-xl border px-2.5 py-1 text-xs font-extrabold transition ${
                      defaultTone === t
                        ? TONE_ACTIVE_COLORS[t]
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {TONE_GUIDE[t - 1].mark} (Thanh {t})
                  </button>
                ))}
              </div>

              {/* Search syllable */}
              <div className="relative w-full sm:max-w-xs">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm âm tiết (vd: zhi, xue, qing, lü)..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pr-8 pl-8 text-[16px] text-slate-800 placeholder:text-slate-400 focus:border-rose-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none sm:text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Xóa tìm kiếm"
                    className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Filter Row 1: Initial Groups */}
            <HorizontalScrollStrip allowExpand={false} className="pb-0.5">
              {INITIAL_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setInitialGroup(g.id)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                    initialGroup === g.id
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {g.shortLabel}
                </button>
              ))}
            </HorizontalScrollStrip>

            {/* Filter Row 2: Final Groups (great for mobile narrow screens!) */}
            <HorizontalScrollStrip allowExpand={false} className="pb-0.5">
              {FINAL_GROUP_TABS.map((fg) => (
                <button
                  key={fg.id}
                  type="button"
                  onClick={() => setFinalGroup(fg.id)}
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap transition ${
                    finalGroup === fg.id
                      ? 'bg-amber-500 text-white shadow-2xs'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                  }`}
                >
                  {fg.label}
                </button>
              ))}
            </HorizontalScrollStrip>
          </div>

          {/* Search Quick Results Grid OR Full Matrix */}
          {searchQuery.trim() ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Kết quả khớp “{searchQuery.trim()}” ({searchResults.length} âm tiết):
              </p>
              {searchResults.length === 0 ? (
                <p className="mt-3 text-sm text-slate-500">
                  Không có âm tiết hợp lệ nào trong tiếng Trung chuẩn khớp từ khóa này.
                </p>
              ) : (
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6 md:grid-cols-8">
                  {searchResults.map((item) => {
                    const marked = applyToneMark(item.syllable, defaultTone);
                    const isSel = selectedCell.syllable === item.syllable;
                    return (
                      <button
                        key={item.syllable}
                        type="button"
                        onClick={() => handleSelectCell(item.syllable, item.initialId, item.finalId)}
                        className={`rounded-xl border px-2 py-2.5 text-center text-sm font-extrabold transition ${
                          isSel
                            ? 'border-rose-500 bg-rose-600 text-white shadow-xs'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                        }`}
                      >
                        {marked}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-3.5 py-2 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
                <span>
                  Chạm ô bất kỳ để phát âm <strong>Thanh {defaultTone}</strong> &amp; mở bảng 4 thanh phía trên. Vuốt ngang để xem thêm vận mẫu.
                </span>
              </div>
              <div className="max-h-[65vh] overflow-auto">
                <table className="w-full border-collapse text-center text-xs">
                  <thead className="sticky top-0 z-20">
                    <tr>
                      <th className="sticky left-0 z-30 min-w-[54px] border-r border-b border-slate-200 bg-slate-100 px-2 py-2 text-[10px] font-extrabold text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        Thanh \ Vận
                      </th>
                      {visibleFinals.map((fin) => (
                        <th
                          key={fin.id}
                          className="min-w-[56px] border-r border-b border-slate-200 bg-amber-50/95 px-1.5 py-2 font-extrabold text-amber-800 dark:border-slate-700 dark:bg-amber-950/80 dark:text-amber-200"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              handlePlaySyllable(fin.standaloneSyllable, defaultTone, `fin-${fin.id}`)
                            }
                            title={`Vận mẫu ${fin.label}: ${fin.viHint}`}
                            className="w-full rounded px-1 py-0.5 hover:bg-amber-200/70 dark:hover:bg-amber-900/70"
                          >
                            {fin.label}
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {visibleInitials.map((init) => {
                      const row = PINYIN_MATRIX[init.id] || {};
                      return (
                        <tr
                          key={init.id || 'zero'}
                          className="border-b border-slate-100 dark:border-slate-800/80"
                        >
                          <th className="sticky left-0 z-10 border-r border-slate-200 bg-rose-50/95 px-2 py-1.5 font-extrabold text-rose-700 dark:border-slate-700 dark:bg-rose-950/80 dark:text-rose-200">
                            <button
                              type="button"
                              onClick={() =>
                                handlePlaySyllable(init.sampleSyllable, 1, `init-${init.id}`)
                              }
                              title={`Thanh mẫu ${init.label}: ${init.viHint}`}
                              className="w-full rounded px-1 py-0.5 hover:bg-rose-200/70 dark:hover:bg-rose-900/70"
                            >
                              {init.label}
                            </button>
                          </th>
                          {visibleFinals.map((fin) => {
                            const syl = row[fin.id];
                            if (!syl) {
                              return (
                                <td
                                  key={fin.id}
                                  className="border-r border-slate-100/80 bg-slate-50/50 dark:border-slate-800/50 dark:bg-slate-950/30"
                                />
                              );
                            }
                            const marked = applyToneMark(syl, defaultTone);
                            const isSel = selectedCell.syllable === syl;
                            const hasEx = Boolean(SYLLABLE_EXAMPLES[syl]);
                            return (
                              <td
                                key={fin.id}
                                className="border-r border-slate-100/80 p-0.5 dark:border-slate-800/60"
                              >
                                <button
                                  type="button"
                                  onClick={() => handleSelectCell(syl, init.id, fin.id)}
                                  className={`w-full rounded-lg px-1.5 py-2 text-[13px] font-bold transition ${
                                    isSel
                                      ? 'bg-rose-600 text-white shadow-xs ring-2 ring-rose-300'
                                      : hasEx
                                        ? 'bg-white text-slate-900 hover:bg-rose-50 hover:text-rose-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-rose-950/60 dark:hover:text-rose-200'
                                        : 'text-slate-700 hover:bg-rose-50 hover:text-rose-700 dark:text-slate-300 dark:hover:bg-rose-950/60 dark:hover:text-rose-200'
                                  }`}
                                >
                                  {marked}
                                </button>
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 2: 21 INITIALS, 36 FINALS & CONFUSABLE PAIRS ==================== */}
      {subTab === 'parts' && (
        <div className="space-y-5">
          {/* Confusable Pairs for Vietnamese Learners */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-rose-600" />
              <h2 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                6 nhóm âm người Việt hay nhầm nhất (Chạm để nghe đối chiếu)
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {CONFUSABLE_PAIRS.map((pair) => (
                <div
                  key={pair.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {pair.title}
                    </h3>
                    <span className="shrink-0 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                      {pair.category}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {pair.tipVi}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {pair.items.map((it) => {
                      const k = `pair-${pair.id}-${it.syllable}`;
                      const active = playingKey === k;
                      return (
                        <button
                          key={k}
                          type="button"
                          onClick={() => handlePlaySyllable(it.syllable, it.tone, k)}
                          className={`rounded-xl border p-2.5 text-left transition ${
                            active
                              ? 'border-rose-500 bg-rose-600 text-white shadow-xs'
                              : 'border-slate-200 bg-slate-50/70 hover:border-rose-300 hover:bg-rose-50/60 dark:hover:bg-rose-950/60 dark:border-slate-700 dark:bg-slate-800/70'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-base font-black">
                              {applyToneMark(it.syllable, it.tone)}
                            </span>
                            <Volume2 className="h-3.5 w-3.5 opacity-75" />
                          </div>
                          <p className="mt-0.5 text-xs font-bold">
                            {it.hanzi} · {it.meaningVi}
                          </p>
                          <p
                            className={`mt-0.5 text-[10px] ${
                              active ? 'text-rose-100' : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {it.note}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 21 Initials */}
          <div className="space-y-3">
            <h2 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
              21 Thanh mẫu (声母 · Phụ âm đầu)
            </h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {PINYIN_INITIALS.filter((i) => i.id !== '').map((init) => {
                const k = `card-init-${init.id}`;
                const active = playingKey === k;
                return (
                  <button
                    key={init.id}
                    type="button"
                    onClick={() => handlePlaySyllable(init.sampleSyllable, 1, k)}
                    className={`rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? 'border-rose-500 bg-rose-600 text-white shadow-sm'
                        : 'border-slate-200 bg-white hover:border-rose-300 dark:border-slate-800 dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-black">{init.label}</span>
                        <span
                          className={`font-mono text-xs ${
                            active ? 'text-rose-100' : 'text-slate-400'
                          }`}
                        >
                          {init.ipa}
                        </span>
                        {init.aspirated && (
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[9.5px] font-extrabold ${
                              active
                                ? 'bg-white/20 text-white'
                                : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            }`}
                          >
                            Bật hơi
                          </span>
                        )}
                      </div>
                      <Volume2 className="h-4 w-4 shrink-0 opacity-80" />
                    </div>
                    <p
                      className={`mt-1.5 text-xs font-bold ${
                        active ? 'text-white' : 'text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {init.viHint}
                    </p>
                    <p
                      className={`mt-1 text-[11px] leading-snug ${
                        active ? 'text-rose-100' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {init.mouthTip}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 36 Finals */}
          <div className="space-y-3">
            <h2 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
              36 Vận mẫu (韵母 · Vần &amp; Nguyên âm)
            </h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {PINYIN_FINALS.map((fin) => {
                const k = `card-fin-${fin.id}`;
                const active = playingKey === k;
                return (
                  <button
                    key={fin.id}
                    type="button"
                    onClick={() => handlePlaySyllable(fin.standaloneSyllable, 1, k)}
                    className={`rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? 'border-amber-500 bg-amber-500 text-white shadow-sm'
                        : 'border-slate-200 bg-white hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-black">{fin.label}</span>
                        <span
                          className={`font-mono text-xs ${
                            active ? 'text-amber-100' : 'text-slate-400'
                          }`}
                        >
                          {fin.ipa}
                        </span>
                      </div>
                      <Volume2 className="h-4 w-4 shrink-0 opacity-80" />
                    </div>
                    <p
                      className={`mt-1.5 text-xs font-bold ${
                        active ? 'text-white' : 'text-amber-800 dark:text-amber-300'
                      }`}
                    >
                      {fin.viHint}
                    </p>
                    {fin.spellingRule && (
                      <p
                        className={`mt-1 text-[11px] leading-snug ${
                          active ? 'text-amber-50' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {fin.spellingRule}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 3: 4 TONES & TONE SANDHI ==================== */}
      {subTab === 'tones' && (
        <div className="space-y-5">
          {/* 5 Tone Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TONE_GUIDE.map((tg) => {
              const k = `tone-guide-${tg.tone}`;
              const isPlaying = playingKey === k;
              return (
                <div
                  key={tg.tone}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${tg.badgeClass}`}>
                        {tg.nameVi}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400">{tg.pitch}</span>
                    </div>
                    <p className="mt-1 text-[11px] font-semibold text-slate-400">{tg.nameZh}</p>

                    <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-black text-slate-900 dark:text-white">
                            {tg.samplePinyin}
                          </span>
                          <span className="text-xl font-bold text-rose-600 dark:text-rose-400">
                            {tg.sampleHanzi}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                          {tg.sampleMeaning}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {tg.tone !== 0 && <TonePitchSvg tone={tg.tone} />}
                        <button
                          type="button"
                          onClick={() => {
                            if (tg.tone === 0) {
                              handlePlayHanzi('妈妈', k);
                            } else {
                              handlePlaySyllable(tg.sampleSyllable, tg.tone, k);
                            }
                          }}
                          className={`rounded-xl p-2 text-white shadow-xs transition ${
                            isPlaying
                              ? 'bg-slate-900 dark:bg-white dark:text-slate-900'
                              : `bg-gradient-to-br ${tg.colorClass} hover:opacity-90`
                          }`}
                          title="Nghe mẫu thanh điệu"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <p className="mt-2.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                      So với tiếng Việt: <span className="font-semibold text-slate-600 dark:text-slate-300">{tg.viCompare}</span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {tg.tip}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Classic 4-Tone Minimal Sets */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
              Luyện nghe bộ 4 thanh điệu kinh điển (1 âm tiết — 4 nghĩa khác nhau)
            </h2>
            <div className="mt-3 space-y-2.5">
              {['ma', 'ba', 'shi', 'tang', 'zhi', 'yu'].map((syl) => {
                const exs = SYLLABLE_EXAMPLES[syl] || {};
                return (
                  <div
                    key={syl}
                    className="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <button
                      type="button"
                      onClick={() => handlePlayAll4Tones(syl)}
                      className="inline-flex shrink-0 items-center justify-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-rose-700 sm:w-28"
                    >
                      <Play className="h-3 w-3 fill-current" /> {syl} (1→4)
                    </button>
                    <div className="grid flex-1 grid-cols-2 gap-1.5 sm:grid-cols-4">
                      {TONES.map((t) => {
                        const ex = exs[t];
                        const k = `mini-${syl}-${t}`;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => handlePlaySyllable(syl, t, k)}
                            className={`rounded-lg border px-2.5 py-1.5 text-left transition ${
                              playingKey === k
                                ? TONE_ACTIVE_COLORS[t]
                                : 'border-slate-200 bg-white hover:border-rose-300 dark:border-slate-700 dark:bg-slate-900'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-black">{applyToneMark(syl, t)}</span>
                              <span className="text-sm font-bold">{ex?.hanzi || ''}</span>
                            </div>
                            <p className="truncate text-[10.5px] opacity-80">
                              {ex?.meaningVi || `Thanh ${t}`}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3 Essential Tone Sandhi Rules */}
          <div className="space-y-3">
            <h2 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
              3 Quy tắc Biến điệu (变调) bắt buộc phải biết khi nói tiếng Trung
            </h2>
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
              {TONE_SANDHI_RULES.map((rule) => (
                <div
                  key={rule.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <h3 className="text-sm font-extrabold text-rose-700 dark:text-rose-300">
                    {rule.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {rule.summaryVi}
                  </p>
                  <div className="mt-3 space-y-1.5">
                    {rule.examples.map((ex) => {
                      const k = `sandhi-${ex.hanzi}`;
                      const active = playingKey === k;
                      return (
                        <button
                          key={ex.hanzi}
                          type="button"
                          onClick={() => handlePlayHanzi(ex.hanzi, k)}
                          className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition ${
                            active
                              ? 'border-rose-500 bg-rose-600 text-white'
                              : 'border-slate-200 bg-slate-50/80 hover:border-rose-300 dark:border-slate-700 dark:bg-slate-800/70'
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-base font-black">{ex.hanzi}</span>
                              <span className="text-xs font-bold">{ex.meaningVi}</span>
                            </div>
                            <p
                              className={`text-[11px] ${
                                active ? 'text-rose-100' : 'text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              Viết: <span className="line-through opacity-75">{ex.writtenPinyin}</span> → Đọc:{' '}
                              <strong className={active ? 'text-white' : 'text-emerald-700 dark:text-emerald-300'}>
                                {ex.spokenPinyin}
                              </strong>
                            </p>
                          </div>
                          <Volume2 className="h-4 w-4 shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 4: INTERACTIVE PINYIN LISTENING QUIZ ==================== */}
      {subTab === 'quiz' && (
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => startNextQuiz('tone')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    quizKind === 'tone'
                      ? 'bg-white text-rose-700 shadow-2xs dark:bg-slate-900 dark:text-rose-300'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Đoán Thanh điệu (1–4)
                </button>
                <button
                  type="button"
                  onClick={() => startNextQuiz('syllable')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    quizKind === 'syllable'
                      ? 'bg-white text-rose-700 shadow-2xs dark:bg-slate-900 dark:text-rose-300'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Phân biệt Âm dễ nhầm
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs font-extrabold">
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  Đúng: {quizScore.correct}/{quizScore.total}
                </span>
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  Chuỗi: {quizScore.streak}
                </span>
              </div>
            </div>

            {/* Big Audio Play Button */}
            <div className="mt-6 flex flex-col items-center text-center">
              <button
                type="button"
                onClick={() => handlePlaySyllable(quizQ.syllable, quizQ.tone, 'quiz-audio')}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-rose-600 to-red-600 text-white shadow-lg shadow-rose-500/30 transition hover:scale-105 active:scale-95"
                title="Bấm để nghe âm thanh"
              >
                <Volume2 className="h-9 w-9" />
              </button>
              <p className="mt-3 text-sm font-extrabold text-slate-800 dark:text-white">
                {quizKind === 'tone'
                  ? `Nghe và chọn đúng thanh điệu của âm “${quizQ.syllable}”`
                  : 'Nghe kỹ âm bật hơi / uốn lưỡi và chọn đúng Pinyin'}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Bấm nút loa bao nhiêu lần tùy thích (có thể đổi tốc độ 0.75x ở góc trên)
              </p>
            </div>

            {/* 4 Options */}
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {quizQ.options.map((opt) => {
                const isChosen = quizPicked === opt.value;
                const isCorrect = opt.value === quizQ.correctValue;
                let cls =
                  'border-slate-200 bg-slate-50 text-slate-900 hover:border-rose-400 hover:bg-rose-50/50 dark:hover:bg-rose-950/60 dark:border-slate-700 dark:bg-slate-800 dark:text-white';
                if (quizPicked !== null) {
                  if (isCorrect) {
                    cls =
                      'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200';
                  } else if (isChosen && !isCorrect) {
                    cls =
                      'border-rose-500 bg-rose-50 text-rose-800 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-200';
                  }
                }
                return (
                  <button
                    key={opt.value}
                    type="button"
                    disabled={quizPicked !== null}
                    onClick={() => handleAnswerQuiz(opt.value)}
                    className={`rounded-2xl border p-4 text-center transition ${cls}`}
                  >
                    <p className="text-2xl font-black">{opt.label}</p>
                    {opt.sub && <p className="mt-0.5 text-xs font-semibold opacity-75">{opt.sub}</p>}
                  </button>
                );
              })}
            </div>

            {/* Feedback & Next Question */}
            {quizPicked !== null && (
              <div className="mt-4 space-y-3">
                <div
                  className={`flex items-start gap-2.5 rounded-xl p-3.5 text-xs ${
                    quizPicked === quizQ.correctValue
                      ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                  }`}
                >
                  {quizPicked === quizQ.correctValue ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  )}
                  <div>
                    <p className="font-extrabold">
                      {quizPicked === quizQ.correctValue
                        ? `Chuẩn xác! ${applyToneMark(quizQ.syllable, quizQ.tone)} (Thanh ${quizQ.tone})`
                        : `Đáp án đúng: ${applyToneMark(quizQ.syllable, quizQ.tone)} (Thanh ${quizQ.tone})`}
                    </p>
                    {SYLLABLE_EXAMPLES[quizQ.syllable]?.[quizQ.tone] && (
                      <p className="mt-0.5 font-semibold">
                        Ví dụ chữ Hán: {SYLLABLE_EXAMPLES[quizQ.syllable]?.[quizQ.tone]?.hanzi} —{' '}
                        {SYLLABLE_EXAMPLES[quizQ.syllable]?.[quizQ.tone]?.meaningVi}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handlePlayAll4Tones(quizQ.syllable)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Nghe so sánh cả 4 thanh
                  </button>
                  <button
                    type="button"
                    onClick={() => startNextQuiz(quizKind)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-rose-700"
                  >
                    Câu tiếp theo →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
