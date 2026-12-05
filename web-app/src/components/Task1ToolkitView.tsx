import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Eye,
  EyeOff,
  FileText,
  GitBranch,
  HelpCircle,
  Keyboard,
  Layers,
  Lightbulb,
  Map as MapIcon,
  PenTool,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { Accent } from '../types';
import {
  TASK1_CATEGORY_GUIDES,
  TASK1_FILL_QUESTIONS,
  TASK1_MCQ_QUESTIONS,
  TASK1_REWRITE_QUESTIONS,
  type Task1CategoryId,
} from '../data/task1ToolkitData';
import { speakText, stopSpeaking } from '../utils/speech';
import { getUrlParam, syncUrlParams } from '../utils/urlParams';
import { EssayTypingPractice, type EssayPracticeSentence } from './EssayTypingPractice';

interface Task1ToolkitViewProps {
  accent: Accent;
}

type ToolkitSubTab = 'vocab' | 'templates' | 'grammar' | 'practice';
type PracticeMode = 'mcq' | 'fill' | 'rewrite' | 'flashcard';

const MASTERED_STORAGE_KEY = 'vocabStudio:task1ToolkitMastered:v1';

const CATEGORY_ICONS: Record<Task1CategoryId, typeof BarChart3> = {
  chart: BarChart3,
  mixed: Layers,
  map: MapIcon,
  process: GitBranch,
};

const COLOR_MAP = {
  emerald: {
    pillActive: 'bg-emerald-600 text-white shadow-xs',
    pillSoft:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900',
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
    border: 'border-emerald-200 dark:border-emerald-900/70',
    ring: 'ring-emerald-500/20',
  },
  indigo: {
    pillActive: 'bg-indigo-600 text-white shadow-xs',
    pillSoft:
      'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-900',
    badge: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300',
    border: 'border-indigo-200 dark:border-indigo-900/70',
    ring: 'ring-indigo-500/20',
  },
  amber: {
    pillActive: 'bg-amber-600 text-white shadow-xs',
    pillSoft:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900',
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    border: 'border-amber-200 dark:border-amber-900/70',
    ring: 'ring-amber-500/20',
  },
  rose: {
    pillActive: 'bg-rose-600 text-white shadow-xs',
    pillSoft:
      'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900',
    badge: 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300',
    border: 'border-rose-200 dark:border-rose-900/70',
    ring: 'ring-rose-500/20',
  },
} as const;

const PART_BADGE: Record<string, string> = {
  Introduction: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  Overview: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  'Body 1': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  'Body 2': 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300',
  'So sánh & Nối ý': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300',
};

function renderFormulaSlots(text: string) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return parts.map((chunk, i) => {
    if (chunk.startsWith('[') && chunk.endsWith(']')) {
      return (
        <span
          key={i}
          className="mx-0.5 inline rounded-md bg-amber-100 px-1.5 py-0.5 font-bold text-amber-900 box-decoration-clone dark:bg-amber-950/80 dark:text-amber-200"
        >
          {chunk}
        </span>
      );
    }
    return <span key={i}>{chunk}</span>;
  });
}

function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:'"’]/g, '')
    .replace(/\s+/g, ' ');
}

function checkKeywordMatch(userText: string, pattern: string): boolean {
  const norm = normalizeAnswer(userText);
  if (!norm) return false;
  return pattern.split('|').some((alt) => norm.includes(normalizeAnswer(alt)));
}

function loadMasteredSet(): Set<string> {
  try {
    const raw = localStorage.getItem(MASTERED_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

export function Task1ToolkitView({ accent }: Task1ToolkitViewProps) {
  const [categoryId, setCategoryId] = useState<Task1CategoryId>(() => {
    const c = getUrlParam('cat');
    return c === 'mixed' || c === 'map' || c === 'process' ? c : 'chart';
  });
  const [subTab, setSubTab] = useState<ToolkitSubTab>(() => {
    const s = getUrlParam('sub');
    return s === 'templates' || s === 'grammar' || s === 'practice' ? s : 'vocab';
  });
  const [practiceMode, setPracticeMode] = useState<PracticeMode>(() => {
    const pm = getUrlParam('pm');
    return pm === 'fill' || pm === 'rewrite' || pm === 'flashcard' ? pm : 'mcq';
  });
  const [practiceScope, setPracticeScope] = useState<'current' | 'all'>('current');

  // Mastery state persisted in localStorage
  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => loadMasteredSet());

  // Vocab & Template filters
  const [vocabSearch, setVocabSearch] = useState('');
  const [vocabMasterFilter, setVocabMasterFilter] = useState<'all' | 'unmastered' | 'mastered'>('all');
  const [templatePartFilter, setTemplatePartFilter] = useState<string>('ALL');
  const [templateTypingMode, setTemplateTypingMode] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // MCQ state
  const [mcqIdx, setMcqIdx] = useState(0);
  const [mcqSelected, setMcqSelected] = useState<number | null>(null);
  const [mcqScore, setMcqScore] = useState({ correct: 0, total: 0, streak: 0 });
  const [mcqSeed, setMcqSeed] = useState(0);

  // Fill-in state
  const [fillIdx, setFillIdx] = useState(0);
  const [fillInput, setFillInput] = useState('');
  const [fillResult, setFillResult] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [fillShowHint, setFillShowHint] = useState(false);
  const [fillScore, setFillScore] = useState({ correct: 0, total: 0 });

  // Rewrite state
  const [rewriteIdx, setRewriteIdx] = useState(0);
  const [rewriteInput, setRewriteInput] = useState('');
  const [rewriteChecked, setRewriteChecked] = useState(false);

  // Flashcard state
  const [fcIdx, setFcIdx] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const [fcOnlyUnmastered, setFcOnlyUnmastered] = useState(false);

  const activeGuide = useMemo(
    () => TASK1_CATEGORY_GUIDES.find((g) => g.id === categoryId) || TASK1_CATEGORY_GUIDES[0],
    [categoryId]
  );
  const theme = COLOR_MAP[activeGuide.accentColor];

  useEffect(() => {
    syncUrlParams({
      section: 'toolkit',
      cat: categoryId,
      sub: subTab,
      pm: subTab === 'practice' ? practiceMode : null,
    });
  }, [categoryId, subTab, practiceMode]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  // Reset sub-filters & exercise indices when switching category or scope
  useEffect(() => {
    setTemplatePartFilter('ALL');
    setTemplateTypingMode(false);
    setMcqIdx(0);
    setMcqSelected(null);
    setFillIdx(0);
    setFillInput('');
    setFillResult('idle');
    setFillShowHint(false);
    setRewriteIdx(0);
    setRewriteInput('');
    setRewriteChecked(false);
    setFcIdx(0);
    setFcFlipped(false);
  }, [categoryId, practiceScope]);

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem(MASTERED_STORAGE_KEY, JSON.stringify(Array.from(next)));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  };

  const handleSpeak = (key: string, text: string) => {
    if (speakingId === key) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    const clean = text.replace(/[[\]]/g, '');
    setSpeakingId(key);
    speakText(clean, accent, 0.96, {
      onEnd: () => setSpeakingId(null),
      onError: () => setSpeakingId(null),
    });
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  // Mastery counts per category
  const categoryStats = useMemo(() => {
    const map = new Map<Task1CategoryId, { total: number; mastered: number }>();
    for (const guide of TASK1_CATEGORY_GUIDES) {
      const ids = [
        ...guide.vocabGroups.flatMap((g) => g.items.map((it) => it.id)),
        ...guide.templates.map((t) => t.id),
      ];
      map.set(guide.id, {
        total: ids.length,
        mastered: ids.filter((id) => masteredIds.has(id)).length,
      });
    }
    return map;
  }, [masteredIds]);

  // Filtered vocab groups
  const filteredVocabGroups = useMemo(() => {
    const q = vocabSearch.trim().toLowerCase();
    return activeGuide.vocabGroups
      .map((grp) => ({
        ...grp,
        items: grp.items.filter((item) => {
          const isMastered = masteredIds.has(item.id);
          if (vocabMasterFilter === 'mastered' && !isMastered) return false;
          if (vocabMasterFilter === 'unmastered' && isMastered) return false;
          if (!q) return true;
          return (
            item.term.toLowerCase().includes(q) ||
            item.vi.toLowerCase().includes(q) ||
            item.example.toLowerCase().includes(q) ||
            (item.note || '').toLowerCase().includes(q)
          );
        }),
      }))
      .filter((g) => g.items.length > 0);
  }, [activeGuide, vocabSearch, vocabMasterFilter, masteredIds]);

  // Filtered templates
  const templateParts = useMemo(() => {
    const set = new Set(activeGuide.templates.map((t) => t.part));
    return Array.from(set);
  }, [activeGuide]);

  const filteredTemplates = useMemo(() => {
    if (templatePartFilter === 'ALL') return activeGuide.templates;
    return activeGuide.templates.filter((t) => t.part === templatePartFilter);
  }, [activeGuide, templatePartFilter]);

  const templateTypingSentences = useMemo<EssayPracticeSentence[]>(() => {
    return filteredTemplates.map((t) => ({
      id: `tpl-type-${t.id}`,
      part: `${activeGuide.shortName} · ${t.part} (${t.label})`,
      text: t.sample,
      meaning: t.vi,
    }));
  }, [filteredTemplates, activeGuide.shortName]);

  // Practice datasets filtered by scope
  const mcqPool = useMemo(() => {
    const base =
      practiceScope === 'all'
        ? TASK1_MCQ_QUESTIONS
        : TASK1_MCQ_QUESTIONS.filter((q) => q.category === categoryId);
    if (mcqSeed === 0) return base;
    const copy = [...base];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 7 + mcqSeed * 13) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [practiceScope, categoryId, mcqSeed]);

  const fillPool = useMemo(() => {
    return practiceScope === 'all'
      ? TASK1_FILL_QUESTIONS
      : TASK1_FILL_QUESTIONS.filter((q) => q.category === categoryId);
  }, [practiceScope, categoryId]);

  const rewritePool = useMemo(() => {
    return practiceScope === 'all'
      ? TASK1_REWRITE_QUESTIONS
      : TASK1_REWRITE_QUESTIONS.filter((q) => q.category === categoryId);
  }, [practiceScope, categoryId]);

  const flashcardPool = useMemo(() => {
    const guides = practiceScope === 'all' ? TASK1_CATEGORY_GUIDES : [activeGuide];
    const cards: Array<{
      id: string;
      categoryName: string;
      kind: 'Từ vựng' | 'Mẫu câu';
      group: string;
      frontVi: string;
      backEn: string;
      example: string;
      note?: string;
    }> = [];
    for (const g of guides) {
      for (const vg of g.vocabGroups) {
        for (const it of vg.items) {
          cards.push({
            id: it.id,
            categoryName: g.shortName,
            kind: 'Từ vựng',
            group: `${vg.title} · ${it.pos}`,
            frontVi: it.vi,
            backEn: it.term,
            example: it.example,
            note: it.note,
          });
        }
      }
      for (const tpl of g.templates) {
        cards.push({
          id: tpl.id,
          categoryName: g.shortName,
          kind: 'Mẫu câu',
          group: `${tpl.part} · ${tpl.label}`,
          frontVi: tpl.vi,
          backEn: tpl.formula,
          example: tpl.sample,
          note: tpl.tip,
        });
      }
    }
    return fcOnlyUnmastered ? cards.filter((c) => !masteredIds.has(c.id)) : cards;
  }, [practiceScope, activeGuide, fcOnlyUnmastered, masteredIds]);

  const currentMcq = mcqPool[mcqIdx % Math.max(1, mcqPool.length)];
  const currentFill = fillPool[fillIdx % Math.max(1, fillPool.length)];
  const currentRewrite = rewritePool[rewriteIdx % Math.max(1, rewritePool.length)];
  const currentCard = flashcardPool[fcIdx % Math.max(1, flashcardPool.length)];

  const handleSelectMcq = (optIdx: number) => {
    if (mcqSelected !== null || !currentMcq) return;
    setMcqSelected(optIdx);
    const isCorrect = optIdx === currentMcq.correctIndex;
    setMcqScore((s) => ({
      correct: s.correct + (isCorrect ? 1 : 0),
      total: s.total + 1,
      streak: isCorrect ? s.streak + 1 : 0,
    }));
  };

  const handleNextMcq = () => {
    setMcqSelected(null);
    setMcqIdx((i) => (i + 1) % Math.max(1, mcqPool.length));
  };

  const handleCheckFill = () => {
    if (!currentFill || !fillInput.trim()) return;
    const norm = normalizeAnswer(fillInput);
    const ok = currentFill.acceptedAnswers.some((ans) => normalizeAnswer(ans) === norm);
    setFillResult(ok ? 'correct' : 'wrong');
    setFillScore((s) => ({
      correct: s.correct + (ok ? 1 : 0),
      total: s.total + 1,
    }));
  };

  const handleNextFill = () => {
    setFillIdx((i) => (i + 1) % Math.max(1, fillPool.length));
    setFillInput('');
    setFillResult('idle');
    setFillShowHint(false);
  };

  const handleNextRewrite = () => {
    setRewriteIdx((i) => (i + 1) % Math.max(1, rewritePool.length));
    setRewriteInput('');
    setRewriteChecked(false);
  };

  const totalVocabInGuide = activeGuide.vocabGroups.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <div className="space-y-4">
      {/* 4 Task Type Cards Selector */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {TASK1_CATEGORY_GUIDES.map((guide) => {
          const Icon = CATEGORY_ICONS[guide.id];
          const isActive = guide.id === categoryId;
          const st = categoryStats.get(guide.id) || { total: 0, mastered: 0 };
          const pct = st.total > 0 ? Math.round((st.mastered / st.total) * 100) : 0;
          const c = COLOR_MAP[guide.accentColor];
          return (
            <button
              key={guide.id}
              type="button"
              onClick={() => setCategoryId(guide.id)}
              className={`group flex flex-col justify-between rounded-2xl border p-3 text-left transition ${
                isActive
                  ? `${c.border} bg-white shadow-sm ring-2 ${c.ring} dark:bg-slate-900`
                  : 'border-slate-200 bg-white/80 hover:border-slate-300 hover:bg-white dark:hover:bg-slate-800 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                    isActive ? c.pillActive : c.badge
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {st.mastered}/{st.total} ({pct}%)
                </span>
              </div>
              <div className="mt-2">
                <p className="text-xs font-extrabold text-slate-900 sm:text-sm dark:text-white">
                  {guide.shortName}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                  {guide.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Sub-navigation bar inside active Category */}
      <div className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xs sm:p-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                {activeGuide.name}
              </h3>
              <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${theme.badge}`}>
                {totalVocabInGuide} cụm từ · {activeGuide.templates.length} mẫu câu
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {activeGuide.blueprint.summary}
            </p>
          </div>

          <div className="no-scrollbar flex items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 sm:shrink-0 dark:bg-slate-800">
            {(
              [
                { id: 'vocab', label: 'Từ vựng', icon: BookOpen },
                { id: 'templates', label: 'Mẫu câu', icon: FileText },
                { id: 'grammar', label: 'Cấu trúc & Bẫy', icon: Lightbulb },
                { id: 'practice', label: 'Bài tập', icon: PenTool },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = subTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                    active
                      ? theme.pillActive
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SUB-TAB 1: VOCABULARY BANK                                            */}
      {/* ===================================================================== */}
      {subTab === 'vocab' && (
        <div className="space-y-4">
          {/* Search & Mastery Filter */}
          <div className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={vocabSearch}
                onChange={(e) => setVocabSearch(e.target.value)}
                placeholder={`Tìm từ vựng, nghĩa Việt trong ${activeGuide.shortName}...`}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-base outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 sm:text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'unmastered', label: 'Chưa thuộc' },
                  { id: 'mastered', label: 'Đã thuộc ✓' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setVocabMasterFilter(f.id)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                    vocabMasterFilter === f.id
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredVocabGroups.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
              Không có từ vựng nào khớp với bộ lọc hiện tại.
            </div>
          ) : (
            filteredVocabGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-3 border-b border-slate-100 pb-2.5 dark:border-slate-800">
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {group.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{group.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {group.items.map((item) => {
                    const isMastered = masteredIds.has(item.id);
                    const termAudioKey = `v-term-${item.id}`;
                    const exAudioKey = `v-ex-${item.id}`;
                    return (
                      <div
                        key={item.id}
                        className={`flex flex-col justify-between rounded-xl border p-3.5 transition ${
                          isMastered
                            ? 'border-emerald-200 bg-emerald-50/35 dark:border-emerald-900/60 dark:bg-emerald-950/15'
                            : 'border-slate-200/80 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-800/40'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="rounded bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                                  {item.pos}
                                </span>
                                <span
                                  className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold ${
                                    item.band === 'B8.0+'
                                      ? 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300'
                                      : 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300'
                                  }`}
                                >
                                  {item.band}
                                </span>
                              </div>
                              <p className="mt-1.5 text-sm font-extrabold text-slate-900 dark:text-white">
                                {item.term}
                              </p>
                              <p className="mt-0.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                                {item.vi}
                              </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleSpeak(termAudioKey, item.term)}
                                title="Nghe phát âm cụm từ"
                                className={`rounded-lg p-1.5 transition ${
                                  speakingId === termAudioKey
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-white text-slate-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-600 dark:bg-slate-900 dark:text-slate-300'
                                }`}
                              >
                                <Volume2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleMastered(item.id)}
                                title={isMastered ? 'Bỏ đánh dấu đã thuộc' : 'Đánh dấu đã thuộc'}
                                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-bold transition ${
                                  isMastered
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-white text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 dark:bg-slate-900 dark:text-slate-400'
                                }`}
                              >
                                <Check className="h-3 w-3" />
                                <span className="hidden sm:inline">
                                  {isMastered ? 'Đã thuộc' : 'Thuộc'}
                                </span>
                              </button>
                            </div>
                          </div>

                          <div className="mt-2.5 flex items-start gap-2 rounded-lg bg-white p-2.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-900/90 dark:text-slate-200">
                            <button
                              type="button"
                              onClick={() => handleSpeak(exAudioKey, item.example)}
                              title="Nghe câu ví dụ"
                              className={`mt-0.5 shrink-0 rounded p-1 transition ${
                                speakingId === exAudioKey
                                  ? 'bg-indigo-600 text-white'
                                  : 'text-slate-400 hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800'
                              }`}
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                            <p className="flex-1">{item.example}</p>
                          </div>
                        </div>

                        {item.note && (
                          <p className="mt-2 flex items-start gap-1.5 text-[11px] text-amber-700 dark:text-amber-300">
                            <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                            <span>{item.note}</span>
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* SUB-TAB 2: SENTENCE TEMPLATES + TYPING DRILL                          */}
      {/* ===================================================================== */}
      {subTab === 'templates' && (
        <div className="space-y-4">
          <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
              <button
                type="button"
                onClick={() => setTemplatePartFilter('ALL')}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold transition ${
                  templatePartFilter === 'ALL'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                Tất cả ({activeGuide.templates.length})
              </button>
              {templateParts.map((part) => (
                <button
                  key={part}
                  type="button"
                  onClick={() => setTemplatePartFilter(part)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                    templatePartFilter === part
                      ? theme.pillActive
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {part}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setTemplateTypingMode((v) => !v)}
              className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                templateTypingMode
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300'
              }`}
            >
              <Keyboard className="h-3.5 w-3.5" />
              {templateTypingMode ? 'Quay lại danh sách mẫu' : 'Luyện gõ thuộc mẫu câu'}
            </button>
          </div>

          {templateTypingMode ? (
            <EssayTypingPractice
              title={`Luyện gõ thuộc mẫu câu ${activeGuide.name}`}
              subtitle="Gõ chính xác câu ví dụ chuẩn của từng khuôn mẫu để tạo phản xạ viết tự động trong phòng thi."
              sentences={templateTypingSentences}
              accent={accent}
            />
          ) : (
            <div className="space-y-3">
              {filteredTemplates.map((tpl) => {
                const isMastered = masteredIds.has(tpl.id);
                const audioKey = `tpl-${tpl.id}`;
                return (
                  <div
                    key={tpl.id}
                    className={`rounded-2xl border bg-white p-4 shadow-xs transition dark:bg-slate-900 ${
                      isMastered
                        ? 'border-emerald-300 dark:border-emerald-900'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-lg px-2 py-0.5 text-[11px] font-extrabold ${
                            PART_BADGE[tpl.part] || 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {tpl.part}
                        </span>
                        <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                          {tpl.label}
                        </span>
                        <span className="rounded bg-violet-100 px-1.5 py-0.5 text-[10px] font-bold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                          {tpl.band}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleSpeak(audioKey, tpl.sample)}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                            speakingId === audioKey
                              ? 'bg-indigo-600 text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-700 dark:hover:text-indigo-300 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                        >
                          <Volume2 className="h-3.5 w-3.5" /> Nghe mẫu
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopy(tpl.id, tpl.formula)}
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {copiedId === tpl.id ? (
                            <>
                              <ClipboardCheck className="h-3.5 w-3.5 text-emerald-600" /> Đã copy
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" /> Copy khung
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleMastered(tpl.id)}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                            isMastered
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" /> {isMastered ? 'Đã thuộc' : 'Thuộc'}
                        </button>
                      </div>
                    </div>

                    {/* Template Formula */}
                    <div className="mt-3 rounded-xl border border-amber-200/70 bg-amber-50/40 p-3 text-sm leading-relaxed font-semibold text-slate-900 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-slate-100">
                      {renderFormulaSlots(tpl.formula)}
                    </div>

                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                      <strong className="text-slate-700 dark:text-slate-300">Nghĩa:</strong> {tpl.vi}
                    </p>

                    {/* Filled-in Model Sample */}
                    <div className="mt-2.5 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-800 dark:bg-slate-800/70 dark:text-slate-100">
                      <span className="mr-1.5 inline-block rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        VÍ DỤ CHUẨN
                      </span>
                      {tpl.sample}
                    </div>

                    {tpl.tip && (
                      <p className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
                        <Sparkles className="h-3.5 w-3.5 shrink-0" /> {tpl.tip}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* SUB-TAB 3: BLUEPRINT, GRAMMAR & COMMON TRAPS                          */}
      {/* ===================================================================== */}
      {subTab === 'grammar' && (
        <div className="space-y-4">
          {/* 4-Paragraph Blueprint */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Bố cục 4 đoạn chuẩn & Chiến thuật viết ({activeGuide.shortName})
              </h4>
              <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  Mục tiêu: {activeGuide.blueprint.wordTarget}
                </span>
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {activeGuide.blueprint.timeBudget}
                </span>
              </div>
            </div>

            <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/60 p-3 text-xs text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-200">
              <strong>Quy tắc chia thì:</strong> {activeGuide.blueprint.tenseRule}
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {activeGuide.blueprint.paragraphs.map((p) => (
                <div
                  key={p.part}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold ${
                        PART_BADGE[p.part]
                      }`}
                    >
                      {p.part}
                    </span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {p.goal}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {p.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Common Pitfalls */}
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50/60 p-3.5 dark:border-rose-900/60 dark:bg-rose-950/25">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-rose-800 dark:text-rose-300">
                <AlertTriangle className="h-4 w-4" />
                <span>4 lỗi chí mạng hay mất điểm nhất ở dạng {activeGuide.shortName}:</span>
              </div>
              <ul className="mt-2 space-y-1.5 text-xs text-rose-900 dark:text-rose-200">
                {activeGuide.blueprint.pitfalls.map((pit, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-0.5 font-extrabold text-rose-500">✕</span>
                    <span>{pit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Grammar & Cheat-sheet Cards */}
          {activeGuide.grammarRules.map((rule) => (
            <div
              key={rule.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {rule.title}
                </h4>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${theme.badge}`}>
                  {rule.badge}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{rule.summary}</p>

              <div className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200/80 dark:divide-slate-800 dark:border-slate-800">
                {rule.rows.map((row, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 gap-1.5 bg-slate-50/40 p-3 sm:grid-cols-12 sm:items-center dark:bg-slate-800/30"
                  >
                    <div className="text-xs font-extrabold text-indigo-700 sm:col-span-5 dark:text-indigo-300">
                      {row.left}
                    </div>
                    <div className="space-y-1 sm:col-span-7">
                      <p className="text-xs font-medium text-slate-800 dark:text-slate-100">
                        {row.right}
                      </p>
                      {row.example && (
                        <div className="flex items-center gap-1.5 text-[11px] italic text-slate-500 dark:text-slate-400">
                          <button
                            type="button"
                            onClick={() => handleSpeak(`gr-${rule.id}-${idx}`, row.example!)}
                            className="rounded p-0.5 text-slate-400 hover:bg-slate-200 hover:text-indigo-600 dark:hover:bg-slate-700"
                            title="Nghe ví dụ"
                          >
                            <Volume2 className="h-3 w-3" />
                          </button>
                          <span>{row.example}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {rule.warning && (
                <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 dark:bg-amber-950/30 dark:text-amber-300">
                  💡 Lưu ý vàng: {rule.warning}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ===================================================================== */}
      {/* SUB-TAB 4: INTERACTIVE PRACTICE SUITE (4 MODES)                       */}
      {/* ===================================================================== */}
      {subTab === 'practice' && (
        <div className="space-y-4">
          {/* Mode Switcher & Scope Bar */}
          <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap">
              {(
                [
                  { id: 'mcq', label: '1. Trắc nghiệm', icon: HelpCircle },
                  { id: 'fill', label: '2. Điền mẫu câu', icon: PenTool },
                  { id: 'rewrite', label: '3. Viết lại nâng Band', icon: Sparkles },
                  { id: 'flashcard', label: '4. Flashcard nhanh', icon: Layers },
                ] as const
              ).map((m) => {
                const Icon = m.icon;
                const active = practiceMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPracticeMode(m.id)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                      active
                        ? theme.pillActive
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 self-start sm:self-auto dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setPracticeScope('current')}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  practiceScope === 'current'
                    ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-700 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Chỉ {activeGuide.shortName}
              </button>
              <button
                type="button"
                onClick={() => setPracticeScope('all')}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  practiceScope === 'all'
                    ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-700 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Trộn cả 4 dạng
              </button>
            </div>
          </div>

          {/* PRACTICE MODE 1: MCQ */}
          {practiceMode === 'mcq' && currentMcq && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${theme.badge}`}>
                    Câu {(mcqIdx % mcqPool.length) + 1} / {mcqPool.length}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {currentMcq.skillTag}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <Award className="h-4 w-4" /> {mcqScore.correct}/{mcqScore.total}
                  </span>
                  {mcqScore.streak >= 2 && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      🔥 Chuỗi {mcqScore.streak}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setMcqSeed((s) => s + 1);
                      setMcqIdx(0);
                      setMcqSelected(null);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-[11px] text-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
                    title="Xáo trộn thứ tự câu hỏi"
                  >
                    <Shuffle className="h-3 w-3" /> Trộn
                  </button>
                </div>
              </div>

              <p className="mt-4 text-base leading-relaxed font-bold text-slate-900 dark:text-white">
                {currentMcq.question}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {currentMcq.options.map((opt, idx) => {
                  const isPicked = mcqSelected === idx;
                  const isCorrect = idx === currentMcq.correctIndex;
                  let cls =
                    'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/60 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100';
                  if (mcqSelected !== null) {
                    if (isCorrect) {
                      cls =
                        'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20 dark:bg-emerald-950/40 dark:text-emerald-200';
                    } else if (isPicked && !isCorrect) {
                      cls =
                        'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                    } else {
                      cls =
                        'border-slate-200 bg-slate-50/40 text-slate-400 opacity-70 dark:border-slate-800 dark:bg-slate-800/30';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={mcqSelected !== null}
                      onClick={() => handleSelectMcq(idx)}
                      className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-left text-sm font-semibold transition ${cls}`}
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/80 text-xs font-extrabold text-slate-700 shadow-2xs dark:bg-slate-900 dark:text-slate-200">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="flex-1 leading-snug">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {mcqSelected !== null && (
                <div
                  className={`mt-4 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    mcqSelected === currentMcq.correctIndex
                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                      : 'border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-extrabold">
                    {mcqSelected === currentMcq.correctIndex ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Chính xác!
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-rose-600" /> Chưa đúng — Đáp án là{' '}
                        {String.fromCharCode(65 + currentMcq.correctIndex)}
                      </>
                    )}
                  </div>
                  <p className="mt-1.5">{currentMcq.explanationVi}</p>
                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNextMcq}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                    >
                      Câu tiếp theo <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* PRACTICE MODE 2: FILL IN THE BLANK */}
          {practiceMode === 'fill' && currentFill && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${theme.badge}`}>
                    Bài {(fillIdx % fillPool.length) + 1} / {fillPool.length}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {currentFill.part}
                  </span>
                </div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  Đúng: {fillScore.correct}/{fillScore.total}
                </span>
              </div>

              <p className="mt-3 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                🇻🇳 {currentFill.promptVi}
              </p>

              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-sm leading-loose text-slate-900 sm:text-base dark:border-slate-700 dark:bg-slate-800/50 dark:text-white">
                <span>{currentFill.beforeBlank}</span>
                <span className="mx-1 inline-block rounded-lg border-b-2 border-indigo-500 bg-white px-2.5 py-0.5 font-extrabold text-indigo-700 dark:bg-slate-900 dark:text-indigo-300">
                  {fillResult !== 'idle' ? currentFill.displayAnswer : fillInput || '________'}
                </span>
                <span>{currentFill.afterBlank}</span>
              </div>

              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={fillInput}
                  disabled={fillResult !== 'idle'}
                  onChange={(e) => setFillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      if (fillResult === 'idle') handleCheckFill();
                      else handleNextFill();
                    }
                  }}
                  placeholder="Gõ cụm từ còn thiếu bằng tiếng Anh..."
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base outline-none focus:border-indigo-500 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                {fillResult === 'idle' ? (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setFillShowHint((h) => !h)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
                    >
                      {fillShowHint ? 'Ẩn gợi ý' : 'Gợi ý'}
                    </button>
                    <button
                      type="button"
                      onClick={handleCheckFill}
                      disabled={!fillInput.trim()}
                      className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-40"
                    >
                      Kiểm tra
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleNextFill}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                  >
                    Câu tiếp theo <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {fillShowHint && fillResult === 'idle' && (
                <p className="mt-2.5 rounded-lg bg-amber-50 px-3 py-2 font-mono text-xs font-bold text-amber-800 dark:bg-amber-950/30 dark:text-amber-300">
                  💡 Gợi ý: {currentFill.hint}
                </p>
              )}

              {fillResult !== 'idle' && (
                <div
                  className={`mt-4 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    fillResult === 'correct'
                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                      : 'border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-extrabold">
                      {fillResult === 'correct'
                        ? '✓ Chuẩn xác! Bạn đã nhớ rất chắc cụm này.'
                        : `✕ Đáp án chuẩn: "${currentFill.displayAnswer}" (cũng chấp nhận: ${currentFill.acceptedAnswers.join(' / ')})`}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(
                          `fill-${currentFill.id}`,
                          `${currentFill.beforeBlank}${currentFill.displayAnswer}${currentFill.afterBlank}`
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-white/80 px-2.5 py-1 text-[11px] font-bold text-slate-800 hover:bg-white dark:hover:bg-slate-800 dark:bg-slate-900 dark:text-slate-100"
                    >
                      <Volume2 className="h-3.5 w-3.5" /> Nghe cả câu
                    </button>
                  </div>
                  <p className="mt-1.5">{currentFill.explanationVi}</p>
                </div>
              )}
            </div>
          )}

          {/* PRACTICE MODE 3: REWRITE & BAND UPGRADE */}
          {practiceMode === 'rewrite' && currentRewrite && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${theme.badge}`}>
                    Bài {(rewriteIdx % rewritePool.length) + 1} / {rewritePool.length}
                  </span>
                  <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-bold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                    Mục tiêu: {currentRewrite.targetStructure}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleNextRewrite}
                  className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  Bài khác <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/60">
                <p className="text-[11px] font-bold uppercase text-slate-500">
                  Câu gốc (Band 5.5 – 6.0):
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
                  “{currentRewrite.sourceSentence}”
                </p>
              </div>

              <p className="mt-3 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                🎯 Yêu cầu: {currentRewrite.instructionVi}
              </p>

              <textarea
                rows={3}
                value={rewriteInput}
                onChange={(e) => setRewriteInput(e.target.value)}
                placeholder="Tự viết câu nâng Band 7.5–8.0 của bạn vào đây..."
                className="mt-3 w-full rounded-xl border border-slate-300 bg-white p-3 text-base leading-relaxed outline-none focus:border-indigo-500 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-500">Từ khóa mục tiêu:</span>
                  {currentRewrite.requiredKeywords.map((kw, idx) => {
                    const matched = checkKeywordMatch(rewriteInput, kw);
                    return (
                      <span
                        key={idx}
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold transition ${
                          matched
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {matched ? '✓' : '○'} {kw.replace(/\|/g, ' / ')}
                      </span>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setRewriteInput('');
                      setRewriteChecked(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Xóa
                  </button>
                  <button
                    type="button"
                    onClick={() => setRewriteChecked((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                  >
                    {rewriteChecked ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Ẩn đáp án Band 8.0
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" /> So sánh đáp án Band 8.0
                      </>
                    )}
                  </button>
                </div>
              </div>

              {rewriteChecked && (
                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                      ✨ Câu mẫu Band 8.0:
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSpeak(`rw-${currentRewrite.id}`, currentRewrite.modelAnswer)}
                      className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-slate-800 shadow-2xs hover:bg-emerald-100 dark:hover:bg-emerald-900/60 dark:bg-slate-900 dark:text-slate-100"
                    >
                      <Volume2 className="h-3.5 w-3.5" /> Nghe câu mẫu
                    </button>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed font-bold text-slate-900 dark:text-white">
                    {currentRewrite.modelAnswer}
                  </p>
                  <p className="mt-2 text-xs text-emerald-900 dark:text-emerald-200">
                    💡 {currentRewrite.explanationVi}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* PRACTICE MODE 4: FLASHCARD SPACED REVIEW */}
          {practiceMode === 'flashcard' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${theme.badge}`}>
                    Thẻ {flashcardPool.length > 0 ? (fcIdx % flashcardPool.length) + 1 : 0} /{' '}
                    {flashcardPool.length}
                  </span>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <input
                      type="checkbox"
                      checked={fcOnlyUnmastered}
                      onChange={(e) => {
                        setFcOnlyUnmastered(e.target.checked);
                        setFcIdx(0);
                        setFcFlipped(false);
                      }}
                      className="rounded border-slate-300 text-indigo-600"
                    />
                    Chỉ ôn thẻ chưa thuộc
                  </label>
                </div>
                <span className="text-xs text-slate-400">Bấm vào thẻ để lật đáp án</span>
              </div>

              {!currentCard ? (
                <div className="py-10 text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  🎉 Tuyệt vời! Bạn đã thuộc hết toàn bộ thẻ trong mục này!
                </div>
              ) : (
                <div className="mt-4 space-y-4">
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
                    className="flex min-h-[220px] cursor-pointer flex-col justify-between rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-5 transition hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800/50"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded bg-slate-200 px-2 py-0.5 text-[10px] font-extrabold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                          {currentCard.categoryName} · {currentCard.kind}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500">
                          {currentCard.group}
                        </span>
                      </div>
                      {masteredIds.has(currentCard.id) && (
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                          ✓ Đã thuộc
                        </span>
                      )}
                    </div>

                    {!fcFlipped ? (
                      <div className="my-6 text-center">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Nhớ lại cách diễn đạt tiếng Anh cho ý sau:
                        </p>
                        <p className="mt-2 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
                          {currentCard.frontVi}
                        </p>
                      </div>
                    ) : (
                      <div className="my-4 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-base leading-relaxed font-extrabold text-indigo-700 sm:text-lg dark:text-indigo-300">
                            {renderFormulaSlots(currentCard.backEn)}
                          </p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSpeak(`fc-${currentCard.id}`, currentCard.example);
                            }}
                            className="shrink-0 rounded-lg bg-indigo-100 p-2 text-indigo-700 hover:bg-indigo-200 dark:hover:bg-indigo-900/60 dark:bg-indigo-950 dark:text-indigo-300"
                            title="Nghe câu ví dụ"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="rounded-xl bg-white p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                          <strong>Ví dụ:</strong> {currentCard.example}
                        </p>
                        {currentCard.note && (
                          <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                            💡 {currentCard.note}
                          </p>
                        )}
                      </div>
                    )}

                    <p className="text-center text-[11px] font-semibold text-slate-400">
                      {fcFlipped ? 'Bấm để xem lại mặt trước' : '👆 Chạm để lật xem đáp án tiếng Anh'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (masteredIds.has(currentCard.id)) toggleMastered(currentCard.id);
                        setFcFlipped(false);
                        setFcIdx((i) => (i + 1) % Math.max(1, flashcardPool.length));
                      }}
                      className="flex-1 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-extrabold text-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/60 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-300"
                    >
                      Chưa nhớ rõ · Ôn tiếp
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!masteredIds.has(currentCard.id)) toggleMastered(currentCard.id);
                        setFcFlipped(false);
                        setFcIdx((i) => (i + 1) % Math.max(1, flashcardPool.length));
                      }}
                      className="flex-1 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700"
                    >
                      ✓ Đã thuộc · Thẻ kế tiếp
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
