import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Check,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  GitBranch,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  Table2,
  Terminal,
} from 'lucide-react';
import {
  AI_ENG_PROJECTS,
  AI_ENG_QUARTERS,
  ARCHITECTURE_DECISIONS,
  PRODUCTION_CHECK_GROUPS,
} from '../data/aiEngineeringData';

const ROADMAP_TASKS_KEY = 'vocabStudio:aiEngRoadmap:v1';
const PROD_CHECKS_KEY = 'vocabStudio:aiEngProdChecks:v1';

type AiEngSubTab = 'roadmap' | 'projects' | 'checklist' | 'playbook';

interface AiEngineeringViewProps {
  onOpenPythonAiDrills?: () => void;
  onOpenAiConcepts?: () => void;
  onOpenPandasHub?: () => void;
}

const TONE_MAP: Record<
  'sky' | 'emerald' | 'violet' | 'rose' | 'amber',
  { badge: string; border: string; accentBg: string }
> = {
  sky: {
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300',
    border: 'border-sky-200/80 dark:border-sky-900/60',
    accentBg: 'bg-sky-600',
  },
  emerald: {
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
    border: 'border-emerald-200/80 dark:border-emerald-900/60',
    accentBg: 'bg-emerald-600',
  },
  violet: {
    badge: 'bg-violet-100 text-violet-800 dark:bg-violet-950/70 dark:text-violet-300',
    border: 'border-violet-200/80 dark:border-violet-900/60',
    accentBg: 'bg-violet-600',
  },
  rose: {
    badge: 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300',
    border: 'border-rose-200/80 dark:border-rose-900/60',
    accentBg: 'bg-rose-600',
  },
  amber: {
    badge: 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300',
    border: 'border-amber-200/80 dark:border-amber-900/60',
    accentBg: 'bg-amber-600',
  },
};

function loadSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function saveSet(key: string, set: Set<string>): void {
  try {
    localStorage.setItem(key, JSON.stringify(Array.from(set)));
  } catch {
    // ignore storage errors
  }
}

export function AiEngineeringView({
  onOpenPythonAiDrills,
  onOpenAiConcepts,
  onOpenPandasHub,
}: AiEngineeringViewProps) {
  const [subTab, setSubTab] = useState<AiEngSubTab>('roadmap');
  const [doneTasks, setDoneTasks] = useState<Set<string>>(() => loadSet(ROADMAP_TASKS_KEY));
  const [doneProdChecks, setDoneProdChecks] = useState<Set<string>>(() =>
    loadSet(PROD_CHECKS_KEY)
  );
  const [highlightedProjectId, setHighlightedProjectId] = useState<string | null>(null);

  const totalTasks = useMemo(
    () => AI_ENG_QUARTERS.reduce((sum, q) => sum + q.tasks.length, 0),
    []
  );
  const totalProdChecks = useMemo(
    () => PRODUCTION_CHECK_GROUPS.reduce((sum, g) => sum + g.checks.length, 0),
    []
  );

  const toggleTask = (id: string) => {
    setDoneTasks((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveSet(ROADMAP_TASKS_KEY, next);
      return next;
    });
  };

  const toggleProdCheck = (id: string) => {
    setDoneProdChecks((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveSet(PROD_CHECKS_KEY, next);
      return next;
    });
  };

  const jumpToProject = (projectId: string) => {
    setHighlightedProjectId(projectId);
    setSubTab('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const roadmapPct = Math.round((doneTasks.size / Math.max(1, totalTasks)) * 100);
  const prodPct = Math.round((doneProdChecks.size / Math.max(1, totalProdChecks)) * 100);

  return (
    <div className="space-y-6">
      {/* ==================== HERO BANNER ==================== */}
      <section className="relative overflow-hidden rounded-3xl border border-rose-200/70 bg-gradient-to-br from-slate-950 via-rose-950 to-indigo-950 p-5 text-white shadow-lg sm:p-7 dark:border-rose-900/60">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-60 w-60 rounded-full bg-rose-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-1/4 h-56 w-56 rounded-full bg-sky-500/15 blur-3xl"
        />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-rose-400/35 bg-rose-500/20 px-3 py-1 text-[11px] font-extrabold tracking-wide text-rose-200 uppercase">
              <Rocket className="h-3.5 w-3.5" />
              <span>AI Engineering 12-Month Career Track · Production First</span>
            </div>

            <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
              🚀 Lộ Trình AI Engineering 12 Tháng — Từ LLM API → RAG → Production Agent
            </h1>
            <p className="text-xs leading-relaxed text-rose-100/90 sm:text-sm">
              Thiết kế chuyên biệt cho mục tiêu{' '}
              <strong className="text-white">xây dựng &amp; vận hành ứng dụng AI thực tế</strong>:
              không sa lầy toán học hay train model từ đầu — dồn 80% thời gian vào{' '}
              <strong className="text-sky-300">FastAPI + Pydantic</strong>,{' '}
              <strong className="text-emerald-300">Hybrid RAG + Rerank</strong>,{' '}
              <strong className="text-amber-300">Tool Calling / MCP Agents</strong>, và{' '}
              <strong className="text-rose-300">Tracing, Evals &amp; Docker Deploy</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {onOpenPythonAiDrills && (
                <button
                  type="button"
                  onClick={onOpenPythonAiDrills}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500 px-3.5 py-2 text-xs font-black text-white shadow-sm transition hover:bg-rose-400"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>Luyện gõ 180 bài Code AI Engineering →</span>
                </button>
              )}
              {onOpenAiConcepts && (
                <button
                  type="button"
                  onClick={onOpenAiConcepts}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
                >
                  <Cpu className="h-3.5 w-3.5 text-sky-300" />
                  <span>36 Khái niệm AI &amp; 28 Labs</span>
                </button>
              )}
              {onOpenPandasHub && (
                <button
                  type="button"
                  onClick={onOpenPandasHub}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-emerald-200 backdrop-blur-xs transition hover:bg-white/20"
                >
                  <Table2 className="h-3.5 w-3.5" />
                  <span>Học Pandas</span>
                </button>
              )}
            </div>
          </div>

          {/* Progress Box */}
          <div className="w-full max-w-xs shrink-0 space-y-3 rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-xs">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-rose-100">
                <span>Tiến độ 4 Quý (12 tháng)</span>
                <span className="font-black text-sky-300">
                  {doneTasks.size}/{totalTasks} ({roadmapPct}%)
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-rose-400 transition-all duration-300"
                  style={{ width: `${roadmapPct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-rose-100">
                <span>Checklist Production Go-Live</span>
                <span className="font-black text-emerald-300">
                  {doneProdChecks.size}/{totalProdChecks} ({prodPct}%)
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-300 transition-all duration-300"
                  style={{ width: `${prodPct}%` }}
                />
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-rose-200/85">
              🎯 <strong>Nguyên tắc 1 năm:</strong> Mỗi quý phải <strong>deploy live 1 dự án thật</strong>{' '}
              lên Cloud (có link chạy thật + số liệu Eval), không chỉ để code nằm trong laptop!
            </p>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="relative mt-5 flex flex-wrap gap-1.5 border-t border-white/15 pt-4">
          {(
            [
              { id: 'roadmap', label: '🗺️ Lộ trình 4 Quý (12 Tháng)', icon: Compass },
              { id: 'projects', label: '🏗️ 4 Dự án Portfolio Production', icon: Layers },
              { id: 'checklist', label: `🛡️ ${totalProdChecks} Tiêu chí Go-Live`, icon: ShieldCheck },
              { id: 'playbook', label: '⚔️ Bản đồ Quyết định Kiến trúc', icon: GitBranch },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'bg-white/10 text-rose-100 hover:bg-white/20'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ==================== TAB 1: 4-QUARTER 12-MONTH ROADMAP ==================== */}
      {subTab === 'roadmap' && (
        <div className="space-y-5">
          {AI_ENG_QUARTERS.map((q) => {
            const tone = TONE_MAP[q.tone];
            const qDone = q.tasks.filter((t) => doneTasks.has(t.id)).length;
            const qComplete = qDone === q.tasks.length;
            const proj = AI_ENG_PROJECTS.find((p) => p.id === q.milestoneProjectId);

            return (
              <section
                key={q.id}
                className={`space-y-4 rounded-3xl border bg-white p-5 shadow-xs sm:p-6 dark:bg-slate-900 ${
                  qComplete ? 'border-emerald-300 dark:border-emerald-800' : tone.border
                }`}
              >
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-3 py-0.5 text-xs font-black ${tone.badge}`}>
                        {q.badge} · {q.months}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        ⏱ {q.focusRatio}
                      </span>
                    </div>
                    <h2 className="text-lg font-black text-slate-900 sm:text-xl dark:text-white">
                      {q.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                      {q.subtitle}
                    </p>
                  </div>

                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                    {qDone}/{q.tasks.length} hoàn thành
                  </span>
                </div>

                {/* Core Stack + Anti-Distraction Warning */}
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
                  <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 lg:col-span-6 dark:border-slate-800 dark:bg-slate-800/40">
                    <p className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Bộ công nghệ trọng tâm {q.badge}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {q.coreStack.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${tone.badge}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-3.5 lg:col-span-6 dark:border-amber-900/60 dark:bg-amber-950/30">
                    <p className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-amber-800 uppercase dark:text-amber-300">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span>Đừng sa lầy ở {q.badge}</span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-amber-950 dark:text-amber-100/90">
                      {q.skipNoticeVi}
                    </p>
                  </div>
                </div>

                {/* 3 Monthly Breakdown Cards */}
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  {q.monthlyPlan.map((m) => (
                    <div
                      key={m.month}
                      className="rounded-2xl border border-slate-200/90 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-950/50"
                    >
                      <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-black text-white dark:bg-slate-700">
                        {m.month}
                      </span>
                      <h3 className="mt-2 text-xs font-black text-slate-900 sm:text-[13px] dark:text-white">
                        {m.topic}
                      </h3>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-slate-600 dark:text-slate-400">
                        🎯 {m.outcome}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Interactive Checklist Tasks */}
                <div className="space-y-2">
                  <h3 className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Checklist thực hành bắt buộc ({qDone}/{q.tasks.length})
                  </h3>
                  {q.tasks.map((task) => {
                    const checked = doneTasks.has(task.id);
                    return (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => toggleTask(task.id)}
                        className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-xs transition ${
                          checked
                            ? 'border-emerald-200 bg-emerald-50/60 text-slate-500 line-through dark:border-emerald-900/50 dark:bg-emerald-950/25 dark:text-slate-400'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/30 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200 dark:hover:border-indigo-700 dark:hover:bg-slate-800'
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

                {/* Milestone Project Footer */}
                {proj && (
                  <div className="flex flex-col gap-3 rounded-2xl border border-indigo-200/80 bg-indigo-50/60 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-indigo-900/60 dark:bg-indigo-950/30">
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-extrabold tracking-wider text-indigo-700 uppercase dark:text-indigo-300">
                        🏗️ Dự án cột mốc kết thúc {q.badge}
                      </p>
                      <p className="text-sm font-black text-slate-900 dark:text-white">
                        {proj.title}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">{proj.tagline}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToProject(proj.id)}
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-indigo-700"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Xem Kiến trúc Dự án →</span>
                    </button>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* ==================== TAB 2: 4 PRODUCTION PORTFOLIO PROJECTS ==================== */}
      {subTab === 'projects' && (
        <div className="space-y-5">
          {AI_ENG_PROJECTS.map((proj) => {
            const isHighlighted = highlightedProjectId === proj.id;
            return (
              <article
                key={proj.id}
                className={`space-y-4 rounded-3xl border bg-white p-5 shadow-xs sm:p-6 dark:bg-slate-900 ${
                  isHighlighted
                    ? 'border-rose-400 ring-2 ring-rose-400/30 dark:border-rose-600'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-black text-white">
                        {proj.quarterBadge}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        ☁️ Deploy: {proj.deployTarget}
                      </span>
                    </div>
                    <h2 className="mt-2 text-lg font-black text-slate-900 sm:text-xl dark:text-white">
                      {proj.title}
                    </h2>
                    <p className="mt-0.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                      {proj.tagline}
                    </p>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                  <strong>Bài toán thực tế giải quyết:</strong> {proj.problemSolvedVi}
                </p>

                {/* Visual Architecture Flow */}
                <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950 p-4">
                  <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-extrabold tracking-wider text-sky-400 uppercase">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>Luồng Kiến trúc Hệ thống (System Architecture)</span>
                  </p>
                  <p className="font-mono text-xs leading-relaxed font-bold text-emerald-300 sm:text-[13px]">
                    {proj.architectureFlow}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Must-have Production Features + CV Metrics */}
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-7 dark:border-slate-800 dark:bg-slate-800/40">
                    <h3 className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Tính năng bắt buộc chuẩn Production
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                      {proj.mustHaveFeatures.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-4 lg:col-span-5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                    <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
                      <Award className="h-3.5 w-3.5" />
                      <span>Số liệu benchmark ghi vào CV / README</span>
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed font-medium text-emerald-950 dark:text-emerald-100">
                      {proj.cvMetricsVi}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* ==================== TAB 3: 24 PRODUCTION GO-LIVE CHECKLIST ==================== */}
      {subTab === 'checklist' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-black text-emerald-950 sm:text-base dark:text-emerald-100">
                  🛡️ {totalProdChecks} Tiêu chí phân biệt "Demo đồ chơi" vs "AI Production thật"
                </h2>
                <p className="mt-0.5 text-xs text-emerald-900/80 dark:text-emerald-200/85">
                  Trước khi deploy bất kỳ ứng dụng LLM, RAG hay Agent nào cho người dùng thật, hãy rà
                  soát và tích đủ 4 nhóm kiểm tra này.
                </p>
              </div>
              <span className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-black text-white">
                Đạt {doneProdChecks.size}/{totalProdChecks} ({prodPct}%)
              </span>
            </div>
          </div>

          {PRODUCTION_CHECK_GROUPS.map((group) => {
            const tone = TONE_MAP[group.tone];
            const gDone = group.checks.filter((c) => doneProdChecks.has(c.id)).length;
            return (
              <section
                key={group.id}
                className={`space-y-3 rounded-3xl border bg-white p-5 shadow-xs dark:bg-slate-900 ${tone.border}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white">
                      {group.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{group.subtitle}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${tone.badge}`}>
                    {gDone}/{group.checks.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {group.checks.map((item) => {
                    const checked = doneProdChecks.has(item.id);
                    return (
                      <div
                        key={item.id}
                        onClick={() => toggleProdCheck(item.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleProdCheck(item.id);
                          }
                        }}
                        className={`cursor-pointer rounded-2xl border p-3.5 transition ${
                          checked
                            ? 'border-emerald-300 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/25'
                            : 'border-slate-200 bg-slate-50/60 hover:border-indigo-300 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-indigo-700 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4
                            className={`text-xs font-black sm:text-[13px] ${
                              checked
                                ? 'text-emerald-900 line-through decoration-emerald-500/60 dark:text-emerald-200'
                                : 'text-slate-900 dark:text-white'
                            }`}
                          >
                            {item.title}
                          </h4>
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                              checked
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5" />}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                          <strong className="text-rose-700 dark:text-rose-400">Tại sao:</strong>{' '}
                          {item.whyVi}
                        </p>
                        <p className="mt-1 text-[11.5px] leading-relaxed text-slate-700 dark:text-slate-200">
                          <strong className="text-emerald-700 dark:text-emerald-400">
                            Cách làm:
                          </strong>{' '}
                          {item.howVi}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* ==================== TAB 4: ARCHITECTURE DECISION PLAYBOOK ==================== */}
      {subTab === 'playbook' && (
        <div className="space-y-5">
          {ARCHITECTURE_DECISIONS.map((card) => (
            <section
              key={card.id}
              className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <h2 className="text-base font-black text-slate-900 sm:text-lg dark:text-white">
                  ⚔️ {card.title}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {card.questionVi}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {card.options.map((opt) => (
                  <div
                    key={opt.name}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="space-y-2">
                      <h3 className="text-sm font-black text-indigo-800 dark:text-indigo-300">
                        {opt.name}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                        <strong className="text-emerald-700 dark:text-emerald-400">
                          ✅ Nên dùng khi:
                        </strong>{' '}
                        {opt.whenToUseVi}
                      </p>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        <strong className="text-rose-700 dark:text-rose-400">
                          ⚠️ Tránh khi:
                        </strong>{' '}
                        {opt.avoidWhenVi}
                      </p>
                    </div>
                    <p className="mt-3 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700">
                      ⚡ Chi phí / Độ trễ: {opt.costLatency}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/70 px-4 py-3 text-xs leading-relaxed text-indigo-950 dark:border-indigo-900/60 dark:bg-indigo-950/35 dark:text-indigo-100">
                <span className="inline-flex items-center gap-1 font-black text-indigo-700 dark:text-indigo-300">
                  <Sparkles className="h-3.5 w-3.5" /> Nguyên tắc vàng của AI Engineer:
                </span>{' '}
                {card.ruleOfThumbVi}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
