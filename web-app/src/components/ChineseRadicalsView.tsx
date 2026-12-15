import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  HelpCircle,
  ListOrdered,
  PenTool,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  CHINESE_RADICALS,
  CHINESE_STROKES,
  RADICAL_GROUP_LABELS,
  STROKE_ORDER_RULES,
  type ChineseRadicalItem,
  type RadicalGroupId,
} from '../data/chineseRadicalsData';
import { speakMandarinHanzi } from '../utils/mandarinAudio';
import {
  CHINESE_PROGRESS_UPDATED_EVENT,
  loadChineseProgress,
  toggleChineseRadicalMastered,
  type ChineseProgressStore,
} from '../utils/chineseProgress';
import { CLOUD_PROGRESS_UPDATED_EVENT } from '../utils/cloudProgressSync';

type RadicalsSubTab = 'strokes' | 'rules' | 'radicals' | 'quiz';

interface RadicalQuizQuestion {
  target: ChineseRadicalItem;
  options: ChineseRadicalItem[];
}

function buildRadicalQuestion(pool: ChineseRadicalItem[]): RadicalQuizQuestion {
  const target = pool[Math.floor(Math.random() * pool.length)];
  const distractors = pool
    .filter((r) => r.id !== target.id && r.meaningVi !== target.meaningVi)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const options = [target, ...distractors].sort(() => Math.random() - 0.5);
  return { target, options };
}

export function ChineseRadicalsView() {
  const [subTab, setSubTab] = useState<RadicalsSubTab>('radicals');
  const [groupFilter, setGroupFilter] = useState<RadicalGroupId | 'ALL'>('ALL');
  const [search, setSearch] = useState('');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [progress, setProgress] = useState<ChineseProgressStore>(() => loadChineseProgress());

  // Quiz state
  const [question, setQuestion] = useState<RadicalQuizQuestion>(() =>
    buildRadicalQuestion(CHINESE_RADICALS)
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    const sync = () => setProgress(loadChineseProgress());
    window.addEventListener(CHINESE_PROGRESS_UPDATED_EVENT, sync);
    window.addEventListener(CLOUD_PROGRESS_UPDATED_EVENT, sync);
    return () => {
      window.removeEventListener(CHINESE_PROGRESS_UPDATED_EVENT, sync);
      window.removeEventListener(CLOUD_PROGRESS_UPDATED_EVENT, sync);
    };
  }, []);

  const masteredSet = useMemo(
    () => new Set(progress.masteredRadicals),
    [progress.masteredRadicals]
  );

  const filteredRadicals = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CHINESE_RADICALS.filter((r) => {
      if (groupFilter !== 'ALL' && r.group !== groupFilter) return false;
      if (onlyUnmastered && masteredSet.has(r.id)) return false;
      if (!q) return true;
      return (
        r.radical.includes(q) ||
        (r.variants && r.variants.includes(q)) ||
        r.hanViet.toLowerCase().includes(q) ||
        r.pinyin.toLowerCase().includes(q) ||
        r.meaningVi.toLowerCase().includes(q) ||
        r.examples.some((ex) => ex.hanzi.includes(q) || ex.vi.toLowerCase().includes(q))
      );
    });
  }, [groupFilter, masteredSet, onlyUnmastered, search]);

  const handleAnswerQuiz = (opt: ChineseRadicalItem) => {
    if (selectedId) return;
    setSelectedId(opt.id);
    const isCorrect = opt.id === question.target.id;
    setQuizScore((s) => ({ correct: s.correct + (isCorrect ? 1 : 0), total: s.total + 1 }));
    if (question.target.examples[0]) {
      speakMandarinHanzi(question.target.examples[0].hanzi);
    }
  };

  const handleNextQuiz = () => {
    setSelectedId(null);
    setQuestion(buildRadicalQuestion(CHINESE_RADICALS));
  };

  const basicStrokes = CHINESE_STROKES.filter((s) => s.category === 'basic');
  const compoundStrokes = CHINESE_STROKES.filter((s) => s.category === 'compound');

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <section className="rounded-3xl border border-rose-200/80 bg-gradient-to-r from-rose-50 via-white to-amber-50/70 p-5 shadow-xs sm:p-6 dark:border-rose-900/60 dark:from-rose-950/40 dark:via-slate-900 dark:to-amber-950/30">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-extrabold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
              <PenTool className="h-3 w-3" /> Chặng 1 · Tuần 3 – 4 (Chữ Giản thể)
            </span>
            <h1 className="mt-1.5 text-xl font-black text-slate-900 sm:text-2xl dark:text-white">
              Nét Chữ Hán, Quy tắc Thứ tự Nét &amp; 55 Bộ thủ Vàng
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              Nhớ vững 16 nét cơ bản, 7 quy tắc viết và 55 bộ thủ cốt lõi giúp bạn đoán nghĩa và nhớ
              mặt chữ Hán nhanh gấp 3 lần khi học HSK 1–4.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-rose-200/80 bg-white/90 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/90">
            <div>
              <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                Bộ thủ đã thuộc
              </p>
              <p className="text-xl font-black text-rose-600 dark:text-rose-400">
                {masteredSet.size} / {CHINESE_RADICALS.length}
              </p>
            </div>
          </div>
        </div>

        {/* Sub-tabs */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {(
            [
              { id: 'radicals', label: `55 Bộ thủ Vàng (${CHINESE_RADICALS.length})`, icon: BookOpen },
              { id: 'strokes', label: '16 Nét Cơ bản & Ghép', icon: PenTool },
              { id: 'rules', label: '7 Quy tắc Thứ tự Nét', icon: ListOrdered },
              { id: 'quiz', label: 'Quiz Bộ thủ', icon: HelpCircle },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: 55 RADICALS */}
      {subTab === 'radicals' && (
        <section className="space-y-4">
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm bộ thủ, Hán-Việt, nghĩa (vd: 氵, thủy, nước, 讠)..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-xs font-medium outline-none focus:border-rose-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-rose-400 dark:focus:bg-slate-900"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setOnlyUnmastered((v) => !v)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                  onlyUnmastered
                    ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {onlyUnmastered ? 'Đang lọc: Chưa thuộc' : 'Hiện tất cả'}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setGroupFilter('ALL')}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                groupFilter === 'ALL'
                  ? 'bg-rose-600 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              Tất cả ({CHINESE_RADICALS.length})
            </button>
            {(Object.keys(RADICAL_GROUP_LABELS) as RadicalGroupId[]).map((gid) => {
              const cnt = CHINESE_RADICALS.filter((r) => r.group === gid).length;
              return (
                <button
                  key={gid}
                  type="button"
                  onClick={() => setGroupFilter(gid)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    groupFilter === gid
                      ? 'bg-rose-600 text-white'
                      : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {RADICAL_GROUP_LABELS[gid]} ({cnt})
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {filteredRadicals.map((rad) => {
              const isMastered = masteredSet.has(rad.id);
              return (
                <article
                  key={rad.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 shadow-xs transition ${
                    isMastered
                      ? 'border-emerald-300/80 bg-emerald-50/35 dark:border-emerald-800/70 dark:bg-emerald-950/20'
                      : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border border-rose-200 bg-rose-50 text-3xl font-black text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/60 dark:text-rose-300">
                          <span>{rad.radical}</span>
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-sm font-black text-slate-900 dark:text-white">
                              Bộ {rad.hanViet}
                            </span>
                            {rad.variants && (
                              <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-xs font-black text-amber-900 dark:bg-amber-950/80 dark:text-amber-300">
                                Biến thể: {rad.variants}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                            {rad.pinyin} · {rad.strokes} nét
                          </p>
                          <p className="mt-0.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                            {rad.meaningVi}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setProgress(toggleChineseRadicalMastered(rad.id))}
                        className={`shrink-0 rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                          isMastered
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                        }`}
                      >
                        {isMastered ? '✓ Đã thuộc' : 'Đánh dấu'}
                      </button>
                    </div>

                    <p className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                      💡 {rad.tipVi}
                    </p>
                  </div>

                  <div className="mt-3 border-t border-slate-100 pt-2.5 dark:border-slate-800">
                    <p className="mb-1.5 text-[10px] font-extrabold tracking-wide text-slate-400 uppercase">
                      Chữ ghép quen thuộc (bấm để nghe):
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {rad.examples.map((ex) => (
                        <button
                          key={ex.hanzi}
                          type="button"
                          onClick={() => speakMandarinHanzi(ex.hanzi)}
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 py-1 text-xs transition hover:border-rose-300 hover:bg-rose-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-rose-700 dark:hover:bg-rose-950/50"
                          title={`Nghe phát âm ${ex.hanzi} (${ex.pinyin})`}
                        >
                          <span className="text-sm font-black text-slate-900 dark:text-white">
                            {ex.hanzi}
                          </span>
                          <span className="text-[11px] text-rose-600 dark:text-rose-400">
                            {ex.pinyin}
                          </span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            · {ex.vi}
                          </span>
                          <Volume2 className="h-3 w-3 text-slate-400" />
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 2: 16 STROKES */}
      {subTab === 'strokes' && (
        <div className="space-y-6">
          {[
            {
              title: '8 Nét cơ bản (基本笔画) — Nền móng của mọi chữ Hán',
              items: basicStrokes,
            },
            {
              title: '8 Nét ghép thông dụng nhất (复合笔画)',
              items: compoundStrokes,
            },
          ].map((sec) => (
            <section key={sec.title} className="space-y-3">
              <h2 className="text-sm font-black text-slate-900 dark:text-white">{sec.title}</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {sec.items.map((st) => (
                  <div
                    key={st.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-2xl font-black text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                        {st.glyph}
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-900 dark:text-white">
                          {st.nameVi}
                        </p>
                        <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                          {st.nameZh} ({st.pinyin})
                        </p>
                      </div>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {st.directionVi}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-2.5 dark:border-slate-800">
                      {st.examples.map((ex) => (
                        <button
                          key={ex.hanzi}
                          type="button"
                          onClick={() => speakMandarinHanzi(ex.hanzi)}
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-xs font-bold text-slate-800 transition hover:bg-rose-100 hover:text-rose-800 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-rose-950 dark:hover:text-rose-300"
                        >
                          <span className="text-sm font-black">{ex.hanzi}</span>
                          <span className="text-[10px] opacity-75">{ex.vi}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* TAB 3: 7 STROKE-ORDER RULES */}
      {subTab === 'rules' && (
        <section className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {STROKE_ORDER_RULES.map((rule) => (
            <div
              key={rule.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-sm font-black text-white">
                  {rule.order}
                </span>
                <div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">
                    {rule.titleVi}
                  </h3>
                  <p className="text-xs font-bold text-rose-600 dark:text-rose-400">
                    {rule.titleZh}
                  </p>
                </div>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {rule.descVi}
              </p>
              <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                {rule.examples.map((ex) => (
                  <button
                    key={ex.hanzi}
                    type="button"
                    onClick={() => speakMandarinHanzi(ex.hanzi)}
                    className="flex w-full items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-left text-xs transition hover:bg-rose-50 dark:bg-slate-800/60 dark:hover:bg-rose-950/40"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-black text-slate-900 dark:text-white">
                        {ex.hanzi}
                      </span>
                      <span className="font-semibold text-rose-600 dark:text-rose-400">
                        {ex.pinyin}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">({ex.vi})</span>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-slate-700 dark:text-slate-200">
                      {ex.breakdown}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* TAB 4: RADICAL QUIZ */}
      {subTab === 'quiz' && (
        <section className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              Quiz Nhận diện 55 Bộ thủ Vàng
            </span>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              Đúng: {quizScore.correct}/{quizScore.total}
            </span>
          </div>

          <div className="mt-6">
            <p className="text-xs font-bold tracking-wide text-slate-400 uppercase">
              Bộ thủ này có âm Hán-Việt và nghĩa gốc là gì?
            </p>
            <div className="mx-auto mt-3 flex h-28 w-28 items-center justify-center rounded-3xl border-2 border-rose-200 bg-rose-50 text-6xl font-black text-rose-700 shadow-xs dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
              {question.target.radical}
            </div>
            {question.target.variants && (
              <p className="mt-2 text-xs font-bold text-amber-700 dark:text-amber-300">
                Biến thể: {question.target.variants}
              </p>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {question.options.map((opt) => {
              const isChosen = selectedId === opt.id;
              const isRight = opt.id === question.target.id;
              let cls =
                'border-slate-200 bg-slate-50 text-slate-800 hover:border-rose-400 hover:bg-rose-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-rose-500 dark:hover:bg-rose-950/50';
              if (selectedId) {
                if (isRight) {
                  cls =
                    'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200';
                } else if (isChosen) {
                  cls =
                    'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-200';
                } else {
                  cls =
                    'border-slate-200 bg-slate-50/50 text-slate-400 opacity-60 dark:border-slate-800 dark:bg-slate-900';
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(selectedId)}
                  onClick={() => handleAnswerQuiz(opt)}
                  className={`rounded-2xl border-2 p-3 text-left transition ${cls}`}
                >
                  <p className="text-sm font-black">Bộ {opt.hanViet}</p>
                  <p className="mt-0.5 text-xs font-medium opacity-90">{opt.meaningVi}</p>
                </button>
              );
            })}
          </div>

          {selectedId && (
            <div className="mt-5 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left text-xs dark:border-slate-800 dark:bg-slate-800/60">
              <p className="font-bold text-slate-900 dark:text-white">
                <CheckCircle2 className="mr-1 inline h-4 w-4 text-emerald-500" />
                {question.target.radical} ({question.target.pinyin}) — Bộ {question.target.hanViet}:{' '}
                {question.target.meaningVi}
              </p>
              <p className="text-slate-600 dark:text-slate-300">💡 {question.target.tipVi}</p>
              <div className="flex flex-wrap gap-1.5">
                {question.target.examples.map((ex) => (
                  <button
                    key={ex.hanzi}
                    type="button"
                    onClick={() => speakMandarinHanzi(ex.hanzi)}
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 font-bold text-slate-800 shadow-2xs dark:bg-slate-900 dark:text-slate-100"
                  >
                    <span>{ex.hanzi}</span>
                    <span className="text-rose-600 dark:text-rose-400">{ex.pinyin}</span>
                    <span className="text-slate-500">({ex.vi})</span>
                  </button>
                ))}
              </div>
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleNextQuiz}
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
