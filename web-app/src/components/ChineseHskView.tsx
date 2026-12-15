import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  GraduationCap,
  HelpCircle,
  Layers,
  MessageSquare,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import {
  CHINESE_STAGE_META,
  type ChineseDialogue,
  type ChineseGrammarPoint,
  type ChineseHskStageId,
  type ChineseVocabItem,
} from '../data/chineseHskTypes';
import { HSK1_DIALOGUES, HSK1_GRAMMAR, HSK1_VOCAB } from '../data/chineseHsk1Data';
import { HSK2_DIALOGUES, HSK2_GRAMMAR, HSK2_VOCAB } from '../data/chineseHsk2Data';
import {
  HSK3_GRAMMAR,
  HSK3_VOCAB,
  HSK34_DIALOGUES,
  HSK4_GRAMMAR,
  HSK4_VOCAB,
} from '../data/chineseHsk34Data';
import { speakMandarinHanzi, stopMandarinAudio } from '../utils/mandarinAudio';
import {
  CHINESE_PROGRESS_UPDATED_EVENT,
  loadChineseProgress,
  toggleChineseWordMastered,
  type ChineseProgressStore,
} from '../utils/chineseProgress';
import { CLOUD_PROGRESS_UPDATED_EVENT } from '../utils/cloudProgressSync';
import { getUrlParam, syncUrlParams } from '../utils/urlParams';
import { HorizontalScrollStrip } from './HorizontalScrollStrip';

type HskSubTab = 'vocab' | 'grammar' | 'dialogues' | 'flashcard' | 'quiz';
type QuizMode = 'hanzi-to-vi' | 'audio-to-hanzi' | 'hanzi-to-pinyin';

interface HskQuizQuestion {
  target: ChineseVocabItem;
  options: ChineseVocabItem[];
}

const ALL_VOCAB_BY_STAGE: Record<ChineseHskStageId, ChineseVocabItem[]> = {
  hsk1: HSK1_VOCAB,
  hsk2: HSK2_VOCAB,
  hsk3: HSK3_VOCAB,
  hsk4: HSK4_VOCAB,
};

const ALL_GRAMMAR_BY_STAGE: Record<ChineseHskStageId, ChineseGrammarPoint[]> = {
  hsk1: HSK1_GRAMMAR,
  hsk2: HSK2_GRAMMAR,
  hsk3: HSK3_GRAMMAR,
  hsk4: HSK4_GRAMMAR,
};

const ALL_DIALOGUES_BY_STAGE: Record<ChineseHskStageId, ChineseDialogue[]> = {
  hsk1: HSK1_DIALOGUES,
  hsk2: HSK2_DIALOGUES,
  hsk3: HSK34_DIALOGUES.filter((d) => d.stage === 'hsk3'),
  hsk4: HSK34_DIALOGUES.filter((d) => d.stage === 'hsk4'),
};

function buildQuizQuestion(pool: ChineseVocabItem[]): HskQuizQuestion | null {
  if (pool.length < 4) return null;
  const target = pool[Math.floor(Math.random() * pool.length)];
  const distractors = pool
    .filter((w) => w.id !== target.id && w.meaningVi !== target.meaningVi)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  if (distractors.length < 3) return null;
  const options = [target, ...distractors].sort(() => Math.random() - 0.5);
  return { target, options };
}

interface ChineseHskViewProps {
  initialStage?: ChineseHskStageId;
}

export function ChineseHskView({ initialStage }: ChineseHskViewProps) {
  const [stage, setStage] = useState<ChineseHskStageId>(() => {
    const fromUrl = getUrlParam('stage');
    if (fromUrl === 'hsk1' || fromUrl === 'hsk2' || fromUrl === 'hsk3' || fromUrl === 'hsk4') {
      return fromUrl;
    }
    return initialStage || 'hsk1';
  });
  const [subTab, setSubTab] = useState<HskSubTab>('vocab');
  const [topicFilter, setTopicFilter] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [hidePinyin, setHidePinyin] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [speechRate, setSpeechRate] = useState<number>(0.9);
  const [progress, setProgress] = useState<ChineseProgressStore>(() => loadChineseProgress());

  // Dialogue sequential playback
  const [playingDialogueId, setPlayingDialogueId] = useState<string | null>(null);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const dialogueAbortRef = useRef<number>(0);

  // Flashcard state
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);

  // Quiz state
  const [quizMode, setQuizMode] = useState<QuizMode>('hanzi-to-vi');
  const [quizQuestion, setQuizQuestion] = useState<HskQuizQuestion | null>(null);
  const [quizChosenId, setQuizChosenId] = useState<string | null>(null);
  const [quizStats, setQuizStats] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    if (initialStage) {
      setStage(initialStage);
    }
  }, [initialStage]);

  useEffect(() => {
    syncUrlParams({ stage });
    setTopicFilter('ALL');
    setFcIndex(0);
    setFcFlipped(false);
    setRevealedIds(new Set());
  }, [stage]);

  useEffect(() => {
    const sync = () => setProgress(loadChineseProgress());
    window.addEventListener(CHINESE_PROGRESS_UPDATED_EVENT, sync);
    window.addEventListener(CLOUD_PROGRESS_UPDATED_EVENT, sync);
    return () => {
      window.removeEventListener(CHINESE_PROGRESS_UPDATED_EVENT, sync);
      window.removeEventListener(CLOUD_PROGRESS_UPDATED_EVENT, sync);
    };
  }, []);

  useEffect(() => {
    return () => {
      dialogueAbortRef.current += 1;
      stopMandarinAudio();
    };
  }, []);

  const masteredSet = useMemo(() => new Set(progress.masteredWords), [progress.masteredWords]);
  const stageMeta = useMemo(
    () => CHINESE_STAGE_META.find((m) => m.id === stage) || CHINESE_STAGE_META[0],
    [stage]
  );

  const stageVocab = ALL_VOCAB_BY_STAGE[stage];
  const stageGrammar = ALL_GRAMMAR_BY_STAGE[stage];
  const stageDialogues = ALL_DIALOGUES_BY_STAGE[stage];

  const topics = useMemo(() => {
    const map = new Map<string, number>();
    for (const w of stageVocab) {
      map.set(w.topic, (map.get(w.topic) || 0) + 1);
    }
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, [stageVocab]);

  const filteredVocab = useMemo(() => {
    const q = search.trim().toLowerCase();
    return stageVocab.filter((w) => {
      if (topicFilter !== 'ALL' && w.topic !== topicFilter) return false;
      if (onlyUnmastered && masteredSet.has(w.id)) return false;
      if (!q) return true;
      return (
        w.hanzi.includes(q) ||
        w.pinyin.toLowerCase().includes(q) ||
        (w.hanViet && w.hanViet.toLowerCase().includes(q)) ||
        w.meaningVi.toLowerCase().includes(q) ||
        w.exampleHanzi.includes(q)
      );
    });
  }, [masteredSet, onlyUnmastered, search, stageVocab, topicFilter]);

  const flashcardDeck = useMemo(() => {
    const base = filteredVocab.length > 0 ? filteredVocab : stageVocab;
    const unlearned = base.filter((w) => !masteredSet.has(w.id));
    const learned = base.filter((w) => masteredSet.has(w.id));
    return [...unlearned, ...learned];
  }, [filteredVocab, masteredSet, stageVocab]);

  const activeFlashcard = flashcardDeck[fcIndex % Math.max(1, flashcardDeck.length)];

  const refreshQuiz = useCallback(
    (modeOverride?: QuizMode) => {
      const m = modeOverride || quizMode;
      const pool = filteredVocab.length >= 4 ? filteredVocab : stageVocab;
      const next = buildQuizQuestion(pool);
      setQuizQuestion(next);
      setQuizChosenId(null);
      if (next && m === 'audio-to-hanzi') {
        speakMandarinHanzi(next.target.hanzi, { rate: speechRate });
      }
    },
    [filteredVocab, quizMode, speechRate, stageVocab]
  );

  useEffect(() => {
    if (subTab === 'quiz') {
      refreshQuiz();
    }
  }, [subTab, stage, topicFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  const stopDialoguePlayback = useCallback(() => {
    dialogueAbortRef.current += 1;
    stopMandarinAudio();
    setPlayingDialogueId(null);
    setActiveLineIdx(null);
  }, []);

  const playWholeDialogue = useCallback(
    (dialogue: ChineseDialogue) => {
      if (playingDialogueId === dialogue.id) {
        stopDialoguePlayback();
        return;
      }
      dialogueAbortRef.current += 1;
      const runId = dialogueAbortRef.current;
      setPlayingDialogueId(dialogue.id);

      const playLine = (idx: number) => {
        if (runId !== dialogueAbortRef.current) return;
        if (idx >= dialogue.lines.length) {
          setPlayingDialogueId(null);
          setActiveLineIdx(null);
          return;
        }
        setActiveLineIdx(idx);
        speakMandarinHanzi(dialogue.lines[idx].hanzi, {
          rate: speechRate,
          onEnd: () => {
            if (runId !== dialogueAbortRef.current) return;
            window.setTimeout(() => playLine(idx + 1), 450);
          },
        });
      };

      playLine(0);
    },
    [playingDialogueId, speechRate, stopDialoguePlayback]
  );

  const toggleRevealItem = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const stageMasteredCount = useMemo(
    () => stageVocab.filter((w) => masteredSet.has(w.id)).length,
    [masteredSet, stageVocab]
  );

  const stagePercent = Math.round((stageMasteredCount / Math.max(1, stageVocab.length)) * 100);

  return (
    <div className="space-y-5">
      {/* Stage Switcher Bar (HSK 1 -> HSK 2 -> HSK 3 -> HSK 4 Bridge) */}
      <section className="rounded-3xl border border-rose-200/80 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {CHINESE_STAGE_META.map((meta) => {
            const list = ALL_VOCAB_BY_STAGE[meta.id];
            const done = list.filter((w) => masteredSet.has(w.id)).length;
            const active = stage === meta.id;
            return (
              <button
                key={meta.id}
                type="button"
                onClick={() => {
                  stopDialoguePlayback();
                  setStage(meta.id);
                }}
                className={`rounded-2xl border-2 p-3 text-left transition ${
                  active
                    ? 'border-rose-500 bg-rose-50/70 shadow-xs dark:border-rose-500 dark:bg-rose-950/40'
                    : 'border-slate-200 bg-slate-50/60 hover:border-rose-300 hover:bg-rose-50/30 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-rose-800 dark:hover:bg-rose-950/20'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-black tracking-wide text-rose-600 uppercase dark:text-rose-400">
                    {meta.badge}
                  </span>
                  <span className="rounded-full bg-white px-1.5 py-0.5 text-[10px] font-extrabold text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    {done}/{list.length}
                  </span>
                </div>
                <p className="mt-1 truncate text-xs font-black text-slate-900 sm:text-sm dark:text-white">
                  {meta.title.split('—')[0].trim()}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                  {meta.weeksLabel}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Summary + Hide Pinyin & Speed Controls */}
        <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-slate-50/80 p-4 lg:flex-row lg:items-center lg:justify-between dark:bg-slate-800/50">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-base font-black text-slate-900 sm:text-lg dark:text-white">
                {stageMeta.title}
              </h1>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Đã thuộc {stageMasteredCount}/{stageVocab.length} ({stagePercent}%)
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">{stageMeta.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setHidePinyin((v) => !v);
                setRevealedIds(new Set());
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                hidePinyin
                  ? 'border-amber-400 bg-amber-100 text-amber-900 dark:border-amber-700 dark:bg-amber-950/70 dark:text-amber-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
              title="Tắt Pinyin để tập đọc thẳng mặt chữ Hán (rất khuyến nghị từ HSK 2!)"
            >
              {hidePinyin ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{hidePinyin ? 'Đang ẩn Pinyin (Tập đọc Hán)' : 'Ẩn Pinyin'}</span>
            </button>

            <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <span>Tốc độ đọc:</span>
              {([0.75, 0.9, 1.05] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setSpeechRate(r)}
                  className={`rounded-md px-1.5 py-0.5 transition ${
                    speechRate === r
                      ? 'bg-rose-600 text-white'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {r === 0.75 ? 'Chậm' : r === 0.9 ? 'Chuẩn' : 'Nhanh'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sub-Mode Tabs */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {(
            [
              { id: 'vocab', label: `Từ vựng (${stageVocab.length})`, icon: BookOpen },
              { id: 'grammar', label: `Ngữ pháp (${stageGrammar.length})`, icon: GraduationCap },
              { id: 'dialogues', label: `Hội thoại (${stageDialogues.length})`, icon: MessageSquare },
              { id: 'flashcard', label: 'Flashcard 3D', icon: Layers },
              { id: 'quiz', label: 'Quiz Phản xạ', icon: HelpCircle },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  stopDialoguePlayback();
                  setSubTab(t.id);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Topic Filter Ribbon (for Vocab / Flashcard / Quiz) */}
      {(subTab === 'vocab' || subTab === 'flashcard' || subTab === 'quiz') && (
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <HorizontalScrollStrip
            prefix={
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Chủ đề:</span>
            }
          >
            <button
              type="button"
              onClick={() => {
                setTopicFilter('ALL');
                setFcIndex(0);
              }}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                topicFilter === 'ALL'
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              Tất cả ({stageVocab.length})
            </button>
            {topics.map((t) => (
              <button
                key={t.name}
                type="button"
                onClick={() => {
                  setTopicFilter(t.name);
                  setFcIndex(0);
                }}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                  topicFilter === t.name
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {t.name} ({t.count})
              </button>
            ))}
          </HorizontalScrollStrip>
        </div>
      )}

      {/* ==================== TAB 1: VOCABULARY ==================== */}
      {subTab === 'vocab' && (
        <section className="space-y-4">
          <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm chữ Hán, Pinyin, âm Hán-Việt hoặc nghĩa tiếng Việt..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-xs font-medium outline-none focus:border-rose-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-rose-400 dark:focus:bg-slate-900"
              />
            </div>
            <button
              type="button"
              onClick={() => setOnlyUnmastered((v) => !v)}
              className={`shrink-0 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                onlyUnmastered
                  ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {onlyUnmastered ? 'Chỉ hiện từ chưa thuộc' : `Tất cả (${filteredVocab.length})`}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {filteredVocab.map((item) => {
              const isMastered = masteredSet.has(item.id);
              const showPinyin = !hidePinyin || revealedIds.has(item.id);
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 shadow-xs transition ${
                    isMastered
                      ? 'border-emerald-300/80 bg-emerald-50/35 dark:border-emerald-800/70 dark:bg-emerald-950/20'
                      : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <button
                            type="button"
                            onClick={() => speakMandarinHanzi(item.hanzi, { rate: speechRate })}
                            className="text-2xl font-black tracking-wide text-slate-900 transition hover:text-rose-600 dark:text-white dark:hover:text-rose-400"
                            title="Bấm nghe phát âm"
                          >
                            {item.hanzi}
                          </button>
                          <button
                            type="button"
                            onClick={() => speakMandarinHanzi(item.hanzi, { rate: speechRate })}
                            aria-label={`Nghe ${item.hanzi}`}
                            className="rounded-lg bg-rose-50 p-1.5 text-rose-600 transition hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300 dark:hover:bg-rose-900/70"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {item.pos}
                          </span>
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                          {showPinyin ? (
                            <span className="font-bold text-rose-600 dark:text-rose-400">
                              {item.pinyin}
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => toggleRevealItem(item.id)}
                              className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 hover:bg-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:hover:bg-amber-900"
                            >
                              Bấm hiện Pinyin
                            </button>
                          )}
                          {item.hanViet && (
                            <span className="text-[11px] font-semibold text-slate-400">
                              [{item.hanViet}]
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setProgress(toggleChineseWordMastered(item.id))}
                        className={`shrink-0 rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                          isMastered
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                        }`}
                      >
                        {isMastered ? '✓ Đã thuộc' : 'Đã học'}
                      </button>
                    </div>

                    <p className="mt-2 text-sm font-extrabold text-slate-800 dark:text-slate-100">
                      {item.meaningVi}
                    </p>
                  </div>

                  {/* Example sentence */}
                  <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50/80 p-2.5 text-xs dark:border-slate-800 dark:bg-slate-800/50">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-bold text-slate-900 dark:text-white">
                        {item.exampleHanzi}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          speakMandarinHanzi(item.exampleHanzi, { rate: speechRate })
                        }
                        aria-label="Nghe câu ví dụ"
                        className="shrink-0 rounded-md p-1 text-slate-500 transition hover:bg-rose-100 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-950 dark:hover:text-rose-300"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    {showPinyin && (
                      <p className="mt-0.5 text-[11px] text-rose-600/90 dark:text-rose-400/90">
                        {item.examplePinyin}
                      </p>
                    )}
                    <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                      {item.exampleVi}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* ==================== TAB 2: GRAMMAR ==================== */}
      {subTab === 'grammar' && (
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {stageGrammar.map((gp, idx) => (
            <article
              key={gp.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-xs font-black text-white">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">{gp.title}</h3>
                  <div className="mt-1.5 inline-block rounded-xl bg-rose-50 px-3 py-1 font-mono text-xs font-extrabold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                    {gp.pattern}
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                {gp.explanationVi}
              </p>

              {gp.tipVi && (
                <p className="mt-2 rounded-xl bg-amber-50/80 px-3 py-2 text-xs font-medium text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                  ⚠️ Lưu ý: {gp.tipVi}
                </p>
              )}

              <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                {gp.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="flex items-start justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800/50"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{ex.hanzi}</p>
                      {!hidePinyin && (
                        <p className="mt-0.5 text-[11px] font-medium text-rose-600 dark:text-rose-400">
                          {ex.pinyin}
                        </p>
                      )}
                      <p className="mt-0.5 text-slate-600 dark:text-slate-300">{ex.vi}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakMandarinHanzi(ex.hanzi, { rate: speechRate })}
                      className="shrink-0 rounded-lg bg-white p-1.5 text-rose-600 shadow-2xs transition hover:bg-rose-50 dark:bg-slate-900 dark:text-rose-400 dark:hover:bg-rose-950"
                      title="Nghe câu mẫu"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>
      )}

      {/* ==================== TAB 3: DIALOGUES (SHADOWING) ==================== */}
      {subTab === 'dialogues' && (
        <section className="space-y-4">
          {stageDialogues.map((dlg) => {
            const isPlayingThis = playingDialogueId === dlg.id;
            return (
              <article
                key={dlg.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800">
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white">
                      {dlg.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      Tình huống: {dlg.scenario}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => playWholeDialogue(dlg)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition ${
                      isPlayingThis
                        ? 'bg-slate-800 hover:bg-slate-700'
                        : 'bg-rose-600 hover:bg-rose-700'
                    }`}
                  >
                    {isPlayingThis ? (
                      <>
                        <Square className="h-3.5 w-3.5 fill-current" />
                        <span>Dừng phát</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>Nghe cả hội thoại (Shadowing)</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-3 space-y-2.5">
                  {dlg.lines.map((line, i) => {
                    const isActiveLine = isPlayingThis && activeLineIdx === i;
                    return (
                      <div
                        key={i}
                        className={`flex items-start justify-between gap-3 rounded-xl border p-3 transition ${
                          isActiveLine
                            ? 'border-rose-400 bg-rose-50/80 ring-2 ring-rose-500/20 dark:border-rose-500 dark:bg-rose-950/50'
                            : 'border-slate-100 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-800/40'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 shrink-0 rounded-lg bg-slate-900 px-2 py-0.5 text-[11px] font-black text-white dark:bg-slate-700">
                            {line.speaker}
                          </span>
                          <div>
                            <p className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                              {line.hanzi}
                            </p>
                            {!hidePinyin && (
                              <p className="mt-0.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                                {line.pinyin}
                              </p>
                            )}
                            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                              {line.vi}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => speakMandarinHanzi(line.hanzi, { rate: speechRate })}
                          className="shrink-0 rounded-lg bg-white p-2 text-rose-600 shadow-2xs transition hover:bg-rose-50 dark:bg-slate-900 dark:text-rose-400 dark:hover:bg-rose-950"
                          title="Nghe lại câu này"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* ==================== TAB 4: FLASHCARD 3D ==================== */}
      {subTab === 'flashcard' && activeFlashcard && (
        <section className="mx-auto max-w-xl space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>
              Thẻ {(fcIndex % flashcardDeck.length) + 1} / {flashcardDeck.length} (Ưu tiên từ chưa
              thuộc)
            </span>
            <span className="text-rose-600 dark:text-rose-400">{activeFlashcard.topic}</span>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() => setFcFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                setFcFlipped((f) => !f);
              }
            }}
            className="flex min-h-[290px] cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-rose-200/80 bg-white p-6 text-center shadow-sm transition hover:border-rose-400 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-rose-500"
          >
            {!fcFlipped ? (
              <div className="space-y-3">
                <span className="rounded-full bg-rose-100 px-3 py-1 text-[11px] font-extrabold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                  Mặt trước · Chạm thẻ để lật xem nghĩa
                </span>
                <p className="text-6xl font-black tracking-wider text-slate-900 sm:text-7xl dark:text-white">
                  {activeFlashcard.hanzi}
                </p>
                {!hidePinyin && (
                  <p className="text-lg font-bold text-rose-600 dark:text-rose-400">
                    {activeFlashcard.pinyin}
                  </p>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakMandarinHanzi(activeFlashcard.hanzi, { rate: speechRate });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 transition hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300 dark:hover:bg-rose-900"
                >
                  <Volume2 className="h-4 w-4" /> Nghe phát âm
                </button>
              </div>
            ) : (
              <div className="w-full space-y-3">
                <div className="flex items-center justify-center gap-2">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">
                    {activeFlashcard.hanzi}
                  </span>
                  <span className="text-base font-bold text-rose-600 dark:text-rose-400">
                    {activeFlashcard.pinyin}
                  </span>
                  {activeFlashcard.hanViet && (
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {activeFlashcard.hanViet}
                    </span>
                  )}
                </div>
                <p className="text-xl font-black text-emerald-700 dark:text-emerald-300">
                  {activeFlashcard.meaningVi}
                </p>
                <div className="rounded-2xl bg-slate-50 p-3.5 text-left text-xs dark:bg-slate-800/60">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {activeFlashcard.exampleHanzi}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakMandarinHanzi(activeFlashcard.exampleHanzi, { rate: speechRate });
                      }}
                      className="rounded-lg bg-white p-1.5 text-rose-600 dark:bg-slate-900 dark:text-rose-400"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-1 font-medium text-rose-600 dark:text-rose-400">
                    {activeFlashcard.examplePinyin}
                  </p>
                  <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                    {activeFlashcard.exampleVi}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setFcFlipped(false);
                setFcIndex((i) => (i - 1 + flashcardDeck.length) % flashcardDeck.length);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <ChevronLeft className="h-4 w-4" /> Thẻ trước
            </button>

            <button
              type="button"
              onClick={() => {
                setProgress(toggleChineseWordMastered(activeFlashcard.id));
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
                masteredSet.has(activeFlashcard.id)
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-950'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {masteredSet.has(activeFlashcard.id) ? 'Đã thuộc từ này' : 'Đánh dấu Đã thuộc'}
            </button>

            <button
              type="button"
              onClick={() => {
                setFcFlipped(false);
                setFcIndex((i) => (i + 1) % flashcardDeck.length);
              }}
              className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-rose-700"
            >
              Thẻ tiếp <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {/* ==================== TAB 5: QUIZ ==================== */}
      {subTab === 'quiz' && quizQuestion && (
        <section className="mx-auto max-w-xl space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              {(
                [
                  { id: 'hanzi-to-vi', label: 'Hán → Nghĩa' },
                  { id: 'audio-to-hanzi', label: 'Nghe → Hán' },
                  { id: 'hanzi-to-pinyin', label: 'Hán → Pinyin' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setQuizMode(m.id);
                    refreshQuiz(m.id);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                    quizMode === m.id
                      ? 'bg-rose-600 text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-black text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" /> {quizStats.correct}/{quizStats.total}
            </span>
          </div>

          <div className="py-4 text-center">
            {quizMode === 'audio-to-hanzi' ? (
              <div className="space-y-3">
                <p className="text-xs font-bold tracking-wide text-slate-400 uppercase">
                  Nghe phát âm tiếng Trung và chọn chữ Hán đúng
                </p>
                <button
                  type="button"
                  onClick={() =>
                    speakMandarinHanzi(quizQuestion.target.hanzi, { rate: speechRate })
                  }
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-rose-600 to-amber-500 text-white shadow-md transition hover:scale-105"
                >
                  <Volume2 className="h-8 w-8" />
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs font-bold tracking-wide text-slate-400 uppercase">
                  {quizMode === 'hanzi-to-vi'
                    ? 'Chọn nghĩa tiếng Việt đúng của chữ Hán sau'
                    : 'Chọn Pinyin & Thanh điệu đúng'}
                </p>
                <p className="text-5xl font-black text-slate-900 sm:text-6xl dark:text-white">
                  {quizQuestion.target.hanzi}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    speakMandarinHanzi(quizQuestion.target.hanzi, { rate: speechRate })
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-rose-50 hover:text-rose-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-rose-950 dark:hover:text-rose-300"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Nghe phát âm
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {quizQuestion.options.map((opt) => {
              const isChosen = quizChosenId === opt.id;
              const isRight = opt.id === quizQuestion.target.id;
              let cls =
                'border-slate-200 bg-slate-50 text-slate-900 hover:border-rose-400 hover:bg-rose-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-rose-500 dark:hover:bg-rose-950/50';
              if (quizChosenId) {
                if (isRight) {
                  cls =
                    'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200';
                } else if (isChosen) {
                  cls =
                    'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-200';
                } else {
                  cls =
                    'border-slate-200 bg-slate-50/40 text-slate-400 opacity-55 dark:border-slate-800 dark:bg-slate-900';
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(quizChosenId)}
                  onClick={() => {
                    if (quizChosenId) return;
                    setQuizChosenId(opt.id);
                    const ok = opt.id === quizQuestion.target.id;
                    setQuizStats((s) => ({ correct: s.correct + (ok ? 1 : 0), total: s.total + 1 }));
                    speakMandarinHanzi(quizQuestion.target.hanzi, { rate: speechRate });
                  }}
                  className={`rounded-2xl border-2 p-3.5 text-center transition ${cls}`}
                >
                  {quizMode === 'hanzi-to-vi' && (
                    <span className="text-sm font-extrabold">{opt.meaningVi}</span>
                  )}
                  {quizMode === 'audio-to-hanzi' && (
                    <span className="text-2xl font-black">{opt.hanzi}</span>
                  )}
                  {quizMode === 'hanzi-to-pinyin' && (
                    <span className="text-base font-extrabold">{opt.pinyin}</span>
                  )}
                </button>
              );
            })}
          </div>

          {quizChosenId && (
            <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/60">
              <div className="flex items-center justify-between gap-2">
                <p className="font-black text-slate-900 dark:text-white">
                  {quizQuestion.target.hanzi} ({quizQuestion.target.pinyin}) —{' '}
                  {quizQuestion.target.meaningVi}
                </p>
                {quizQuestion.target.hanViet && (
                  <span className="text-[11px] font-bold text-slate-400">
                    [{quizQuestion.target.hanViet}]
                  </span>
                )}
              </div>
              <p className="text-slate-700 dark:text-slate-200">
                {quizQuestion.target.exampleHanzi} ·{' '}
                <span className="text-slate-500 dark:text-slate-400">
                  {quizQuestion.target.exampleVi}
                </span>
              </p>
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => refreshQuiz()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-rose-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Câu tiếp theo →
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
