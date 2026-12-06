import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  Library,
  PenTool,
  Pin,
  RefreshCw,
  Search,
  Shuffle,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import type { Accent, VocabItem } from '../../types';
import {
  STORY_TEMPLATES,
  STORY_TOPICS,
  STORY_TOPIC_COUNTS,
  matchStoryTopic,
  type StoryTemplate,
  type StoryTopicId,
} from '../../data/storyTemplates';
import { speakParagraphQueue, speakText, stopSpeaking } from '../../utils/speech';
import {
  playErrorThud,
  playMatchChime,
  playTileTap,
  playVictoryFanfare,
} from '../../utils/gameSfx';
import { HorizontalScrollStrip } from '../HorizontalScrollStrip';

interface StoryWeaverGameProps {
  items: VocabItem[];
  learnedIds: Set<string>;
  onToggleLearned: (id: string) => void;
  accent: Accent;
  selectedDeck?: string;
  selectedTopic?: string;
  onEarnXp: (amount: number, combo: number) => void;
  onWordResult?: (wordId: string, correct: boolean) => void;
}

type GlossStage = 'show' | 'blur' | 'off';

interface StoryBeat {
  id: string;
  speaker: string;
  bridgeEn: string;
  bridgeVi: string;
  targetItem: VocabItem;
  sentenceEn: string;
  matchedToken: string;
}

const STORY_READ_LOG_KEY = 'vocabStudio:storyReadLog:v2';

function loadReadLog(): Record<string, number> {
  try {
    const raw = localStorage.getItem(STORY_READ_LOG_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function saveReadLog(log: Record<string, number>): void {
  try {
    localStorage.setItem(STORY_READ_LOG_KEY, JSON.stringify(log));
  } catch {
    // ignore
  }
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

const ADJ_TOPIC_SENTENCE_TEMPLATES: Record<string, ((w: string) => string)[]> = {
  'Sensory / Texture & Taste': [
    (w) => `The moment we took our first bite, we both noticed how surprisingly ${w} it was.`,
    (w) => `Running my hand across the surface, it felt unmistakably ${w} right away.`,
    (w) => `Everyone around the table paused and agreed that the aroma and flavor were wonderfully ${w}.`,
  ],
  'Size / Shape & Quantity': [
    (w) => `Standing right next to it, we could hardly believe how ${w} it actually looked in person.`,
    (w) => `Once we pulled out the measuring tape, it turned out to be much more ${w} than the photo suggested.`,
    (w) => `Comparing the two side by side, the difference felt strikingly ${w}.`,
  ],
  'Time / Speed & Frequency': [
    (w) => `Checking the schedule on my phone, I realized how remarkably ${w} the whole event turned out to be.`,
    (w) => `None of us expected the change to happen in such a ${w} way.`,
    (w) => `Looking back at the calendar, that ${w} routine really kept our week moving.`,
  ],
  'Quality / Value & Condition': [
    (w) => `After inspecting every small detail closely, we agreed the overall workmanship was truly ${w}.`,
    (w) => `For that price, finding something this ${w} felt like a genuine win.`,
    (w) => `Even after months of everyday use, the condition remained surprisingly ${w}.`,
  ],
  'Personality (Positive)': [
    (w) => `Everyone on the team immediately admired how genuinely ${w} she is under pressure.`,
    (w) => `It is rare to meet someone so consistently ${w} to strangers and friends alike.`,
    (w) => `Working alongside such a ${w} partner made the whole week ten times easier.`,
  ],
  'Personality (Negative & Neutral)': [
    (w) => `Even when we offered a calmer compromise, he remained noticeably ${w} about his choice.`,
    (w) => `At first I thought they were just tired, though their tone came across a bit ${w}.`,
    (w) => `Learning how to stay patient around someone that ${w} took a little practice.`,
  ],
  'Emotions & Feelings': [
    (w) => `By the end of that long afternoon, I honestly felt deeply ${w} inside.`,
    (w) => `You could tell from the look on her face that she was completely ${w} about the news.`,
    (w) => `After hearing the final update, the whole room suddenly grew ${w}.`,
  ],
  'Appearance & Physical': [
    (w) => `The second they walked through the doorway, everyone remarked on how ${w} the whole look was.`,
    (w) => `Even in a crowded room, that ${w} style stood out effortlessly.`,
    (w) => `Catching a glimpse in the mirror, I realized the outfit looked far more ${w} than expected.`,
  ],
  'Difficulty / Logic & Work': [
    (w) => `Once we opened the project brief, we saw the problem was far more ${w} than anyone guessed.`,
    (w) => `Breaking the task into smaller steps made the whole plan feel much more ${w}.`,
    (w) => `Before signing off, our lead double-checked whether the solution was actually ${w}.`,
  ],
  'Environment / Weather & Places': [
    (w) => `Stepping outside right after lunch, the air felt unmistakably ${w} within seconds.`,
    (w) => `Walking along that quiet street, the entire neighborhood felt remarkably ${w}.`,
    (w) => `The morning forecast warned us to dress for a ${w} afternoon.`,
  ],
};

function buildNaturalSentenceForWord(
  item: VocabItem,
  topic: StoryTopicId,
  beatIndex: number
): { sentenceEn: string; matchedToken: string } {
  const rawWord = item.word.trim();
  // Strip parenthetical alias like "Cooking oil (Vegetable oil)" -> "Cooking oil"
  const primaryWord = rawWord.replace(/\s*\([^)]*\)\s*/g, ' ').trim() || rawWord;
  const escaped = primaryWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rx = new RegExp(`\\b(${escaped}[a-z]*)\\b`, 'i');

  const candidates = [
    ...(item.examples || []),
    ...((item.definitions || []).map((d) => d.example).filter(Boolean) as string[]),
  ];

  for (const cand of candidates) {
    const clean = cand.trim().replace(/^\d+\.\s*/, '');
    const m = clean.match(rx);
    if (m && clean.length >= 14 && clean.length <= 230) {
      return { sentenceEn: clean, matchedToken: m[1] };
    }
  }

  const adjTemplates = ADJ_TOPIC_SENTENCE_TEMPLATES[topic];
  if (adjTemplates && adjTemplates.length > 0) {
    const fn = adjTemplates[beatIndex % adjTemplates.length];
    return { sentenceEn: fn(primaryWord), matchedToken: primaryWord };
  }

  const pos = (item.partOfSpeech || '').toLowerCase();
  if (pos.includes('adj')) {
    return {
      sentenceEn: `Looking back, the whole situation felt genuinely ${primaryWord} in ways nobody expected.`,
      matchedToken: primaryWord,
    };
  }
  if (pos.includes('adv')) {
    return {
      sentenceEn: `Everything unfolded ${primaryWord}, leaving everyone completely surprised.`,
      matchedToken: primaryWord,
    };
  }
  if (pos.includes('verb') || pos === 'v' || pos === 'v.') {
    return {
      sentenceEn: `We realized we really needed to ${primaryWord} before things got out of hand.`,
      matchedToken: primaryWord,
    };
  }
  return {
    sentenceEn: `Right in front of us was the ${primaryWord}, exactly what we needed at that moment.`,
    matchedToken: primaryWord,
  };
}

export function StoryWeaverGame({
  items,
  learnedIds,
  onToggleLearned,
  accent,
  selectedDeck,
  selectedTopic,
  onEarnXp,
  onWordResult,
}: StoryWeaverGameProps) {
  // Detect whether the user explicitly selected a topic (or all active items belong to 1 matching topic)
  const lockedTopic = useMemo<StoryTopicId | null>(() => {
    const direct = matchStoryTopic(selectedTopic);
    if (direct) return direct;
    const distinctTopics = new Set<StoryTopicId>();
    for (const it of items) {
      const m = matchStoryTopic(it.section);
      if (m) distinctTopics.add(m);
    }
    return distinctTopics.size === 1 ? Array.from(distinctTopics)[0] : null;
  }, [selectedTopic, items]);

  // Restrict available topics strictly to those present in current active deck/items!
  const availableItemTopics = useMemo(() => {
    const set = new Set<StoryTopicId>();
    for (const it of items) {
      const m = matchStoryTopic(it.section);
      if (m) set.add(m);
    }
    return set;
  }, [items]);

  const deckScopedStories = useMemo(() => {
    let list = STORY_TEMPLATES;
    if (selectedDeck && selectedDeck !== 'ALL') {
      list = list.filter((s) => s.deck === selectedDeck);
    }
    if (availableItemTopics.size > 0) {
      const filtered = list.filter((s) => availableItemTopics.has(s.topic));
      if (filtered.length > 0) return filtered;
    }
    return list;
  }, [selectedDeck, availableItemTopics]);

  const [manualTopicFilter, setManualTopicFilter] = useState<'all' | StoryTopicId>(
    () => lockedTopic || 'all'
  );

  // Sync filter whenever lockedTopic or selectedDeck changes
  useEffect(() => {
    if (lockedTopic) {
      setManualTopicFilter(lockedTopic);
    } else {
      setManualTopicFilter('all');
    }
  }, [lockedTopic, selectedDeck]);

  const effectiveTopicFilter: 'all' | StoryTopicId = lockedTopic || manualTopicFilter;

  const storiesInTopic = useMemo(() => {
    if (effectiveTopicFilter === 'all') {
      return deckScopedStories;
    }
    return deckScopedStories.filter((s) => s.topic === effectiveTopicFilter);
  }, [effectiveTopicFilter, deckScopedStories]);

  const [selectedStoryId, setSelectedStoryId] = useState<string>(
    () => storiesInTopic[0]?.id || STORY_TEMPLATES[0].id
  );
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');
  const [pickerReadFilter, setPickerReadFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [readLog, setReadLog] = useState<Record<string, number>>(() => loadReadLog());

  const [wordsPerStory, setWordsPerStory] = useState<6 | 8>(6);
  const [storyMode, setStoryMode] = useState<'read' | 'cloze'>('read');
  const [glossStage, setGlossStage] = useState<GlossStage>('show');
  const [showViSubtitles, setShowViSubtitles] = useState(true);
  const [prioritizeUnlearned, setPrioritizeUnlearned] = useState(true);
  const [wordSeed, setWordSeed] = useState(0);
  const [speakingBeatId, setSpeakingBeatId] = useState<string | null>(null);

  // Cloze state
  const [activeBlankIdx, setActiveBlankIdx] = useState<number>(0);
  const [filledMap, setFilledMap] = useState<Record<number, string>>({});
  const [wrongBlankIdx, setWrongBlankIdx] = useState<number | null>(null);
  const [clozeShowHint, setClozeShowHint] = useState(true);
  const [clozeWon, setClozeWon] = useState(false);

  const activeStory: StoryTemplate = useMemo(() => {
    return (
      storiesInTopic.find((s) => s.id === selectedStoryId) ||
      storiesInTopic[0] ||
      STORY_TEMPLATES[0]
    );
  }, [storiesInTopic, selectedStoryId]);

  const activeTopicIdx = useMemo(
    () => Math.max(0, storiesInTopic.findIndex((s) => s.id === activeStory.id)),
    [storiesInTopic, activeStory.id]
  );

  // Keep selectedStoryId synced inside the active topic list
  useEffect(() => {
    if (!storiesInTopic.some((s) => s.id === selectedStoryId) && storiesInTopic[0]) {
      setSelectedStoryId(storiesInTopic[0].id);
    }
  }, [storiesInTopic, selectedStoryId]);

  const pickerFiltered = useMemo(() => {
    const q = pickerSearch.trim().toLowerCase();
    return storiesInTopic.filter((st) => {
      const isRead = (readLog[st.id] || 0) > 0;
      if (pickerReadFilter === 'read' && !isRead) return false;
      if (pickerReadFilter === 'unread' && isRead) return false;
      if (!q) return true;
      return (
        st.titleEn.toLowerCase().includes(q) ||
        st.titleVi.toLowerCase().includes(q) ||
        String(st.number).includes(q) ||
        st.topic.toLowerCase().includes(q) ||
        st.introVi.toLowerCase().includes(q)
      );
    });
  }, [storiesInTopic, pickerSearch, pickerReadFilter, readLog]);

  const totalReadInScope = useMemo(
    () => storiesInTopic.filter((s) => (readLog[s.id] || 0) > 0).length,
    [storiesInTopic, readLog]
  );

  // CRITICAL: Always weave words belonging to `activeStory.topic` whenever available so words & story ALWAYS match 100%!
  const episodeWords = useMemo(() => {
    const allValid = items.filter((it) => it.word.trim() && it.meaning.trim());
    if (allValid.length === 0) return [];

    const sameTopicWords = allValid.filter(
      (it) => matchStoryTopic(it.section) === activeStory.topic
    );
    const pool = sameTopicWords.length >= 3 ? sameTopicWords : allValid;

    const targetCount = Math.min(wordsPerStory, pool.length);
    if (!prioritizeUnlearned) {
      return shuffle(pool).slice(0, targetCount);
    }
    const unlearned = shuffle(pool.filter((it) => !learnedIds.has(it.id)));
    const learned = shuffle(pool.filter((it) => learnedIds.has(it.id)));
    return [...unlearned, ...learned].slice(0, targetCount);
  }, [items, activeStory.topic, activeStory.id, prioritizeUnlearned, wordSeed, wordsPerStory]);

  const beats = useMemo<StoryBeat[]>(() => {
    return episodeWords.map((item, idx) => {
      const bridge = activeStory.bridges[idx % activeStory.bridges.length] || {
        en: 'And right at that moment:',
        vi: 'Và đúng ngay khoảnh khắc đó:',
      };
      const speaker = activeStory.speakers[idx % activeStory.speakers.length] || 'Alex';
      const { sentenceEn, matchedToken } = buildNaturalSentenceForWord(
        item,
        activeStory.topic,
        idx
      );
      return {
        id: `beat-${activeStory.id}-${wordSeed}-${idx}-${item.id}`,
        speaker,
        bridgeEn: bridge.en,
        bridgeVi: bridge.vi,
        targetItem: item,
        sentenceEn,
        matchedToken,
      };
    });
  }, [episodeWords, activeStory, wordSeed]);

  const clozeWordBank = useMemo(() => shuffle(beats.map((b) => b.targetItem)), [beats]);

  useEffect(() => {
    setActiveBlankIdx(0);
    setFilledMap({});
    setWrongBlankIdx(null);
    setClozeWon(false);
    stopSpeaking();
    setSpeakingBeatId(null);
  }, [activeStory.id, wordSeed, wordsPerStory]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const recordStoryRead = useCallback(
    (storyId: string, xp: number) => {
      setReadLog((prev) => {
        const nextCount = (prev[storyId] || 0) + 1;
        const next = { ...prev, [storyId]: nextCount };
        saveReadLog(next);
        return next;
      });
      onEarnXp(xp, 1);
    },
    [onEarnXp]
  );

  const handlePrevStory = () => {
    if (storiesInTopic.length <= 1) return;
    const prevIdx = activeTopicIdx > 0 ? activeTopicIdx - 1 : storiesInTopic.length - 1;
    setSelectedStoryId(storiesInTopic[prevIdx].id);
  };

  const handleNextStory = () => {
    if (storiesInTopic.length <= 1) return;
    const nextIdx = (activeTopicIdx + 1) % storiesInTopic.length;
    setSelectedStoryId(storiesInTopic[nextIdx].id);
  };

  const handleRandomStory = () => {
    const unread = storiesInTopic.filter((s) => !(readLog[s.id] > 0) && s.id !== activeStory.id);
    const pool = unread.length > 0 ? unread : storiesInTopic.filter((s) => s.id !== activeStory.id);
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSelectedStoryId(pick.id);
    playTileTap();
  };

  const handleReadFullStory = useCallback(() => {
    if (speakingBeatId) {
      stopSpeaking();
      setSpeakingBeatId(null);
      return;
    }
    const queue = [
      { key: 'intro', text: activeStory.introEn },
      ...beats.map((b) => ({ key: b.id, text: `${b.bridgeEn} ${b.sentenceEn}` })),
      { key: 'outro', text: activeStory.outroEn },
    ];
    setSpeakingBeatId('intro');
    speakParagraphQueue(queue, accent, 0.94, {
      onItemStart: (key) => setSpeakingBeatId(key),
      onComplete: () => {
        setSpeakingBeatId(null);
        recordStoryRead(activeStory.id, 20);
        for (const b of beats) {
          onWordResult?.(b.targetItem.id, true);
        }
        playMatchChime(3);
      },
      onError: () => setSpeakingBeatId(null),
    });
  }, [accent, activeStory, beats, recordStoryRead, speakingBeatId]);

  const handleMarkRepeatRead = () => {
    const next = (readLog[activeStory.id] || 0) + 1;
    recordStoryRead(activeStory.id, 15);
    for (const b of beats) {
      onWordResult?.(b.targetItem.id, true);
    }
    playMatchChime(Math.min(6, next + 1));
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
      onWordResult?.(pickedItem.id, true);

      const nextOpen = beats.findIndex((_, i) => !nextFilled[i]);
      if (nextOpen === -1) {
        setClozeWon(true);
        recordStoryRead(activeStory.id, 45);
        playVictoryFanfare();
      } else {
        setActiveBlankIdx(nextOpen);
      }
    } else {
      playErrorThud();
      setWrongBlankIdx(activeBlankIdx);
      onWordResult?.(beat.targetItem.id, false);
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
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => {
              e.currentTarget.blur();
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
                  ? 'animate-pulse border-rose-500 bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200'
                  : isCurrent
                    ? 'border-indigo-500 bg-indigo-100 text-indigo-900 ring-2 ring-indigo-500/30 dark:bg-indigo-950 dark:text-indigo-200'
                    : 'border-dashed border-slate-300 bg-slate-100 text-slate-500 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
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

    return (
      <>
        <span>{before}</span>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => {
            e.currentTarget.blur();
            speakText(beat.targetItem.word, accent);
          }}
          title="Chạm để nghe phát âm"
          className="group mx-0.5 inline align-baseline"
        >
          <ruby className="rounded-md bg-amber-100/90 px-1.5 py-0.5 font-black text-amber-950 underline decoration-amber-400 decoration-2 underline-offset-2 transition hover:bg-amber-200 dark:bg-amber-950/80 dark:text-amber-200 dark:hover:bg-amber-900/70">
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
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
        Cần tối thiểu <strong>3 từ</strong> trong bộ từ hiện tại để tạo truyện ngắn cài từ.
      </div>
    );
  }

  const activeReadCount = readLog[activeStory.id] || 0;
  const activeTopicMeta = STORY_TOPICS.find((t) => t.id === activeStory.topic);
  const topicsToShow =
    availableItemTopics.size > 0
      ? STORY_TOPICS.filter((t) => availableItemTopics.has(t.id))
      : STORY_TOPICS;

  return (
    <div className="space-y-4" style={{ overflowAnchor: 'none' }}>
      {/* Topic-Locked Banner OR 14-Topic Selector + Collapsible Picker */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        {lockedTopic && activeTopicMeta ? (
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
            <div className="inline-flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-extrabold text-amber-900 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-900">
              <Pin className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              <span>
                Đang lọc đúng chủ đề:{' '}
                <strong>
                  {activeTopicMeta.emoji} {activeTopicMeta.id} ({activeTopicMeta.labelVi})
                </strong>
              </span>
            </div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {storiesInTopic.length} mẫu truyện chuyên biệt · Đã đọc {totalReadInScope}/{storiesInTopic.length}
            </span>
          </div>
        ) : (
          <HorizontalScrollStrip className="pb-1">
            <button
              type="button"
              onClick={() => setManualTopicFilter('all')}
              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold whitespace-nowrap transition ${
                manualTopicFilter === 'all'
                  ? 'bg-slate-900 text-white shadow-2xs dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              📚 Tất cả ({deckScopedStories.length})
            </button>
            {topicsToShow.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setManualTopicFilter(t.id);
                  const first = deckScopedStories.find((s) => s.topic === t.id);
                  if (first) setSelectedStoryId(first.id);
                }}
                className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                  manualTopicFilter === t.id
                    ? 'bg-amber-500 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                <span>{t.emoji}</span>
                <span>{t.shortLabel}</span>
                <span className="opacity-75">({STORY_TOPIC_COUNTS[t.id] || 0})</span>
              </button>
            ))}
          </HorizontalScrollStrip>
        )}

        {/* Active Story Selector Bar */}
        <div className="mt-2.5 flex flex-col gap-2 border-t border-slate-100 pt-2.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <button
            type="button"
            onClick={() => setPickerOpen((o) => !o)}
            className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-left transition hover:border-amber-400 hover:bg-amber-50/40 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:bg-amber-950/40"
          >
            <span className="text-xl">{activeStory.emoji}</span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-extrabold">
                <span className="rounded bg-amber-100 px-1.5 py-0.5 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  Truyện {activeTopicIdx + 1}/{storiesInTopic.length}
                </span>
                {activeTopicMeta && (
                  <span className="text-slate-500 dark:text-slate-400">
                    {activeTopicMeta.emoji} {activeTopicMeta.shortLabel}
                  </span>
                )}
                {activeReadCount > 0 && (
                  <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    ✓ Đã đọc {activeReadCount} lần
                  </span>
                )}
              </div>
              <p className="mt-0.5 truncate text-xs font-black text-slate-900 dark:text-white">
                {activeStory.titleEn} —{' '}
                <span className="font-semibold text-slate-500 dark:text-slate-400">
                  {activeStory.titleVi}
                </span>
              </p>
            </div>
            {pickerOpen ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-slate-400" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
            )}
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrevStory}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              title="Truyện trước"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNextStory}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              title="Truyện tiếp theo"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleRandomStory}
              className="inline-flex items-center gap-1 rounded-xl bg-amber-500 px-3 py-2 text-xs font-extrabold text-white shadow-2xs hover:bg-amber-600"
            >
              <Shuffle className="h-3.5 w-3.5" /> Ngẫu nhiên
            </button>
            <button
              type="button"
              onClick={() => setPickerOpen((o) => !o)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-xs font-extrabold text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Library className="h-3.5 w-3.5" /> Chọn truyện ({storiesInTopic.length})
            </button>
          </div>
        </div>

        {/* Collapsible Story Picker Drawer */}
        {pickerOpen && (
          <div className="mt-3 space-y-2.5 border-t border-slate-100 pt-3 dark:border-slate-800">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={pickerSearch}
                  onChange={(e) => setPickerSearch(e.target.value)}
                  placeholder="Tìm tên truyện (Anh/Việt) trong chủ đề đang xem..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-base outline-none focus:border-amber-500 focus:bg-white sm:text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400 dark:focus:bg-slate-900"
                />
              </div>
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: 'all', label: `Tất cả (${storiesInTopic.length})` },
                    { id: 'unread', label: 'Chưa đọc' },
                    { id: 'read', label: 'Đã đọc ✓' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setPickerReadFilter(f.id)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                      pickerReadFilter === f.id
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {pickerFiltered.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                Không tìm thấy mẫu truyện nào khớp bộ lọc.
              </p>
            ) : (
              <div className="grid max-h-[300px] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
                {pickerFiltered.map((st, idx) => {
                  const isSel = st.id === activeStory.id;
                  const reads = readLog[st.id] || 0;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => {
                        setSelectedStoryId(st.id);
                        setPickerOpen(false);
                      }}
                      className={`flex items-start gap-2.5 rounded-xl border p-2.5 text-left transition ${
                        isSel
                          ? 'border-amber-500 bg-amber-50/80 ring-2 ring-amber-500/20 dark:border-amber-400 dark:bg-amber-950/40'
                          : 'border-slate-200 bg-white hover:border-amber-300 hover:bg-amber-50/30 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-amber-950/40'
                      }`}
                    >
                      <span className="mt-0.5 text-lg">{st.emoji}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-extrabold text-slate-400">
                            #{idx + 1} · {st.topic}
                          </span>
                          {reads > 0 && (
                            <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[9px] font-extrabold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                              ✓ ×{reads}
                            </span>
                          )}
                        </div>
                        <p className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                          {st.titleEn}
                        </p>
                        <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                          {st.titleVi}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Mode + Word Wise Controls */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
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
              <PenTool className="h-3.5 w-3.5" /> 2. Tự điền từ
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => setWordsPerStory((n) => (n === 6 ? 8 : 6))}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Cài {wordsPerStory} từ
            </button>
            <button
              type="button"
              onClick={() => setWordSeed((s) => s + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 font-bold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/60"
            >
              <RefreshCw className="h-3 w-3" /> Đổi từ cài
            </button>
            {storyMode === 'read' ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setGlossStage((s) => (s === 'show' ? 'blur' : s === 'blur' ? 'off' : 'show'))
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300 dark:hover:bg-amber-900/50"
                >
                  {glossStage === 'off' ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  Word Wise: {glossStage === 'show' ? 'Hiện' : glossStage === 'blur' ? 'Mờ' : 'Tắt'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowViSubtitles((v) => !v)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-bold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  {showViSubtitles ? '🇻🇳 Phụ đề' : 'Ẩn phụ đề'}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setClozeShowHint((v) => !v)}
                className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300 dark:hover:bg-amber-900/50"
              >
                {clozeShowHint ? '💡 Gợi ý nghĩa' : 'Ẩn gợi ý'}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setPrioritizeUnlearned((v) => !v);
                setWordSeed((s) => s + 1);
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-bold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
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
              <span className="text-xl">{activeStory.emoji}</span>
              <h3 className="text-base font-black text-slate-900 sm:text-lg dark:text-white">
                {activeStory.titleEn}
              </h3>
            </div>
            <p className="mt-0.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {activeStory.titleVi} · Chủ đề <strong>{activeStory.topic}</strong> · Cài sẵn{' '}
              <strong>{beats.length} từ vựng</strong>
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
                className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-extrabold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
              >
                <Sparkles className="h-3.5 w-3.5" /> Đọc xong lần #{activeReadCount + 1} (+15 XP)
              </button>
            </div>
          )}
        </div>

        {/* Cloze Word Bank */}
        {storyMode === 'cloze' && (
          <div className="mt-4 rounded-2xl border border-indigo-200/80 bg-indigo-50/50 p-3.5 dark:border-indigo-900/60 dark:bg-indigo-950/25">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-extrabold text-indigo-800 dark:text-indigo-300">
                {clozeWon
                  ? '🎉 Bạn đã hoàn thiện trọn vẹn tập truyện này!'
                  : `Chọn từ phù hợp cho ô trống #${activeBlankIdx + 1}:`}
              </span>
              <span className="font-bold text-slate-500 dark:text-slate-400">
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
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      handleClozePickWord(w);
                    }}
                    className={`rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition active:scale-95 ${
                      alreadyUsed
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-600 line-through opacity-50 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-400'
                        : 'border-indigo-200 bg-white text-slate-900 shadow-2xs hover:border-indigo-500 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-white dark:hover:bg-indigo-950/60'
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
                  className="rounded-xl bg-white px-3 py-1.5 text-xs font-extrabold text-indigo-700 ring-1 ring-indigo-200 hover:bg-indigo-50 dark:bg-slate-900 dark:text-indigo-300 dark:ring-indigo-800 dark:hover:bg-indigo-950/60"
                >
                  Làm lại tập này
                </button>
                <button
                  type="button"
                  onClick={handleNextStory}
                  className="rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-indigo-700"
                >
                  Sang truyện tiếp theo →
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
              {activeStory.introEn}
            </p>
            {showViSubtitles && storyMode === 'read' && (
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{activeStory.introVi}</p>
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
                    className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800 dark:hover:text-indigo-300"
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
              {activeStory.outroEn}
            </p>
            {showViSubtitles && storyMode === 'read' && (
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{activeStory.outroVi}</p>
            )}
          </div>
        </div>

        {/* Cast of Words Strip */}
        <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-extrabold text-slate-600 dark:text-slate-300">
              Dàn từ vựng ({activeStory.topic}) trong tập này (chạm ✓ nếu đã nhớ sau khi đọc lặp lại):
            </p>
            <button
              type="button"
              onClick={handleNextStory}
              className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-600 hover:underline dark:text-amber-400"
            >
              Đọc truyện tiếp theo ({activeTopicMeta?.shortLabel}) <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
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
                      className="rounded-lg bg-white p-1.5 text-slate-600 hover:bg-slate-100 hover:text-indigo-600 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-300"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleLearned(b.targetItem.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-bold transition ${
                        isLearned
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300'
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
