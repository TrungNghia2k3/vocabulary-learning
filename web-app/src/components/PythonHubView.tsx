import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  Code2,
  Cpu,
  Flame,
  Keyboard,
  Play,
  Rocket,
  Search,
  Shuffle,
  Sparkles,
  Table2,
  X,
} from 'lucide-react';
import type { Accent } from '../types';
import {
  PYTHON_CODE_DRILLS,
  PYTHON_TRACKS,
  type CodeTypingDrill,
  type PythonTrackId,
} from '../data/pythonCodeDrillsData';
import { CodeTypingPractice } from './CodeTypingPractice';

const PYTHON_DRILL_STATS_KEY = 'vocabStudio:pythonCodeDrills:v1';

interface DrillProgressRecord {
  count: number;
  bestAccuracy: number;
  bestCpm: number;
  lastPracticedAt: number;
}

type DrillProgressMap = Record<string, DrillProgressRecord>;
type PythonSubTab = 'typing' | 'daily' | 'library';

interface PythonHubViewProps {
  accent: Accent;
  initialTrack?: PythonTrackId | 'ALL';
  onOpenPandasHub?: () => void;
  onOpenAiHub?: () => void;
  onOpenAiEngineering?: () => void;
}

const TRACK_TONES: Record<
  'indigo' | 'sky' | 'emerald' | 'violet' | 'rose',
  { badge: string; active: string; border: string }
> = {
  indigo: {
    badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300',
    active: 'bg-indigo-600 text-white shadow-xs',
    border: 'border-indigo-200/80 dark:border-indigo-900/60',
  },
  sky: {
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300',
    active: 'bg-sky-600 text-white shadow-xs',
    border: 'border-sky-200/80 dark:border-sky-900/60',
  },
  emerald: {
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
    active: 'bg-emerald-600 text-white shadow-xs',
    border: 'border-emerald-200/80 dark:border-emerald-900/60',
  },
  violet: {
    badge: 'bg-violet-100 text-violet-800 dark:bg-violet-950/70 dark:text-violet-300',
    active: 'bg-violet-600 text-white shadow-xs',
    border: 'border-violet-200/80 dark:border-violet-900/60',
  },
  rose: {
    badge: 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300',
    active: 'bg-rose-600 text-white shadow-xs',
    border: 'border-rose-200/80 dark:border-rose-900/60',
  },
};

function loadProgressMap(): DrillProgressMap {
  try {
    const raw = localStorage.getItem(PYTHON_DRILL_STATS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as DrillProgressMap) : {};
  } catch {
    return {};
  }
}

function saveProgressMap(map: DrillProgressMap): void {
  try {
    localStorage.setItem(PYTHON_DRILL_STATS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

function isSameLocalDay(tsA: number, tsB: number): boolean {
  const a = new Date(tsA);
  const b = new Date(tsB);
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function PythonHubView({
  accent,
  initialTrack = 'ALL',
  onOpenPandasHub,
  onOpenAiHub,
  onOpenAiEngineering,
}: PythonHubViewProps) {
  const [subTab, setSubTab] = useState<PythonSubTab>('typing');
  const [trackFilter, setTrackFilter] = useState<PythonTrackId | 'ALL'>(initialTrack);
  const [dailyTrackFilter, setDailyTrackFilter] = useState<PythonTrackId | 'ALL'>(
    initialTrack === 'ALL' ? 'ai-engineering' : initialTrack
  );
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [onlyUnpracticed, setOnlyUnpracticed] = useState(false);
  const [activeDrillId, setActiveDrillId] = useState<string>(() => {
    if (initialTrack !== 'ALL') {
      const firstInTrack = PYTHON_CODE_DRILLS.find((d) => d.track === initialTrack);
      if (firstInTrack) return firstInTrack.id;
    }
    return PYTHON_CODE_DRILLS[0].id;
  });
  const [progressMap, setProgressMap] = useState<DrillProgressMap>(() => loadProgressMap());

  useEffect(() => {
    if (initialTrack && initialTrack !== 'ALL') {
      setTrackFilter(initialTrack);
      setCategoryFilter('ALL');
      setSubTab('typing');
      const firstInTrack = PYTHON_CODE_DRILLS.find((d) => d.track === initialTrack);
      if (firstInTrack) setActiveDrillId(firstInTrack.id);
    }
  }, [initialTrack]);

  const handleCompleteDrill = (drillId: string, stats: { accuracy: number; cpm: number }) => {
    setProgressMap((prev) => {
      const cur = prev[drillId];
      const next: DrillProgressMap = {
        ...prev,
        [drillId]: {
          count: (cur?.count ?? 0) + 1,
          bestAccuracy: Math.max(cur?.bestAccuracy ?? 0, stats.accuracy),
          bestCpm: Math.max(cur?.bestCpm ?? 0, stats.cpm),
          lastPracticedAt: Date.now(),
        },
      };
      saveProgressMap(next);
      return next;
    });
  };

  const availableCategories = useMemo(() => {
    const source =
      trackFilter === 'ALL'
        ? PYTHON_CODE_DRILLS
        : PYTHON_CODE_DRILLS.filter((d) => d.track === trackFilter);
    return Array.from(new Set(source.map((d) => d.category)));
  }, [trackFilter]);

  const effectiveCategory =
    categoryFilter === 'ALL' || availableCategories.includes(categoryFilter)
      ? categoryFilter
      : 'ALL';

  const filteredDrills = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PYTHON_CODE_DRILLS.filter((d) => {
      if (trackFilter !== 'ALL' && d.track !== trackFilter) return false;
      if (effectiveCategory !== 'ALL' && d.category !== effectiveCategory) return false;
      // Keep the currently active drill visible until the user advances so finishing never shifts indices!
      if (onlyUnpracticed && d.id !== activeDrillId && (progressMap[d.id]?.count ?? 0) > 0) {
        return false;
      }
      if (!q) return true;
      return (
        d.title.toLowerCase().includes(q) ||
        d.titleEn.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q) ||
        d.conceptSummaryVi.toLowerCase().includes(q)
      );
    });
  }, [trackFilter, effectiveCategory, search, onlyUnpracticed, activeDrillId, progressMap]);

  const activeList = filteredDrills.length > 0 ? filteredDrills : PYTHON_CODE_DRILLS;
  const activeIdx = Math.max(
    0,
    activeList.findIndex((d) => d.id === activeDrillId)
  );
  const activeDrill: CodeTypingDrill = activeList[activeIdx] ?? activeList[0];

  const handlePrev = () => {
    const prevIdx = (activeIdx - 1 + activeList.length) % activeList.length;
    setActiveDrillId(activeList[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (activeIdx + 1) % activeList.length;
    setActiveDrillId(activeList[nextIdx].id);
  };

  const handlePickRandom = () => {
    if (activeList.length <= 1) return;
    let nextIdx = Math.floor(Math.random() * activeList.length);
    if (nextIdx === activeIdx) nextIdx = (nextIdx + 1) % activeList.length;
    setActiveDrillId(activeList[nextIdx].id);
  };

  const openDrillForTyping = (drillId: string) => {
    setTrackFilter('ALL');
    setCategoryFilter('ALL');
    setSearch('');
    setOnlyUnpracticed(false);
    setActiveDrillId(drillId);
    setSubTab('typing');
  };

  // Summary metrics
  const practicedUniqueCount = useMemo(
    () => PYTHON_CODE_DRILLS.filter((d) => (progressMap[d.id]?.count ?? 0) > 0).length,
    [progressMap]
  );
  const totalReps = useMemo(
    () => Object.values(progressMap).reduce((sum, r) => sum + r.count, 0),
    [progressMap]
  );
  const practicedTodayCount = useMemo(() => {
    const now = Date.now();
    return Object.values(progressMap).filter((r) => isSameLocalDay(r.lastPracticedAt, now)).length;
  }, [progressMap]);

  // Spaced-repetition Daily 5-Drill Combo (filterable by track — defaults to AI Engineering focus!):
  // Prioritizes: (1) Oldest practiced drills NOT done today (review), (2) Next unpracticed drills (new learning)
  const dailyCombo = useMemo(() => {
    const now = Date.now();
    const pool =
      dailyTrackFilter === 'ALL'
        ? PYTHON_CODE_DRILLS
        : PYTHON_CODE_DRILLS.filter((d) => d.track === dailyTrackFilter);

    const dueReview = pool
      .filter((d) => {
        const rec = progressMap[d.id];
        return rec && rec.count > 0 && !isSameLocalDay(rec.lastPracticedAt, now);
      })
      .sort(
        (a, b) =>
          (progressMap[a.id]?.lastPracticedAt ?? 0) - (progressMap[b.id]?.lastPracticedAt ?? 0)
      );

    const brandNew = pool.filter((d) => !(progressMap[d.id]?.count > 0));
    const doneToday = pool.filter((d) => {
      const rec = progressMap[d.id];
      return rec && isSameLocalDay(rec.lastPracticedAt, now);
    });

    const selected: Array<{ drill: CodeTypingDrill; reason: 'Ôn lại cho nhớ lâu' | 'Bài mới tiếp theo' | 'Đã hoàn thành hôm nay' }> = [];
    for (const d of dueReview.slice(0, 2)) {
      selected.push({ drill: d, reason: 'Ôn lại cho nhớ lâu' });
    }
    for (const d of brandNew) {
      if (selected.length >= 5) break;
      selected.push({ drill: d, reason: 'Bài mới tiếp theo' });
    }
    for (const d of doneToday) {
      if (selected.length >= 5) break;
      if (!selected.some((s) => s.drill.id === d.id)) {
        selected.push({ drill: d, reason: 'Đã hoàn thành hôm nay' });
      }
    }
    return selected;
  }, [progressMap, dailyTrackFilter]);

  const masteredPct = Math.round((practicedUniqueCount / PYTHON_CODE_DRILLS.length) * 100);

  return (
    <div className="space-y-5">
      {/* ==================== HERO HEADER ==================== */}
      <section className="relative overflow-hidden rounded-3xl border border-indigo-200/70 bg-gradient-to-br from-slate-950 via-indigo-950 to-sky-950 p-5 text-white shadow-lg sm:p-6 dark:border-indigo-900/60">
        <div className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-60 w-60 rounded-full bg-sky-400/15 blur-3xl" />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-[11px] font-extrabold tracking-wide text-sky-200 uppercase">
              <Code2 className="h-3.5 w-3.5" />
              <span>
                Python Core · NumPy · Pandas · ML · AI Engineering · {PYTHON_CODE_DRILLS.length} Bài Luyện Gõ Code
              </span>
            </div>

            <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
              🐍 Python &amp; NumPy Studio — Luyện Gõ Code Nhớ Sâu Bản Chất
            </h1>
            <p className="text-xs leading-relaxed text-indigo-100/90 sm:text-sm">
              Rèn trí nhớ cơ bắp cho cú pháp Python, NumPy, Pandas và Scikit-Learn giống hệt{' '}
              <strong className="text-white">Luyện gõ Essay</strong>: gõ từng dòng code với âm thanh
              phím cơ thật, ngay khi hoàn thành hệ thống tự mở{' '}
              <strong className="text-sky-300">Thẻ Giải phẫu Cú pháp &amp; Khái niệm AI</strong> để
              bạn nhớ lâu bền vững.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {onOpenAiEngineering && (
                <button
                  type="button"
                  onClick={onOpenAiEngineering}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500/90 px-3 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-rose-400"
                >
                  <Rocket className="h-3.5 w-3.5" />
                  <span>Lộ trình AI Engineering 12 Tháng</span>
                </button>
              )}
              {onOpenPandasHub && (
                <button
                  type="button"
                  onClick={onOpenPandasHub}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-emerald-200 backdrop-blur-xs transition hover:bg-white/20"
                >
                  <Table2 className="h-3.5 w-3.5" />
                  <span>Khóa Pandas 14 ngày</span>
                </button>
              )}
              {onOpenAiHub && (
                <button
                  type="button"
                  onClick={onOpenAiHub}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-sky-200 backdrop-blur-xs transition hover:bg-white/20"
                >
                  <Cpu className="h-3.5 w-3.5" />
                  <span>36 Khái niệm AI &amp; ML</span>
                </button>
              )}
            </div>
          </div>

          {/* Progress Card */}
          <div className="w-full max-w-xs shrink-0 space-y-2.5 rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-xs">
            <div className="flex items-center justify-between text-xs font-bold text-indigo-100">
              <span>Độ phủ kho bài tập</span>
              <span className="font-black text-sky-300">
                {practicedUniqueCount}/{PYTHON_CODE_DRILLS.length} ({masteredPct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${masteredPct}%` }}
              />
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="rounded-xl bg-white/10 px-3 py-2">
                <p className="text-[10px] font-bold text-indigo-200 uppercase">Hôm nay</p>
                <p className="mt-0.5 flex items-center gap-1 text-base font-black text-amber-300">
                  <Flame className="h-4 w-4" />
                  <span>{practicedTodayCount}/5 bài</span>
                </p>
              </div>
              <div className="rounded-xl bg-white/10 px-3 py-2">
                <p className="text-[10px] font-bold text-indigo-200 uppercase">Tổng lượt gõ</p>
                <p className="mt-0.5 text-base font-black text-emerald-300">{totalReps} lần</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="relative mt-5 flex flex-wrap gap-1.5 border-t border-white/15 pt-4">
          {(
            [
              { id: 'typing', label: '⌨️ Luyện gõ Code & Nhớ Khái niệm', icon: Keyboard },
              { id: 'daily', label: `🗓️ Combo 5 bài hôm nay (${practicedTodayCount}/5)`, icon: CalendarCheck2 },
              { id: 'library', label: `📚 Thư viện Nền tảng (${PYTHON_CODE_DRILLS.length} bài)`, icon: BookOpen },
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

      {/* ==================== TAB 1: CODE TYPING STUDIO ==================== */}
      {subTab === 'typing' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Drill Selector & Track Filters */}
          <aside className="space-y-3 lg:col-span-4">
            <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Tìm bài gõ (vd: f-string, reshape, loc, groupby, scaler...)"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pr-8 pl-8 text-xs font-medium text-slate-900 outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-indigo-400 dark:focus:bg-slate-900"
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

              {/* Track Filter Pills */}
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setTrackFilter('ALL');
                    setCategoryFilter('ALL');
                  }}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                    trackFilter === 'ALL'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  Tất cả ({PYTHON_CODE_DRILLS.length})
                </button>
                {PYTHON_TRACKS.map((tr) => {
                  const count = PYTHON_CODE_DRILLS.filter((d) => d.track === tr.id).length;
                  const active = trackFilter === tr.id;
                  return (
                    <button
                      key={tr.id}
                      type="button"
                      onClick={() => {
                        setTrackFilter(tr.id);
                        setCategoryFilter('ALL');
                      }}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                        active
                          ? TRACK_TONES[tr.tone].active
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                      }`}
                    >
                      {tr.badge.replace(/^Phần \d+ · /, '')} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Category Filter Dropdown */}
              <select
                value={effectiveCategory}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:bg-slate-900"
              >
                <option value="ALL" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                  Mọi chủ đề ({availableCategories.length} chủ đề)
                </option>
                {availableCategories.map((cat) => (
                  <option
                    key={cat}
                    value={cat}
                    className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                  >
                    {cat}
                  </option>
                ))}
              </select>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => setOnlyUnpracticed((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                    onlyUnpracticed
                      ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {onlyUnpracticed ? 'Đang lọc: Chưa gõ' : `Hiện ${activeList.length} bài`}
                </button>

                <button
                  type="button"
                  onClick={handlePickRandom}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-indigo-600 dark:bg-slate-700 dark:hover:bg-indigo-600"
                >
                  <Shuffle className="h-3 w-3" />
                  <span>Ngẫu nhiên</span>
                </button>
              </div>
            </div>

            {/* Scrollable Drill List */}
            <div className="max-h-[600px] space-y-1.5 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              {activeList.map((d) => {
                const isSelected = d.id === activeDrill.id;
                const rec = progressMap[d.id];
                const trMeta = PYTHON_TRACKS.find((t) => t.id === d.track)!;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setActiveDrillId(d.id)}
                    className={`flex w-full items-start justify-between gap-2 rounded-xl border p-2.5 text-left transition ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50/80 shadow-2xs dark:border-indigo-500 dark:bg-indigo-950/50'
                        : 'border-transparent bg-slate-50/70 hover:border-slate-200 hover:bg-white dark:bg-slate-800/40 dark:hover:border-slate-700 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-black text-slate-400">
                          #{String(d.order).padStart(2, '0')}
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold ${TRACK_TONES[trMeta.tone].badge}`}
                        >
                          {d.category}
                        </span>
                      </div>
                      <p
                        className={`mt-1 truncate text-xs font-bold ${
                          isSelected
                            ? 'text-indigo-900 dark:text-indigo-200'
                            : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {d.title}
                      </p>
                    </div>

                    {rec && rec.count > 0 ? (
                      <span
                        className="inline-flex shrink-0 items-center gap-0.5 rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300"
                        title={`Đã gõ ${rec.count} lần · Chuẩn cao nhất ${rec.bestAccuracy}%`}
                      >
                        <CheckCircle2 className="h-3 w-3" />×{rec.count}
                      </span>
                    ) : (
                      <span className="shrink-0 rounded-md bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        Mới
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right: Active Code Typing Practice */}
          <div className="lg:col-span-8">
            <CodeTypingPractice
              drill={activeDrill}
              drillIndex={activeIdx}
              totalDrills={activeList.length}
              practiceCount={progressMap[activeDrill.id]?.count ?? 0}
              accent={accent}
              onPrev={handlePrev}
              onNext={handleNext}
              onCompleteDrill={handleCompleteDrill}
            />
          </div>
        </div>
      )}

      {/* ==================== TAB 2: DAILY 5-DRILL SPACED REPETITION ==================== */}
      {subTab === 'daily' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-black text-indigo-950 dark:text-indigo-100">
                  🗓️ Combo 5 bài gõ hôm nay (~10 phút) — Giữ phong độ Python mỗi ngày
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-indigo-900/80 dark:text-indigo-200/85">
                  Hệ thống tự động trộn <strong>bài cũ đã lâu chưa gõ</strong> (ôn lại chống quên)
                  cùng <strong>bài mới tiếp theo</strong> theo lộ trình Python Core → NumPy → Pandas
                  → AI. Chỉ cần gõ đều 5 bài/ngày, sau 2 tuần bạn sẽ viết cú pháp cực kỳ tự nhiên!
                </p>
              </div>
              <span className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-black text-white">
                Hôm nay: {practicedTodayCount}/5 bài
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-indigo-200/70 pt-3 dark:border-indigo-900/60">
              <span className="text-[11px] font-bold text-indigo-800 dark:text-indigo-300">
                Chọn trọng tâm Combo:
              </span>
              <button
                type="button"
                onClick={() => setDailyTrackFilter('ALL')}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                  dailyTrackFilter === 'ALL'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                Tất cả ({PYTHON_CODE_DRILLS.length})
              </button>
              {PYTHON_TRACKS.map((tr) => {
                const count = PYTHON_CODE_DRILLS.filter((d) => d.track === tr.id).length;
                return (
                  <button
                    key={tr.id}
                    type="button"
                    onClick={() => setDailyTrackFilter(tr.id)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                      dailyTrackFilter === tr.id
                        ? TRACK_TONES[tr.tone].active
                        : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {tr.badge.replace(/^Phần \d+ · /, '')} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {dailyCombo.map(({ drill, reason }, idx) => {
              const rec = progressMap[drill.id];
              const doneToday = rec ? isSameLocalDay(rec.lastPracticedAt, Date.now()) : false;
              const trMeta = PYTHON_TRACKS.find((t) => t.id === drill.track)!;
              return (
                <div
                  key={drill.id}
                  className={`flex flex-col justify-between rounded-2xl border bg-white p-4 shadow-xs transition dark:bg-slate-900 ${
                    doneToday
                      ? 'border-emerald-300 dark:border-emerald-800'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-lg bg-slate-900 px-2 py-0.5 text-[11px] font-black text-white dark:bg-slate-700">
                          Nhiệm vụ {idx + 1}/5
                        </span>
                        <span
                          className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${TRACK_TONES[trMeta.tone].badge}`}
                        >
                          {drill.category}
                        </span>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                          doneToday
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                            : reason === 'Ôn lại cho nhớ lâu'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                              : 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300'
                        }`}
                      >
                        {doneToday ? '✓ Đã hoàn thành hôm nay' : reason}
                      </span>
                    </div>

                    <h3 className="text-sm font-black text-slate-900 dark:text-white">
                      {drill.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {drill.promptVi}
                    </p>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                    <span className="text-[11px] font-semibold text-slate-400">
                      {rec ? `Đã gõ ${rec.count} lần · Chuẩn ${rec.bestAccuracy}%` : 'Chưa luyện lần nào'}
                    </span>
                    <button
                      type="button"
                      onClick={() => openDrillForTyping(drill.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-extrabold text-white transition hover:bg-indigo-700"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      <span>{doneToday ? 'Gõ ôn thêm' : 'Vào gõ ngay'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== TAB 3: FOUNDATION CONCEPT LIBRARY ==================== */}
      {subTab === 'library' && (
        <div className="space-y-4">
          {/* Filter bar */}
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tra cứu khái niệm Python / NumPy / Pandas (vd: list comprehension, broadcasting, axis, argmax, merge...)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-8 pl-9 text-xs font-medium text-slate-900 outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-indigo-400 dark:focus:bg-slate-900"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setTrackFilter('ALL')}
                className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                  trackFilter === 'ALL'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                Tất cả 4 phần ({PYTHON_CODE_DRILLS.length})
              </button>
              {PYTHON_TRACKS.map((tr) => {
                const count = PYTHON_CODE_DRILLS.filter((d) => d.track === tr.id).length;
                return (
                  <button
                    key={tr.id}
                    type="button"
                    onClick={() => setTrackFilter(tr.id)}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                      trackFilter === tr.id
                        ? TRACK_TONES[tr.tone].active
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {tr.badge} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cards grouped nicely */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filteredDrills.map((d) => {
              const trMeta = PYTHON_TRACKS.find((t) => t.id === d.track)!;
              const rec = progressMap[d.id];
              return (
                <article
                  key={d.id}
                  className={`flex flex-col justify-between rounded-2xl border bg-white p-4 shadow-xs dark:bg-slate-900 ${TRACK_TONES[trMeta.tone].border}`}
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded bg-slate-900 px-1.5 py-0.5 text-[10px] font-black text-white dark:bg-slate-700">
                          #{String(d.order).padStart(2, '0')}
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${TRACK_TONES[trMeta.tone].badge}`}
                        >
                          {d.category}
                        </span>
                        {rec && rec.count > 0 && (
                          <span className="inline-flex items-center gap-0.5 rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" /> Đã gõ {rec.count}×
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => openDrillForTyping(d.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-extrabold text-white transition hover:bg-indigo-700"
                      >
                        <Keyboard className="h-3 w-3" />
                        <span>Luyện gõ ngay</span>
                      </button>
                    </div>

                    <div>
                      <h3 className="text-sm font-black text-slate-900 sm:text-base dark:text-white">
                        {d.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                        {d.conceptTitleVi}
                      </p>
                    </div>

                    <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3 font-mono text-[11.5px] leading-relaxed text-emerald-200">
                      <code>{d.code}</code>
                    </pre>

                    <p className="whitespace-pre-line text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {d.conceptSummaryVi}
                    </p>

                    <div className="rounded-xl bg-indigo-50/70 px-3 py-2 text-[11.5px] leading-relaxed text-indigo-950 dark:bg-indigo-950/35 dark:text-indigo-100">
                      <span className="inline-flex items-center gap-1 font-extrabold text-indigo-700 dark:text-indigo-300">
                        <Sparkles className="h-3 w-3" /> Kết nối AI:
                      </span>{' '}
                      {d.aiConnectionVi}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
