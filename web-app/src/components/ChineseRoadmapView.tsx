import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  Compass,
  Flag,
  GraduationCap,
  Sparkles,
  Target,
} from 'lucide-react';
import type { AppMode } from '../types';
import type { ChineseHskStageId } from '../data/chineseHskTypes';
import {
  DAILY_STUDY_PLANS,
  ROADMAP_52_WEEKS,
  ROADMAP_STAGES,
  TEXTBOOK_RECOMMENDATIONS,
  WEEKLY_5_1_1_RHYTHM,
  type RoadmapStageId,
} from '../data/chineseRoadmapData';
import {
  CHINESE_PROGRESS_UPDATED_EVENT,
  computeCurrentStudyWeek,
  loadChineseProgress,
  setChineseDailyMinutes,
  setChineseStartDate,
  toggleChineseWeekCompleted,
  type ChineseProgressStore,
  type DailyStudyBudget,
} from '../utils/chineseProgress';
import { CLOUD_PROGRESS_UPDATED_EVENT } from '../utils/cloudProgressSync';

interface ChineseRoadmapViewProps {
  onNavigate: (mode: AppMode) => void;
  onOpenHskStage: (stage: ChineseHskStageId) => void;
}

const STAGE_TONE_CLASSES: Record<
  'rose' | 'amber' | 'emerald' | 'indigo' | 'violet',
  {
    badge: string;
    border: string;
    bar: string;
    activePill: string;
  }
> = {
  rose: {
    badge: 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300',
    border: 'border-rose-200/80 dark:border-rose-900/60',
    bar: 'bg-rose-500',
    activePill: 'bg-rose-600 text-white shadow-xs',
  },
  amber: {
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
    border: 'border-amber-200/80 dark:border-amber-900/60',
    bar: 'bg-amber-500',
    activePill: 'bg-amber-600 text-white shadow-xs',
  },
  emerald: {
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
    border: 'border-emerald-200/80 dark:border-emerald-900/60',
    bar: 'bg-emerald-500',
    activePill: 'bg-emerald-600 text-white shadow-xs',
  },
  indigo: {
    badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300',
    border: 'border-indigo-200/80 dark:border-indigo-900/60',
    bar: 'bg-indigo-500',
    activePill: 'bg-indigo-600 text-white shadow-xs',
  },
  violet: {
    badge: 'bg-violet-100 text-violet-800 dark:bg-violet-950/70 dark:text-violet-300',
    border: 'border-violet-200/80 dark:border-violet-900/60',
    bar: 'bg-violet-500',
    activePill: 'bg-violet-600 text-white shadow-xs',
  },
};

export function ChineseRoadmapView({
  onNavigate,
  onOpenHskStage,
}: ChineseRoadmapViewProps) {
  const [progress, setProgress] = useState<ChineseProgressStore>(() => loadChineseProgress());
  const [selectedStage, setSelectedStage] = useState<RoadmapStageId | 'ALL'>('ALL');
  const [expandedWeek, setExpandedWeek] = useState<number | null>(() =>
    computeCurrentStudyWeek(loadChineseProgress().startDate)
  );

  useEffect(() => {
    const sync = () => setProgress(loadChineseProgress());
    window.addEventListener(CHINESE_PROGRESS_UPDATED_EVENT, sync);
    window.addEventListener(CLOUD_PROGRESS_UPDATED_EVENT, sync);
    return () => {
      window.removeEventListener(CHINESE_PROGRESS_UPDATED_EVENT, sync);
      window.removeEventListener(CLOUD_PROGRESS_UPDATED_EVENT, sync);
    };
  }, []);

  const currentWeek = useMemo(
    () => computeCurrentStudyWeek(progress.startDate),
    [progress.startDate]
  );

  const completedWeekSet = useMemo(
    () => new Set(progress.completedWeeks),
    [progress.completedWeeks]
  );

  const overallPercent = Math.round((completedWeekSet.size / 52) * 100);

  const activePlanBlocks = DAILY_STUDY_PLANS[progress.dailyMinutes];

  const visibleWeeks = useMemo(() => {
    if (selectedStage === 'ALL') return ROADMAP_52_WEEKS;
    return ROADMAP_52_WEEKS.filter((w) => w.stageId === selectedStage);
  }, [selectedStage]);

  const handleTriggerAction = (mode: AppMode, stage?: ChineseHskStageId) => {
    if (mode === 'chinese-hsk' && stage) {
      onOpenHskStage(stage);
      return;
    }
    onNavigate(mode);
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-rose-200/80 bg-gradient-to-br from-rose-700 via-red-700 to-amber-700 p-5 text-white shadow-md sm:p-7 dark:border-rose-900/60 dark:from-rose-950 dark:via-red-950 dark:to-amber-950">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-amber-300/15 blur-2xl"
        />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold tracking-wide text-amber-100 ring-1 ring-white/25 backdrop-blur-xs">
              <Compass className="h-3.5 w-3.5" />
              <span>LỘ TRÌNH 1 NĂM (52 TUẦN) · CHỮ GIẢN THỂ · HSK 1 → HSK 3+ / TIỀN HSK 4</span>
            </div>
            <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
              Tự học Tiếng Trung từ số 0 trong 12 tháng
            </h1>
            <p className="text-xs leading-relaxed text-rose-100/95 sm:text-sm">
              Thiết kế tối ưu cho nhịp <strong>1–2 giờ/ngày</strong> (5 ngày học mới · 1 ngày ôn · 1
              ngày tự kiểm tra), cân bằng cả <strong>giao tiếp thực tế</strong> lẫn{' '}
              <strong>nền tảng chuẩn HSK</strong>. Mọi tiến độ tuần, bộ thủ và từ vựng đều tự động
              đồng bộ giữa máy tính và điện thoại.
            </p>
          </div>

          {/* Live Year Progress Box */}
          <div className="w-full max-w-sm shrink-0 rounded-2xl border border-white/20 bg-black/20 p-4 backdrop-blur-xs">
            <div className="flex items-center justify-between text-xs font-bold text-rose-100">
              <span>Tiến độ 52 tuần</span>
              <span className="text-base font-black text-amber-300">
                {completedWeekSet.size}/52 tuần ({overallPercent}%)
              </span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-300 via-yellow-300 to-emerald-300 transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
              <div className="rounded-xl bg-white/10 px-2 py-1.5">
                <p className="text-rose-200">Tuần hiện tại</p>
                <p className="text-sm font-black text-white">Tuần {currentWeek}</p>
              </div>
              <div className="rounded-xl bg-white/10 px-2 py-1.5">
                <p className="text-rose-200">Bộ thủ thuộc</p>
                <p className="text-sm font-black text-amber-200">
                  {progress.masteredRadicals.length}/55
                </p>
              </div>
              <div className="rounded-xl bg-white/10 px-2 py-1.5">
                <p className="text-rose-200">Từ HSK thuộc</p>
                <p className="text-sm font-black text-emerald-200">
                  {progress.masteredWords.length}/540
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-2.5 text-[11px]">
              <label className="flex items-center gap-1.5 font-semibold text-rose-100">
                <CalendarDays className="h-3.5 w-3.5 text-amber-300" />
                <span>Ngày bắt đầu:</span>
                <input
                  type="date"
                  value={progress.startDate}
                  onChange={(e) => {
                    if (e.target.value) setProgress(setChineseStartDate(e.target.value));
                  }}
                  className="rounded-lg border border-white/25 bg-slate-900/60 px-2 py-0.5 text-[11px] font-bold text-white outline-none focus:border-amber-300"
                />
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Jump Cards: 5 Stages Overview */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-black text-slate-900 dark:text-white">
            <Flag className="h-4 w-4 text-rose-600 dark:text-rose-400" />
            Tổng quan 5 Chặng trong 12 Tháng
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Bấm vào từng chặng để lọc danh sách tuần bên dưới hoặc mở thẳng bài học
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-5">
          {ROADMAP_STAGES.map((stage) => {
            const [wStart, wEnd] = stage.weeksRange;
            const totalW = wEnd - wStart + 1;
            let doneW = 0;
            for (let w = wStart; w <= wEnd; w++) {
              if (completedWeekSet.has(w)) doneW += 1;
            }
            const pct = Math.round((doneW / totalW) * 100);
            const tone = STAGE_TONE_CLASSES[stage.colorTone];
            const isActiveStage = selectedStage === stage.id;
            const isCurrentStage = currentWeek >= wStart && currentWeek <= wEnd;

            return (
              <div
                key={stage.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-4 shadow-xs transition dark:bg-slate-900 ${
                  isActiveStage
                    ? 'border-rose-500 ring-2 ring-rose-500/20 dark:border-rose-400'
                    : tone.border
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${tone.badge}`}
                    >
                      {stage.badge}
                    </span>
                    {isCurrentStage && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        Đang học
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-sm font-black text-slate-900 dark:text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {stage.period} · {stage.vocabTarget}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {stage.goal}
                  </p>
                </div>

                <div className="mt-3 space-y-2.5 border-t border-slate-100 pt-2.5 dark:border-slate-800">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      <span>Hoàn thành</span>
                      <span>
                        {doneW}/{totalW} tuần ({pct}%)
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all ${tone.bar}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        handleTriggerAction(
                          stage.recommendedAction.mode,
                          stage.recommendedAction.stage
                        )
                      }
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-slate-900 px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-slate-800 dark:bg-rose-600 dark:hover:bg-rose-500"
                    >
                      <span>{stage.recommendedAction.label}</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedStage((cur) => (cur === stage.id ? 'ALL' : stage.id))
                      }
                      className="rounded-xl border border-slate-200 px-2.5 py-1.5 text-[11px] font-bold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      {isActiveStage ? 'Tất cả' : 'Xem tuần'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Daily Study Budget (60 / 90 / 120 mins) + 5-1-1 Weekly Rhythm */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-black text-slate-900 dark:text-white">
                <Clock className="h-4 w-4 text-amber-500" />
                Khung giờ học chuẩn mỗi ngày (1–2 giờ)
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Chọn quỹ thời gian phù hợp với lịch làm việc/học tập của bạn hôm nay:
              </p>
            </div>
            <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              {([60, 90, 120] as DailyStudyBudget[]).map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setProgress(setChineseDailyMinutes(mins))}
                  className={`rounded-lg px-2.5 py-1 text-xs font-extrabold transition ${
                    progress.dailyMinutes === mins
                      ? 'bg-rose-600 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {mins === 60 ? '1 giờ' : mins === 90 ? '1.5 giờ' : '2 giờ'}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            {activePlanBlocks.map((block, idx) => (
              <div
                key={block.label}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div className="flex h-10 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300">
                  <span className="text-sm font-black leading-none">{block.minutes}p</span>
                  <span className="mt-0.5 text-[9px] font-bold uppercase">Bước {idx + 1}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {block.label}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                    {block.activity}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                    💡 {block.tip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          {/* 5-1-1 Weekly Rhythm */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-sm font-black text-slate-900 dark:text-white">
              <Target className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Nhịp học vàng 5 – 1 – 1 mỗi tuần
            </h2>
            <div className="mt-3 space-y-2.5">
              {WEEKLY_5_1_1_RHYTHM.map((item) => (
                <div
                  key={item.days}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {item.days}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Textbooks */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-sm font-black text-slate-900 dark:text-white">
              <BookOpen className="h-4 w-4 text-indigo-500" />
              Giáo trình gợi ý học song song
            </h2>
            <div className="mt-2.5 space-y-2">
              {TEXTBOOK_RECOMMENDATIONS.map((tb) => (
                <div
                  key={tb.name}
                  className="rounded-xl bg-slate-50/70 px-3 py-2 text-xs dark:bg-slate-800/40"
                >
                  <p className="font-extrabold text-slate-900 dark:text-white">{tb.name}</p>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                    {tb.bestFor}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 52-Week Detailed Interactive Checklist */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-base font-black text-slate-900 dark:text-white">
              <GraduationCap className="h-4 w-4 text-rose-600 dark:text-rose-400" />
              Chi tiết 52 Tuần Học (Bấm dấu ✓ để chốt hoàn thành từng tuần)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Đang hiển thị {visibleWeeks.length}/52 tuần · Tuần hiện tại theo ngày bắt đầu:{' '}
              <strong className="text-rose-600 dark:text-rose-400">Tuần {currentWeek}</strong>
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedStage('ALL')}
              className={`rounded-xl px-2.5 py-1 text-xs font-bold transition ${
                selectedStage === 'ALL'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              Tất cả (52)
            </button>
            {ROADMAP_STAGES.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setSelectedStage(st.id)}
                className={`rounded-xl px-2.5 py-1 text-xs font-bold transition ${
                  selectedStage === st.id
                    ? STAGE_TONE_CLASSES[st.colorTone].activePill
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {st.badge.split('·')[0].trim()}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          {visibleWeeks.map((plan) => {
            const isDone = completedWeekSet.has(plan.week);
            const isCurrent = plan.week === currentWeek;
            const isExpanded = expandedWeek === plan.week;
            const stageObj = ROADMAP_STAGES.find((s) => s.id === plan.stageId)!;
            const tone = STAGE_TONE_CLASSES[stageObj.colorTone];

            return (
              <div
                key={plan.week}
                className={`rounded-2xl border transition ${
                  isCurrent
                    ? 'border-rose-400 bg-rose-50/40 ring-1 ring-rose-400/30 dark:border-rose-600 dark:bg-rose-950/20'
                    : isDone
                      ? 'border-emerald-200/80 bg-emerald-50/30 dark:border-emerald-900/50 dark:bg-emerald-950/15'
                      : 'border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900/70'
                }`}
              >
                <div className="flex items-start gap-3 p-3.5 sm:items-center">
                  <button
                    type="button"
                    onClick={() => setProgress(toggleChineseWeekCompleted(plan.week))}
                    aria-label={`Đánh dấu hoàn thành Tuần ${plan.week}`}
                    className={`mt-0.5 shrink-0 rounded-full p-0.5 transition sm:mt-0 ${
                      isDone
                        ? 'text-emerald-600 hover:text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-300 hover:text-rose-500 dark:text-slate-600 dark:hover:text-rose-400'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setExpandedWeek(isExpanded ? null : plan.week)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-black text-white dark:bg-slate-700">
                        Tuần {plan.week} · Tháng {plan.month}
                      </span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${tone.badge}`}>
                        {stageObj.badge.split('·')[0].trim()}
                      </span>
                      {isCurrent && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                          <Sparkles className="h-2.5 w-2.5" /> Tuần hiện tại
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-1 text-sm font-extrabold ${
                        isDone
                          ? 'text-emerald-900 line-through decoration-emerald-500/50 dark:text-emerald-200'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {plan.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      Trọng tâm: {plan.focus}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTriggerAction(plan.actionMode, plan.actionStage)}
                    className="hidden shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 sm:inline-flex dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-rose-700 dark:hover:bg-rose-950/50 dark:hover:text-rose-300"
                  >
                    <span>{plan.actionLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {isExpanded && (
                  <div className="border-t border-slate-200/70 bg-white/70 px-4 py-3 text-xs dark:border-slate-800/80 dark:bg-slate-950/40">
                    <p className="font-bold text-emerald-700 dark:text-emerald-400">
                      🎯 Đầu ra cuối tuần: {plan.targetOutcome}
                    </p>
                    <ul className="mt-2 space-y-1 text-slate-600 dark:text-slate-300">
                      {plan.dailyTasks.map((task) => (
                        <li key={task} className="flex items-start gap-2">
                          <span className="mt-0.5 text-rose-500">•</span>
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleTriggerAction(plan.actionMode, plan.actionStage)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-rose-700"
                      >
                        <span>{plan.actionLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setProgress(toggleChineseWeekCompleted(plan.week))}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                      >
                        {isDone ? 'Bỏ đánh dấu hoàn thành' : '✓ Đánh dấu đã xong Tuần ' + plan.week}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
