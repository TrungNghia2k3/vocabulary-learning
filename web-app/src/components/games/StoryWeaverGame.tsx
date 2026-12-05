import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Eye,
  EyeOff,
  PenTool,
  RefreshCw,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import type { Accent, VocabItem } from '../../types';
import { speakParagraphQueue, speakText, stopSpeaking } from '../../utils/speech';
import {
  playErrorThud,
  playMatchChime,
  playTileTap,
  playVictoryFanfare,
} from '../../utils/gameSfx';

interface StoryWeaverGameProps {
  items: VocabItem[];
  learnedIds: Set<string>;
  onToggleLearned: (id: string) => void;
  accent: Accent;
  onEarnXp: (amount: number, combo: number) => void;
}

type ThemeId = 'cafe' | 'travel' | 'office' | 'journal';
type GlossStage = 'show' | 'blur' | 'off';

interface StoryTheme {
  id: ThemeId;
  emoji: string;
  label: string;
  titleEn: string;
  titleVi: string;
  introEn: string;
  introVi: string;
  speakers: string[];
  bridges: Array<{ en: string; vi: string }>;
  outroEn: string;
  outroVi: string;
}

const STORY_THEMES: StoryTheme[] = [
  {
    id: 'cafe',
    emoji: '☕',
    label: 'Quán Cà Phê',
    titleEn: 'Saturday Catch-Up at Corner Brew',
    titleVi: 'Chuyện phiếm cuối tuần ở quán cà phê góc phố',
    introEn:
      'Alex and Sam finally met at their favourite coffee shop after a wild week. Over two iced lattes, the conversation jumped from one funny story to the next.',
    introVi:
      'Alex và Sam cuối cùng cũng gặp nhau ở quán cà phê quen sau một tuần đầy biến cố. Bên hai ly latte đá, câu chuyện cứ thế rôm rả nối tiếp nhau.',
    speakers: ['Alex', 'Sam'],
    bridges: [
      { en: 'Guess what happened on Monday?', vi: 'Đoán xem thứ Hai có chuyện gì xảy ra?' },
      { en: 'No way! That reminds me of something crazy too.', vi: 'Thật á! Nghe vậy làm mình cũng nhớ một chuyện dở khóc dở cười.' },
      { en: 'Honestly, everyone around me kept talking about it.', vi: 'Thật sự luôn, ai xung quanh mình cũng bàn tán vụ đó.' },
      { en: 'Wait, it gets even better—listen to this part:', vi: 'Khoan đã, đoạn sau còn hay hơn nữa — nghe này:' },
      { en: 'You always have the best stories! Speaking of which,', vi: 'Cậu lúc nào cũng lắm chuyện hay! Nhắc mới nhớ,' },
      { en: 'At the end of the day, I just laughed and thought:', vi: 'Cuối ngày nghĩ lại, mình chỉ bật cười rồi tự nhủ:' },
      { en: 'True! And before we order another round of coffee,', vi: 'Chuẩn luôn! Trước khi gọi thêm ly cà phê nữa,' },
      { en: 'Let’s make a deal for next week:', vi: 'Chốt kèo cho tuần sau nhé:' },
    ],
    outroEn:
      'Both friends clinked their glasses and promised to meet again next Saturday—with even more stories to tell.',
    outroVi:
      'Cả hai cụng ly và hẹn thứ Bảy tuần sau gặp tiếp — chắc chắn sẽ còn nhiều chuyện thú vị hơn nữa.',
  },
  {
    id: 'travel',
    emoji: '✈️',
    label: 'Chuyến Du Lịch',
    titleEn: 'The Unplanned Weekend Getaway',
    titleVi: 'Chuyến đi cuối tuần đầy bất ngờ',
    introEn:
      'Packing light sounded easy until Linh and Chris missed the early train and turned a simple trip into an unforgettable adventure.',
    introVi:
      'Đi du lịch gọn nhẹ tưởng dễ, ai ngờ Linh và Chris lỡ chuyến tàu sớm nên cả chuyến đi biến thành một cuộc phiêu lưu khó quên.',
    speakers: ['Linh', 'Chris'],
    bridges: [
      { en: 'As soon as we arrived at the station, things got interesting.', vi: 'Vừa đặt chân tới nhà ga là chuyện hay bắt đầu xảy ra.' },
      { en: 'Looking at the map upside down didn’t help, either!', vi: 'Cầm ngược bản đồ cũng chẳng giúp ích được gì!' },
      { en: 'Thankfully, a friendly local gave us a great tip:', vi: 'May sao có bác người địa phương cực kỳ tốt bụng mách nước:' },
      { en: 'By noon, the weather completely surprised us.', vi: 'Đến trưa thì thời tiết làm cả hai bất ngờ toàn tập.' },
      { en: 'We stopped at a tiny street market and noticed something cool:', vi: 'Tụi mình ghé một khu chợ nhỏ và phát hiện ra điều thú vị:' },
      { en: 'Even though our schedule fell apart, it was worth it.', vi: 'Dù lịch trình vỡ kế hoạch hết trơn nhưng đáng giá thật sự.' },
      { en: 'Before catching the last bus home,', vi: 'Trước khi bắt chuyến xe buýt cuối về nhà,' },
      { en: 'Next time we travel, let’s remember one thing:', vi: 'Lần sau đi chơi nhớ một điều này nhé:' },
    ],
    outroEn:
      'Exhausted yet smiling from ear to ear, they agreed that the best memories are rarely the planned ones.',
    outroVi:
      'Mệt rã rời nhưng cười tít mắt, cả hai công nhận những kỷ niệm đẹp nhất hiếm khi nằm trong kế hoạch.',
  },
  {
    id: 'office',
    emoji: '💼',
    label: 'Chốn Công Sở',
    titleEn: 'Surviving a Dramatic Friday at Work',
    titleVi: 'Sinh tồn qua ngày thứ Sáu kịch tính ở công ty',
    introEn:
      'Every Friday at 4 PM, something unexpected always pops up in the office. Today was no exception for Maya and Ben.',
    introVi:
      'Cứ đúng 4 giờ chiều thứ Sáu là văn phòng lại có biến. Hôm nay Maya và Ben cũng không ngoại lệ.',
    speakers: ['Maya', 'Ben'],
    bridges: [
      { en: 'Right after the morning stand-up meeting,', vi: 'Ngay sau cuộc họp nhanh buổi sáng,' },
      { en: 'I tried to stay calm while refreshing my inbox.', vi: 'Mình cố giữ bình tĩnh trong khi liên tục tải lại hộp thư.' },
      { en: 'Then the manager walked over with a big smile and said:', vi: 'Rồi sếp bước sang cười tươi rói và nói:' },
      { en: 'Of course, the printer chose that exact moment to jam!', vi: 'Tất nhiên là cái máy in chọn đúng giây phút đó để kẹt giấy!' },
      { en: 'To be fair, the whole team pulled together quickly.', vi: 'Công bằng mà nói thì cả nhóm phối hợp xử lý cực nhanh.' },
      { en: 'During lunch break, we joked about the whole situation:', vi: 'Lúc nghỉ trưa tụi mình còn ngồi cười lại cả tình huống đó:' },
      { en: 'Once the client finally hit approve,', vi: 'Một khi khách hàng bấm duyệt xong,' },
      { en: 'Lesson learned for next Monday:', vi: 'Bài học rút ra cho thứ Hai tuần tới:' },
    ],
    outroEn:
      'At 5:30 PM sharp, they closed their laptops like victorious heroes ready for the weekend.',
    outroVi:
      'Đúng 5 giờ 30 chiều, cả hai gập laptop lại như những người hùng sẵn sàng đón cuối tuần.',
  },
  {
    id: 'journal',
    emoji: '🌙',
    label: 'Nhật Ký Đêm',
    titleEn: 'Late-Night Thoughts & Small Wins',
    titleVi: 'Nhật ký đêm khuya & những niềm vui nhỏ',
    introEn:
      'With lo-fi music playing softly in the background, I opened my notebook to capture a few honest reflections from today.',
    introVi:
      'Bật chút nhạc lo-fi dịu nhẹ, mình mở sổ tay ghi lại vài suy nghĩ chân thật của ngày hôm nay.',
    speakers: ['Nhật ký'],
    bridges: [
      { en: 'First thing I noticed when stepping outside this morning:', vi: 'Điều đầu tiên mình nhận ra khi bước ra đường sáng nay:' },
      { en: 'Sometimes progress feels slow, yet something shifted today.', vi: 'Đôi khi cảm giác tiến bộ hơi chậm, nhưng hôm nay có điều gì đó đã đổi khác.' },
      { en: 'While reading a chapter during my break, a line stuck with me:', vi: 'Lúc đọc một chương sách giờ nghỉ, có một câu cứ đọng mãi trong đầu:' },
      { en: 'Later in the afternoon, I caught myself thinking:', vi: 'Đến chiều muộn, mình chợt nhận ra một điều:' },
      { en: 'Small habits really do add up when you repeat them daily.', vi: 'Những thói quen nhỏ thực sự cộng dồn kỳ diệu khi lặp lại mỗi ngày.' },
      { en: 'Even a tiny challenge taught me something useful:', vi: 'Ngay cả một thử thách nhỏ cũng dạy mình điều hay:' },
      { en: 'Before turning off the desk lamp tonight,', vi: 'Trước khi tắt đèn bàn tối nay,' },
      { en: 'Note to my future self tomorrow:', vi: 'Nhắn gửi bản thân vào ngày mai:' },
    ],
    outroEn:
      'Closing the notebook, I felt lighter—tomorrow is another fresh page to keep learning at my own pace.',
    outroVi:
      'Gấp cuốn sổ lại, lòng thấy nhẹ tênh — ngày mai lại là một trang mới để cứ học đều đặn theo nhịp của riêng mình.',
  },
];

interface StoryBeat {
  id: string;
  speaker: string;
  bridgeEn: string;
  bridgeVi: string;
  targetItem: VocabItem;
  sentenceEn: string; // natural sentence containing targetItem.word
  matchedToken: string; // exact substring inside sentenceEn that corresponds to targetItem.word
}

function shortMeaning(m: string): string {
  const clean = m.replace(/\s+/g, ' ').trim();
  const cut = clean.split(/[;•\n]/)[0]?.trim() || clean;
  return cut.length <= 42 ? cut : `${cut.slice(0, 39)}…`;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildNaturalSentenceForWord(item: VocabItem): { sentenceEn: string; matchedToken: string } {
  const word = item.word.trim();
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rx = new RegExp(`\\b(${escaped}[a-z]*)\\b`, 'i');

  const candidates = [
    ...(item.examples || []),
    ...((item.definitions || []).map((d) => d.example).filter(Boolean) as string[]),
  ];

  for (const cand of candidates) {
    const clean = cand.trim();
    const m = clean.match(rx);
    if (m && clean.length >= 16 && clean.length <= 210) {
      return { sentenceEn: clean, matchedToken: m[1] };
    }
  }

  // Natural grammatical fallback using partOfSpeech if no example in sheet
  const pos = (item.partOfSpeech || '').toLowerCase();
  if (pos.includes('adj')) {
    return {
      sentenceEn: `Looking back, the whole situation felt genuinely ${word} in ways nobody expected.`,
      matchedToken: word,
    };
  }
  if (pos.includes('adv')) {
    return {
      sentenceEn: `Everything unfolded ${word}, leaving everyone completely surprised.`,
      matchedToken: word,
    };
  }
  if (pos.includes('verb') || pos === 'v' || pos === 'v.') {
    return {
      sentenceEn: `We realized we really needed to ${word} before things got out of hand.`,
      matchedToken: word,
    };
  }
  return {
    sentenceEn: `The word "${word}" sums up that exact moment better than anything else.`,
    matchedToken: word,
  };
}

export function StoryWeaverGame({
  items,
  learnedIds,
  onToggleLearned,
  accent,
  onEarnXp,
}: StoryWeaverGameProps) {
  const [themeId, setThemeId] = useState<ThemeId>('cafe');
  const [storyMode, setStoryMode] = useState<'read' | 'cloze'>('read');
  const [glossStage, setGlossStage] = useState<GlossStage>('show');
  const [showViSubtitles, setShowViSubtitles] = useState(true);
  const [prioritizeUnlearned, setPrioritizeUnlearned] = useState(true);
  const [episodeSeed, setEpisodeSeed] = useState(0);
  const [readCount, setReadCount] = useState(0);
  const [speakingBeatId, setSpeakingBeatId] = useState<string | null>(null);

  // Cloze interactive state
  const [activeBlankIdx, setActiveBlankIdx] = useState<number>(0);
  const [filledMap, setFilledMap] = useState<Record<number, string>>({}); // beatIdx -> wordId
  const [wrongBlankIdx, setWrongBlankIdx] = useState<number | null>(null);
  const [clozeShowHint, setClozeShowHint] = useState(true);
  const [clozeWon, setClozeWon] = useState(false);

  const theme = useMemo(
    () => STORY_THEMES.find((t) => t.id === themeId) || STORY_THEMES[0],
    [themeId]
  );

  const episodeWords = useMemo(() => {
    const valid = items.filter((it) => it.word.trim() && it.meaning.trim());
    if (valid.length === 0) return [];
    const targetCount = Math.min(6, valid.length);
    if (!prioritizeUnlearned) {
      return shuffle(valid).slice(0, targetCount);
    }
    const unlearned = shuffle(valid.filter((it) => !learnedIds.has(it.id)));
    const learned = shuffle(valid.filter((it) => learnedIds.has(it.id)));
    return [...unlearned, ...learned].slice(0, targetCount);
  }, [items, prioritizeUnlearned, episodeSeed]); // intentionally not resetting on learnedIds toggle so story stays stable while you mark words learned!

  const beats = useMemo<StoryBeat[]>(() => {
    return episodeWords.map((item, idx) => {
      const bridge = theme.bridges[idx % theme.bridges.length];
      const speaker = theme.speakers[idx % theme.speakers.length];
      const { sentenceEn, matchedToken } = buildNaturalSentenceForWord(item);
      return {
        id: `beat-${episodeSeed}-${idx}-${item.id}`,
        speaker,
        bridgeEn: bridge.en,
        bridgeVi: bridge.vi,
        targetItem: item,
        sentenceEn,
        matchedToken,
      };
    });
  }, [episodeWords, theme, episodeSeed]);

  const clozeWordBank = useMemo(() => shuffle(beats.map((b) => b.targetItem)), [beats]);

  // Reset cloze when episode changes
  useEffect(() => {
    setActiveBlankIdx(0);
    setFilledMap({});
    setWrongBlankIdx(null);
    setClozeWon(false);
    setReadCount(0);
    stopSpeaking();
    setSpeakingBeatId(null);
  }, [episodeSeed, themeId]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handleReadFullStory = useCallback(() => {
    if (speakingBeatId) {
      stopSpeaking();
      setSpeakingBeatId(null);
      return;
    }
    const queue = [
      { key: 'intro', text: theme.introEn },
      ...beats.map((b) => ({ key: b.id, text: `${b.bridgeEn} ${b.sentenceEn}` })),
      { key: 'outro', text: theme.outroEn },
    ];
    setSpeakingBeatId('intro');
    speakParagraphQueue(queue, accent, 0.94, {
      onItemStart: (key) => setSpeakingBeatId(key),
      onComplete: () => {
        setSpeakingBeatId(null);
        setReadCount((c) => c + 1);
        onEarnXp(20, 1);
        playMatchChime(3);
      },
      onError: () => setSpeakingBeatId(null),
    });
  }, [accent, beats, onEarnXp, speakingBeatId, theme.introEn, theme.outroEn]);

  const handleMarkRepeatRead = () => {
    const next = readCount + 1;
    setReadCount(next);
    playMatchChime(Math.min(6, next + 1));
    onEarnXp(15, next);
  };

  const handleClozePickWord = (pickedItem: VocabItem) => {
    if (clozeWon) return;
    const beat = beats[activeBlankIdx];
    if (!beat) return;

    if (pickedItem.id === beat.targetItem.id) {
      const nextFilled = { ...filledMap, [activeBlankIdx]: pickedItem.id };
      setFilledMap(nextFilled);
      setWrongBlankIdx(null);
      playMatchChime(Object.keys(nextFilled).length);
      speakText(pickedItem.word, accent);

      // Move to next unfilled blank
      const nextOpen = beats.findIndex((_, i) => !nextFilled[i]);
      if (nextOpen === -1) {
        setClozeWon(true);
        playVictoryFanfare();
        onEarnXp(45, beats.length);
      } else {
        setActiveBlankIdx(nextOpen);
      }
    } else {
      playErrorThud();
      setWrongBlankIdx(activeBlankIdx);
      window.setTimeout(() => setWrongBlankIdx(null), 500);
    }
  };

  const renderBeatSentence = (beat: StoryBeat, beatIdx: number) => {
    const idx = beat.sentenceEn.toLowerCase().indexOf(beat.matchedToken.toLowerCase());
    if (idx === -1) return <span>{beat.sentenceEn}</span>;
    const before = beat.sentenceEn.slice(0, idx);
    const matched = beat.sentenceEn.slice(idx, idx + beat.matchedToken.length);
    const after = beat.sentenceEn.slice(idx + beat.matchedToken.length);

    if (storyMode === 'cloze') {
      const isFilled = Boolean(filledMap[beatIdx]);
      const isCurrent = activeBlankIdx === beatIdx && !isFilled;
      const isWrong = wrongBlankIdx === beatIdx;
      return (
        <>
          <span>{before}</span>
          <button
            type="button"
            onClick={() => {
              if (!isFilled) {
                setActiveBlankIdx(beatIdx);
                playTileTap();
              } else {
                speakText(beat.targetItem.word, accent);
              }
            }}
            className={`mx-1 inline-flex items-center gap-1 rounded-lg border-2 px-2 py-0.5 text-sm font-black transition ${
              isFilled
                ? 'border-emerald-500 bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                : isWrong
                  ? 'animate-pulse border-rose-500 bg-rose-100 text-rose-800'
                  : isCurrent
                    ? 'border-indigo-500 bg-indigo-100 text-indigo-900 ring-2 ring-indigo-500/30 dark:bg-indigo-950 dark:text-indigo-200'
                    : 'border-dashed border-slate-300 bg-slate-100 text-slate-500 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800'
            }`}
          >
            {isFilled ? (
              matched
            ) : (
              <span>
                #{beatIdx + 1}
                {clozeShowHint ? ` (${shortMeaning(beat.targetItem.meaning)})` : ' _____'}
              </span>
            )}
          </button>
          <span>{after}</span>
        </>
      );
    }

    // READ MODE with 3-Stage Word Wise Ruby Gloss!
    return (
      <>
        <span>{before}</span>
        <button
          type="button"
          onClick={() => speakText(beat.targetItem.word, accent)}
          title="Chạm để nghe phát âm"
          className="group mx-0.5 inline align-baseline"
        >
          <ruby className="rounded-md bg-amber-100/90 px-1.5 py-0.5 font-black text-amber-950 underline decoration-amber-400 decoration-2 underline-offset-2 transition hover:bg-amber-200 dark:bg-amber-950/80 dark:text-amber-200">
            {matched}
            {glossStage !== 'off' && (
              <rt
                className={`px-1 text-[10px] font-bold text-indigo-700 select-none dark:text-indigo-300 ${
                  glossStage === 'blur' ? 'blur-[3px] transition group-hover:blur-none' : ''
                }`}
              >
                {shortMeaning(beat.targetItem.meaning)}
              </rt>
            )}
          </ruby>
        </button>
        <span>{after}</span>
      </>
    );
  };

  if (items.length < 3) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
        Cần tối thiểu <strong>3 từ</strong> trong bộ từ hiện tại để tạo truyện ngắn cài từ.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Theme & Controls Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            {STORY_THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeId(t.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold whitespace-nowrap transition ${
                  themeId === t.id
                    ? 'bg-amber-500 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <span>{t.emoji}</span>
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setEpisodeSeed((s) => s + 1)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-extrabold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Dệt tập mới (6 từ khác)
          </button>
        </div>

        {/* Mode + Word Wise Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
          <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setStoryMode('read')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-extrabold transition ${
                storyMode === 'read'
                  ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" /> 1. Đọc & Nghe lặp lại
            </button>
            <button
              type="button"
              onClick={() => setStoryMode('cloze')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-extrabold transition ${
                storyMode === 'cloze'
                  ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <PenTool className="h-3.5 w-3.5" /> 2. Tự điền từ vào truyện
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {storyMode === 'read' ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setGlossStage((s) => (s === 'show' ? 'blur' : s === 'blur' ? 'off' : 'show'))
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 font-bold text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300"
                >
                  {glossStage === 'off' ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  Word Wise: {glossStage === 'show' ? 'Hiện nghĩa' : glossStage === 'blur' ? 'Làm mờ' : 'Tắt'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowViSubtitles((v) => !v)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {showViSubtitles ? '🇻🇳 Hiện phụ đề' : 'Ẩn phụ đề'}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setClozeShowHint((v) => !v)}
                className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 font-bold text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300"
              >
                {clozeShowHint ? '💡 Đang hiện gợi ý nghĩa' : 'Ẩn gợi ý (Khó)'}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setPrioritizeUnlearned((v) => !v);
                setEpisodeSeed((s) => s + 1);
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {prioritizeUnlearned ? '🎯 Từ chưa thuộc' : '🎲 Ngẫu nhiên'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Story Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        {/* Story Header */}
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">{theme.emoji}</span>
              <h3 className="text-base font-black text-slate-900 sm:text-lg dark:text-white">
                {theme.titleEn}
              </h3>
            </div>
            <p className="mt-0.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {theme.titleVi} · Cài sẵn <strong>{beats.length} từ vựng</strong> đang học
            </p>
          </div>

          {storyMode === 'read' && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleReadFullStory}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                  speakingBeatId
                    ? 'bg-rose-600 text-white hover:bg-rose-700'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {speakingBeatId ? (
                  <>
                    <Square className="h-3.5 w-3.5 fill-current" /> Dừng đọc
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" /> Nghe trọn truyện
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleMarkRepeatRead}
                className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-extrabold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
              >
                <Sparkles className="h-3.5 w-3.5" /> Đã đọc xong lần #{readCount + 1} (+15 XP)
              </button>
            </div>
          )}
        </div>

        {/* Cloze Sticky Word Bank */}
        {storyMode === 'cloze' && (
          <div className="mt-4 rounded-2xl border border-indigo-200/80 bg-indigo-50/50 p-3.5 dark:border-indigo-900/60 dark:bg-indigo-950/25">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-extrabold text-indigo-800 dark:text-indigo-300">
                {clozeWon
                  ? '🎉 Bạn đã hoàn thiện trọn vẹn câu chuyện!'
                  : `Chọn từ phù hợp cho ô trống #${activeBlankIdx + 1}:`}
              </span>
              <span className="font-bold text-slate-500">
                {Object.keys(filledMap).length}/{beats.length} ô
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {clozeWordBank.map((w) => {
                const alreadyUsed = Object.values(filledMap).includes(w.id);
                return (
                  <button
                    key={w.id}
                    type="button"
                    disabled={alreadyUsed || clozeWon}
                    onClick={() => handleClozePickWord(w)}
                    className={`rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition active:scale-95 ${
                      alreadyUsed
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-600 line-through opacity-50 dark:border-emerald-900 dark:bg-emerald-950/30'
                        : 'border-indigo-200 bg-white text-slate-900 shadow-2xs hover:border-indigo-500 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-white'
                    }`}
                  >
                    {w.word}
                  </button>
                );
              })}
            </div>
            {clozeWon && (
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFilledMap({});
                    setActiveBlankIdx(0);
                    setClozeWon(false);
                  }}
                  className="rounded-xl bg-white px-3 py-1.5 text-xs font-extrabold text-indigo-700 ring-1 ring-indigo-200 dark:bg-slate-900 dark:text-indigo-300"
                >
                  Làm lại tập này
                </button>
                <button
                  type="button"
                  onClick={() => setEpisodeSeed((s) => s + 1)}
                  className="rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-indigo-700"
                >
                  Dệt tập truyện mới →
                </button>
              </div>
            )}
          </div>
        )}

        {/* Story Body */}
        <div className="mt-4 space-y-3.5">
          {/* Intro */}
          <div
            className={`rounded-2xl p-3.5 transition ${
              speakingBeatId === 'intro'
                ? 'bg-amber-50 ring-2 ring-amber-400 dark:bg-amber-950/30'
                : 'bg-slate-50/80 dark:bg-slate-800/40'
            }`}
          >
            <p className="text-sm leading-relaxed font-medium text-slate-700 italic dark:text-slate-200">
              {theme.introEn}
            </p>
            {showViSubtitles && storyMode === 'read' && (
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{theme.introVi}</p>
            )}
          </div>

          {/* Dialogue / Story Beats */}
          {beats.map((beat, idx) => {
            const isSpeaking = speakingBeatId === beat.id;
            return (
              <div
                key={beat.id}
                className={`rounded-2xl border p-3.5 transition ${
                  isSpeaking
                    ? 'border-amber-400 bg-amber-50/70 ring-2 ring-amber-400/50 dark:bg-amber-950/30'
                    : 'border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900/60'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-md bg-indigo-100 px-2 py-0.5 text-[10px] font-black uppercase text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    {beat.speaker}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakText(`${beat.bridgeEn} ${beat.sentenceEn}`, accent, 0.94)}
                    className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800"
                    title="Nghe đoạn này"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="mt-2 text-[15px] leading-8 text-slate-900 dark:text-slate-100">
                  <span className="text-slate-600 dark:text-slate-300">{beat.bridgeEn} </span>
                  {renderBeatSentence(beat, idx)}
                </p>

                {showViSubtitles && storyMode === 'read' && (
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                    💬 {beat.bridgeVi}{' '}
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                      ({beat.targetItem.word}: {shortMeaning(beat.targetItem.meaning)})
                    </span>
                  </p>
                )}
              </div>
            );
          })}

          {/* Outro */}
          <div
            className={`rounded-2xl p-3.5 transition ${
              speakingBeatId === 'outro'
                ? 'bg-amber-50 ring-2 ring-amber-400 dark:bg-amber-950/30'
                : 'bg-slate-50/80 dark:bg-slate-800/40'
            }`}
          >
            <p className="text-sm leading-relaxed font-medium text-slate-700 italic dark:text-slate-200">
              {theme.outroEn}
            </p>
            {showViSubtitles && storyMode === 'read' && (
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{theme.outroVi}</p>
            )}
          </div>
        </div>

        {/* Cast of Words Strip (1-tap audio + Mark Learned) */}
        <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
          <p className="mb-2 text-xs font-extrabold text-slate-600 dark:text-slate-300">
            Dàn từ vựng trong tập này (chạm ✓ nếu đã nhớ sau khi đọc lặp lại):
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {beats.map((b) => {
              const isLearned = learnedIds.has(b.targetItem.id);
              return (
                <div
                  key={b.targetItem.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/60 p-2.5 text-xs dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-extrabold text-slate-900 dark:text-white">
                      {b.targetItem.word}
                    </p>
                    <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {b.targetItem.meaning}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => speakText(b.targetItem.word, accent)}
                      className="rounded-lg bg-white p-1.5 text-slate-600 hover:text-indigo-600 dark:bg-slate-900 dark:text-slate-300"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleLearned(b.targetItem.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-bold transition ${
                        isLearned
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      <Check className="h-3 w-3" /> {isLearned ? 'Đã thuộc' : 'Thuộc'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
