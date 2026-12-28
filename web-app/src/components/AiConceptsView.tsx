import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Copy,
  Cpu,
  ExternalLink,
  HelpCircle,
  Layers,
  Lightbulb,
  Play,
  Rocket,
  RotateCcw,
  Search,
  Sparkles,
  Table2,
  Volume2,
  Wrench,
  X,
} from 'lucide-react';
import type { Accent } from '../types';
import {
  AI_CONCEPTS,
  AI_LAYERS,
  REFERENCE_VIDEO_ID,
  REFERENCE_VIDEO_TITLE,
  type AiConceptItem,
  type AiLayerId,
} from '../data/aiConceptsData';
import { AI_LAYER_PRACTICE } from '../data/aiLayerPracticeData';
import { speakText } from '../utils/speech';

const MASTERED_AI_STORAGE_KEY = 'vocabStudio:aiConceptsMastered:v1';
const COMPLETED_LABS_STORAGE_KEY = 'vocabStudio:aiPracticeLabs:v1';

type AiSubTab = 'explore' | 'practice' | 'roadmap' | 'flashcard' | 'quiz';
type AiQuizMode = 'desc-to-term' | 'term-to-desc';

interface AiQuizQuestion {
  target: AiConceptItem;
  options: AiConceptItem[];
}

interface AiConceptsViewProps {
  accent: Accent;
  onOpenVideoInStudio?: (query: { v?: string; channel?: string }) => void;
  onOpenPythonHub?: () => void;
  onOpenPandasHub?: () => void;
}

const LAYER_TONES: Record<
  'sky' | 'amber' | 'emerald' | 'teal' | 'indigo' | 'violet' | 'rose',
  { badge: string; active: string; border: string; accentText: string }
> = {
  sky: {
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300',
    active: 'bg-sky-600 text-white shadow-xs',
    border: 'border-sky-200/80 dark:border-sky-900/60',
    accentText: 'text-sky-700 dark:text-sky-300',
  },
  amber: {
    badge: 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300',
    active: 'bg-amber-600 text-white shadow-xs',
    border: 'border-amber-200/80 dark:border-amber-900/60',
    accentText: 'text-amber-700 dark:text-amber-300',
  },
  emerald: {
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
    active: 'bg-emerald-600 text-white shadow-xs',
    border: 'border-emerald-200/80 dark:border-emerald-900/60',
    accentText: 'text-emerald-700 dark:text-emerald-300',
  },
  teal: {
    badge: 'bg-teal-100 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300',
    active: 'bg-teal-600 text-white shadow-xs',
    border: 'border-teal-200/80 dark:border-teal-900/60',
    accentText: 'text-teal-700 dark:text-teal-300',
  },
  indigo: {
    badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300',
    active: 'bg-indigo-600 text-white shadow-xs',
    border: 'border-indigo-200/80 dark:border-indigo-900/60',
    accentText: 'text-indigo-700 dark:text-indigo-300',
  },
  violet: {
    badge: 'bg-violet-100 text-violet-800 dark:bg-violet-950/70 dark:text-violet-300',
    active: 'bg-violet-600 text-white shadow-xs',
    border: 'border-violet-200/80 dark:border-violet-900/60',
    accentText: 'text-violet-700 dark:text-violet-300',
  },
  rose: {
    badge: 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300',
    active: 'bg-rose-600 text-white shadow-xs',
    border: 'border-rose-200/80 dark:border-rose-900/60',
    accentText: 'text-rose-700 dark:text-rose-300',
  },
};

const LEVEL_BADGE: Record<AiConceptItem['level'], string> = {
  'Cơ bản': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300',
  'Trung cấp': 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
  'Hiện đại': 'bg-violet-100 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300',
};

function loadStringSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function saveStringSet(key: string, set: Set<string>): void {
  try {
    localStorage.setItem(key, JSON.stringify(Array.from(set)));
  } catch {
    // ignore storage quota errors
  }
}

function buildQuizQuestion(pool: AiConceptItem[]): AiQuizQuestion | null {
  if (pool.length < 4) return null;
  const target = pool[Math.floor(Math.random() * pool.length)];
  const distractors = pool
    .filter((c) => c.id !== target.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const options = [target, ...distractors].sort(() => Math.random() - 0.5);
  return { target, options };
}

export function AiConceptsView({
  accent,
  onOpenVideoInStudio,
  onOpenPythonHub,
  onOpenPandasHub,
}: AiConceptsViewProps) {
  const [subTab, setSubTab] = useState<AiSubTab>('explore');
  const [layerFilter, setLayerFilter] = useState<AiLayerId | 'ALL'>('ALL');
  const [practiceLayerFilter, setPracticeLayerFilter] = useState<AiLayerId | 'ALL'>('ALL');
  const [levelFilter, setLevelFilter] = useState<AiConceptItem['level'] | 'ALL'>('ALL');
  const [search, setSearch] = useState('');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [masteredIds, setMasteredIds] = useState<Set<string>>(() =>
    loadStringSet(MASTERED_AI_STORAGE_KEY)
  );
  const [completedLabIds, setCompletedLabIds] = useState<Set<string>>(() =>
    loadStringSet(COMPLETED_LABS_STORAGE_KEY)
  );
  const [copiedCodeLayer, setCopiedCodeLayer] = useState<string | null>(null);

  // Flashcard state
  const [fcIdx, setFcIdx] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);

  // Quiz state
  const [quizMode, setQuizMode] = useState<AiQuizMode>('desc-to-term');
  const [quizQ, setQuizQ] = useState<AiQuizQuestion | null>(() => buildQuizQuestion(AI_CONCEPTS));
  const [quizChosenId, setQuizChosenId] = useState<string | null>(null);
  const [quizStats, setQuizStats] = useState({ correct: 0, total: 0 });

  const layerById = useMemo(() => new Map(AI_LAYERS.map((l) => [l.id, l])), []);

  const totalLabsCount = useMemo(
    () => AI_LAYERS.reduce((sum, l) => sum + AI_LAYER_PRACTICE[l.id].labs.length, 0),
    []
  );

  useEffect(() => {
    if (!copiedCodeLayer) return;
    const t = window.setTimeout(() => setCopiedCodeLayer(null), 1600);
    return () => window.clearTimeout(t);
  }, [copiedCodeLayer]);

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveStringSet(MASTERED_AI_STORAGE_KEY, next);
      return next;
    });
  };

  const toggleLabDone = (labId: string) => {
    setCompletedLabIds((prev) => {
      const next = new Set(prev);
      if (next.has(labId)) next.delete(labId);
      else next.add(labId);
      saveStringSet(COMPLETED_LABS_STORAGE_KEY, next);
      return next;
    });
  };

  const handleCopyStarterCode = (layerId: AiLayerId, code: string) => {
    try {
      void navigator.clipboard.writeText(code);
      setCopiedCodeLayer(layerId);
    } catch {
      // ignore clipboard errors
    }
  };

  const openPracticeForLayer = (layerId: AiLayerId) => {
    setPracticeLayerFilter(layerId);
    setSubTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredConcepts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return AI_CONCEPTS.filter((c) => {
      if (layerFilter !== 'ALL' && c.layer !== layerFilter) return false;
      if (levelFilter !== 'ALL' && c.level !== levelFilter) return false;
      if (onlyUnmastered && masteredIds.has(c.id)) return false;
      if (!q) return true;
      return (
        c.termEn.toLowerCase().includes(q) ||
        c.termVi.toLowerCase().includes(q) ||
        c.oneLiner.toLowerCase().includes(q) ||
        c.explanationVi.toLowerCase().includes(q) ||
        c.keySubterms.some(
          (st) => st.en.toLowerCase().includes(q) || st.vi.toLowerCase().includes(q)
        )
      );
    });
  }, [layerFilter, levelFilter, masteredIds, onlyUnmastered, search]);

  const flashcardDeck = useMemo(() => {
    const base = filteredConcepts.length > 0 ? filteredConcepts : AI_CONCEPTS;
    const unlearned = base.filter((c) => !masteredIds.has(c.id));
    const learned = base.filter((c) => masteredIds.has(c.id));
    return [...unlearned, ...learned];
  }, [filteredConcepts, masteredIds]);

  const activeFlashcard = flashcardDeck[fcIdx % Math.max(1, flashcardDeck.length)];

  const refreshQuiz = useCallback(
    (poolOverride?: AiConceptItem[]) => {
      const pool = poolOverride || (filteredConcepts.length >= 4 ? filteredConcepts : AI_CONCEPTS);
      setQuizQ(buildQuizQuestion(pool));
      setQuizChosenId(null);
    },
    [filteredConcepts]
  );

  useEffect(() => {
    if (subTab === 'quiz') {
      refreshQuiz();
    }
  }, [subTab, layerFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  const masteredPercent = Math.round((masteredIds.size / AI_CONCEPTS.length) * 100);
  const labsPercent = Math.round((completedLabIds.size / Math.max(1, totalLabsCount)) * 100);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 p-5 text-white shadow-md sm:p-7 dark:border-indigo-900/60">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-sky-400/15 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 left-1/3 h-40 w-40 rounded-full bg-violet-400/15 blur-2xl"
        />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold tracking-wide text-sky-200 ring-1 ring-white/20 backdrop-blur-xs">
              <Cpu className="h-3.5 w-3.5" />
              <span>AI &amp; MACHINE LEARNING KNOWLEDGE HUB · DÀNH CHO NGƯỜI MỚI BẮT ĐẦU</span>
            </div>
            <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
              Toàn cảnh Kiến thức AI &amp; Machine Learning từ A → Z
            </h1>
            <p className="text-xs leading-relaxed text-indigo-100/90 sm:text-sm">
              Giải thích trực quan, dễ hiểu bằng tiếng Việt kèm ẩn dụ đời thực cho toàn bộ{' '}
              <strong>36 khái niệm cốt lõi</strong> (từ <em>Machine Learning, Gradient Descent, CNN</em>{' '}
              tới <em>Transformer, LLM, RLHF, Diffusion, LoRA, RAG &amp; AI Agents</em>) — gắn trực tiếp
              mốc thời gian video <strong>{REFERENCE_VIDEO_TITLE}</strong> và khóa{' '}
              <strong>AI For Everyone</strong>!
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {onOpenVideoInStudio && (
                <>
                  <button
                    type="button"
                    onClick={() => onOpenVideoInStudio({ v: REFERENCE_VIDEO_ID })}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-sky-400 px-3.5 py-2 text-xs font-black text-slate-950 shadow-sm transition hover:bg-sky-300"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Mở video 27 phút trong Video Studio</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenVideoInStudio({ channel: 'playlist:ai-for-everyone' })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                    <span>Khóa AI For Everyone (35 bài)</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Mastery & Practice Progress Box */}
          <div className="w-full max-w-xs shrink-0 space-y-3 rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-xs">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-indigo-100">
                <span>Tiến độ hiểu lý thuyết</span>
                <span className="text-sm font-black text-sky-300">
                  {masteredIds.size}/{AI_CONCEPTS.length} ({masteredPercent}%)
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 transition-all duration-300"
                  style={{ width: `${masteredPercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-indigo-100">
                <span>Tiến độ thực hành 7 Tầng</span>
                <span className="text-sm font-black text-emerald-300">
                  {completedLabIds.size}/{totalLabsCount} labs ({labsPercent}%)
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-300"
                  style={{ width: `${labsPercent}%` }}
                />
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-indigo-200/85">
              💡 Mẹo nắm chắc: Học lý thuyết 1 tầng → mở ngay tab{' '}
              <strong>Thực hành 7 Tầng</strong> chạy thử code Colab &amp; làm bài lab để hiểu sâu!
            </p>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="relative mt-5 flex flex-wrap gap-1.5 border-t border-white/15 pt-4">
          {(
            [
              { id: 'explore', label: `36 Khái niệm (7 Tầng)`, icon: BookOpen },
              { id: 'practice', label: `Thực hành 7 Tầng (${totalLabsCount} Labs)`, icon: Wrench },
              { id: 'roadmap', label: 'Sơ đồ Lộ trình 7 Tầng', icon: Compass },
              { id: 'flashcard', label: 'Flashcard 3D', icon: Layers },
              { id: 'quiz', label: 'Quiz Kiểm tra Hiểu biết', icon: HelpCircle },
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
                    : 'bg-white/10 text-indigo-100 hover:bg-white/20'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ==================== TAB 1: EXPLORE 36 CONCEPTS ==================== */}
      {subTab === 'explore' && (
        <div className="space-y-4">
          {/* Filters & Search */}
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Tìm khái niệm AI (vd: Transformer, Overfitting, RAG, LoRA, Gradient, CNN, Agent...)"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-8 pl-9 text-xs font-medium outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-indigo-400 dark:focus:bg-slate-900"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(['ALL', 'Cơ bản', 'Trung cấp', 'Hiện đại'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevelFilter(lvl)}
                    className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                      levelFilter === lvl
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {lvl === 'ALL' ? 'Mọi cấp độ' : lvl}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setOnlyUnmastered((v) => !v)}
                  className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                    onlyUnmastered
                      ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {onlyUnmastered ? 'Chỉ hiện chưa hiểu' : `Tất cả (${filteredConcepts.length})`}
                </button>
              </div>
            </div>

            {/* 7 Layer Filter Pills */}
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pt-0.5 sm:flex-wrap">
              <button
                type="button"
                onClick={() => setLayerFilter('ALL')}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                  layerFilter === 'ALL'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                Tất cả 7 Tầng ({AI_CONCEPTS.length})
              </button>
              {AI_LAYERS.map((layer) => {
                const count = AI_CONCEPTS.filter((c) => c.layer === layer.id).length;
                const tone = LAYER_TONES[layer.tone];
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setLayerFilter(layer.id)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                      layerFilter === layer.id
                        ? tone.active
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {layer.badge}: {layer.title} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compact Practical Callout when filtering to a single Layer */}
          {layerFilter !== 'ALL' && (() => {
            const activeLayer = layerById.get(layerFilter)!;
            const guide = AI_LAYER_PRACTICE[layerFilter];
            const doneLabs = guide.labs.filter((lb) => completedLabIds.has(lb.id)).length;
            return (
              <div className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50/80 via-white to-sky-50/70 p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-emerald-900/60 dark:from-emerald-950/35 dark:via-slate-900 dark:to-sky-950/25">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-black text-white uppercase">
                      <Wrench className="h-3 w-3" />
                      <span>Áp dụng thực tế · {activeLayer.badge}</span>
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {doneLabs}/{guide.labs.length} bài thực hành
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {guide.realWorldSummaryVi}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {guide.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openPracticeForLayer(layerFilter)}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-emerald-700"
                >
                  <Rocket className="h-3.5 w-3.5" />
                  <span>Xem 4 bài thực hành &amp; Code →</span>
                </button>
              </div>
            );
          })()}

          {/* Concept Cards */}
          {filteredConcepts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900">
              Không tìm thấy khái niệm phù hợp với bộ lọc hiện tại.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {filteredConcepts.map((item) => {
                const layer = layerById.get(item.layer)!;
                const tone = LAYER_TONES[layer.tone];
                const isDone = masteredIds.has(item.id);
                const ytUrl =
                  item.videoSeconds !== undefined
                    ? `https://www.youtube.com/watch?v=${REFERENCE_VIDEO_ID}&t=${item.videoSeconds}s`
                    : null;

                return (
                  <article
                    key={item.id}
                    className={`flex flex-col justify-between rounded-2xl border p-5 shadow-xs transition ${
                      isDone
                        ? 'border-emerald-300/80 bg-emerald-50/25 dark:border-emerald-800/70 dark:bg-emerald-950/15'
                        : `bg-white dark:bg-slate-900 ${tone.border}`
                    }`}
                  >
                    <div className="space-y-3">
                      {/* Top Meta Row */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md bg-slate-900 px-1.5 py-0.5 text-[10px] font-black text-white dark:bg-slate-700">
                            #{String(item.order).padStart(2, '0')}
                          </span>
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${tone.badge}`}>
                            {layer.badge} · {layer.title}
                          </span>
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${LEVEL_BADGE[item.level]}`}>
                            {item.level}
                          </span>
                          {ytUrl && item.videoTimestamp && (
                            <a
                              href={ytUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-extrabold text-rose-700 transition hover:bg-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:hover:bg-rose-900"
                              title={`Mở đúng đoạn ${item.videoTimestamp} trên YouTube`}
                            >
                              <Play className="h-2.5 w-2.5 fill-current" />
                              <span>{item.videoTimestamp}</span>
                              <ExternalLink className="h-2.5 w-2.5" />
                            </a>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleMastered(item.id)}
                          className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                            isDone
                              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                              : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                          }`}
                        >
                          {isDone ? '✓ Đã hiểu' : 'Đánh dấu'}
                        </button>
                      </div>

                      {/* Title + Pronunciation */}
                      <div>
                        <div className="flex items-start gap-2">
                          <h3 className="text-base font-black leading-snug text-slate-900 dark:text-white">
                            {item.termEn}
                          </h3>
                          <button
                            type="button"
                            onClick={() => speakText(item.termEn, accent)}
                            aria-label={`Nghe phát âm ${item.termEn}`}
                            className="mt-0.5 shrink-0 rounded-lg bg-indigo-50 p-1.5 text-indigo-600 transition hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900"
                            title="Nghe phát âm tiếng Anh"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className={`mt-0.5 text-xs font-extrabold ${tone.accentText}`}>
                          {item.termVi}
                        </p>
                      </div>

                      {/* Core One-Liner */}
                      <div className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold leading-relaxed text-slate-800 dark:bg-slate-800/70 dark:text-slate-100">
                        ⚡ {item.oneLiner}
                      </div>

                      {/* Detailed Explanation */}
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.explanationVi}
                      </p>

                      {/* Formula / Visual Flow */}
                      {item.formulaOrFlow && (
                        <div className="rounded-xl border border-indigo-200/70 bg-indigo-50/50 px-3 py-2 font-mono text-[11px] font-bold text-indigo-900 dark:border-indigo-900/60 dark:bg-indigo-950/35 dark:text-indigo-200">
                          {item.formulaOrFlow}
                        </div>
                      )}

                      {/* Beginner Analogy */}
                      <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-2.5 text-xs text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
                        <span className="font-black text-amber-700 dark:text-amber-400">
                          <Lightbulb className="mr-1 inline h-3.5 w-3.5" />
                          Ẩn dụ dễ nhớ:{' '}
                        </span>
                        <span className="leading-relaxed">{item.analogyVi}</span>
                      </div>
                    </div>

                    {/* Key Subterms (Clickable TTS) */}
                    {item.keySubterms.length > 0 && (
                      <div className="mt-3.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                        <p className="mb-1.5 text-[10px] font-extrabold tracking-wide text-slate-400 uppercase">
                          Thuật ngữ liên quan (bấm nghe phát âm):
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.keySubterms.map((st) => (
                            <button
                              key={st.en}
                              type="button"
                              onClick={() => speakText(st.en, accent)}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] transition hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/60"
                            >
                              <Volume2 className="h-3 w-3 shrink-0 text-indigo-500" />
                              <span className="font-bold text-slate-900 dark:text-white">
                                {st.en}
                              </span>
                              <span className="text-slate-500 dark:text-slate-400">· {st.vi}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 2: HANDS-ON PRACTICE ACROSS ALL 7 LAYERS ==================== */}
      {subTab === 'practice' && (
        <section className="space-y-5">
          {/* Layer Filter Bar */}
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-black text-slate-900 sm:text-base dark:text-white">
                  🛠️ Cẩm nang Thực hành 7 Tầng AI — Từ Lý thuyết ra Dự án thật
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Mỗi tầng gồm: ứng dụng thực tế tại doanh nghiệp, bộ thư viện Python cần nắm, quy
                  trình 4 bước chuẩn kỹ sư, 4 bài thực hành tăng dần (tích chọn lưu tiến độ) và code
                  chạy thử ngay trên Google Colab.
                </p>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                Hoàn thành: {completedLabIds.size}/{totalLabsCount} labs
              </span>
            </div>

            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pt-1 sm:flex-wrap">
              <button
                type="button"
                onClick={() => setPracticeLayerFilter('ALL')}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                  practiceLayerFilter === 'ALL'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                Tất cả 7 Tầng ({totalLabsCount} labs)
              </button>
              {AI_LAYERS.map((layer) => {
                const guide = AI_LAYER_PRACTICE[layer.id];
                const done = guide.labs.filter((lb) => completedLabIds.has(lb.id)).length;
                const tone = LAYER_TONES[layer.tone];
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setPracticeLayerFilter(layer.id)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                      practiceLayerFilter === layer.id
                        ? tone.active
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {layer.badge}: {layer.title} ({done}/{guide.labs.length})
                  </button>
                );
              })}
            </div>
          </div>

          {/* 7 Layer Practical Handbooks */}
          {AI_LAYERS.filter(
            (l) => practiceLayerFilter === 'ALL' || practiceLayerFilter === l.id
          ).map((layer) => {
            const guide = AI_LAYER_PRACTICE[layer.id];
            const tone = LAYER_TONES[layer.tone];
            const doneLabs = guide.labs.filter((lb) => completedLabIds.has(lb.id)).length;
            const isCopied = copiedCodeLayer === layer.id;

            return (
              <article
                key={layer.id}
                className={`space-y-4 rounded-3xl border bg-white p-5 shadow-xs sm:p-6 dark:bg-slate-900 ${tone.border}`}
              >
                {/* Layer Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-black ${tone.badge}`}>
                        {layer.badge} / 7
                      </span>
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-extrabold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                        {doneLabs}/{guide.labs.length} bài lab xong
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-slate-900 sm:text-xl dark:text-white">
                      {layer.title} — Kiến thức Thực hành &amp; Áp dụng
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                      {guide.realWorldSummaryVi}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setLayerFilter(layer.id);
                        setSubTab('explore');
                      }}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      Xem lại lý thuyết {layer.badge}
                    </button>
                    {guide.relatedAppHub === 'python' && onOpenPythonHub && (
                      <button
                        type="button"
                        onClick={onOpenPythonHub}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-extrabold text-white transition hover:bg-indigo-700"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Luyện gõ Code Python/NumPy</span>
                      </button>
                    )}
                    {guide.relatedAppHub === 'pandas' && onOpenPandasHub && (
                      <button
                        type="button"
                        onClick={onOpenPandasHub}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-extrabold text-white transition hover:bg-emerald-700"
                      >
                        <Table2 className="h-3.5 w-3.5" />
                        <span>Mở Khóa Học Pandas</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Row 1: Real-World Use Cases + Tech Stack + 4-Step Engineer Workflow */}
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                  <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 lg:col-span-6 dark:border-slate-800 dark:bg-slate-800/40">
                    <div>
                      <h4 className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        1. Ứng dụng thực tế ngoài đời &amp; doanh nghiệp
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                        {guide.realWorldExamples.map((ex, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-slate-200/70 pt-3 dark:border-slate-700/70">
                      <h4 className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        Bộ công cụ &amp; Thư viện cần nắm
                      </h4>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {guide.techStack.map((tool) => (
                          <span
                            key={tool}
                            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${tone.badge}`}
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-indigo-200/70 bg-indigo-50/40 p-4 lg:col-span-6 dark:border-indigo-900/60 dark:bg-indigo-950/25">
                    <h4 className="text-[11px] font-extrabold tracking-wider text-indigo-700 uppercase dark:text-indigo-300">
                      2. Quy trình áp dụng chuẩn kỹ sư (Workflow)
                    </h4>
                    <ol className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                      {guide.workflowStepsVi.map((step, i) => (
                        <li
                          key={i}
                          className="rounded-xl border border-indigo-100 bg-white/90 px-3 py-2 dark:border-indigo-900/50 dark:bg-slate-900/80"
                        >
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Row 2: 4 Progressive Hands-On Labs (Interactive Checklist) */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black tracking-wide text-slate-800 uppercase dark:text-slate-200">
                      3. Lộ trình 4 Bài Thực hành để hiểu sâu &amp; thành thạo ({doneLabs}/
                      {guide.labs.length})
                    </h4>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Bấm vào ô vuông để đánh dấu đã tự tay chạy xong
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {guide.labs.map((lab) => {
                      const done = completedLabIds.has(lab.id);
                      const levelCls =
                        lab.level === 'Khởi động (15–30p)'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                          : lab.level === 'Thực chiến (1–2h)'
                            ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-300'
                            : 'bg-violet-100 text-violet-800 dark:bg-violet-950/80 dark:text-violet-300';
                      return (
                        <div
                          key={lab.id}
                          className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                            done
                              ? 'border-emerald-300 bg-emerald-50/40 dark:border-emerald-800 dark:bg-emerald-950/20'
                              : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/50'
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span
                                  className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold ${levelCls}`}
                                >
                                  {lab.level}
                                </span>
                                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                  {lab.datasetOrTool}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleLabDone(lab.id)}
                                aria-label={done ? 'Bỏ đánh dấu hoàn thành' : 'Đánh dấu đã làm xong'}
                                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition ${
                                  done
                                    ? 'border-emerald-600 bg-emerald-600 text-white'
                                    : 'border-slate-300 bg-white text-transparent hover:border-emerald-500 dark:border-slate-600 dark:bg-slate-800'
                                }`}
                              >
                                <Check className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <h5
                              className={`text-sm font-black ${
                                done
                                  ? 'text-emerald-900 line-through decoration-emerald-500/60 dark:text-emerald-200'
                                  : 'text-slate-900 dark:text-white'
                              }`}
                            >
                              {lab.title}
                            </h5>

                            <ul className="space-y-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                              {lab.stepsVi.map((s, idxStep) => (
                                <li key={idxStep} className="flex items-start gap-1.5">
                                  <span className="font-bold text-indigo-500">•</span>
                                  <span>{s}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-[11.5px] leading-snug text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                            <strong className="text-emerald-700 dark:text-emerald-400">
                              🎯 Kết quả đạt được:
                            </strong>{' '}
                            {lab.expectedOutcomeVi}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Row 3: Starter Python Code + Deep Mastery Tips & Graduation Check */}
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                  <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 lg:col-span-7">
                    <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-3.5 py-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-400">
                        <Code2 className="h-3.5 w-3.5" />
                        <span>{guide.starterCodeTitle}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyStarterCode(layer.id, guide.starterCode)}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-slate-200 transition hover:bg-slate-700"
                      >
                        {isCopied ? (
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
                    <pre className="overflow-x-auto p-3.5 font-mono text-[11.5px] leading-relaxed text-emerald-100 sm:text-xs">
                      <code>{guide.starterCode}</code>
                    </pre>
                  </div>

                  <div className="flex flex-col justify-between gap-3 lg:col-span-5">
                    <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
                      <h4 className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-amber-800 uppercase dark:text-amber-300">
                        <Lightbulb className="h-3.5 w-3.5" />
                        <span>Cách trau dồi để hiểu sâu (Không học vẹt)</span>
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-amber-950 dark:text-amber-100/90">
                        {guide.deepMasteryTipsVi.map((tip, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="font-black text-amber-600 dark:text-amber-400">→</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                      <h4 className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
                        <Award className="h-3.5 w-3.5" />
                        <span>Tiêu chí tốt nghiệp {layer.badge}</span>
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed font-semibold text-emerald-950 dark:text-emerald-100">
                        {guide.graduationCheckVi}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* ==================== TAB 3: 7-LAYER LEARNING ROADMAP ==================== */}
      {subTab === 'roadmap' && (
        <section className="space-y-4">
          {AI_LAYERS.map((layer, idx) => {
            const list = AI_CONCEPTS.filter((c) => c.layer === layer.id);
            const doneCount = list.filter((c) => masteredIds.has(c.id)).length;
            const tone = LAYER_TONES[layer.tone];
            return (
              <div
                key={layer.id}
                className={`rounded-2xl border bg-white p-5 shadow-xs dark:bg-slate-900 ${tone.border}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-black ${tone.badge}`}>
                        {layer.badge} / 7
                      </span>
                      <h2 className="text-base font-black text-slate-900 dark:text-white">
                        {layer.title}
                      </h2>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {layer.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      {doneCount}/{list.length} đã hiểu
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setLayerFilter(layer.id);
                        setSubTab('explore');
                      }}
                      className="rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                    >
                      Học tầng này →
                    </button>
                  </div>
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((c) => {
                    const done = masteredIds.has(c.id);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setLayerFilter(layer.id);
                          setSearch(c.termEn.split(' ')[0]);
                          setSubTab('explore');
                        }}
                        className={`flex items-start gap-2.5 rounded-xl border p-3 text-left text-xs transition ${
                          done
                            ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/60 dark:bg-emerald-950/20'
                            : 'border-slate-200/80 bg-slate-50/60 hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/40'
                        }`}
                      >
                        <span className="mt-0.5 shrink-0 font-mono text-[10px] font-black text-slate-400">
                          {String(c.order).padStart(2, '0')}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-extrabold text-slate-900 dark:text-white">
                            {c.termEn}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                            {c.termVi}
                            {c.videoTimestamp ? ` · ⏱ ${c.videoTimestamp}` : ''}
                          </p>
                        </div>
                        {done && (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Embedded Practical Summary inside each Roadmap Layer */}
                {(() => {
                  const guide = AI_LAYER_PRACTICE[layer.id];
                  const doneLabs = guide.labs.filter((lb) => completedLabIds.has(lb.id)).length;
                  return (
                    <div className="mt-3.5 flex flex-col gap-3 rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-emerald-900/60 dark:bg-emerald-950/25">
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-800 uppercase dark:text-emerald-300">
                            <Wrench className="h-3 w-3" />
                            <span>Thực hành &amp; Dự án {layer.badge}</span>
                          </span>
                          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700 dark:bg-emerald-900/70 dark:text-emerald-300">
                            {doneLabs}/{guide.labs.length} labs
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          {guide.graduationCheckVi}
                        </p>
                        <div className="flex flex-wrap gap-1 pt-0.5">
                          {guide.techStack.slice(0, 5).map((tool) => (
                            <span
                              key={tool}
                              className="rounded bg-white px-1.5 py-0.5 text-[10px] font-bold text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => openPracticeForLayer(layer.id)}
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-emerald-700"
                      >
                        <Rocket className="h-3.5 w-3.5" />
                        <span>Mở 4 Labs &amp; Code →</span>
                      </button>
                    </div>
                  );
                })()}

                {idx < AI_LAYERS.length - 1 && (
                  <p className="mt-3 text-center text-[11px] font-bold text-slate-400">
                    ↓ Nền tảng cho {AI_LAYERS[idx + 1].badge}: {AI_LAYERS[idx + 1].title}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* ==================== TAB 3: FLASHCARD 3D ==================== */}
      {subTab === 'flashcard' && activeFlashcard && (
        <section className="mx-auto max-w-2xl space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>
              Thẻ {(fcIdx % flashcardDeck.length) + 1} / {flashcardDeck.length} (Ưu tiên khái niệm
              chưa hiểu)
            </span>
            <span className="text-indigo-600 dark:text-indigo-400">
              {layerById.get(activeFlashcard.layer)?.badge} ·{' '}
              {layerById.get(activeFlashcard.layer)?.title}
            </span>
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
            className="flex min-h-[300px] cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-indigo-200/80 bg-white p-6 text-center shadow-sm transition hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-indigo-500"
          >
            {!fcFlipped ? (
              <div className="space-y-3">
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-[11px] font-extrabold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  Mặt trước · Chạm để lật xem giải thích &amp; ẩn dụ
                </span>
                <h3 className="text-2xl font-black text-slate-900 sm:text-3xl dark:text-white">
                  {activeFlashcard.termEn}
                </h3>
                <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                  {activeFlashcard.termVi}
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakText(activeFlashcard.termEn, accent);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3.5 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900"
                >
                  <Volume2 className="h-4 w-4" /> Nghe phát âm
                </button>
              </div>
            ) : (
              <div className="w-full space-y-3 text-left">
                <p className="text-sm font-black text-indigo-700 dark:text-indigo-300">
                  ⚡ {activeFlashcard.oneLiner}
                </p>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  {activeFlashcard.explanationVi}
                </p>
                <div className="rounded-xl bg-amber-50/80 p-3 text-xs text-amber-950 dark:bg-amber-950/35 dark:text-amber-200">
                  <strong>💡 Ẩn dụ:</strong> {activeFlashcard.analogyVi}
                </div>
                {activeFlashcard.formulaOrFlow && (
                  <div className="rounded-xl bg-slate-100 px-3 py-2 font-mono text-[11px] font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                    {activeFlashcard.formulaOrFlow}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setFcFlipped(false);
                setFcIdx((i) => (i - 1 + flashcardDeck.length) % flashcardDeck.length);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <ChevronLeft className="h-4 w-4" /> Thẻ trước
            </button>

            <button
              type="button"
              onClick={() => toggleMastered(activeFlashcard.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
                masteredIds.has(activeFlashcard.id)
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-950'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {masteredIds.has(activeFlashcard.id) ? 'Đã nắm vững' : 'Đánh dấu Đã hiểu'}
            </button>

            <button
              type="button"
              onClick={() => {
                setFcFlipped(false);
                setFcIdx((i) => (i + 1) % flashcardDeck.length);
              }}
              className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700"
            >
              Thẻ tiếp <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {/* ==================== TAB 4: QUIZ ==================== */}
      {subTab === 'quiz' && quizQ && (
        <section className="mx-auto max-w-2xl space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              {(
                [
                  { id: 'desc-to-term', label: 'Đọc mô tả → Chọn Khái niệm' },
                  { id: 'term-to-desc', label: 'Nhìn Khái niệm → Chọn Giải thích' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setQuizMode(m.id);
                    refreshQuiz();
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                    quizMode === m.id
                      ? 'bg-indigo-600 text-white'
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

          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <p className="text-[11px] font-bold tracking-wide text-slate-400 uppercase">
              {quizMode === 'desc-to-term'
                ? 'Khái niệm AI nào ứng với mô tả & ẩn dụ sau?'
                : 'Mô tả nào giải thích đúng khái niệm AI sau?'}
            </p>
            {quizMode === 'desc-to-term' ? (
              <div className="mt-2 space-y-2">
                <p className="text-sm font-extrabold leading-relaxed text-slate-900 dark:text-white">
                  {quizQ.target.oneLiner}
                </p>
                <p className="text-xs italic text-amber-800 dark:text-amber-300">
                  💡 Ẩn dụ: {quizQ.target.analogyVi}
                </p>
              </div>
            ) : (
              <div className="mt-2 flex items-center gap-2">
                <p className="text-xl font-black text-slate-900 dark:text-white">
                  {quizQ.target.termEn}
                </p>
                <button
                  type="button"
                  onClick={() => speakText(quizQ.target.termEn, accent)}
                  className="rounded-lg bg-indigo-100 p-1.5 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {quizQ.options.map((opt) => {
              const isChosen = quizChosenId === opt.id;
              const isRight = opt.id === quizQ.target.id;
              let cls =
                'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/50';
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
                    const ok = opt.id === quizQ.target.id;
                    setQuizStats((s) => ({
                      correct: s.correct + (ok ? 1 : 0),
                      total: s.total + 1,
                    }));
                    speakText(quizQ.target.termEn, accent);
                  }}
                  className={`rounded-2xl border-2 p-3.5 text-left transition ${cls}`}
                >
                  {quizMode === 'desc-to-term' ? (
                    <div>
                      <p className="text-sm font-black">{opt.termEn}</p>
                      <p className="mt-0.5 text-xs opacity-80">{opt.termVi}</p>
                    </div>
                  ) : (
                    <p className="text-xs font-bold leading-relaxed sm:text-sm">{opt.oneLiner}</p>
                  )}
                </button>
              );
            })}
          </div>

          {quizChosenId && (
            <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/60">
              <p className="font-black text-slate-900 dark:text-white">
                {quizQ.target.termEn} — {quizQ.target.termVi}
              </p>
              <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                {quizQ.target.explanationVi}
              </p>
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => refreshQuiz()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-indigo-700"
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
