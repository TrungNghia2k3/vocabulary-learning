import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Brain,
  CalendarDays,
  Camera,
  Code2,
  Compass,
  Cpu,
  FilePenLine,
  Gamepad2,
  GitBranch,
  GraduationCap,
  Grid3X3,
  Headphones,
  HelpCircle,
  Home,
  Keyboard,
  Languages,
  Layers,
  Link2,
  List,
  MessageSquareQuote,
  Mic,
  Music,
  Newspaper,
  Package,
  Palette,
  PenTool,
  Puzzle,
  Rocket,
  Table2,
  Trophy,
  Tv,
  X,
} from 'lucide-react';
import { buildLibrary } from './data/sheetParser';
import { Navbar } from './components/Navbar';
import { ChristmasSnowfall } from './components/ChristmasThemeOverlay';
import { Dashboard } from './components/Dashboard';
import { BrowseView } from './components/BrowseView';
import { FlashcardView } from './components/FlashcardView';
import { VocabGamesView } from './components/VocabGamesView';
import { QuizView } from './components/QuizView';
import { ImageQuizView } from './components/ImageQuizView';
import { SpellingView } from './components/SpellingView';
import { TodayWordsView } from './components/TodayWordsView';
import { SpecialPracticeView } from './components/SpecialPracticeView';
import { QuantifiersView } from './components/QuantifiersView';
import { ArtGalleryView } from './components/ArtGalleryView';
import { IeltsTask1View } from './components/IeltsTask1View';
import { IeltsTask2View } from './components/IeltsTask2View';
import { IeltsSpeakingView } from './components/IeltsSpeakingView';
import { LyricsView } from './components/LyricsView';
import { NewsView } from './components/NewsView';
import { BookStudioView } from './components/BookStudioView';
import { VideoStudioView } from './components/VideoStudioView';
import { PinyinChartView } from './components/PinyinChartView';
import { ChineseRoadmapView } from './components/ChineseRoadmapView';
import { ChineseRadicalsView } from './components/ChineseRadicalsView';
import { ChineseHskView } from './components/ChineseHskView';
import { AiConceptsView } from './components/AiConceptsView';
import { AiEngineeringView } from './components/AiEngineeringView';
import { PandasHubView } from './components/PandasHubView';
import { PythonHubView } from './components/PythonHubView';
import type { PythonTrackId } from './data/pythonCodeDrillsData';
import type { ChineseHskStageId } from './data/chineseHskTypes';
import { HorizontalScrollStrip } from './components/HorizontalScrollStrip';
import type { Accent, AppMode } from './types';
import {
  getStudyStreak,
  loadAccent,
  loadChristmasMode,
  loadDarkMode,
  loadHighScore,
  loadLearnedSet,
  saveAccent,
  saveChristmasMode,
  saveDarkMode,
  saveHighScore,
  saveLearnedSet,
  touchStudyStreak,
} from './utils/storage';
import { getUrlParam, setUrlParams } from './utils/urlParams';
import {
  fetchLiveDynamicSheetOverrides,
  SHEET_UPDATED_EVENT,
} from './utils/liveSheetSync';
import {
  CLOUD_PROGRESS_UPDATED_EVENT,
  initCloudSyncLifecycle,
  pullCloudProgress,
  scheduleCloudProgressPush,
} from './utils/cloudProgressSync';
import {
  addVocabXp,
  loadVocabXpProfile,
  VOCAB_XP_UPDATED_EVENT,
  type XpGainDetail,
} from './utils/vocabXp';
import {
  getNewlyUnlockedArtworks,
  type MasterpieceArtwork,
} from './data/artGalleryData';
import { getNewlyUnlockedFootballLegends } from './data/footballLegendsData';
import { playVictoryFanfare } from './utils/gameSfx';
import { useI18n } from './utils/i18n';

type NavGroupId = 'dashboard' | 'vocab' | 'media' | 'ielts' | 'grammar' | 'chinese' | 'ai';

interface NavTabItem {
  id: AppMode;
  label: string;
  shortLabel?: string;
  icon: typeof Home;
}

interface NavGroup {
  id: NavGroupId;
  label: string;
  icon: typeof Home;
  tone: 'indigo' | 'teal' | 'violet' | 'amber' | 'rose';
  defaultMode: AppMode;
  items: NavTabItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'dashboard',
    label: 'Tổng quan',
    icon: Home,
    tone: 'indigo',
    defaultMode: 'dashboard',
    items: [{ id: 'dashboard', label: 'Tổng quan', icon: Home }],
  },
  {
    id: 'vocab',
    label: 'Từ vựng',
    icon: Layers,
    tone: 'indigo',
    defaultMode: 'browse',
    items: [
      { id: 'browse', label: 'Duyệt từ', icon: List },
      { id: 'flashcard', label: 'Flashcard', icon: Layers },
      { id: 'games', label: 'Mini-Game', icon: Gamepad2 },
      { id: 'image-quiz', label: 'What is it?', icon: Camera },
      { id: 'quiz', label: 'Quiz', icon: HelpCircle },
      { id: 'syn-ant-quiz', label: 'Đồng/Trái nghĩa', icon: Brain },
      { id: 'spelling', label: 'Chính tả', icon: Keyboard },
      { id: 'today', label: 'Hôm nay', icon: CalendarDays },
      { id: 'gallery', label: 'Phòng tranh', icon: Palette },
    ],
  },
  {
    id: 'media',
    label: 'Đọc · Nghe · Xem',
    icon: Headphones,
    tone: 'teal',
    defaultMode: 'books',
    items: [
      { id: 'books', label: 'Đọc sách PDF', icon: BookOpen },
      { id: 'news', label: 'Đọc báo', icon: Newspaper },
      { id: 'video', label: 'Xem YouTube', icon: Tv },
      { id: 'lyrics', label: 'Lyrics', icon: Music },
    ],
  },
  {
    id: 'ielts',
    label: 'IELTS',
    icon: GraduationCap,
    tone: 'violet',
    defaultMode: 'ielts-task1',
    items: [
      { id: 'ielts-task1', label: 'IELTS Task 1', shortLabel: 'Task 1', icon: BarChart3 },
      { id: 'ielts-task2', label: 'IELTS Task 2', shortLabel: 'Task 2', icon: FilePenLine },
      { id: 'ielts-speaking', label: 'IELTS Speaking', shortLabel: 'Speaking', icon: Mic },
    ],
  },
  {
    id: 'grammar',
    label: 'Ngữ pháp & Cụm từ',
    icon: Puzzle,
    tone: 'amber',
    defaultMode: 'phrasal-verbs',
    items: [
      { id: 'prepositions', label: 'Giới từ', icon: Link2 },
      { id: 'phrasal-verbs', label: 'Phrasal Verbs', icon: GitBranch },
      { id: 'idioms', label: 'Idioms', icon: MessageSquareQuote },
      { id: 'collocations', label: 'Collocations', icon: Puzzle },
      { id: 'quantifiers', label: 'Lượng từ', icon: Package },
    ],
  },
  {
    id: 'chinese',
    label: 'Tiếng Trung',
    icon: Languages,
    tone: 'rose',
    defaultMode: 'chinese-roadmap',
    items: [
      { id: 'chinese-roadmap', label: 'Lộ trình 1 năm', shortLabel: 'Lộ trình 1 năm', icon: Compass },
      { id: 'pinyin', label: 'Bảng Pinyin (Audio)', shortLabel: 'Pinyin Audio', icon: Grid3X3 },
      { id: 'chinese-radicals', label: 'Nét & Bộ thủ', shortLabel: 'Nét & Bộ thủ', icon: PenTool },
      { id: 'chinese-hsk', label: 'Học HSK 1–4', shortLabel: 'HSK 1–4', icon: GraduationCap },
    ],
  },
  {
    id: 'ai',
    label: 'Kiến thức AI',
    icon: Cpu,
    tone: 'indigo',
    defaultMode: 'ai-hub',
    items: [
      { id: 'ai-engineering', label: 'Lộ trình AI Engineering (12 tháng)', shortLabel: 'AI Engineering', icon: Rocket },
      { id: 'python-hub', label: 'Python & NumPy (Luyện gõ Code)', shortLabel: 'Python & Gõ Code', icon: Code2 },
      { id: 'ai-hub', label: 'Khái niệm AI & ML', shortLabel: 'Khái niệm AI', icon: Cpu },
      { id: 'pandas-hub', label: 'Học Pandas (Python)', shortLabel: 'Học Pandas', icon: Table2 },
    ],
  },
];

const NAV_TABS: NavTabItem[] = NAV_GROUPS.flatMap((g) => g.items);

const GROUP_BY_MODE = new Map<AppMode, NavGroup>(
  NAV_GROUPS.flatMap((g) => g.items.map((item) => [item.id, g] as const))
);

const GROUP_TONE_STYLES: Record<
  NavGroup['tone'],
  {
    groupActive: string;
    subBarBg: string;
    subActive: string;
  }
> = {
  indigo: {
    groupActive: 'bg-indigo-600 text-white shadow-xs',
    subBarBg: 'bg-indigo-50/50 dark:bg-indigo-950/20',
    subActive: 'bg-indigo-600 text-white shadow-2xs',
  },
  teal: {
    groupActive: 'bg-teal-600 text-white shadow-xs',
    subBarBg: 'bg-teal-50/50 dark:bg-teal-950/20',
    subActive: 'bg-teal-600 text-white shadow-2xs',
  },
  violet: {
    groupActive: 'bg-violet-600 text-white shadow-xs',
    subBarBg: 'bg-violet-50/50 dark:bg-violet-950/20',
    subActive: 'bg-violet-600 text-white shadow-2xs',
  },
  amber: {
    groupActive: 'bg-amber-600 text-white shadow-xs',
    subBarBg: 'bg-amber-50/50 dark:bg-amber-950/20',
    subActive: 'bg-amber-600 text-white shadow-2xs',
  },
  rose: {
    groupActive: 'bg-rose-600 text-white shadow-xs',
    subBarBg: 'bg-rose-50/50 dark:bg-rose-950/20',
    subActive: 'bg-rose-600 text-white shadow-2xs',
  },
};

const CHRISTMAS_GROUP_TONE_STYLES: Record<
  NavGroup['tone'],
  {
    groupActive: string;
    subBarBg: string;
    subActive: string;
  }
> = {
  indigo: {
    groupActive: 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-xs shadow-red-600/25',
    subBarBg: 'bg-red-50/60 dark:bg-red-950/25',
    subActive: 'bg-red-600 text-white shadow-2xs',
  },
  teal: {
    groupActive: 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-xs shadow-emerald-600/25',
    subBarBg: 'bg-emerald-50/60 dark:bg-emerald-950/25',
    subActive: 'bg-emerald-600 text-white shadow-2xs',
  },
  violet: {
    groupActive: 'bg-gradient-to-r from-rose-700 to-red-700 text-white shadow-xs shadow-rose-700/25',
    subBarBg: 'bg-rose-50/60 dark:bg-rose-950/25',
    subActive: 'bg-rose-700 text-white shadow-2xs',
  },
  amber: {
    groupActive: 'bg-gradient-to-r from-amber-600 to-yellow-600 text-white shadow-xs shadow-amber-600/25',
    subBarBg: 'bg-amber-50/60 dark:bg-amber-950/25',
    subActive: 'bg-amber-600 text-white shadow-2xs',
  },
  rose: {
    groupActive: 'bg-gradient-to-r from-red-700 to-emerald-700 text-white shadow-xs',
    subBarBg: 'bg-red-50/50 dark:bg-emerald-950/25',
    subActive: 'bg-red-700 text-white shadow-2xs',
  },
};

const CHRISTMAS_PLAYLIST_NAME = 'Christmas Classics & Holiday Hits';

const VALID_MODES = new Set<AppMode>(NAV_TABS.map((t) => t.id));
const TAB_LABEL_BY_ID = new Map<AppMode, string>(NAV_TABS.map((t) => [t.id, t.label]));
const DECK_AWARE_MODES = new Set<AppMode>([
  'dashboard',
  'browse',
  'flashcard',
  'games',
  'image-quiz',
  'quiz',
  'syn-ant-quiz',
  'spelling',
  'today',
]);
const ALLOWED_VOCAB_STUDY_DECKS = new Set<string>([
  'Comprehensible Input',
  'Verb',
  'Adjective',
]);
const ALLOWED_VOCAB_DECK_ORDER = ['Comprehensible Input', 'Verb', 'Adjective'] as const;
const SESSION_DECK_KEY = 'vocab_studio_selected_deck';
const SESSION_TOPIC_KEY = 'vocab_studio_selected_topic';

function getPathForMode(mode: AppMode): string {
  return mode === 'dashboard' ? '/' : `/${mode}`;
}

function getModeFromLocation(): AppMode {
  if (typeof window === 'undefined') return 'dashboard';
  const rawPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (rawPath && VALID_MODES.has(rawPath as AppMode)) {
    return rawPath as AppMode;
  }
  const rawHash = window.location.hash.replace(/^#\/?|\/+$/g, '').toLowerCase();
  if (rawHash && VALID_MODES.has(rawHash as AppMode)) {
    return rawHash as AppMode;
  }
  return 'dashboard';
}

export default function App() {
  const { t } = useI18n();
  const [liveSheetOverrides, setLiveSheetOverrides] = useState<Record<string, string>>({});
  const library = useMemo(() => buildLibrary(liveSheetOverrides), [liveSheetOverrides]);

  // Keep dynamic Google Sheets tabs (Book Vocab, News Vocab, Video Vocab, News) live-synced across all devices
  useEffect(() => {
    let cancelled = false;
    let lastFetchedAt = 0;

    const refreshLiveTabs = async (force = false) => {
      const now = Date.now();
      if (!force && now - lastFetchedAt < 15000) return;
      lastFetchedAt = now;
      const overrides = await fetchLiveDynamicSheetOverrides();
      if (cancelled || Object.keys(overrides).length === 0) return;
      setLiveSheetOverrides((prev) => {
        const prevKeys = Object.keys(prev);
        const nextKeys = Object.keys(overrides);
        if (
          prevKeys.length === nextKeys.length &&
          nextKeys.every((k) => prev[k] === overrides[k])
        ) {
          return prev;
        }
        return overrides;
      });
    };

    void refreshLiveTabs(true);

    const handleVisible = () => {
      if (document.visibilityState === 'visible') {
        void refreshLiveTabs(false);
      }
    };
    const handleSheetUpdated = () => {
      void refreshLiveTabs(true);
    };

    document.addEventListener('visibilitychange', handleVisible);
    window.addEventListener(SHEET_UPDATED_EVENT, handleSheetUpdated);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', handleVisible);
      window.removeEventListener(SHEET_UPDATED_EVENT, handleSheetUpdated);
    };
  }, []);
  const [mode, setMode] = useState<AppMode>(() => getModeFromLocation());
  const [selectedDeck, setSelectedDeck] = useState<string>(() => {
    const fromUrl = getUrlParam('deck');
    if (fromUrl) return fromUrl;
    try {
      return sessionStorage.getItem(SESSION_DECK_KEY) || 'ALL';
    } catch {
      return 'ALL';
    }
  });
  const [selectedTopic, setSelectedTopic] = useState<string>(() => {
    const fromUrl = getUrlParam('topic');
    if (fromUrl) return fromUrl;
    try {
      return sessionStorage.getItem(SESSION_TOPIC_KEY) || 'ALL';
    } catch {
      return 'ALL';
    }
  });
  const [accent, setAccent] = useState<Accent>(() => loadAccent());
  const [darkMode, setDarkMode] = useState<boolean>(() => loadDarkMode());
  const [christmasMode, setChristmasMode] = useState<boolean>(() => loadChristmasMode());
  const [lyricsNavTick, setLyricsNavTick] = useState<number>(0);
  const [videoNavTick, setVideoNavTick] = useState<number>(0);
  const [chineseHskStage, setChineseHskStage] = useState<ChineseHskStageId>('hsk1');
  const [pythonInitialTrack, setPythonInitialTrack] = useState<PythonTrackId | 'ALL'>('ALL');
  const [pythonTrackTick, setPythonTrackTick] = useState(0);
  const [learnedIds, setLearnedIds] = useState<Set<string>>(() => loadLearnedSet());
  const [highScore, setHighScore] = useState<number>(() => loadHighScore());
  const [streak, setStreak] = useState<number>(() => getStudyStreak());
  const [vocabXp, setVocabXp] = useState<number>(() => loadVocabXpProfile().xp);
  const [unlockedToast, setUnlockedToast] = useState<MasterpieceArtwork | null>(null);
  const lastModeByGroupRef = useRef<Partial<Record<NavGroupId, AppMode>>>({});

  const activeNavGroup = GROUP_BY_MODE.get(mode) || NAV_GROUPS[0];

  useEffect(() => {
    const grp = GROUP_BY_MODE.get(mode);
    if (grp) {
      lastModeByGroupRef.current[grp.id] = mode;
    }
  }, [mode]);

  // Navigate between tabs while syncing browser URL so F5 / Back / Forward / New Tab all work
  const handleNavigate = useCallback(
    (nextMode: AppMode) => {
      setMode(nextMode);
      if (typeof window !== 'undefined') {
        const targetPath = getPathForMode(nextMode);
        const params = new URLSearchParams();
        if (DECK_AWARE_MODES.has(nextMode)) {
          if (selectedDeck && selectedDeck !== 'ALL') params.set('deck', selectedDeck);
          if (selectedTopic && selectedTopic !== 'ALL') params.set('topic', selectedTopic);
        }
        const qs = params.toString();
        const targetUrl = `${targetPath}${qs ? `?${qs}` : ''}`;
        const currentUrl = `${window.location.pathname.replace(/\/+$/, '') || '/'}${window.location.search}`;
        if (currentUrl !== targetUrl || window.location.hash) {
          window.history.pushState({ mode: nextMode }, '', targetUrl);
        }
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    },
    [selectedDeck, selectedTopic]
  );

  const handleOpenChristmasPlaylist = useCallback(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams();
      params.set('album', CHRISTMAS_PLAYLIST_NAME);
      window.history.pushState({ mode: 'lyrics' }, '', `/lyrics?${params.toString()}`);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    setLyricsNavTick((t) => t + 1);
    setMode('lyrics');
  }, []);

  const handleOpenChineseHskStage = useCallback((stage: ChineseHskStageId) => {
    setChineseHskStage(stage);
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams();
      params.set('stage', stage);
      window.history.pushState({ mode: 'chinese-hsk' }, '', `/chinese-hsk?${params.toString()}`);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    setMode('chinese-hsk');
  }, []);

  const handleOpenPythonTrack = useCallback((track: PythonTrackId | 'ALL') => {
    setPythonInitialTrack(track);
    setPythonTrackTick((k) => k + 1);
    if (typeof window !== 'undefined') {
      window.history.pushState({ mode: 'python-hub' }, '', '/python-hub');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    setMode('python-hub');
  }, []);

  const handleOpenVideoInStudio = useCallback((query: { v?: string; channel?: string }) => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams();
      if (query.v) params.set('v', query.v);
      if (query.channel) params.set('channel', query.channel);
      const qs = params.toString();
      window.history.pushState({ mode: 'video' }, '', `/video${qs ? `?${qs}` : ''}`);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    setVideoNavTick((t) => t + 1);
    setMode('video');
  }, []);

  // Preserve initial query params on mount (only normalize unknown/hash pathnames)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const expectedPath = getPathForMode(mode);
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (currentPath !== expectedPath || window.location.hash) {
      window.history.replaceState({ mode }, '', `${expectedPath}${window.location.search}`);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      const nextMode = getModeFromLocation();
      setMode(nextMode);
      if (DECK_AWARE_MODES.has(nextMode)) {
        const urlDeck = getUrlParam('deck');
        const urlTopic = getUrlParam('topic');
        if (urlDeck !== null) setSelectedDeck(urlDeck);
        if (urlTopic !== null) setSelectedTopic(urlTopic);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync deck & topic into URL query params when on deck-aware study tabs
  useEffect(() => {
    if (!DECK_AWARE_MODES.has(mode)) return;
    setUrlParams({
      deck: selectedDeck !== 'ALL' ? selectedDeck : null,
      topic: selectedTopic !== 'ALL' ? selectedTopic : null,
    });
  }, [mode, selectedDeck, selectedTopic]);

  // Keep page title descriptive for each tab in active UI language
  useEffect(() => {
    const label = t(`tab.${mode}`);
    document.title =
      mode === 'dashboard' || !TAB_LABEL_BY_ID.has(mode)
        ? t('app.docTitleHome')
        : `${label} · VocabStudio`;
  }, [mode, t]);

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_DECK_KEY, selectedDeck);
      sessionStorage.setItem(SESSION_TOPIC_KEY, selectedTopic);
    } catch {
      // Ignore storage errors
    }
  }, [selectedDeck, selectedTopic]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    saveDarkMode(darkMode);
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.classList.toggle('christmas', christmasMode);
    saveChristmasMode(christmasMode);
  }, [christmasMode]);

  // Cross-device cloud progress sync (Google Sheets `Study Progress` tab)
  useEffect(() => {
    const cleanupLifecycle = initCloudSyncLifecycle();
    void pullCloudProgress();
    const onCloudUpdated = () => {
      setLearnedIds(loadLearnedSet());
      setHighScore(loadHighScore());
      setStreak(getStudyStreak());
      setVocabXp(loadVocabXpProfile().xp);
    };
    const onXpUpdated = (e: Event) => {
      const detail = (e as CustomEvent<XpGainDetail>).detail;
      const latest = loadVocabXpProfile().xp;
      setVocabXp(latest);
      if (detail) {
        const newly = [
          ...getNewlyUnlockedArtworks(detail.prevXp, detail.nextXp),
          ...getNewlyUnlockedFootballLegends(detail.prevXp, detail.nextXp),
        ];
        if (newly.length > 0) {
          playVictoryFanfare();
          setUnlockedToast(newly[newly.length - 1]);
        }
      }
    };
    window.addEventListener(CLOUD_PROGRESS_UPDATED_EVENT, onCloudUpdated);
    window.addEventListener(VOCAB_XP_UPDATED_EVENT, onXpUpdated);
    return () => {
      cleanupLifecycle();
      window.removeEventListener(CLOUD_PROGRESS_UPDATED_EVENT, onCloudUpdated);
      window.removeEventListener(VOCAB_XP_UPDATED_EVENT, onXpUpdated);
    };
  }, []);

  const handleSelectDeck = (deck: string) => {
    const safeDeck = deck === 'ALL' || ALLOWED_VOCAB_STUDY_DECKS.has(deck) ? deck : 'ALL';
    setSelectedDeck(safeDeck);
    setSelectedTopic('ALL');
  };

  // Restrict the "Từ vựng" study area strictly to Comprehensible Input, Verb, and Adjective
  const studyVocab = useMemo(
    () => library.vocab.filter((v) => ALLOWED_VOCAB_STUDY_DECKS.has(v.deck)),
    [library.vocab]
  );

  const studyDecks = useMemo(() => {
    const filtered = library.decks.filter(
      (d) => d.kind === 'vocab' && ALLOWED_VOCAB_STUDY_DECKS.has(d.name)
    );
    return filtered.sort(
      (a, b) =>
        ALLOWED_VOCAB_DECK_ORDER.indexOf(a.name as (typeof ALLOWED_VOCAB_DECK_ORDER)[number]) -
        ALLOWED_VOCAB_DECK_ORDER.indexOf(b.name as (typeof ALLOWED_VOCAB_DECK_ORDER)[number])
    );
  }, [library.decks]);

  const studyLibrary = useMemo(
    () => ({
      ...library,
      vocab: studyVocab,
      decks: [...studyDecks, ...library.decks.filter((d) => d.kind !== 'vocab')],
    }),
    [library, studyVocab, studyDecks]
  );

  const effectiveSelectedDeck =
    selectedDeck === 'ALL' || ALLOWED_VOCAB_STUDY_DECKS.has(selectedDeck)
      ? selectedDeck
      : 'ALL';

  useEffect(() => {
    if (selectedDeck !== effectiveSelectedDeck) {
      setSelectedDeck(effectiveSelectedDeck);
      setSelectedTopic('ALL');
    }
  }, [selectedDeck, effectiveSelectedDeck]);

  const deckVocab = useMemo(() => {
    if (effectiveSelectedDeck === 'ALL') return studyVocab;
    return studyVocab.filter((v) => v.deck === effectiveSelectedDeck);
  }, [studyVocab, effectiveSelectedDeck]);

  const availableTopics = useMemo(() => {
    if (effectiveSelectedDeck === 'ALL') return [];
    const map = new Map<string, { count: number; learned: number }>();
    for (const v of deckVocab) {
      if (!v.section) continue;
      const cur = map.get(v.section) || { count: 0, learned: 0 };
      cur.count += 1;
      if (learnedIds.has(v.id)) cur.learned += 1;
      map.set(v.section, cur);
    }
    return Array.from(map.entries()).map(([name, info]) => ({
      name,
      count: info.count,
      learned: info.learned,
    }));
  }, [deckVocab, effectiveSelectedDeck, learnedIds]);

  const activeVocab = useMemo(() => {
    if (selectedTopic === 'ALL') return deckVocab;
    const matched = deckVocab.filter((v) => v.section === selectedTopic);
    return matched.length > 0 ? matched : deckVocab;
  }, [deckVocab, selectedTopic]);

  const handleAccentChange = (next: Accent) => {
    setAccent(next);
    saveAccent(next);
  };

  const handleToggleLearned = (id: string) => {
    let added = false;
    setLearnedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        added = true;
      }
      saveLearnedSet(next);
      return next;
    });
    setStreak(touchStudyStreak());
    if (added) {
      addVocabXp(20, { source: 'learned' });
    } else {
      scheduleCloudProgressPush();
    }
  };

  const handleMarkLearned = (id: string) => {
    let added = false;
    setLearnedIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      added = true;
      saveLearnedSet(next);
      return next;
    });
    setStreak(touchStudyStreak());
    if (added) {
      addVocabXp(20, { source: 'learned' });
    } else {
      scheduleCloudProgressPush();
    }
  };

  const handleScoreSaved = (score: number) => {
    setHighScore(saveHighScore(score));
    setStreak(touchStudyStreak());
    addVocabXp(Math.max(15, Math.round(score)), { source: 'quiz' });
  };

  const tonePalette = christmasMode ? CHRISTMAS_GROUP_TONE_STYLES : GROUP_TONE_STYLES;

  return (
    <div
      className={`min-h-screen text-slate-900 dark:text-slate-100 ${
        christmasMode ? 'bg-transparent' : 'bg-slate-50 dark:bg-slate-950'
      }`}
    >
      {christmasMode && <ChristmasSnowfall />}
      <Navbar
        mode={mode}
        onNavigate={handleNavigate}
        accent={accent}
        onAccentChange={handleAccentChange}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        christmasMode={christmasMode}
        onToggleChristmas={() => setChristmasMode((c) => !c)}
        selectedDeck={
          effectiveSelectedDeck === 'ALL'
            ? 'ALL'
            : selectedTopic === 'ALL'
              ? effectiveSelectedDeck
              : `${effectiveSelectedDeck} · ${selectedTopic}`
        }
        streak={streak}
      />

      {/* Compact 2-Tier Grouped Navigation (5 Top-Level Categories + Contextual Sub-Tabs) */}
      <nav
        aria-label="Điều hướng chính"
        className={`border-b backdrop-blur-xs transition-colors ${
          christmasMode
            ? 'border-red-200/70 bg-white/80 dark:border-emerald-900/60 dark:bg-[#081718]/80'
            : 'border-slate-200/70 bg-white/80 dark:border-slate-800 dark:bg-slate-900/70'
        }`}
      >
        {/* Tier 1: 5 Clean Top-Level Groups */}
        <div className="no-scrollbar mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 py-2 sm:px-6">
          {NAV_GROUPS.map((group) => {
            const Icon = group.icon;
            const isActive = activeNavGroup.id === group.id;
            const targetMode = lastModeByGroupRef.current[group.id] || group.defaultMode;
            const href = getPathForMode(targetMode);
            const tone = tonePalette[group.tone];
            return (
              <a
                key={group.id}
                href={href}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                    e.preventDefault();
                    if (!isActive) {
                      handleNavigate(targetMode);
                    }
                  }
                }}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                  isActive
                    ? tone.groupActive
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span data-no-i18n="true">{t(`group.${group.id}`)}</span>
              </a>
            );
          })}
        </div>

        {/* Tier 2: Contextual Sub-Tabs for the Active Group (hidden on Dashboard) */}
        {activeNavGroup.items.length > 1 && (
          <div
            className={`border-t border-slate-200/60 dark:border-slate-800/80 ${tonePalette[activeNavGroup.tone].subBarBg}`}
          >
            <div className="no-scrollbar mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-6">
              {activeNavGroup.items.map((tab) => {
                const Icon = tab.icon;
                const active = mode === tab.id;
                const href = getPathForMode(tab.id);
                return (
                  <a
                    key={tab.id}
                    href={href}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                        e.preventDefault();
                        handleNavigate(tab.id);
                      }
                    }}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition ${
                      active
                        ? tonePalette[activeNavGroup.tone].subActive
                        : 'text-slate-600 hover:bg-white/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span data-no-i18n="true">{t(`tab.${tab.id}`)}</span>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* 3-Deck Study Bar + Topic Filter Ribbon across all "Từ vựng" study modes */}
      {mode !== 'dashboard' && DECK_AWARE_MODES.has(mode) && (
        <div
          className={`border-b ${
            christmasMode
              ? 'border-red-200/60 bg-red-50/40 dark:border-emerald-900/60 dark:bg-emerald-950/20'
              : 'border-slate-200/60 bg-indigo-50/40 dark:border-slate-800 dark:bg-indigo-950/20'
          }`}
        >
          <div className="mx-auto max-w-7xl px-4 pt-2 pb-1.5 sm:px-6">
            <HorizontalScrollStrip
              allowExpand={false}
              prefix={
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400" data-no-i18n="true">
                  {t('nav.deckPrefix')}
                </span>
              }
            >
              <button
                onClick={() => handleSelectDeck('ALL')}
                data-no-i18n="true"
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                  effectiveSelectedDeck === 'ALL'
                    ? christmasMode
                      ? 'bg-emerald-700 text-white shadow-2xs dark:bg-amber-400 dark:text-slate-950'
                      : 'bg-slate-900 text-white shadow-2xs dark:bg-white dark:text-slate-900'
                    : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {t('nav.allShort')} ({studyVocab.length})
              </button>
              {studyDecks.map((d) => (
                <button
                  key={d.name}
                  onClick={() => handleSelectDeck(d.name)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
                    effectiveSelectedDeck === d.name
                      ? christmasMode
                        ? 'bg-red-600 text-white shadow-2xs'
                        : 'bg-indigo-600 text-white shadow-2xs'
                      : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {d.name} ({d.count})
                </button>
              ))}
            </HorizontalScrollStrip>
          </div>

          {effectiveSelectedDeck !== 'ALL' && availableTopics.length > 1 && (
            <div
              className={`mx-auto max-w-7xl border-t px-4 pt-1.5 pb-2 sm:px-6 ${
                christmasMode
                  ? 'border-red-100/80 dark:border-emerald-900/60'
                  : 'border-indigo-100/80 dark:border-slate-800/80'
              }`}
            >
              <HorizontalScrollStrip
                prefix={
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400" data-no-i18n="true">
                    {t('nav.topicPrefix')}
                  </span>
                }
              >
                <button
                  onClick={() => setSelectedTopic('ALL')}
                  data-no-i18n="true"
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap transition ${
                    selectedTopic === 'ALL'
                      ? christmasMode
                        ? 'bg-red-600 text-white'
                        : 'bg-indigo-600 text-white'
                      : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {t('nav.allShort')} ({deckVocab.length})
                </button>
                {availableTopics.map((topicItem) => (
                  <button
                    key={topicItem.name}
                    onClick={() => setSelectedTopic(topicItem.name)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap transition ${
                      selectedTopic === topicItem.name
                        ? christmasMode
                          ? 'bg-red-600 text-white'
                          : 'bg-indigo-600 text-white'
                        : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {topicItem.name} ({topicItem.count})
                  </button>
                ))}
              </HorizontalScrollStrip>
            </div>
          )}
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {mode === 'dashboard' && (
          <Dashboard
            library={studyLibrary}
            activeVocab={activeVocab}
            selectedDeck={effectiveSelectedDeck}
            onSelectDeck={handleSelectDeck}
            selectedTopic={selectedTopic}
            onSelectTopic={setSelectedTopic}
            availableTopics={availableTopics}
            learnedIds={learnedIds}
            highScore={highScore}
            onNavigate={handleNavigate}
            christmasMode={christmasMode}
            onOpenChristmasPlaylist={handleOpenChristmasPlaylist}
          />
        )}

        {mode === 'browse' && (
          <BrowseView
            items={activeVocab}
            decks={studyDecks}
            selectedDeck={effectiveSelectedDeck}
            onSelectDeck={handleSelectDeck}
            learnedIds={learnedIds}
            onToggleLearned={handleToggleLearned}
            accent={accent}
          />
        )}

        {mode === 'flashcard' && (
          <FlashcardView
            key={`fc-${effectiveSelectedDeck}-${selectedTopic}`}
            items={activeVocab}
            learnedIds={learnedIds}
            onToggleLearned={handleToggleLearned}
            accent={accent}
          />
        )}

        {mode === 'games' && (
          <VocabGamesView
            key={`games-${effectiveSelectedDeck}-${selectedTopic}`}
            items={activeVocab}
            allStudyItems={studyVocab}
            learnedIds={learnedIds}
            onToggleLearned={handleToggleLearned}
            onMarkLearned={handleMarkLearned}
            onOpenGallery={() => handleNavigate('gallery')}
            accent={accent}
            selectedDeck={effectiveSelectedDeck}
            selectedTopic={selectedTopic}
            deckLabel={
              effectiveSelectedDeck === 'ALL'
                ? 'Comprehensible Input · Verb · Adjective'
                : selectedTopic !== 'ALL'
                  ? `${effectiveSelectedDeck} · ${selectedTopic}`
                  : effectiveSelectedDeck
            }
          />
        )}

        {mode === 'image-quiz' && (
          <ImageQuizView
            key={`imgquiz-${effectiveSelectedDeck}-${selectedTopic}`}
            activeVocab={activeVocab}
            allVocab={studyVocab}
            accent={accent}
            onScoreSaved={handleScoreSaved}
            onMarkLearned={handleMarkLearned}
          />
        )}

        {mode === 'quiz' && (
          <QuizView
            key={`quiz-${selectedDeck}-${selectedTopic}`}
            items={activeVocab}
            mode="standard"
            accent={accent}
            onScoreSaved={handleScoreSaved}
            onMarkLearned={handleMarkLearned}
          />
        )}

        {mode === 'syn-ant-quiz' && (
          <QuizView
            key={`synant-${selectedDeck}-${selectedTopic}`}
            items={activeVocab}
            mode="syn-ant"
            accent={accent}
            onScoreSaved={handleScoreSaved}
            onMarkLearned={handleMarkLearned}
          />
        )}

        {mode === 'spelling' && (
          <SpellingView
            key={`spell-${selectedDeck}-${selectedTopic}`}
            items={activeVocab}
            accent={accent}
            onMarkLearned={handleMarkLearned}
          />
        )}

        {mode === 'today' && (
          <TodayWordsView
            key={`today-${selectedDeck}-${selectedTopic}`}
            items={activeVocab}
            learnedIds={learnedIds}
            onMarkLearned={handleMarkLearned}
            accent={accent}
          />
        )}

        {mode === 'gallery' && (
          <ArtGalleryView
            xp={vocabXp}
            accent={accent}
            onNavigate={handleNavigate}
          />
        )}

        {mode === 'ielts-task1' && (
          <IeltsTask1View
            items={library.ieltsTask1}
            examples={library.ieltsTask1Examples}
            accent={accent}
          />
        )}

        {mode === 'ielts-task2' && (
          <IeltsTask2View
            prompts={library.ieltsTask2}
            formats={library.ieltsTask2Formats}
            accent={accent}
          />
        )}

        {mode === 'ielts-speaking' && (
          <IeltsSpeakingView items={library.ieltsSpeaking} accent={accent} />
        )}

        {mode === 'lyrics' && (
          <LyricsView key={`lyrics-${lyricsNavTick}`} songs={library.lyrics} accent={accent} />
        )}

        {mode === 'news' && (
          <NewsView articles={library.news} allVocab={library.vocab} accent={accent} />
        )}

        {mode === 'books' && <BookStudioView allVocab={library.vocab} accent={accent} />}

        {mode === 'video' && (
          <VideoStudioView key={`video-${videoNavTick}`} allVocab={library.vocab} accent={accent} />
        )}

        {mode === 'pinyin' && <PinyinChartView />}

        {mode === 'chinese-roadmap' && (
          <ChineseRoadmapView
            onNavigate={handleNavigate}
            onOpenHskStage={handleOpenChineseHskStage}
          />
        )}

        {mode === 'chinese-radicals' && <ChineseRadicalsView />}

        {mode === 'chinese-hsk' && <ChineseHskView initialStage={chineseHskStage} />}

        {mode === 'ai-hub' && (
          <AiConceptsView
            accent={accent}
            onOpenVideoInStudio={handleOpenVideoInStudio}
            onOpenPythonHub={() => handleOpenPythonTrack('ALL')}
            onOpenPandasHub={() => handleNavigate('pandas-hub')}
          />
        )}

        {mode === 'ai-engineering' && (
          <AiEngineeringView
            onOpenPythonAiDrills={() => handleOpenPythonTrack('ai-engineering')}
            onOpenAiConcepts={() => handleNavigate('ai-hub')}
            onOpenPandasHub={() => handleNavigate('pandas-hub')}
          />
        )}

        {mode === 'pandas-hub' && (
          <PandasHubView
            accent={accent}
            onOpenVideoInStudio={handleOpenVideoInStudio}
            onOpenAiConcepts={() => handleNavigate('ai-hub')}
          />
        )}

        {mode === 'python-hub' && (
          <PythonHubView
            key={`py-${pythonTrackTick}`}
            accent={accent}
            initialTrack={pythonInitialTrack}
            onOpenPandasHub={() => handleNavigate('pandas-hub')}
            onOpenAiHub={() => handleNavigate('ai-hub')}
            onOpenAiEngineering={() => handleNavigate('ai-engineering')}
          />
        )}

        {mode === 'quantifiers' && <QuantifiersView accent={accent} />}

        {(mode === 'prepositions' ||
          mode === 'phrasal-verbs' ||
          mode === 'idioms' ||
          mode === 'collocations') && (
          <SpecialPracticeView
            key={mode}
            kind={mode}
            prepositions={library.prepositions}
            phrasalVerbs={library.phrasalVerbs}
            idioms={library.idioms}
            collocations={library.collocations}
            accent={accent}
          />
        )}
      </main>

      {/* Celebratory Floating Toast when a new Fine Art Masterpiece unlocks! */}
      {unlockedToast && (
        <div className="fixed right-4 bottom-5 left-4 z-50 mx-auto max-w-md rounded-2xl border border-amber-400/70 bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 p-4 text-white shadow-2xl ring-2 ring-amber-400/30">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/40">
              <Trophy className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-black uppercase tracking-wider text-amber-300" data-no-i18n="true">
                {t('toast.unlocked', { xp: unlockedToast.requiredXp.toLocaleString('vi-VN') })}
              </p>
              <p className="mt-0.5 truncate text-sm font-black text-white">
                {unlockedToast.title} — {unlockedToast.artist}
              </p>
              <p className="text-xs text-amber-200/90">{unlockedToast.titleVi}</p>
              <div className="mt-2.5 flex items-center gap-2" data-no-i18n="true">
                <button
                  type="button"
                  onClick={() => {
                    setUnlockedToast(null);
                    handleNavigate('gallery');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-black text-slate-950 transition hover:bg-amber-400"
                >
                  <Palette className="h-3.5 w-3.5" /> {t('toast.viewGallery')}
                </button>
                <button
                  type="button"
                  onClick={() => setUnlockedToast(null)}
                  className="rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-bold text-slate-200 hover:bg-white/20"
                >
                  {t('toast.later')}
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setUnlockedToast(null)}
              aria-label="Đóng thông báo"
              className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
