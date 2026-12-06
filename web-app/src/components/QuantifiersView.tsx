import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Circle,
  Flame,
  HelpCircle,
  Layers,
  Lightbulb,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { Accent } from '../types';
import {
  ALL_QUANTIFIERS,
  QUANTIFIER_CATEGORIES,
  QUANTIFIER_CATEGORY_MAP,
  type QuantifierCategoryId,
  type QuantifierEntry,
} from '../data/quantifiers';
import { speakText, stopSpeaking } from '../utils/speech';
import { playErrorThud, playMatchChime, playTileTap, playVictoryFanfare } from '../utils/gameSfx';
import { getUrlParam, syncUrlParams } from '../utils/urlParams';
import {
  CLOUD_PROGRESS_UPDATED_EVENT,
  scheduleCloudProgressPush,
} from '../utils/cloudProgressSync';
import { HorizontalScrollStrip } from './HorizontalScrollStrip';

interface QuantifiersViewProps {
  accent: Accent;
}

type ViewTab = 'learn' | 'quiz' | 'flashcard';
type MasteryFilter = 'all' | 'unlearned' | 'learned';

const MASTERED_KEY = 'vocabStudio:quantifiersMastered:v1';
const INITIAL_BATCH = 36;
const LOAD_MORE_BATCH = 36;

function loadMasteredIds(): Set<string> {
  try {
    const raw = localStorage.getItem(MASTERED_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.filter((x): x is string => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function saveMasteredIds(ids: Set<string>): void {
  try {
    localStorage.setItem(MASTERED_KEY, JSON.stringify(Array.from(ids)));
  } catch {
    // ignore
  }
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function stripLeadingQuantifier(phrase: string, quantifier: string): string {
  const p = phrase.trim();
  const q = quantifier.trim();
  if (p.toLowerCase().startsWith(q.toLowerCase())) {
    const rest = p.slice(q.length).trim();
    if (rest) return rest;
  }
  return p;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildBlankedSentence(entry: QuantifierEntry): string {
  const rx = new RegExp(escapeRegExp(entry.quantifier.trim()), 'i');
  if (rx.test(entry.exampleEn)) {
    return entry.exampleEn.replace(rx, '________');
  }
  const nounRest = stripLeadingQuantifier(entry.phrase, entry.quantifier);
  return `________ ${nounRest}`;
}

interface QuizQuestion {
  entry: QuantifierEntry;
  blankedPhrase: string;
  blankedSentence: string;
  options: string[];
}

function buildQuizQuestions(pool: QuantifierEntry[], allPool: QuantifierEntry[]): QuizQuestion[] {
  const picked = shuffle(pool).slice(0, Math.min(25, pool.length));
  return picked.map((entry) => {
    const sameCat = allPool
      .filter((x) => x.category === entry.category && x.quantifier.toLowerCase() !== entry.quantifier.toLowerCase())
      .map((x) => x.quantifier);
    const otherCat = allPool
      .filter((x) => x.category !== entry.category && x.quantifier.toLowerCase() !== entry.quantifier.toLowerCase())
      .map((x) => x.quantifier);

    const uniqueSame = Array.from(new Set(sameCat));
    const uniqueOther = Array.from(new Set(otherCat));
    const distractors = [
      ...shuffle(uniqueSame).slice(0, 3),
      ...shuffle(uniqueOther),
    ]
      .filter((q, idx, arr) => q.toLowerCase() !== entry.quantifier.toLowerCase() && arr.indexOf(q) === idx)
      .slice(0, 3);

    const nounRest = stripLeadingQuantifier(entry.phrase, entry.quantifier);
    const blankedPhrase = nounRest === entry.phrase ? `________ (${entry.phrase})` : `________ ${nounRest}`;
    return {
      entry,
      blankedPhrase,
      blankedSentence: buildBlankedSentence(entry),
      options: shuffle([entry.quantifier, ...distractors]),
    };
  });
}

export function QuantifiersView({ accent }: QuantifiersViewProps) {
  const [tab, setTab] = useState<ViewTab>(() => {
    const t = getUrlParam('tab');
    return t === 'quiz' || t === 'flashcard' ? t : 'learn';
  });
  const [selectedCat, setSelectedCat] = useState<'ALL' | QuantifierCategoryId>(() => {
    const c = getUrlParam('cat');
    return c && QUANTIFIER_CATEGORY_MAP.has(c as QuantifierCategoryId)
      ? (c as QuantifierCategoryId)
      : 'ALL';
  });
  const [search, setSearch] = useState(() => getUrlParam('q') || '');
  const [masteryFilter, setMasteryFilter] = useState<MasteryFilter>('all');
  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => loadMasteredIds());

  // Infinite scroll state
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Quiz state
  const [quizSeed, setQuizSeed] = useState(0);
  const [quizIdx, setQuizIdx] = useState(0);
  const [pickedOpt, setPickedOpt] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizStreak, setQuizStreak] = useState(0);

  // Flashcard state
  const [fcSeed, setFcSeed] = useState(0);
  const [fcIdx, setFcIdx] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const [fcFrontLang, setFcFrontLang] = useState<'vi' | 'en'>('vi');

  useEffect(() => {
    syncUrlParams({
      tab: tab !== 'learn' ? tab : null,
      cat: selectedCat !== 'ALL' ? selectedCat : null,
      q: search.trim() || null,
    });
  }, [tab, selectedCat, search]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  useEffect(() => {
    const onCloudUpdated = () => setMasteredIds(loadMasteredIds());
    window.addEventListener(CLOUD_PROGRESS_UPDATED_EVENT, onCloudUpdated);
    return () => window.removeEventListener(CLOUD_PROGRESS_UPDATED_EVENT, onCloudUpdated);
  }, []);

  const toggleMastered = useCallback((id: string) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveMasteredIds(next);
      return next;
    });
    scheduleCloudProgressPush();
  }, []);

  const categoryCounts = useMemo(() => {
    const map = new Map<QuantifierCategoryId, number>();
    for (const item of ALL_QUANTIFIERS) {
      map.set(item.category, (map.get(item.category) || 0) + 1);
    }
    return map;
  }, []);

  const scopedItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_QUANTIFIERS.filter((item) => {
      if (selectedCat !== 'ALL' && item.category !== selectedCat) return false;
      if (masteryFilter === 'learned' && !masteredIds.has(item.id)) return false;
      if (masteryFilter === 'unlearned' && masteredIds.has(item.id)) return false;
      if (!q) return true;
      return (
        item.phrase.toLowerCase().includes(q) ||
        item.quantifier.toLowerCase().includes(q) ||
        item.vietnamese.toLowerCase().includes(q) ||
        item.measureVi.toLowerCase().includes(q) ||
        item.collocates.some((c) => c.toLowerCase().includes(q)) ||
        item.exampleEn.toLowerCase().includes(q) ||
        item.exampleVi.toLowerCase().includes(q) ||
        (item.tip || '').toLowerCase().includes(q)
      );
    });
  }, [selectedCat, masteryFilter, masteredIds, search]);

  useEffect(() => {
    setVisibleCount(INITIAL_BATCH);
  }, [selectedCat, masteryFilter, search]);

  const visibleItems = scopedItems.slice(0, visibleCount);
  const hasMore = visibleCount < scopedItems.length;

  useEffect(() => {
    if (tab !== 'learn' || !hasMore) return;
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisibleCount((prev) => Math.min(scopedItems.length, prev + LOAD_MORE_BATCH));
        }
      },
      { rootMargin: '450px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [tab, hasMore, scopedItems.length]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Quiz pool (based on selected category)
  const categoryPool = useMemo(() => {
    const base =
      selectedCat === 'ALL'
        ? ALL_QUANTIFIERS
        : ALL_QUANTIFIERS.filter((x) => x.category === selectedCat);
    return base.length > 0 ? base : ALL_QUANTIFIERS;
  }, [selectedCat]);

  const quizQuestions = useMemo(
    () => buildQuizQuestions(categoryPool, ALL_QUANTIFIERS),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [categoryPool, quizSeed]
  );

  const resetQuiz = useCallback(() => {
    setQuizSeed((s) => s + 1);
    setQuizIdx(0);
    setPickedOpt(null);
    setQuizScore(0);
    setQuizStreak(0);
  }, []);

  useEffect(() => {
    setQuizIdx(0);
    setPickedOpt(null);
    setQuizScore(0);
    setQuizStreak(0);
  }, [selectedCat]);

  const currentQuiz = quizQuestions[quizIdx];

  const handlePickQuizOption = useCallback(
    (opt: string) => {
      if (!currentQuiz || pickedOpt !== null) return;
      setPickedOpt(opt);
      const isRight = opt.toLowerCase() === currentQuiz.entry.quantifier.toLowerCase();
      if (isRight) {
        const nextStreak = quizStreak + 1;
        setQuizScore((s) => s + 1);
        setQuizStreak(nextStreak);
        playMatchChime(Math.min(6, nextStreak));
        speakText(currentQuiz.entry.phrase, accent);
      } else {
        setQuizStreak(0);
        playErrorThud();
        speakText(currentQuiz.entry.phrase, accent);
      }
    },
    [accent, currentQuiz, pickedOpt, quizStreak]
  );

  const handleNextQuiz = useCallback(() => {
    if (quizIdx + 1 >= quizQuestions.length) {
      playVictoryFanfare();
    }
    setQuizIdx((i) => i + 1);
    setPickedOpt(null);
  }, [quizIdx, quizQuestions.length]);

  // Enter key to advance quiz after answering
  useEffect(() => {
    if (tab !== 'quiz' || !currentQuiz || pickedOpt === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleNextQuiz();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tab, currentQuiz, pickedOpt, handleNextQuiz]);

  // Flashcard deck
  const flashcardDeck = useMemo(() => {
    const unlearned = categoryPool.filter((x) => !masteredIds.has(x.id));
    const learned = categoryPool.filter((x) => masteredIds.has(x.id));
    return [...shuffle(unlearned), ...shuffle(learned)];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryPool, fcSeed]);

  useEffect(() => {
    setFcIdx(0);
    setFcFlipped(false);
  }, [selectedCat, fcSeed]);

  const currentCard = flashcardDeck[fcIdx];

  const handleNextCard = useCallback(() => {
    if (flashcardDeck.length === 0) return;
    playTileTap();
    setFcFlipped(false);
    setFcIdx((i) => (i + 1) % flashcardDeck.length);
  }, [flashcardDeck.length]);

  const handlePrevCard = useCallback(() => {
    if (flashcardDeck.length === 0) return;
    playTileTap();
    setFcFlipped(false);
    setFcIdx((i) => (i - 1 + flashcardDeck.length) % flashcardDeck.length);
  }, [flashcardDeck.length]);

  const masteredPct =
    ALL_QUANTIFIERS.length > 0
      ? Math.round((masteredIds.size / ALL_QUANTIFIERS.length) * 100)
      : 0;

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                Kho Lượng Từ Tiếng Anh (Partitives & Quantifiers)
              </h2>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-extrabold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                {ALL_QUANTIFIERS.length} cụm · {QUANTIFIER_CATEGORIES.length} nhóm
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Đầy đủ lượng từ chỉ đơn vị (<em>a loaf of, a bunch of, a clove of, a pinch of...</em>), danh từ tập hợp (<em>a flock of, a pride of, a panel of...</em>), lượng từ trừu tượng IELTS & ngữ pháp cốt lõi.
            </p>
          </div>

          {/* 3-Tab Switcher */}
          <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-bold dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setTab('learn')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${
                tab === 'learn'
                  ? 'bg-white text-amber-700 shadow-xs dark:bg-slate-900 dark:text-amber-400'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" /> Học & Tra cứu
            </button>
            <button
              type="button"
              onClick={() => setTab('quiz')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${
                tab === 'quiz'
                  ? 'bg-white text-amber-700 shadow-xs dark:bg-slate-900 dark:text-amber-400'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <HelpCircle className="h-3.5 w-3.5" /> Trắc nghiệm
            </button>
            <button
              type="button"
              onClick={() => setTab('flashcard')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${
                tab === 'flashcard'
                  ? 'bg-white text-amber-700 shadow-xs dark:bg-slate-900 dark:text-amber-400'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" /> Flashcard
            </button>
          </div>
        </div>

        {/* Mastery Progress Bar */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            Tiến độ nắm vững:{' '}
            <strong className="text-emerald-600 dark:text-emerald-400">
              {masteredIds.size}
            </strong>{' '}
            / {ALL_QUANTIFIERS.length} lượng từ ({masteredPct}%)
          </span>
          {selectedCat !== 'ALL' && (
            <span className="text-[11px] text-amber-700 dark:text-amber-300">
              {QUANTIFIER_CATEGORY_MAP.get(selectedCat)?.emoji}{' '}
              {QUANTIFIER_CATEGORY_MAP.get(selectedCat)?.description}
            </span>
          )}
        </div>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300"
            style={{ width: `${masteredPct}%` }}
          />
        </div>

        {/* Horizontal Scrollable Category Strip */}
        <div className="mt-3.5 border-t border-slate-100 pt-3 dark:border-slate-800">
          <HorizontalScrollStrip
            prefix={
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Nhóm:</span>
            }
          >
            <button
              type="button"
              onClick={() => setSelectedCat('ALL')}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                selectedCat === 'ALL'
                  ? 'bg-amber-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Tất cả ({ALL_QUANTIFIERS.length})
            </button>
            {QUANTIFIER_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap transition ${
                  selectedCat === cat.id
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.emoji} {cat.shortLabel} ({categoryCounts.get(cat.id) || 0})
              </button>
            ))}
          </HorizontalScrollStrip>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: LEARN & BROWSE (INFINITE SCROLL)                               */}
      {/* ===================================================================== */}
      {tab === 'learn' && (
        <div className="space-y-4">
          {/* Search + Mastery Filter */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm lượng từ tiếng Anh hoặc tiếng Việt (vd: loaf, ổ, bó, tép, nhúm, đàn, garlic, advice...)"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm outline-none focus:border-amber-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-amber-400"
              />
            </div>

            <div className="inline-flex shrink-0 rounded-xl border border-slate-200 bg-white p-1 text-xs font-bold dark:border-slate-800 dark:bg-slate-900">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'unlearned', label: 'Chưa thuộc' },
                  { id: 'learned', label: 'Đã thuộc' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setMasteryFilter(f.id)}
                  className={`rounded-lg px-2.5 py-1.5 transition ${
                    masteryFilter === f.id
                      ? 'bg-amber-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              Đang hiển thị <strong>{visibleItems.length}</strong> / {scopedItems.length} lượng từ
            </span>
            {hasMore && (
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                Cuộn xuống để tự động tải thêm
              </span>
            )}
          </div>

          {visibleItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
              Không tìm thấy lượng từ phù hợp với từ khóa hiện tại.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
                {visibleItems.map((item) => {
                  const catMeta = QUANTIFIER_CATEGORY_MAP.get(item.category);
                  const isMastered = masteredIds.has(item.id);
                  const nounRest = stripLeadingQuantifier(item.phrase, item.quantifier);
                  const hasSplit = nounRest !== item.phrase;
                  return (
                    <div
                      key={item.id}
                      className={`flex flex-col rounded-2xl border bg-white p-4 shadow-xs transition hover:border-amber-300 hover:shadow-md dark:bg-slate-900 dark:hover:border-amber-700 ${
                        isMastered
                          ? 'border-emerald-200/90 dark:border-emerald-900/60'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      {/* Top row: Category + Actions */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {catMeta?.emoji} {catMeta?.shortLabel}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => speakText(item.phrase, accent)}
                            title="Nghe phát âm cụm từ"
                            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-amber-50 hover:text-amber-700 dark:text-slate-400 dark:hover:bg-amber-950/60 dark:hover:text-amber-300"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleMastered(item.id)}
                            title={isMastered ? 'Bỏ đánh dấu đã thuộc' : 'Đánh dấu đã thuộc'}
                            className={`rounded-lg p-1.5 transition ${
                              isMastered
                                ? 'text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/60'
                                : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            {isMastered ? (
                              <CheckCircle2 className="h-4 w-4" />
                            ) : (
                              <Circle className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Main Phrase with highlighted quantifier */}
                      <div className="mt-2">
                        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                          {hasSplit ? (
                            <>
                              <span className="rounded-md bg-amber-100/90 px-1.5 py-0.5 text-amber-900 dark:bg-amber-950/80 dark:text-amber-300">
                                {item.quantifier}
                              </span>{' '}
                              <span>{nounRest}</span>
                            </>
                          ) : (
                            <span className="text-amber-700 dark:text-amber-300">{item.phrase}</span>
                          )}
                        </h3>
                        <p className="mt-1.5 text-sm font-bold text-indigo-700 dark:text-indigo-300">
                          {item.vietnamese}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          Lượng từ: <span className="font-semibold text-slate-700 dark:text-slate-300">{item.measureVi}</span>
                        </p>
                      </div>

                      {/* Other Collocating Nouns (clickable to pronounce full phrase!) */}
                      {item.collocates.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap items-center gap-1">
                          <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                            Đi với:
                          </span>
                          {item.collocates.map((noun) => (
                            <button
                              key={noun}
                              type="button"
                              onClick={() => speakText(`${item.quantifier} ${noun}`, accent)}
                              title={`Nghe "${item.quantifier} ${noun}"`}
                              className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-700 transition hover:bg-amber-100 hover:text-amber-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-amber-950 dark:hover:text-amber-200"
                            >
                              {noun}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Bilingual Example */}
                      <div className="mt-3 rounded-xl bg-slate-50 p-2.5 text-xs dark:bg-slate-800/60">
                        <div className="flex items-start justify-between gap-1.5">
                          <p className="font-medium text-slate-800 dark:text-slate-200">
                            “{item.exampleEn}”
                          </p>
                          <button
                            type="button"
                            onClick={() => speakText(item.exampleEn, accent)}
                            title="Nghe câu ví dụ"
                            className="shrink-0 rounded p-0.5 text-slate-400 hover:text-amber-600 dark:hover:text-amber-300"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="mt-1 text-slate-500 dark:text-slate-400">{item.exampleVi}</p>
                      </div>

                      {/* Grammar Tip */}
                      {item.tip && (
                        <div className="mt-auto pt-2.5">
                          <div className="flex items-start gap-1.5 rounded-xl bg-amber-50/80 px-2.5 py-1.5 text-[11px] text-amber-900 dark:bg-amber-950/35 dark:text-amber-200">
                            <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                            <span>{item.tip}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {hasMore ? (
                <div ref={sentinelRef} className="flex justify-center py-4">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((prev) => Math.min(scopedItems.length, prev + LOAD_MORE_BATCH))
                    }
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-xs transition hover:bg-slate-50 hover:text-amber-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-amber-300"
                  >
                    Tải thêm ({scopedItems.length - visibleItems.length} lượng từ còn lại)
                  </button>
                </div>
              ) : (
                scopedItems.length > INITIAL_BATCH && (
                  <p className="py-3 text-center text-xs text-slate-400 dark:text-slate-500">
                    Đã hiển thị toàn bộ {scopedItems.length} lượng từ
                  </p>
                )
              )}
            </>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: INTERACTIVE PARTITIVE QUIZ                                     */}
      {/* ===================================================================== */}
      {tab === 'quiz' && (
        <div className="mx-auto max-w-2xl">
          {!currentQuiz ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <Sparkles className="mx-auto h-10 w-10 text-amber-500" />
              <h3 className="mt-3 text-xl font-black text-slate-900 dark:text-white">
                Hoàn thành bài kiểm tra Lượng từ!
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Bạn đạt{' '}
                <strong className="text-emerald-600 dark:text-emerald-400">
                  {quizScore} / {quizQuestions.length}
                </strong>{' '}
                câu chính xác.
              </p>
              <button
                type="button"
                onClick={resetQuiz}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-amber-700"
              >
                <RotateCcw className="h-4 w-4" /> Làm đợt câu hỏi mới
              </button>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                <span>
                  Câu {quizIdx + 1} / {quizQuestions.length}
                </span>
                <div className="flex items-center gap-3">
                  {quizStreak >= 2 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      <Flame className="h-3.5 w-3.5" /> Chuỗi {quizStreak}
                    </span>
                  )}
                  <span className="text-emerald-600 dark:text-emerald-400">
                    Đúng: {quizScore}
                  </span>
                </div>
              </div>

              <div className="mt-3">
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {QUANTIFIER_CATEGORY_MAP.get(currentQuiz.entry.category)?.emoji}{' '}
                  {QUANTIFIER_CATEGORY_MAP.get(currentQuiz.entry.category)?.label}
                </span>
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Chọn đúng lượng từ cho nghĩa tiếng Việt:
                </p>
                <p className="mt-1 text-xl font-black text-indigo-700 dark:text-indigo-300">
                  {currentQuiz.entry.vietnamese}
                </p>
                <div className="mt-3 rounded-xl bg-slate-50 px-4 py-3 text-base font-bold text-slate-900 dark:bg-slate-800/70 dark:text-white">
                  {pickedOpt ? currentQuiz.entry.phrase : currentQuiz.blankedPhrase}
                </div>
                <p className="mt-2 text-xs italic text-slate-500 dark:text-slate-400">
                  Ngữ cảnh: “{pickedOpt ? currentQuiz.entry.exampleEn : currentQuiz.blankedSentence}”
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {currentQuiz.options.map((opt) => {
                  const isCorrect = opt.toLowerCase() === currentQuiz.entry.quantifier.toLowerCase();
                  const isPicked = pickedOpt === opt;
                  let cls =
                    'border-slate-200 bg-slate-50 text-slate-800 hover:border-amber-400 hover:bg-amber-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-amber-500 dark:hover:bg-amber-950/40';
                  if (pickedOpt !== null) {
                    if (isCorrect) {
                      cls =
                        'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-200';
                    } else if (isPicked) {
                      cls =
                        'border-rose-500 bg-rose-50 text-rose-800 dark:border-rose-600 dark:bg-rose-950/60 dark:text-rose-200';
                    } else {
                      cls = 'border-slate-200 bg-slate-50 text-slate-400 opacity-55 dark:border-slate-800 dark:bg-slate-900';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={pickedOpt !== null}
                      onClick={() => handlePickQuizOption(opt)}
                      className={`flex items-center justify-between rounded-xl border-2 px-4 py-3 text-left text-sm font-extrabold transition ${cls}`}
                    >
                      <span>{opt}</span>
                      {pickedOpt !== null && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {pickedOpt !== null && isPicked && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {pickedOpt !== null && (
                <div className="mt-4 space-y-3">
                  <div className="rounded-xl bg-amber-50/80 p-3 text-xs text-amber-950 dark:bg-amber-950/35 dark:text-amber-200">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold">
                        {currentQuiz.entry.phrase} — {currentQuiz.entry.vietnamese}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakText(currentQuiz.entry.phrase, accent)}
                        className="inline-flex items-center gap-1 rounded-lg bg-white/80 px-2 py-1 text-[11px] font-bold text-amber-800 hover:bg-white dark:bg-slate-800 dark:text-amber-300 dark:hover:bg-slate-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> Nghe
                      </button>
                    </div>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">
                      {currentQuiz.entry.exampleVi}
                    </p>
                    {currentQuiz.entry.tip && (
                      <p className="mt-1 font-medium">💡 {currentQuiz.entry.tip}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleMastered(currentQuiz.entry.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                        masteredIds.has(currentQuiz.entry.id)
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      {masteredIds.has(currentQuiz.entry.id) ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}
                    </button>

                    <button
                      type="button"
                      onClick={handleNextQuiz}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-amber-700"
                    >
                      {quizIdx + 1 >= quizQuestions.length ? 'Xem kết quả' : 'Câu tiếp (Enter)'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: QUICK FLASHCARDS                                               */}
      {/* ===================================================================== */}
      {tab === 'flashcard' && currentCard && (
        <div className="mx-auto max-w-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>
              Thẻ {fcIdx + 1} / {flashcardDeck.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFcFrontLang((l) => (l === 'vi' ? 'en' : 'vi'));
                  setFcFlipped(false);
                }}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Mặt trước: {fcFrontLang === 'vi' ? 'Tiếng Việt → Anh' : 'Tiếng Anh → Việt'}
              </button>
              <button
                type="button"
                onClick={() => setFcSeed((s) => s + 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <Shuffle className="h-3.5 w-3.5" /> Trộn lại
              </button>
            </div>
          </div>

          <div
            onClick={() => {
              const nextFlip = !fcFlipped;
              setFcFlipped(nextFlip);
              if (nextFlip) speakText(currentCard.phrase, accent);
            }}
            className="flex min-h-[280px] cursor-pointer flex-col justify-between rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm transition hover:border-amber-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-600"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {QUANTIFIER_CATEGORY_MAP.get(currentCard.category)?.emoji}{' '}
                {QUANTIFIER_CATEGORY_MAP.get(currentCard.category)?.label}
              </span>
              <span className="text-[11px] font-bold text-slate-400">
                {fcFlipped ? 'Mặt sau · Chạm để úp' : 'Chạm vào thẻ để lật'}
              </span>
            </div>

            {!fcFlipped ? (
              <div className="my-8 text-center">
                {fcFrontLang === 'vi' ? (
                  <>
                    <p className="text-2xl font-black text-slate-900 dark:text-white">
                      {currentCard.vietnamese}
                    </p>
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                      Lượng từ gợi ý: {currentCard.measureVi}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-2xl font-black text-amber-700 dark:text-amber-300">
                      {currentCard.phrase}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakText(currentCard.phrase, accent);
                      }}
                      className="mt-3 inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 hover:bg-amber-100 dark:bg-amber-950 dark:text-amber-300 dark:hover:bg-amber-900"
                    >
                      <Volume2 className="h-3.5 w-3.5" /> Nghe phát âm
                    </button>
                  </>
                )}
              </div>
            ) : (
              <div className="my-4 space-y-3 text-center">
                <p className="text-2xl font-black text-amber-700 dark:text-amber-300">
                  {currentCard.phrase}
                </p>
                <p className="text-base font-bold text-indigo-700 dark:text-indigo-300">
                  {currentCard.vietnamese}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Đi cùng: <strong>{currentCard.collocates.join(', ')}</strong>
                </p>
                <div className="rounded-xl bg-slate-50 p-3 text-left text-xs dark:bg-slate-800/70">
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    “{currentCard.exampleEn}”
                  </p>
                  <p className="mt-1 text-slate-500 dark:text-slate-400">{currentCard.exampleVi}</p>
                </div>
                {currentCard.tip && (
                  <p className="rounded-xl bg-amber-50/80 px-3 py-2 text-left text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                    💡 {currentCard.tip}
                  </p>
                )}
              </div>
            )}

            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  speakText(currentCard.phrase, accent);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <Volume2 className="h-3.5 w-3.5" /> Nghe
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMastered(currentCard.id);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  masteredIds.has(currentCard.id)
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-950'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {masteredIds.has(currentCard.id) ? 'Đã thuộc ✓' : 'Đánh dấu đã thuộc'}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePrevCard}
              className="flex-1 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-extrabold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              ← Thẻ trước
            </button>
            <button
              type="button"
              onClick={handleNextCard}
              className="flex-1 rounded-xl bg-amber-600 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-amber-700"
            >
              Thẻ tiếp theo →
            </button>
          </div>
        </div>
      )}

      {/* Floating Scroll to Top */}
      {tab === 'learn' && showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="Về đầu trang"
          className="fixed right-5 bottom-5 z-30 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-lg backdrop-blur-xs transition hover:-translate-y-0.5 hover:bg-amber-50 hover:text-amber-700 dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-amber-300"
        >
          <ArrowUp className="h-4 w-4" />
          Đầu trang
        </button>
      )}
    </div>
  );
}
