import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Compass,
  Copy,
  ExternalLink,
  HelpCircle,
  Lightbulb,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Table2,
  Terminal,
  Volume2,
  X,
} from 'lucide-react';
import type { Accent } from '../types';
import {
  PANDAS_CHEATSHEET,
  PANDAS_CONCEPTS,
  PANDAS_QUIZ,
  PANDAS_ROADMAP,
  PANDAS_STAGES,
  PANDAS_VIDEO_ID,
  PANDAS_VIDEO_TITLE,
  type PandasCheatItem,
  type PandasConceptItem,
  type PandasStageId,
} from '../data/pandasGuideData';
import { speakText } from '../utils/speech';

const MASTERED_PANDAS_KEY = 'vocabStudio:pandasMastered:v1';
const ROADMAP_DONE_KEY = 'vocabStudio:pandasRoadmapTasks:v1';

type PandasSubTab = 'concepts' | 'roadmap' | 'cheatsheet' | 'quiz';

interface PandasHubViewProps {
  accent: Accent;
  onOpenVideoInStudio?: (query: { v?: string; channel?: string }) => void;
  onOpenAiConcepts?: () => void;
}

const STAGE_TONES: Record<
  'emerald' | 'sky' | 'amber' | 'violet',
  { badge: string; active: string; border: string }
> = {
  emerald: {
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
    active: 'bg-emerald-600 text-white shadow-xs',
    border: 'border-emerald-200/80 dark:border-emerald-900/60',
  },
  sky: {
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300',
    active: 'bg-sky-600 text-white shadow-xs',
    border: 'border-sky-200/80 dark:border-sky-900/60',
  },
  amber: {
    badge: 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300',
    active: 'bg-amber-600 text-white shadow-xs',
    border: 'border-amber-200/80 dark:border-amber-900/60',
  },
  violet: {
    badge: 'bg-violet-100 text-violet-800 dark:bg-violet-950/70 dark:text-violet-300',
    active: 'bg-violet-600 text-white shadow-xs',
    border: 'border-violet-200/80 dark:border-violet-900/60',
  },
};

const LEVEL_STYLE: Record<PandasConceptItem['level'], string> = {
  'Cơ bản': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
  'Thực hành': 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300',
  'Mở rộng AI': 'bg-violet-100 text-violet-800 dark:bg-violet-950/70 dark:text-violet-300',
};

function loadStringSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function saveStringSet(key: string, set: Set<string>): void {
  try {
    localStorage.setItem(key, JSON.stringify(Array.from(set)));
  } catch {
    // ignore storage errors
  }
}

export function PandasHubView({
  accent,
  onOpenVideoInStudio,
  onOpenAiConcepts,
}: PandasHubViewProps) {
  const [subTab, setSubTab] = useState<PandasSubTab>('concepts');
  const [stageFilter, setStageFilter] = useState<PandasStageId | 'ALL'>('ALL');
  const [search, setSearch] = useState('');
  const [masteredIds, setMasteredIds] = useState<Set<string>>(() =>
    loadStringSet(MASTERED_PANDAS_KEY)
  );
  const [doneTaskIds, setDoneTaskIds] = useState<Set<string>>(() =>
    loadStringSet(ROADMAP_DONE_KEY)
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Cheat sheet state
  const [cheatCategory, setCheatCategory] = useState<PandasCheatItem['category'] | 'ALL'>('ALL');
  const [cheatSearch, setCheatSearch] = useState('');

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnsweredCount, setQuizAnsweredCount] = useState(0);

  useEffect(() => {
    if (!copiedKey) return;
    const t = window.setTimeout(() => setCopiedKey(null), 1600);
    return () => window.clearTimeout(t);
  }, [copiedKey]);

  const handleCopy = (key: string, text: string) => {
    try {
      void navigator.clipboard.writeText(text);
      setCopiedKey(key);
    } catch {
      // ignore clipboard errors
    }
  };

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveStringSet(MASTERED_PANDAS_KEY, next);
      return next;
    });
  };

  const toggleRoadmapTask = (id: string) => {
    setDoneTaskIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveStringSet(ROADMAP_DONE_KEY, next);
      return next;
    });
  };

  const totalRoadmapTasks = useMemo(
    () => PANDAS_ROADMAP.reduce((sum, p) => sum + p.tasks.length, 0),
    []
  );

  const filteredConcepts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PANDAS_CONCEPTS.filter((item) => {
      if (stageFilter !== 'ALL' && item.stage !== stageFilter) return false;
      if (!q) return true;
      return (
        item.termEn.toLowerCase().includes(q) ||
        item.termVi.toLowerCase().includes(q) ||
        item.oneLiner.toLowerCase().includes(q) ||
        item.explanationVi.toLowerCase().includes(q) ||
        item.codeSnippet.toLowerCase().includes(q) ||
        item.keyMethods.some(
          (m) => m.code.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q)
        )
      );
    });
  }, [stageFilter, search]);

  const cheatCategories = useMemo(
    () => Array.from(new Set(PANDAS_CHEATSHEET.map((c) => c.category))),
    []
  );

  const filteredCheats = useMemo(() => {
    const q = cheatSearch.trim().toLowerCase();
    return PANDAS_CHEATSHEET.filter((item) => {
      if (cheatCategory !== 'ALL' && item.category !== cheatCategory) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.descVi.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [cheatCategory, cheatSearch]);

  const currentQuiz = PANDAS_QUIZ[quizIndex];
  const quizFinished = quizIndex >= PANDAS_QUIZ.length;

  const handleSelectQuizOption = (idx: number) => {
    if (selectedOption !== null || !currentQuiz) return;
    setSelectedOption(idx);
    setQuizAnsweredCount((c) => c + 1);
    if (idx === currentQuiz.correctIndex) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNextQuiz = () => {
    setSelectedOption(null);
    setQuizIndex((i) => i + 1);
  };

  const handleRestartQuiz = () => {
    setQuizIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizAnsweredCount(0);
  };

  const masteredPct = Math.round((masteredIds.size / PANDAS_CONCEPTS.length) * 100);
  const roadmapPct = Math.round((doneTaskIds.size / Math.max(1, totalRoadmapTasks)) * 100);

  return (
    <div className="space-y-5">
      {/* ==================== HERO HEADER ==================== */}
      <section className="relative overflow-hidden rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-slate-900 via-emerald-950 to-teal-950 p-5 text-white shadow-lg sm:p-6 dark:border-emerald-900/60">
        <div className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-60 w-60 rounded-full bg-teal-400/15 blur-3xl" />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-extrabold tracking-wide text-emerald-200 uppercase">
              <Table2 className="h-3.5 w-3.5" />
              <span>Python Data &amp; AI Foundation · 8 Chương Video + 2 Chương Mở rộng</span>
            </div>

            <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
              🐼 Học Pandas Từ Số 0 Đến Thực Chiến AI
            </h1>
            <p className="text-xs leading-relaxed text-emerald-100/90 sm:text-sm">
              Giải thích trực quan từng khái niệm theo đúng các mốc thời gian video{' '}
              <strong className="text-white">{PANDAS_VIDEO_TITLE}</strong> — kèm ví dụ quy đổi
              sang Excel, code Python chạy thật, lỗi người mới hay mắc và quy trình tự học 14 ngày.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {onOpenVideoInStudio && (
                <button
                  type="button"
                  onClick={() => onOpenVideoInStudio({ v: PANDAS_VIDEO_ID })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 shadow-sm transition hover:bg-emerald-400"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Mở video Pandas trong Video Studio</span>
                </button>
              )}
              <a
                href={`https://www.youtube.com/watch?v=${PANDAS_VIDEO_ID}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>YouTube gốc (1 giờ)</span>
              </a>
              {onOpenAiConcepts && (
                <button
                  type="button"
                  onClick={onOpenAiConcepts}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-emerald-100 backdrop-blur-xs transition hover:bg-white/20"
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  <span>Liên kết: 36 Khái niệm AI &amp; ML</span>
                </button>
              )}
            </div>
          </div>

          {/* Progress Summary Box */}
          <div className="w-full max-w-xs shrink-0 space-y-3 rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-xs">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-emerald-100">
                <span>Khái niệm đã hiểu</span>
                <span className="font-black text-emerald-300">
                  {masteredIds.size}/{PANDAS_CONCEPTS.length} ({masteredPct}%)
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-300"
                  style={{ width: `${masteredPct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-emerald-100">
                <span>Tiến độ quy trình 14 ngày</span>
                <span className="font-black text-sky-300">
                  {doneTaskIds.size}/{totalRoadmapTasks} ({roadmapPct}%)
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 transition-all duration-300"
                  style={{ width: `${roadmapPct}%` }}
                />
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-emerald-200/85">
              💡 <strong>Quy tắc vàng:</strong> Đừng xem liền 1 mạch 1 tiếng! Hãy xem 1 chương (~8
              phút) → dừng video → tự gõ lại code vào Notebook.
            </p>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="relative mt-5 flex flex-wrap gap-1.5 border-t border-white/15 pt-4">
          {(
            [
              { id: 'concepts', label: '10 Khái niệm & Code', icon: BookOpen },
              { id: 'roadmap', label: 'Quy trình học (14 ngày)', icon: Compass },
              { id: 'cheatsheet', label: 'Cheat Sheet Tra cứu', icon: Terminal },
              { id: 'quiz', label: `Quiz Thực hành (${PANDAS_QUIZ.length})`, icon: HelpCircle },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'bg-white/10 text-emerald-100 hover:bg-white/20'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ==================== TAB 1: CONCEPTS + CODE ==================== */}
      {subTab === 'concepts' && (
        <div className="space-y-4">
          {/* Search & Stage Filter */}
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm nhanh khái niệm hoặc hàm Pandas (vd: Series, loc, iloc, groupby, fillna, merge, get_dummies...)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-8 pl-9 text-xs font-medium text-slate-900 outline-none focus:border-emerald-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-emerald-400 dark:focus:bg-slate-900"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto sm:flex-wrap">
              <button
                type="button"
                onClick={() => setStageFilter('ALL')}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                  stageFilter === 'ALL'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                Tất cả ({PANDAS_CONCEPTS.length})
              </button>
              {PANDAS_STAGES.map((st) => {
                const count = PANDAS_CONCEPTS.filter((c) => c.stage === st.id).length;
                const active = stageFilter === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStageFilter(st.id)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                      active
                        ? STAGE_TONES[st.tone].active
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {st.badge} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Concept Cards */}
          <div className="grid grid-cols-1 gap-4">
            {filteredConcepts.map((item) => {
              const stageMeta = PANDAS_STAGES.find((s) => s.id === item.stage)!;
              const isMastered = masteredIds.has(item.id);
              const copyId = `code-${item.id}`;
              return (
                <article
                  key={item.id}
                  className={`rounded-2xl border bg-white p-4 shadow-xs transition sm:p-5 dark:bg-slate-900 ${
                    isMastered
                      ? 'border-emerald-300 dark:border-emerald-800/80'
                      : STAGE_TONES[stageMeta.tone].border
                  }`}
                >
                  {/* Card Top Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-lg bg-slate-900 px-2 py-0.5 text-[11px] font-black text-white dark:bg-slate-700">
                          Chương {item.chapterNumber}
                        </span>
                        <span
                          className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${STAGE_TONES[stageMeta.tone].badge}`}
                        >
                          {stageMeta.badge}
                        </span>
                        <span
                          className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${LEVEL_STYLE[item.level]}`}
                        >
                          {item.level}
                        </span>
                        {item.videoTimestamp !== undefined && item.videoSeconds !== undefined && (
                          <a
                            href={`https://www.youtube.com/watch?v=${PANDAS_VIDEO_ID}&t=${item.videoSeconds}s`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-700 transition hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300 dark:hover:bg-rose-900/60"
                            title="Mở đúng đoạn này trên YouTube"
                          >
                            <Play className="h-3 w-3 fill-current" />
                            <span>{item.videoTimestamp}</span>
                          </a>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-lg font-black text-slate-900 dark:text-white">
                          <span className="mr-1.5">{item.emoji}</span>
                          {item.termEn}
                        </h2>
                        <button
                          type="button"
                          onClick={() => speakText(item.termEn, accent)}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition hover:bg-emerald-100 hover:text-emerald-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-emerald-950 dark:hover:text-emerald-300"
                          title="Nghe phát âm tiếng Anh"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        {item.termVi}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleMastered(item.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                        isMastered
                          ? 'bg-emerald-600 text-white shadow-xs hover:bg-emerald-700'
                          : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{isMastered ? 'Đã nắm vững' : 'Đánh dấu đã hiểu'}</span>
                    </button>
                  </div>

                  {/* One-liner Summary */}
                  <p className="mt-3 rounded-xl bg-emerald-50/70 px-3.5 py-2.5 text-xs leading-relaxed font-semibold text-emerald-950 sm:text-sm dark:bg-emerald-950/35 dark:text-emerald-100">
                    {item.oneLiner}
                  </p>

                  {/* 2-Column Body: Explanation + Code */}
                  <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
                    {/* Left: Explanation, Analogy, Common Mistake */}
                    <div className="space-y-3 lg:col-span-6">
                      <div>
                        <h3 className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                          Giải thích bản chất
                        </h3>
                        <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-700 sm:text-[13px] dark:text-slate-300">
                          {item.explanationVi}
                        </p>
                      </div>

                      <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
                        <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-amber-800 dark:text-amber-300">
                          <Lightbulb className="h-3.5 w-3.5" />
                          <span>Liên tưởng với Excel / Đời thực</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-amber-950 dark:text-amber-100/90">
                          {item.excelAnalogyVi}
                        </p>
                      </div>

                      <div className="rounded-xl border border-rose-200/80 bg-rose-50/70 p-3 dark:border-rose-900/60 dark:bg-rose-950/30">
                        <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-rose-700 dark:text-rose-300">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          <span>Lỗi người mới hay mắc</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-rose-950 dark:text-rose-100/90">
                          {item.commonMistakeVi}
                        </p>
                      </div>
                    </div>

                    {/* Right: Python Code + Output + Key Methods */}
                    <div className="space-y-3 lg:col-span-6">
                      <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100 shadow-xs">
                        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-3 py-1.5">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-400">
                            <Code2 className="h-3.5 w-3.5" />
                            <span>Python · Pandas</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(copyId, item.codeSnippet)}
                            className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-slate-200 transition hover:bg-slate-700"
                          >
                            {copiedKey === copyId ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-400" />
                                <span className="text-emerald-300">Đã copy</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Copy code</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="overflow-x-auto p-3 font-mono text-[11.5px] leading-relaxed text-emerald-100 sm:text-xs">
                          <code>{item.codeSnippet}</code>
                        </pre>
                        <div className="border-t border-slate-800 bg-slate-900/60 px-3 py-2">
                          <div className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">
                            Kết quả minh họa (Output)
                          </div>
                          <pre className="mt-1 overflow-x-auto font-mono text-[11px] leading-snug text-sky-300">
                            <code>{item.outputPreview}</code>
                          </pre>
                        </div>
                      </div>

                      {/* Key Methods */}
                      <div className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-800/40">
                        <h4 className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                          Cú pháp cần nhớ ở chương này
                        </h4>
                        <div className="mt-2 space-y-1.5">
                          {item.keyMethods.map((m) => (
                            <div
                              key={m.code}
                              className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2"
                            >
                              <code className="shrink-0 rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[11px] font-bold text-indigo-800 dark:bg-slate-900 dark:text-emerald-300">
                                {m.code}
                              </code>
                              <span className="text-[11.5px] text-slate-600 dark:text-slate-300">
                                {m.desc}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* English Tech Vocab Pills (clickable TTS) */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <span className="text-[11px] font-bold text-slate-400">
                      Thuật ngữ tiếng Anh (bấm nghe):
                    </span>
                    {item.vocabTerms.map((vt) => (
                      <button
                        key={vt.en}
                        type="button"
                        onClick={() => speakText(vt.en, accent)}
                        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/60"
                      >
                        <Volume2 className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        <span className="font-bold">{vt.en}</span>
                        <span className="text-slate-400">·</span>
                        <span className="text-slate-500 dark:text-slate-400">{vt.vi}</span>
                      </button>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== TAB 2: 14-DAY STUDY ROADMAP ==================== */}
      {subTab === 'roadmap' && (
        <div className="space-y-4">
          {/* 3-Step Golden Rule Banner */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <h2 className="text-sm font-black text-emerald-950 sm:text-base dark:text-emerald-200">
              🧭 Phương pháp học video 1 tiếng này để KHÔNG bị "xem xong quên sạch"
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <div className="rounded-xl border border-emerald-200/80 bg-white p-3 dark:border-emerald-900/50 dark:bg-slate-900">
                <p className="text-xs font-black text-emerald-700 dark:text-emerald-400">
                  Bước 1 · Chia nhỏ theo mốc
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Mỗi ngày chỉ xem <strong>1–2 chương</strong> (10–15 phút). Mở song song Video
                  Studio ở nửa trái và Jupyter/Colab ở nửa phải.
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200/80 bg-white p-3 dark:border-emerald-900/50 dark:bg-slate-900">
                <p className="text-xs font-black text-sky-700 dark:text-sky-400">
                  Bước 2 · Tự gõ tay 100%
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Tuyệt đối không chỉ ngồi xem thụ động. Gõ từng lệnh, thử cố tình sửa điều kiện
                  khác đi xem output đổi thế nào.
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200/80 bg-white p-3 dark:border-emerald-900/50 dark:bg-slate-900">
                <p className="text-xs font-black text-violet-700 dark:text-violet-400">
                  Bước 3 · Dùng dữ liệu thật
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Áp dụng ngay lệnh vừa học lên bộ <code>pokemon.csv</code>, <code>titanic.csv</code>{' '}
                  hoặc chính các file <code>sheets/*.csv</code> trong máy bạn!
                </p>
              </div>
            </div>
          </div>

          {/* 4 Phases */}
          <div className="space-y-4">
            {PANDAS_ROADMAP.map((phase) => {
              const phaseDoneCount = phase.tasks.filter((t) => doneTaskIds.has(t.id)).length;
              const allDone = phaseDoneCount === phase.tasks.length;
              return (
                <section
                  key={phase.id}
                  className={`rounded-2xl border bg-white p-4 shadow-xs sm:p-5 dark:bg-slate-900 ${
                    allDone
                      ? 'border-emerald-300 dark:border-emerald-800'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-emerald-600 px-2.5 py-0.5 text-[11px] font-black text-white">
                          {phase.phaseBadge}
                        </span>
                        <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {phase.days} · {phase.duration}
                        </span>
                        <span className="rounded-lg bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                          🎬 {phase.videoRange}
                        </span>
                      </div>
                      <h3 className="mt-2 text-base font-black text-slate-900 sm:text-lg dark:text-white">
                        {phase.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                        🎯 Mục tiêu: {phase.goal}
                      </p>
                    </div>

                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      {phaseDoneCount}/{phase.tasks.length} hoàn thành
                    </span>
                  </div>

                  {/* Checklist */}
                  <div className="mt-3.5 space-y-2">
                    {phase.tasks.map((task) => {
                      const checked = doneTaskIds.has(task.id);
                      return (
                        <button
                          key={task.id}
                          type="button"
                          onClick={() => toggleRoadmapTask(task.id)}
                          className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-xs transition ${
                            checked
                              ? 'border-emerald-200 bg-emerald-50/60 text-slate-500 line-through dark:border-emerald-900/50 dark:bg-emerald-950/25 dark:text-slate-400'
                              : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-emerald-300 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200 dark:hover:border-emerald-800 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                              checked
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" />}
                          </span>
                          <span className="leading-relaxed">{task.text}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Mini Exercise */}
                  <div className="mt-3 rounded-xl border border-indigo-200/70 bg-indigo-50/60 p-3 dark:border-indigo-900/50 dark:bg-indigo-950/30">
                    <p className="text-[11px] font-extrabold text-indigo-800 uppercase dark:text-indigo-300">
                      💻 Bài tập tự luyện cuối {phase.phaseBadge}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-indigo-950 dark:text-indigo-100">
                      {phase.miniExercise}
                    </p>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== TAB 3: CHEAT SHEET ==================== */}
      {subTab === 'cheatsheet' && (
        <div className="space-y-4">
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={cheatSearch}
                onChange={(e) => setCheatSearch(e.target.value)}
                placeholder="Tìm nhanh lệnh Pandas (vd: read_csv, groupby, fillna, merge, to_datetime, isin...)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-8 pl-9 text-xs font-medium text-slate-900 outline-none focus:border-emerald-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-emerald-400 dark:focus:bg-slate-900"
              />
            </div>

            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto sm:flex-wrap">
              <button
                type="button"
                onClick={() => setCheatCategory('ALL')}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                  cheatCategory === 'ALL'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                Tất cả ({PANDAS_CHEATSHEET.length})
              </button>
              {cheatCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCheatCategory(cat)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                    cheatCategory === cat
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredCheats.map((item, idx) => {
                const key = `cheat-${idx}`;
                return (
                  <div
                    key={`${item.code}-${idx}`}
                    className="flex flex-col gap-2 p-3.5 transition hover:bg-slate-50/80 sm:flex-row sm:items-center sm:justify-between dark:hover:bg-slate-800/40"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                          {item.category}
                        </span>
                        <code className="break-all rounded-md bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-emerald-300">
                          {item.code}
                        </code>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300">{item.descVi}</p>
                      {item.note && (
                        <p className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
                          ⚠️ {item.note}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(key, item.code)}
                      className="inline-flex shrink-0 items-center gap-1 self-start rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700 sm:self-center dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300"
                    >
                      {copiedKey === key ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          <span>Đã copy</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 4: PRACTICE QUIZ ==================== */}
      {subTab === 'quiz' && (
        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          {quizFinished ? (
            <div className="space-y-4 py-6 text-center">
              <div className="text-4xl">🐼🎉</div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                Hoàn thành Quiz Pandas!
              </h2>
              <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                Bạn trả lời đúng {quizScore} / {PANDAS_QUIZ.length} câu (
                {Math.round((quizScore / PANDAS_QUIZ.length) * 100)}%)
              </p>
              <p className="mx-auto max-w-md text-xs text-slate-600 dark:text-slate-400">
                {quizScore >= 10
                  ? 'Rất vững kiến thức nền Pandas! Bạn hoàn toàn sẵn sàng làm mini-project EDA hoặc chuyển sang scikit-learn.'
                  : 'Bạn đã nắm được nhiều ý chính rồi — hãy xem lại các thẻ khái niệm ở Tab 1 rồi làm lại lần 2 để đạt 12/12 nhé!'}
              </p>
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-emerald-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Làm lại bộ câu hỏi</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
                <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                  {currentQuiz.topic}
                </span>
                <span>
                  Câu {quizIndex + 1}/{PANDAS_QUIZ.length} · Điểm: {quizScore}/{quizAnsweredCount}
                </span>
              </div>

              <h3 className="text-sm font-black leading-relaxed text-slate-900 sm:text-base dark:text-white">
                {currentQuiz.questionVi}
              </h3>

              {currentQuiz.codeContext && (
                <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3 font-mono text-xs text-rose-300">
                  <code>{currentQuiz.codeContext}</code>
                </pre>
              )}

              <div className="space-y-2">
                {currentQuiz.options.map((opt, idx) => {
                  const answered = selectedOption !== null;
                  const isCorrect = idx === currentQuiz.correctIndex;
                  const isPicked = idx === selectedOption;
                  let cls =
                    'border-slate-200 bg-slate-50 text-slate-800 hover:border-emerald-400 hover:bg-emerald-50/60 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-emerald-500 dark:hover:bg-emerald-950/40';
                  if (answered) {
                    if (isCorrect) {
                      cls =
                        'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-100';
                    } else if (isPicked) {
                      cls =
                        'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-100';
                    } else {
                      cls =
                        'border-slate-200 bg-slate-50/50 text-slate-400 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-500';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelectQuizOption(idx)}
                      className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-xs font-semibold transition sm:text-[13px] ${cls}`}
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-black/10 text-[11px] font-black dark:bg-white/10">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="space-y-3 rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 dark:border-indigo-900/60 dark:bg-indigo-950/35">
                  <p className="text-xs leading-relaxed text-indigo-950 dark:text-indigo-100">
                    <strong>Giải thích:</strong> {currentQuiz.explanationVi}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextQuiz}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-emerald-700"
                  >
                    <span>
                      {quizIndex + 1 === PANDAS_QUIZ.length ? 'Xem tổng kết →' : 'Câu tiếp theo →'}
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
