import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Disc3,
  ExternalLink,
  Eye,
  EyeOff,
  Flame,
  Keyboard,
  LayoutGrid,
  Library,
  ListMusic,
  Maximize2,
  MessageSquareQuote,
  Minimize2,
  Music,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Search,
  Shuffle,
  SkipBack,
  SkipForward,
  Sparkles,
  User,
  Volume2,
  X,
} from 'lucide-react';
import type { Accent, SongLyricItem } from '../types';
import { speakText } from '../utils/speech';
import { getUrlParam, syncUrlParams } from '../utils/urlParams';
import { loadYoutubeIframeApi, YT_STATE, type YTPlayerInstance } from '../utils/youtubePlayer';
import { EssayTypingPractice, type EssayPracticeSentence } from './EssayTypingPractice';

interface LyricsViewProps {
  songs: SongLyricItem[];
  accent: Accent;
}

type LyricsTab = 'breakdown' | 'vocab' | 'typing';
type StatusFilter = 'ALL' | 'Done' | 'Pending';
type QueueScope = 'playlist' | 'library';
type RepeatMode = 'all' | 'one' | 'off';

const PLAYER_PREFS_KEY = 'vocabStudio:lyricsPlayerPrefs:v1';

function loadPlayerPrefs(): {
  queueScope: QueueScope;
  shuffle: boolean;
  repeatMode: RepeatMode;
  autoPlayNext: boolean;
} {
  try {
    const raw = localStorage.getItem(PLAYER_PREFS_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        queueScope: p.queueScope === 'library' ? 'library' : 'playlist',
        shuffle: Boolean(p.shuffle),
        repeatMode: p.repeatMode === 'one' || p.repeatMode === 'off' ? p.repeatMode : 'all',
        autoPlayNext: p.autoPlayNext === false ? false : true,
      };
    }
  } catch {
    // ignore storage errors
  }
  return { queueScope: 'playlist', shuffle: false, repeatMode: 'all', autoPlayNext: true };
}

function shuffleWithFirst(list: SongLyricItem[], firstId?: string): SongLyricItem[] {
  if (list.length <= 1) return list;
  const first = firstId ? list.find((s) => s.id === firstId) : undefined;
  const rest = first ? list.filter((s) => s.id !== first.id) : [...list];
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return first ? [first, ...rest] : rest;
}

function getRegisterBadge(register?: string): string {
  const low = (register || '').toLowerCase();
  if (/explicit|vulgar|profanity|18\+|nsfw|thô|tục/.test(low)) {
    return 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300';
  }
  if (/slang|aave|street|lóng/.test(low)) {
    return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
  }
  if (/idiom|phrasal|thành ngữ/.test(low)) {
    return 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300';
  }
  if (/wordplay|metaphor|pun|double|ẩn dụ|chơi chữ/.test(low)) {
    return 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300';
  }
  return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300';
}

export function LyricsView({ songs, accent }: LyricsViewProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(() => {
    const s = getUrlParam('status');
    return s === 'Done' || s === 'Pending' ? s : 'ALL';
  });
  const [albumFilter, setAlbumFilter] = useState<string>(() => getUrlParam('album') || 'ALL');
  const [artistFilter, setArtistFilter] = useState<string>(() => getUrlParam('artist') || 'ALL');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>(() => {
    const fromUrl = getUrlParam('song');
    if (fromUrl) {
      const matched = songs.find(
        (s) => s.id === fromUrl || s.title.toLowerCase() === fromUrl.toLowerCase()
      );
      if (matched) return matched.id;
    }
    return songs[0]?.id || '';
  });

  const [tab, setTab] = useState<LyricsTab>(() => {
    const t = getUrlParam('tab');
    return t === 'vocab' || t === 'typing' ? t : 'breakdown';
  });
  const [showTranslations, setShowTranslations] = useState(true);
  const [showNotes, setShowNotes] = useState(true);
  const [widePlayer, setWidePlayer] = useState(false);
  const [lyricSearch, setLyricSearch] = useState('');

  // Music Player State (Auto-Next, Playlist vs Library Scope, Shuffle, Repeat)
  const initialPrefs = useMemo(() => loadPlayerPrefs(), []);
  const [queueScope, setQueueScope] = useState<QueueScope>(initialPrefs.queueScope);
  const [shuffle, setShuffle] = useState<boolean>(initialPrefs.shuffle);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>(initialPrefs.repeatMode);
  const [autoPlayNext, setAutoPlayNext] = useState<boolean>(initialPrefs.autoPlayNext);
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playerReady, setPlayerReady] = useState<boolean>(false);

  const playerHostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const loadedVideoIdRef = useRef<string | null>(null);
  const shouldAutoPlayRef = useRef<boolean>(false);
  const isPlayingRef = useRef<boolean>(false);
  const playHistoryRef = useRef<string[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(
        PLAYER_PREFS_KEY,
        JSON.stringify({ queueScope, shuffle, repeatMode, autoPlayNext })
      );
    } catch {
      // ignore
    }
  }, [queueScope, shuffle, repeatMode, autoPlayNext]);

  const albums = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of songs) {
      const alb = s.album || 'Single / Khác';
      map.set(alb, (map.get(alb) || 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [songs]);

  const artists = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of songs) {
      const a = s.artist || 'Unknown Artist';
      map.set(a, (map.get(a) || 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [songs]);

  const filteredSongs = useMemo(() => {
    return songs.filter((s) => {
      if (statusFilter !== 'ALL' && s.status !== statusFilter) return false;
      if (albumFilter !== 'ALL' && (s.album || 'Single / Khác') !== albumFilter) return false;
      if (artistFilter !== 'ALL' && (s.artist || 'Unknown Artist') !== artistFilter) return false;
      return true;
    });
  }, [songs, statusFilter, albumFilter, artistFilter]);

  const pickerFiltered = useMemo(() => {
    const q = pickerSearch.trim().toLowerCase();
    if (!q) return filteredSongs;
    return filteredSongs.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.artist.toLowerCase().includes(q) ||
        (s.album || '').toLowerCase().includes(q) ||
        (s.genreVibe || '').toLowerCase().includes(q)
    );
  }, [filteredSongs, pickerSearch]);

  const activeSong = useMemo(() => {
    if (queueScope === 'library') {
      return (
        songs.find((s) => s.id === selectedId) ||
        filteredSongs[0] ||
        songs[0] ||
        null
      );
    }
    return (
      filteredSongs.find((s) => s.id === selectedId) ||
      filteredSongs[0] ||
      songs[0] ||
      null
    );
  }, [queueScope, filteredSongs, songs, selectedId]);

  // Base list of playable tracks according to scope ('playlist' = filteredSongs, 'library' = all songs)
  const scopedSongs = useMemo(() => {
    const raw = queueScope === 'library' ? songs : filteredSongs;
    const withVideo = raw.filter((s) => Boolean(s.videoId));
    return withVideo.length > 0 ? withVideo : raw;
  }, [queueScope, songs, filteredSongs]);

  // Ordered or Fisher-Yates shuffled play queue
  const playQueue = useMemo(() => {
    if (!shuffle) return scopedSongs;
    return shuffleWithFirst(scopedSongs, activeSong?.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scopedSongs, shuffle, shuffleSeed]);

  const queueIdx = useMemo(() => {
    if (!activeSong) return -1;
    return playQueue.findIndex((s) => s.id === activeSong.id);
  }, [playQueue, activeSong]);

  const selectSong = useCallback(
    (songId: string, autoPlay?: boolean) => {
      if (activeSong && activeSong.id !== songId) {
        playHistoryRef.current = [...playHistoryRef.current.slice(-29), activeSong.id];
      }
      if (autoPlay !== undefined) {
        shouldAutoPlayRef.current = autoPlay;
      } else if (isPlayingRef.current) {
        shouldAutoPlayRef.current = true;
      }
      setSelectedId(songId);
    },
    [activeSong]
  );

  const goNextTrack = useCallback(
    (fromEnded = false) => {
      if (!activeSong) return;

      // Repeat One: replay current track from 0:00
      if (fromEnded && repeatMode === 'one') {
        try {
          playerRef.current?.seekTo(0, true);
          playerRef.current?.playVideo();
        } catch {
          // ignore
        }
        return;
      }

      if (playQueue.length === 0) return;
      if (playQueue.length === 1) {
        if (repeatMode === 'all' || !fromEnded) {
          try {
            playerRef.current?.seekTo(0, true);
            playerRef.current?.playVideo();
          } catch {
            // ignore
          }
        }
        return;
      }

      const idx = queueIdx >= 0 ? queueIdx : 0;
      const isLast = idx >= playQueue.length - 1;

      if (isLast) {
        if (fromEnded && repeatMode === 'off') {
          setIsPlaying(false);
          isPlayingRef.current = false;
          return;
        }
        if (shuffle) {
          // Re-shuffle fresh cycle starting with a different random song
          const fresh = shuffleWithFirst(scopedSongs).filter((s) => s.id !== activeSong.id);
          const pick = fresh[0] || playQueue[0];
          setShuffleSeed((s) => s + 1);
          selectSong(pick.id, fromEnded ? true : undefined);
          return;
        }
        selectSong(playQueue[0].id, fromEnded ? true : undefined);
        return;
      }

      selectSong(playQueue[idx + 1].id, fromEnded ? true : undefined);
    },
    [activeSong, repeatMode, playQueue, queueIdx, shuffle, scopedSongs, selectSong]
  );

  const goPrevTrack = useCallback(() => {
    if (!activeSong) return;
    // In shuffle mode, prefer true listening history when available
    if (shuffle && playHistoryRef.current.length > 0) {
      const prevId = playHistoryRef.current[playHistoryRef.current.length - 1];
      playHistoryRef.current = playHistoryRef.current.slice(0, -1);
      const exists = songs.some((s) => s.id === prevId);
      if (exists) {
        if (isPlayingRef.current) shouldAutoPlayRef.current = true;
        setSelectedId(prevId);
        return;
      }
    }
    if (playQueue.length <= 1) return;
    const idx = queueIdx >= 0 ? queueIdx : 0;
    const prevIdx = idx > 0 ? idx - 1 : playQueue.length - 1;
    selectSong(playQueue[prevIdx].id);
  }, [activeSong, shuffle, songs, playQueue, queueIdx, selectSong]);

  // Keep latest callbacks in ref so the persistent YT.Player event handlers never go stale
  const playerCallbacksRef = useRef({
    autoPlayNext,
    repeatMode,
    goNextTrack,
  });
  playerCallbacksRef.current = { autoPlayNext, repeatMode, goNextTrack };

  // Mount ONE persistent YouTube IFrame Player API instance (so loadVideoById auto-plays seamlessly on desktop & mobile!)
  const hasActiveVideo = Boolean(activeSong?.videoId);
  useEffect(() => {
    if (!hasActiveVideo || !playerHostRef.current) return;
    let disposed = false;

    const mountPlayer = async () => {
      await loadYoutubeIframeApi();
      if (disposed || !playerHostRef.current || !window.YT?.Player) return;

      const host = playerHostRef.current;
      host.innerHTML = '';
      const inner = document.createElement('div');
      inner.style.width = '100%';
      inner.style.height = '100%';
      host.appendChild(inner);

      const initialVideoId = activeSong?.videoId || '';
      loadedVideoIdRef.current = initialVideoId;

      new window.YT.Player(inner, {
        videoId: initialVideoId,
        playerVars: {
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          enablejsapi: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (e) => {
            if (disposed) return;
            playerRef.current = e.target;
            setPlayerReady(true);
            if (shouldAutoPlayRef.current) {
              shouldAutoPlayRef.current = false;
              try {
                e.target.playVideo();
              } catch {
                // ignore autoplay policy errors
              }
            }
          },
          onStateChange: (e) => {
            if (disposed) return;
            const st = e.data;
            if (st === YT_STATE.PLAYING) {
              setIsPlaying(true);
              isPlayingRef.current = true;
            } else if (st === YT_STATE.PAUSED || st === YT_STATE.CUED) {
              setIsPlaying(false);
              isPlayingRef.current = false;
            } else if (st === YT_STATE.ENDED) {
              setIsPlaying(false);
              isPlayingRef.current = false;
              const { autoPlayNext: autoNext, repeatMode: rep, goNextTrack: nextFn } =
                playerCallbacksRef.current;
              if (rep === 'one' || autoNext) {
                nextFn(true);
              }
            }
          },
          onError: () => {
            if (disposed) return;
            const { autoPlayNext: autoNext, goNextTrack: nextFn } = playerCallbacksRef.current;
            if (autoNext && isPlayingRef.current) {
              window.setTimeout(() => nextFn(true), 1200);
            }
          },
        },
      });
    };

    mountPlayer();

    return () => {
      disposed = true;
      setPlayerReady(false);
      setIsPlaying(false);
      isPlayingRef.current = false;
      loadedVideoIdRef.current = null;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore
        }
        playerRef.current = null;
      }
    };
    // Only remount when switching between having a videoId vs no videoId
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasActiveVideo]);

  // Seamlessly switch tracks on the existing YT.Player without recreating the iframe!
  useEffect(() => {
    const vid = activeSong?.videoId;
    if (!vid || !playerReady || !playerRef.current) return;
    if (loadedVideoIdRef.current === vid) return;
    loadedVideoIdRef.current = vid;

    const auto = shouldAutoPlayRef.current;
    shouldAutoPlayRef.current = false;
    try {
      if (auto) {
        playerRef.current.loadVideoById(vid);
      } else {
        playerRef.current.cueVideoById(vid);
      }
    } catch {
      // ignore
    }
  }, [activeSong?.videoId, playerReady]);

  // Wire browser / lock-screen Media Session controls (Play/Pause/Next/Prev)
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator) || !activeSong) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: activeSong.title,
        artist: activeSong.artist,
        album: activeSong.album || 'Lyrics Studio',
        artwork: activeSong.videoId
          ? [
              {
                src: `https://i.ytimg.com/vi/${activeSong.videoId}/hqdefault.jpg`,
                sizes: '480x360',
                type: 'image/jpeg',
              },
            ]
          : [],
      });
      navigator.mediaSession.setActionHandler('play', () => {
        try {
          playerRef.current?.playVideo();
        } catch {
          // ignore
        }
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        try {
          playerRef.current?.pauseVideo();
        } catch {
          // ignore
        }
      });
      navigator.mediaSession.setActionHandler('previoustrack', () => goPrevTrack());
      navigator.mediaSession.setActionHandler('nexttrack', () => {
        shouldAutoPlayRef.current = true;
        goNextTrack(false);
      });
    } catch {
      // ignore unsupported MediaSession environments
    }
  }, [activeSong, goNextTrack, goPrevTrack]);

  const togglePlayPause = () => {
    if (!playerRef.current) return;
    try {
      if (isPlaying) {
        playerRef.current.pauseVideo();
      } else {
        playerRef.current.playVideo();
      }
    } catch {
      // ignore
    }
  };

  const cycleRepeatMode = () => {
    setRepeatMode((prev) => (prev === 'all' ? 'one' : prev === 'one' ? 'off' : 'all'));
  };

  const nextSongPreview = useMemo(() => {
    if (!activeSong || playQueue.length === 0) return null;
    if (repeatMode === 'one') return activeSong;
    if (playQueue.length <= 1) return repeatMode === 'all' ? activeSong : null;
    const idx = queueIdx >= 0 ? queueIdx : 0;
    if (idx < playQueue.length - 1) return playQueue[idx + 1];
    return repeatMode === 'all' ? playQueue[0] : null;
  }, [activeSong, playQueue, queueIdx, repeatMode]);

  useEffect(() => {
    syncUrlParams({
      status: statusFilter !== 'ALL' ? statusFilter : null,
      artist: artistFilter !== 'ALL' ? artistFilter : null,
      album: albumFilter !== 'ALL' ? albumFilter : null,
      song: activeSong?.id || null,
      tab: tab !== 'breakdown' ? tab : null,
    });
  }, [statusFilter, artistFilter, albumFilter, activeSong?.id, tab]);

  useEffect(() => {
    setLyricSearch('');
  }, [activeSong?.id]);

  const typingSentences = useMemo<EssayPracticeSentence[]>(() => {
    if (!activeSong) return [];
    const out: EssayPracticeSentence[] = [];
    activeSong.sections.forEach((sec, sIdx) => {
      sec.lines.forEach((ln, lIdx) => {
        if (!ln.en.trim()) return;
        out.push({
          id: `${activeSong.id}::${sIdx}::${lIdx}`,
          part: sec.label.replace(/^\[|\]$/g, ''),
          text: ln.en,
          meaning: ln.vi,
        });
      });
    });
    return out;
  }, [activeSong]);

  const doneCount = songs.filter((s) => s.status === 'Done').length;
  const pendingCount = songs.filter((s) => s.status === 'Pending').length;

  // Empty state: Ready for user's first YouTube Music link!
  if (songs.length === 0 || !activeSong) {
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-fuchsia-50/70 p-8 text-center shadow-xs dark:border-indigo-900/60 dark:from-indigo-950/40 dark:via-slate-900 dark:to-fuchsia-950/20">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-fuchsia-600 text-white shadow-md">
            <Music className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">
            Lyrics Studio — Giải mã nhạc nước ngoài cùng AI Agent
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Sheet <code>Lyrics</code> trên Google Sheets đã được khởi tạo sẵn! Bạn chỉ cần dán link{' '}
            <strong>YouTube Music</strong> bài hát bạn thích để AI phân tích trọn vẹn nghĩa thật, slang,
            ẩn dụ, chơi chữ & văn hóa (giữ nguyên sắc thái gốc, không né tránh).
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 text-left sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-extrabold text-white">
                1
              </span>
              <h3 className="mt-2 text-xs font-extrabold text-slate-900 dark:text-white">
                Dán link vào Google Sheets
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Mở tab <code>Lyrics</code>, dán link YouTube Music vào cột <code>A (YouTube Link)</code>{' '}
                (có thể dán nhiều bài một lúc, các cột khác cứ để trống).
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-fuchsia-600 text-xs font-extrabold text-white">
                2
              </span>
              <h3 className="mt-2 text-xs font-extrabold text-slate-900 dark:text-white">
                Nhắn “Kiểm tra thay đổi / status”
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Hoặc gửi thẳng danh sách link bài hát vào khung chat để AI lấy lyric, giải mã từng câu &
                trích kho Slang/Idiom.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-xs font-extrabold text-white">
                3
              </span>
              <h3 className="mt-2 text-xs font-extrabold text-slate-900 dark:text-white">
                Vừa nghe vừa học tại đây
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Nghe trực tiếp qua trình phát YouTube nhúng sẵn, đọc giải mã từng dòng, học Slang & luyện
                gõ lời bài hát.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const activeIdx = playQueue.findIndex((s) => s.id === activeSong.id);
  const goPrev = () => goPrevTrack();
  const goNext = () => goNextTrack(false);

  const q = lyricSearch.trim().toLowerCase();
  const filteredSections = activeSong.sections
    .map((sec) => ({
      ...sec,
      lines: sec.lines.filter(
        (ln) =>
          !q ||
          ln.en.toLowerCase().includes(q) ||
          (ln.vi || '').toLowerCase().includes(q) ||
          (ln.note || '').toLowerCase().includes(q)
      ),
    }))
    .filter((sec) => sec.lines.length > 0);

  const isExplicit = /explicit|18\+|raw|nsfw/i.test(activeSong.genreVibe || '');

  return (
    <div className="space-y-4">
      {/* Compact Top Header + Collapsible Song Picker */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs sm:p-3.5 dark:border-slate-800 dark:bg-slate-900">
        {/* Tier 1: Title + Status Pills */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-600 to-indigo-600 text-white shadow-xs">
              <Music className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-base font-extrabold text-slate-900 dark:text-white">
                Lyrics Studio
              </h2>
              <p className="hidden text-[11px] text-slate-500 sm:block dark:text-slate-400">
                Dán link YouTube Music vào sheet <code>Lyrics</code> để AI giải mã trọn vẹn slang, ẩn ý & sắc thái gốc.
              </p>
            </div>
          </div>

          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {(
              [
                { id: 'ALL', label: `Tất cả (${songs.length})` },
                { id: 'Done', label: `Đã giải mã (${doneCount})` },
                ...(pendingCount > 0
                  ? [{ id: 'Pending' as const, label: `Chờ AI (${pendingCount})` }]
                  : []),
              ] as Array<{ id: StatusFilter; label: string }>
            ).map((f) => (
              <button
                key={f.id}
                onClick={() => setStatusFilter(f.id)}
                className={`shrink-0 rounded-xl px-2.5 py-1 text-xs font-bold whitespace-nowrap transition ${
                  statusFilter === f.id
                    ? 'bg-slate-900 text-white shadow-xs dark:bg-white dark:text-slate-900'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
            {(albumFilter !== 'ALL' || artistFilter !== 'ALL' || statusFilter !== 'ALL') && (
              <button
                type="button"
                onClick={() => {
                  setAlbumFilter('ALL');
                  setArtistFilter('ALL');
                  setStatusFilter('ALL');
                }}
                className="shrink-0 rounded-xl bg-rose-50 px-2.5 py-1 text-[11px] font-bold whitespace-nowrap text-rose-600 hover:bg-rose-100 dark:hover:bg-rose-900/60 dark:bg-rose-950/50 dark:text-rose-400"
              >
                Xóa lọc
              </button>
            )}
          </div>
        </div>

        {/* Tier 2: Horizontal 1-Row Swipeable Album & Artist Chip Rails */}
        {(albums.length > 1 || artists.length > 1) && (
          <div className="mt-2.5 space-y-2 border-t border-slate-100 pt-2.5 text-xs sm:flex sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2 sm:space-y-0 dark:border-slate-800">
            {albums.length > 0 && (
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap">
                <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold whitespace-nowrap text-slate-500">
                  <Disc3 className="h-3.5 w-3.5 text-fuchsia-500" /> Album:
                </span>
                <button
                  onClick={() => setAlbumFilter('ALL')}
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap transition ${
                    albumFilter === 'ALL'
                      ? 'bg-fuchsia-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  Tất cả
                </button>
                {albums.map(([alb, count]) => (
                  <button
                    key={alb}
                    onClick={() => setAlbumFilter(alb)}
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap transition ${
                      albumFilter === alb
                        ? 'bg-fuchsia-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {alb} ({count})
                  </button>
                ))}
              </div>
            )}

            {artists.length > 0 && (
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap">
                <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold whitespace-nowrap text-slate-500">
                  <User className="h-3.5 w-3.5 text-indigo-500" /> Nghệ sĩ:
                </span>
                <button
                  onClick={() => setArtistFilter('ALL')}
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap transition ${
                    artistFilter === 'ALL'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  Tất cả
                </button>
                {artists.map(([art, count]) => (
                  <button
                    key={art}
                    onClick={() => setArtistFilter(art)}
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap transition ${
                      artistFilter === art
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {art} ({count})
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tier 3: Active Song Card (Full Width on Mobile) + Balanced Prev / Playlist / Next Bar */}
        <div className="mt-2.5 flex flex-col gap-2 border-t border-slate-100 pt-2.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <button
            type="button"
            onClick={() => setPickerOpen((o) => !o)}
            className="flex w-full min-w-0 items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 px-2.5 py-1.5 text-left transition hover:border-fuchsia-400 hover:bg-fuchsia-50/30 dark:hover:bg-fuchsia-950/60 sm:flex-1 dark:border-slate-700/80 dark:bg-slate-800/50 dark:hover:border-fuchsia-600"
          >
            {activeSong.videoId ? (
              <img
                src={`https://i.ytimg.com/vi/${activeSong.videoId}/mqdefault.jpg`}
                alt={activeSong.title}
                className="h-10 w-14 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-slate-700"
              />
            ) : (
              <div className="flex h-10 w-14 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
                <Music className="h-4 w-4" />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 overflow-hidden">
                <span className="shrink-0 text-[11px] font-extrabold text-slate-500">
                  Bài {Math.max(1, activeIdx + 1)}/{Math.max(1, playQueue.length)}
                </span>
                {activeSong.album && (
                  <span className="truncate rounded bg-fuchsia-100 px-1.5 py-0.5 text-[10px] font-bold text-fuchsia-700 dark:bg-fuchsia-950 dark:text-fuchsia-300">
                    {activeSong.album}
                  </span>
                )}
                {isExplicit && (
                  <span className="shrink-0 rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-extrabold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                    E
                  </span>
                )}
              </div>
              <p className="mt-0.5 truncate text-xs font-bold text-slate-900 dark:text-white">
                {activeSong.title}{' '}
                <span className="font-medium text-slate-500">— {activeSong.artist}</span>
              </p>
            </div>

            <span className="hidden shrink-0 items-center gap-1 text-[11px] font-bold text-fuchsia-600 sm:inline-flex dark:text-fuchsia-400">
              {pickerOpen ? 'Thu gọn' : 'Đổi bài'}
              {pickerOpen ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </span>
          </button>

          <div className="grid grid-cols-[40px_1fr_40px] items-center gap-1.5 sm:flex sm:shrink-0">
            <button
              type="button"
              onClick={goPrev}
              disabled={playQueue.length <= 1}
              title="Bài trước"
              className="order-1 inline-flex h-9 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 sm:w-9 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPickerOpen((o) => !o)}
              className={`order-2 inline-flex h-9 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold whitespace-nowrap transition sm:order-3 ${
                pickerOpen
                  ? 'bg-fuchsia-600 text-white shadow-xs hover:bg-fuchsia-700'
                  : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
              <span>Playlist ({filteredSongs.length})</span>
              {pickerOpen ? (
                <ChevronUp className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 shrink-0" />
              )}
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={playQueue.length <= 1}
              title="Bài tiếp theo"
              className="order-3 inline-flex h-9 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 sm:order-2 sm:w-9 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Collapsible Searchable Playlist Picker */}
        {pickerOpen && (
          <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-800/40">
            <div className="mb-3 flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={pickerSearch}
                  onChange={(e) => setPickerSearch(e.target.value)}
                  placeholder="Tìm bài hát theo tên, ca sĩ hoặc thể loại..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-1.5 pr-8 pl-8 text-xs outline-none focus:border-fuchsia-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400"
                />
                {pickerSearch && (
                  <button
                    type="button"
                    onClick={() => setPickerSearch('')}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid max-h-[340px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
              {pickerFiltered.map((song) => {
                const active = song.id === activeSong.id;
                return (
                  <button
                    key={song.id}
                    type="button"
                    onClick={() => {
                      selectSong(song.id, true);
                      setPickerOpen(false);
                    }}
                    className={`flex items-center gap-2.5 rounded-xl border p-2 text-left transition ${
                      active
                        ? 'border-fuchsia-500 bg-fuchsia-50/80 ring-2 ring-fuchsia-500/20 dark:border-fuchsia-400 dark:bg-fuchsia-950/40'
                        : 'border-slate-200 bg-white hover:border-fuchsia-300 dark:border-slate-700 dark:bg-slate-900'
                    }`}
                  >
                    {song.videoId ? (
                      <img
                        src={`https://i.ytimg.com/vi/${song.videoId}/mqdefault.jpg`}
                        alt={song.title}
                        loading="lazy"
                        className="h-12 w-16 shrink-0 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-400 dark:bg-slate-800">
                        <Music className="h-4 w-4" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                        {song.title}
                      </p>
                      <p className="truncate text-[11px] text-slate-500">{song.artist}</p>
                      <div className="mt-1 flex flex-wrap items-center gap-1">
                        {song.album && (
                          <span className="rounded bg-fuchsia-100 px-1.5 py-0.5 text-[10px] font-bold text-fuchsia-700 dark:bg-fuchsia-950 dark:text-fuchsia-300">
                            {song.album}
                          </span>
                        )}
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                            song.status === 'Done'
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                              : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          }`}
                        >
                          {song.status === 'Done' ? `${song.vocab.length} slang/từ` : 'Chờ AI'}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Main Song Workspace (Split or Wide Full-Width YouTube Player) */}
      <div
        className={
          widePlayer
            ? 'space-y-5'
            : 'grid grid-cols-1 items-start gap-6 lg:grid-cols-12'
        }
      >
        {/* YouTube Player + Context & Story */}
        <div
          className={
            widePlayer
              ? 'space-y-4'
              : 'space-y-4 lg:sticky lg:top-20 lg:col-span-5'
          }
        >
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
            {activeSong.videoId ? (
              <div className={`aspect-video w-full bg-black ${widePlayer ? 'max-h-[68vh]' : ''}`}>
                <div ref={playerHostRef} className="h-full w-full" />
              </div>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center gap-2 bg-slate-100 p-6 text-center text-xs text-slate-500 dark:bg-slate-800">
                <Music className="h-8 w-8 opacity-50" />
                <p>Chưa có Video ID hợp lệ từ link YouTube.</p>
              </div>
            )}

            {/* Music-App Transport & Queue Controls (Auto-Next, Shuffle, Repeat, Playlist vs Library) */}
            {activeSong.videoId && (
              <div className="space-y-2.5 border-b border-slate-100 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/80">
                {/* Transport Row: Shuffle · Prev · Play/Pause · Next · Repeat */}
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShuffle((s) => !s);
                      setShuffleSeed((n) => n + 1);
                    }}
                    title={shuffle ? 'Đang bật phát ngẫu nhiên (bấm để tắt)' : 'Bật phát ngẫu nhiên'}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl transition ${
                      shuffle
                        ? 'bg-fuchsia-100 text-fuchsia-700 ring-1 ring-fuchsia-300 dark:bg-fuchsia-950/70 dark:text-fuchsia-300 dark:ring-fuchsia-700'
                        : 'text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Shuffle className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      disabled={playQueue.length <= 1}
                      title="Bài trước"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <SkipBack className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={togglePlayPause}
                      disabled={!playerReady}
                      title={isPlaying ? 'Tạm dừng' : 'Phát nhạc'}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-600 to-indigo-600 text-white shadow-sm transition hover:brightness-110 active:scale-95 disabled:opacity-50"
                    >
                      {isPlaying ? (
                        <Pause className="h-4.5 w-4.5 fill-current" />
                      ) : (
                        <Play className="ml-0.5 h-4.5 w-4.5 fill-current" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={goNext}
                      disabled={playQueue.length <= 1}
                      title="Bài tiếp theo"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <SkipForward className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={cycleRepeatMode}
                    title={
                      repeatMode === 'all'
                        ? 'Lặp cả danh sách (bấm để đổi sang Lặp 1 bài)'
                        : repeatMode === 'one'
                          ? 'Đang lặp lại 1 bài (bấm để tắt lặp)'
                          : 'Tắt lặp (bấm để lặp cả danh sách)'
                    }
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl transition ${
                      repeatMode !== 'off'
                        ? 'bg-indigo-100 text-indigo-700 ring-1 ring-indigo-300 dark:bg-indigo-950/70 dark:text-indigo-300 dark:ring-indigo-700'
                        : 'text-slate-400 hover:bg-slate-200/70 dark:text-slate-500 dark:hover:bg-slate-800'
                    }`}
                  >
                    {repeatMode === 'one' ? (
                      <Repeat1 className="h-4 w-4" />
                    ) : (
                      <Repeat className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Scope & Auto-Next Pills */}
                <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
                  <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800">
                    <button
                      type="button"
                      onClick={() => setQueueScope('playlist')}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-bold transition ${
                        queueScope === 'playlist'
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                          : 'text-slate-600 hover:text-slate-900 dark:hover:text-white dark:text-slate-300'
                      }`}
                    >
                      <ListMusic className="h-3 w-3" />
                      <span>Playlist ({filteredSongs.length})</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setQueueScope('library')}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-bold transition ${
                        queueScope === 'library'
                          ? 'bg-fuchsia-600 text-white'
                          : 'text-slate-600 hover:text-slate-900 dark:hover:text-white dark:text-slate-300'
                      }`}
                    >
                      <Library className="h-3 w-3" />
                      <span>Thư viện ({songs.length})</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setAutoPlayNext((v) => !v)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 font-bold transition ${
                        autoPlayNext
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                          : 'bg-slate-200/70 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      <span>Tự chuyển: {autoPlayNext ? 'Bật' : 'Tắt'}</span>
                    </button>
                    <span className="hidden rounded-lg bg-slate-200/70 px-2 py-1 font-semibold text-slate-600 sm:inline-block dark:bg-slate-800 dark:text-slate-300">
                      {repeatMode === 'one'
                        ? 'Lặp 1 bài'
                        : repeatMode === 'all'
                          ? 'Lặp danh sách'
                          : 'Không lặp'}
                    </span>
                  </div>
                </div>

                {/* Up Next Preview Strip */}
                {autoPlayNext && nextSongPreview && (
                  <button
                    type="button"
                    onClick={() => {
                      if (repeatMode === 'one') {
                        try {
                          playerRef.current?.seekTo(0, true);
                          playerRef.current?.playVideo();
                        } catch {
                          // ignore
                        }
                      } else {
                        selectSong(nextSongPreview.id, true);
                      }
                    }}
                    className="flex w-full items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-2.5 py-1.5 text-left transition hover:border-fuchsia-300 hover:bg-fuchsia-50/40 dark:hover:bg-fuchsia-950/60 dark:border-slate-700/80 dark:bg-slate-800/70 dark:hover:border-fuchsia-700"
                  >
                    {nextSongPreview.videoId && (
                      <img
                        src={`https://i.ytimg.com/vi/${nextSongPreview.videoId}/default.jpg`}
                        alt={nextSongPreview.title}
                        className="h-7 w-10 shrink-0 rounded object-cover"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-extrabold uppercase tracking-wide text-fuchsia-600 dark:text-fuchsia-400">
                        {repeatMode === 'one'
                          ? 'Đang lặp lại bài này'
                          : shuffle
                            ? 'Tiếp theo (Ngẫu nhiên)'
                            : 'Tiếp theo'}
                      </p>
                      <p className="truncate text-xs font-bold text-slate-800 dark:text-slate-100">
                        {nextSongPreview.title}{' '}
                        <span className="font-medium text-slate-500">— {nextSongPreview.artist}</span>
                      </p>
                    </div>
                    <SkipForward className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </button>
                )}
              </div>
            )}

            <div className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {activeSong.title}
                  </h3>
                  <p className="text-xs font-semibold text-fuchsia-600 dark:text-fuchsia-400">
                    {activeSong.artist}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setWidePlayer((w) => !w)}
                    className="hidden items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 lg:inline-flex dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    title={widePlayer ? 'Thu gọn về cột trái' : 'Phóng to video ra toàn chiều ngang'}
                  >
                    {widePlayer ? (
                      <>
                        <Minimize2 className="h-3.5 w-3.5" /> 2 cột
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-3.5 w-3.5" /> Phóng to
                      </>
                    )}
                  </button>
                  {activeSong.youtubeUrl && (
                    <a
                      href={activeSong.youtubeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:hover:bg-rose-900/60 dark:bg-rose-950/60 dark:text-rose-300"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> YT Music
                    </a>
                  )}
                </div>
              </div>

              {activeSong.genreVibe && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    <Flame className="h-3 w-3 text-orange-500" />
                    {activeSong.genreVibe}
                  </span>
                </div>
              )}

              {activeSong.contextStory && (
                <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-3 text-xs leading-relaxed text-slate-700 dark:border-indigo-900/50 dark:bg-indigo-950/30 dark:text-slate-200">
                  <p className="mb-1 flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">
                    <Sparkles className="h-3.5 w-3.5" /> Bối cảnh & Câu chuyện bài hát
                  </p>
                  <p className="whitespace-pre-line">{activeSong.contextStory}</p>
                </div>
              )}

              {activeSong.personalNote && (
                <div className="rounded-xl border border-amber-200/70 bg-amber-50/40 p-3 text-xs text-slate-700 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-slate-300">
                  <span className="font-bold text-amber-800 dark:text-amber-300">Ghi chú của bạn: </span>
                  {activeSong.personalNote}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3-Tab Breakdown / Slang / Typing Studio */}
        <div className={`space-y-4 ${widePlayer ? 'w-full' : 'lg:col-span-7'}`}>
          {activeSong.status === 'Pending' && activeSong.sections.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-amber-300 bg-amber-50/50 p-8 text-center dark:border-amber-800 dark:bg-amber-950/20">
              <Clock className="mx-auto h-8 w-8 text-amber-500" />
              <h3 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">
                Bài hát đang chờ AI Agent giải mã
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Link bài hát đã được lưu vào sheet <code>Lyrics</code>. Hãy nhắn{' '}
                <strong>“Kiểm tra thay đổi / status”</strong> hoặc bảo AI giải mã bài này để nhận bản
                phân tích từng câu, slang, ẩn ý và từ vựng chi tiết!
              </p>
            </div>
          ) : (
            <>
              {/* Tab Bar */}
              <div className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                {[
                  { id: 'breakdown', label: 'Giải mã Lyric', icon: BookOpen },
                  { id: 'vocab', label: `Slang & Từ (${activeSong.vocab.length})`, icon: MessageSquareQuote },
                  { id: 'typing', label: 'Luyện gõ Lyric', icon: Keyboard },
                ].map((t) => {
                  const Icon = t.icon;
                  const active = tab === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setTab(t.id as LyricsTab)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition ${
                        active
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className="truncate">{t.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* TAB 1: Line-by-Line Raw Lyrics Breakdown */}
              {tab === 'breakdown' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                    <div className="relative flex-1 min-w-[200px]">
                      <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={lyricSearch}
                        onChange={(e) => setLyricSearch(e.target.value)}
                        placeholder="Tìm câu lời, nghĩa hoặc slang trong bài..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setShowTranslations((v) => !v)}
                        className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                          showTranslations
                            ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                            : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                        }`}
                      >
                        {showTranslations ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                        Nghĩa sát gốc
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowNotes((v) => !v)}
                        className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                          showNotes
                            ? 'bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                        }`}
                      >
                        <Sparkles className="h-3.5 w-3.5" /> Giải mã ẩn ý
                      </button>
                    </div>
                  </div>

                  {filteredSections.map((sec, sIdx) => (
                    <div
                      key={`${sec.label}-${sIdx}`}
                      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <span className="rounded-lg bg-fuchsia-100 px-2.5 py-1 text-xs font-extrabold text-fuchsia-700 dark:bg-fuchsia-950 dark:text-fuchsia-300">
                          {sec.label}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400">
                          {sec.lines.length} dòng
                        </span>
                      </div>

                      <div className="space-y-3">
                        {sec.lines.map((ln, lIdx) => (
                          <div
                            key={lIdx}
                            className="rounded-xl border border-slate-100 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-800/40"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm leading-relaxed font-bold text-slate-900 dark:text-white">
                                {ln.en}
                              </p>
                              <button
                                type="button"
                                onClick={() => speakText(ln.en, accent, 0.9)}
                                title="Nghe phát âm câu này"
                                className="shrink-0 rounded-lg p-1.5 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-950"
                              >
                                <Volume2 className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            {showTranslations && ln.vi && (
                              <p className="mt-1 text-xs leading-relaxed font-medium text-indigo-700 dark:text-indigo-300">
                                → {ln.vi}
                              </p>
                            )}

                            {showNotes && ln.note && (
                              <div className="mt-2 rounded-lg border border-amber-200/80 bg-amber-50/70 px-2.5 py-1.5 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
                                <span className="font-extrabold">Giải mã: </span>
                                {ln.note}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 2: Key Slang, Idioms & Explicit/Colloquial Expressions */}
              {tab === 'vocab' && (
                <div className="space-y-3">
                  {activeSong.vocab.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900">
                      Chưa có danh sách Slang & Từ vựng riêng cho bài này.
                    </div>
                  ) : (
                    activeSong.vocab.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-base font-extrabold text-indigo-700 dark:text-indigo-300">
                              {item.phrase}
                            </span>
                            {item.register && (
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${getRegisterBadge(
                                  item.register
                                )}`}
                              >
                                {item.register}
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => speakText(item.phrase, accent, 0.9)}
                            className="shrink-0 rounded-lg p-1.5 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-950"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                        </div>

                        <p className="mt-1.5 text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {item.meaning}
                        </p>

                        {item.usage && (
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            <strong className="text-slate-700 dark:text-slate-200">Ngữ cảnh / Lưu ý: </strong>
                            {item.usage}
                          </p>
                        )}

                        {item.quote && (
                          <p className="mt-2 rounded-lg bg-slate-50 px-3 py-1.5 text-xs italic text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                            “{item.quote}”
                          </p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* TAB 3: Typing Practice for Lyrics */}
              {tab === 'typing' && (
                <EssayTypingPractice
                  title={`Luyện gõ Lyric: ${activeSong.title}`}
                  subtitle="Gõ lại từng câu lời bài hát để nhớ sâu từ lóng, cấu trúc giao tiếp tự nhiên và cách nối từ."
                  sentences={typingSentences}
                  accent={accent}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
