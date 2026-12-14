import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Crown,
  ExternalLink,
  Frame,
  Gamepad2,
  Lock,
  Maximize2,
  Minimize2,
  Palette,
  Sparkles,
  Trophy,
  Unlock,
  Volume2,
  X,
} from 'lucide-react';
import type { Accent, AppMode } from '../types';
import {
  MASTERPIECE_ARTWORKS,
  MUSEUM_WINGS,
  getNextLockedArtwork,
  getUnlockedArtworks,
  type MasterpieceArtwork,
} from '../data/artGalleryData';
import {
  FOOTBALL_LEGENDS,
  FOOTBALL_WINGS,
  getNextLockedFootballLegend,
  getUnlockedFootballLegends,
} from '../data/footballLegendsData';
import { getUrlParam, syncUrlParams } from '../utils/urlParams';
import { speakText, stopSpeaking } from '../utils/speech';
import { playTileTap } from '../utils/gameSfx';
import { HorizontalScrollStrip } from './HorizontalScrollStrip';

interface ArtGalleryViewProps {
  xp: number;
  accent: Accent;
  onNavigate: (mode: AppMode) => void;
}

type WingFilter = 'ALL' | 'UNLOCKED' | number;
type GalleryCollectionId = 'art' | 'football';

function formatXp(n: number): string {
  return n.toLocaleString('vi-VN');
}

export function ArtGalleryView({ xp, accent, onNavigate }: ArtGalleryViewProps) {
  const [collection, setCollection] = useState<GalleryCollectionId>(() =>
    getUrlParam('col') === 'football' ? 'football' : 'art'
  );
  const [wingFilter, setWingFilter] = useState<WingFilter>('ALL');
  const [activeArt, setActiveArt] = useState<MasterpieceArtwork | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [lockedHintId, setLockedHintId] = useState<string | null>(null);

  useEffect(() => {
    syncUrlParams({ col: collection !== 'art' ? collection : null });
  }, [collection]);

  const isFootball = collection === 'football';
  const activeItems = isFootball ? FOOTBALL_LEGENDS : MASTERPIECE_ARTWORKS;
  const activeWings = isFootball ? FOOTBALL_WINGS : MUSEUM_WINGS;

  const unlockedArtCount = useMemo(() => getUnlockedArtworks(xp).length, [xp]);
  const unlockedFootballCount = useMemo(() => getUnlockedFootballLegends(xp).length, [xp]);

  const unlockedList = useMemo(
    () => (isFootball ? getUnlockedFootballLegends(xp) : getUnlockedArtworks(xp)),
    [isFootball, xp]
  );
  const unlockedIds = useMemo(() => new Set(unlockedList.map((a) => a.id)), [unlockedList]);
  const nextLocked = useMemo(
    () => (isFootball ? getNextLockedFootballLegend(xp) : getNextLockedArtwork(xp)),
    [isFootball, xp]
  );

  const maxXp = activeItems[activeItems.length - 1].requiredXp;
  const grandPct = Math.min(100, Number(((xp / maxXp) * 100).toFixed(2)));

  // Progress toward next item relative to previous milestone
  const nextProgress = useMemo(() => {
    if (!nextLocked) return { pct: 100, remaining: 0, prevTarget: maxXp };
    const idx = activeItems.findIndex((a) => a.id === nextLocked.id);
    const prevTarget = idx > 0 ? activeItems[idx - 1].requiredXp : 0;
    const span = Math.max(1, nextLocked.requiredXp - prevTarget);
    const pct = Math.min(100, Math.max(0, Math.round(((xp - prevTarget) / span) * 100)));
    return {
      pct,
      remaining: Math.max(0, nextLocked.requiredXp - xp),
      prevTarget,
    };
  }, [nextLocked, xp, maxXp, activeItems]);

  useEffect(() => {
    if (!activeArt) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopSpeaking();
        setActiveArt(null);
        setZoomed(false);
      } else if (e.key === 'ArrowRight') {
        const idx = unlockedList.findIndex((a) => a.id === activeArt.id);
        if (idx >= 0 && unlockedList.length > 1) {
          setActiveArt(unlockedList[(idx + 1) % unlockedList.length]);
          setZoomed(false);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = unlockedList.findIndex((a) => a.id === activeArt.id);
        if (idx >= 0 && unlockedList.length > 1) {
          setActiveArt(unlockedList[(idx - 1 + unlockedList.length) % unlockedList.length]);
          setZoomed(false);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeArt, unlockedList]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const visibleWings = useMemo(() => {
    if (wingFilter === 'ALL') return activeWings;
    if (wingFilter === 'UNLOCKED') {
      return activeWings.filter((w) =>
        activeItems.some((a) => a.tier === w.tier && unlockedIds.has(a.id))
      );
    }
    return activeWings.filter((w) => w.tier === wingFilter);
  }, [wingFilter, unlockedIds, activeWings, activeItems]);

  const handleCardClick = (art: MasterpieceArtwork) => {
    if (unlockedIds.has(art.id)) {
      playTileTap();
      setActiveArt(art);
      setZoomed(false);
    } else {
      setLockedHintId(art.id);
      window.setTimeout(() => {
        setLockedHintId((cur) => (cur === art.id ? null : cur));
      }, 2400);
    }
  };

  const activeUnlockedIdx = activeArt
    ? unlockedList.findIndex((a) => a.id === activeArt.id)
    : -1;

  return (
    <div className="space-y-6">
      {/* 2-COLLECTION SWITCHER: FINE ART MUSEUM vs FOOTBALL LEGENDS */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => {
            setCollection('art');
            setWingFilter('ALL');
            setActiveArt(null);
          }}
          className={`flex items-center justify-between gap-3 rounded-2xl border-2 p-3.5 text-left transition ${
            !isFootball
              ? 'border-amber-500 bg-gradient-to-r from-amber-50 via-white to-orange-50 shadow-sm dark:border-amber-500 dark:from-amber-950/50 dark:via-slate-900 dark:to-amber-950/30'
              : 'border-slate-200 bg-white hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 text-2xl">
              🎨
            </span>
            <div>
              <p className="text-sm font-black text-slate-900 dark:text-white">
                Bảo Tàng Danh Họa Thế Giới
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                30 kiệt tác hội họa · 10.000 → 1.000.000 XP
              </p>
            </div>
          </div>
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-extrabold ${
              !isFootball
                ? 'bg-amber-600 text-white'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {unlockedArtCount}/{MASTERPIECE_ARTWORKS.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setCollection('football');
            setWingFilter('ALL');
            setActiveArt(null);
          }}
          className={`flex items-center justify-between gap-3 rounded-2xl border-2 p-3.5 text-left transition ${
            isFootball
              ? 'border-emerald-500 bg-gradient-to-r from-emerald-50 via-white to-sky-50 shadow-sm dark:border-emerald-500 dark:from-emerald-950/50 dark:via-slate-900 dark:to-sky-950/30'
              : 'border-slate-200 bg-white hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-2xl">
              ⚽
            </span>
            <div>
              <p className="text-sm font-black text-slate-900 dark:text-white">
                Đại Sảnh Danh Thủ Bóng Đá
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                30 huyền thoại mọi thời đại · 12.000 → 1.000.000 XP
              </p>
            </div>
          </div>
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-extrabold ${
              isFootball
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {unlockedFootballCount}/{FOOTBALL_LEGENDS.length}
          </span>
        </button>
      </div>

      {/* GRAND MUSEUM / HALL OF LEGENDS HERO BANNER */}
      <div
        className={`relative overflow-hidden rounded-3xl border p-5 text-white shadow-xl sm:p-7 ${
          isFootball
            ? 'border-emerald-400/50 bg-gradient-to-br from-slate-900 via-emerald-950 to-sky-950 dark:border-emerald-500/30'
            : 'border-amber-300/60 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 dark:border-amber-500/30'
        }`}
      >
        {/* Decorative warm gallery spotlight glow */}
        <div
          aria-hidden
          className={`pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl ${
            isFootball ? 'bg-emerald-500/20' : 'bg-amber-500/20'
          }`}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl"
        />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-extrabold text-amber-300 ring-1 ring-amber-400/40">
                <Crown className="h-3.5 w-3.5" />{' '}
                {isFootball ? 'Đại Sảnh Danh Thủ Bóng Đá' : 'Bảo Tàng Danh Họa Thế Giới'}
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold text-slate-200">
                {unlockedList.length} / {activeItems.length}{' '}
                {isFootball ? 'danh thủ đã mở khóa' : 'kiệt tác đã mở khóa'}
              </span>
            </div>

            <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
              {isFootball
                ? 'Cày Từ Vựng — Sưu Tầm 30 Danh Thủ Bóng Đá Mọi Thời Đại'
                : 'Cày Từ Vựng — Vén Màn 30 Kiệt Tác Hội Họa Bất Hủ'}
            </h1>
            <p className="max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
              {isFootball ? (
                <>
                  Mở khóa chân dung độ phân giải cao của 30 huyền thoại sân cỏ từ{' '}
                  <strong className="text-emerald-300">12.000 XP</strong> (Lamine Yamal) đến{' '}
                  <strong className="text-amber-300">1.000.000 XP</strong> (Lionel Messi &amp; Cristiano Ronaldo, Pelé, Maradona, R9). Dùng chung quỹ XP với Bảo Tàng Danh Họa và đồng bộ tự động mọi thiết bị!
                </>
              ) : (
                <>
                  Mỗi bức danh họa chỉ mở màn khi bạn đạt đủ cột mốc XP khắt khe (từ{' '}
                  <strong className="text-amber-300">10.000 XP</strong> cho bức đầu tiên đến{' '}
                  <strong className="text-amber-300">1.000.000 XP</strong> để chiêm ngưỡng{' '}
                  <em>Mona Lisa</em>). Điểm XP được cộng dồn tự động và đồng bộ đa thiết bị từ mọi hoạt động học Từ vựng!
                </>
              )}
            </p>

            {/* XP Earning Breakdown */}
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-[11px] font-semibold text-slate-200">
              <span className="rounded-lg bg-white/10 px-2.5 py-1">
                🎮 Mini-Game: +20–180 XP/ván
              </span>
              <span className="rounded-lg bg-white/10 px-2.5 py-1">
                ❓ Quiz / What is it?: +10 XP/câu đúng
              </span>
              <span className="rounded-lg bg-white/10 px-2.5 py-1">
                ⌨️ Chính tả: +15 XP/từ
              </span>
              <span className="rounded-lg bg-white/10 px-2.5 py-1">
                ✅ Thuộc từ mới: +20 XP
              </span>
            </div>
          </div>

          {/* Right Spotlight Box: Current XP + Next Masterpiece Target */}
          <div className="w-full rounded-2xl border border-amber-400/30 bg-white/10 p-4 backdrop-blur-md lg:w-96 lg:shrink-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Tổng điểm tích lũy
              </span>
              <span className="inline-flex items-center gap-1 text-xl font-black text-white">
                <Trophy className="h-5 w-5 text-amber-400" />
                {formatXp(xp)} XP
              </span>
            </div>

            {nextLocked ? (
              <div className="mt-3 space-y-2 rounded-xl bg-slate-950/60 p-3 ring-1 ring-white/10">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                      {isFootball ? 'Danh thủ tiếp theo' : 'Kiệt tác tiếp theo'}
                    </p>
                    <p className="truncate text-sm font-black text-white">{nextLocked.title}</p>
                    <p className="truncate text-xs text-slate-300">
                      {nextLocked.artist} ({nextLocked.year})
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-extrabold text-amber-300">
                    {formatXp(nextLocked.requiredXp)} XP
                  </span>
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between text-[11px] text-slate-300">
                    <span>
                      Còn thiếu{' '}
                      <strong className="text-amber-300">{formatXp(nextProgress.remaining)} XP</strong>
                    </span>
                    <span className="font-extrabold text-white">{nextProgress.pct}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 transition-all duration-500"
                      style={{ width: `${nextProgress.pct}%` }}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-3 rounded-xl bg-emerald-500/20 p-3 text-center text-xs font-bold text-emerald-200 ring-1 ring-emerald-400/40">
                👑 Huyền thoại! Bạn đã chinh phục trọn bộ 30/30{' '}
                {isFootball ? 'danh thủ bóng đá' : 'kiệt tác hội họa'} (1.000.000 XP)!
              </div>
            )}

            <button
              type="button"
              onClick={() => onNavigate('games')}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 px-4 py-2.5 text-xs font-black text-white shadow-md transition hover:brightness-110 active:scale-[0.98]"
            >
              <Gamepad2 className="h-4 w-4" />
              Cày điểm ngay trong Mini-Game →
            </button>
          </div>
        </div>

        {/* Grand 1,000,000 XP Milestone Bar */}
        <div className="relative mt-5 border-t border-white/10 pt-3.5">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-300">
              {isFootball
                ? 'Hành trình tới Đỉnh Cao 1.000.000 XP (Lionel Messi — GOAT)'
                : 'Hành trình tới Đỉnh Cao 1.000.000 XP (Mona Lisa)'}
            </span>
            <span className="font-extrabold text-amber-300">
              {formatXp(xp)} / 1.000.000 XP ({grandPct}%)
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 via-amber-400 to-rose-500 transition-all duration-500"
              style={{ width: `${Math.max(grandPct, xp > 0 ? 1 : 0)}%` }}
            />
          </div>
        </div>
      </div>

      {/* WING FILTER STRIP */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <HorizontalScrollStrip
          prefix={
            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400">
              <Palette className="h-3.5 w-3.5" /> {isFootball ? 'Đại sảnh:' : 'Phòng tranh:'}
            </span>
          }
        >
          <button
            type="button"
            onClick={() => setWingFilter('ALL')}
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
              wingFilter === 'ALL'
                ? 'bg-amber-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Tất cả ({activeItems.length})
          </button>
          <button
            type="button"
            onClick={() => setWingFilter('UNLOCKED')}
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition ${
              wingFilter === 'UNLOCKED'
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            ✨ Đã mở khóa ({unlockedList.length})
          </button>
          {activeWings.map((w) => {
            const wingArts = activeItems.filter((a) => a.tier === w.tier);
            const wingDone = wingArts.filter((a) => unlockedIds.has(a.id)).length;
            return (
              <button
                key={w.tier}
                type="button"
                onClick={() => setWingFilter(w.tier)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap transition ${
                  wingFilter === w.tier
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {w.nameVi.split('·')[0].trim()} ({wingDone}/{wingArts.length})
              </button>
            );
          })}
        </HorizontalScrollStrip>
      </div>

      {/* MUSEUM WINGS & MASTERPIECE FRAMES */}
      {visibleWings.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <Lock className="mx-auto h-10 w-10 text-amber-500" />
          <h3 className="mt-3 text-base font-black text-slate-900 dark:text-white">
            {isFootball ? 'Chưa có danh thủ nào được mở khóa!' : 'Chưa có kiệt tác nào được mở khóa!'}
          </h3>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            Bạn đang có <strong>{formatXp(xp)} XP</strong>. Đạt{' '}
            <strong className="text-amber-600 dark:text-amber-400">
              {formatXp(activeItems[0].requiredXp)} XP
            </strong>{' '}
            để vén màn {isFootball ? 'danh thủ đầu tiên' : 'bức danh họa đầu tiên'}:{' '}
            <em>{activeItems[0].title}</em>!
          </p>
          <button
            type="button"
            onClick={() => onNavigate('games')}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-indigo-700"
          >
            <Gamepad2 className="h-4 w-4" /> Chơi Mini-Game kiếm XP ngay
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {visibleWings.map((wing) => {
            const wingArtworks = activeItems.filter(
              (a) => a.tier === wing.tier && (wingFilter !== 'UNLOCKED' || unlockedIds.has(a.id))
            );
            const wingUnlocked = activeItems.filter(
              (a) => a.tier === wing.tier && unlockedIds.has(a.id)
            ).length;
            const wingTotal = activeItems.filter((a) => a.tier === wing.tier).length;

            return (
              <section key={wing.tier} className="space-y-3.5">
                <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-800">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-black text-slate-900 sm:text-lg dark:text-white">
                        {wing.nameVi}
                      </h2>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${wing.badgeColor}`}
                      >
                        {wing.rangeLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {wing.description}
                    </p>
                  </div>
                  <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400">
                    Đã mở: <strong className="text-emerald-600 dark:text-emerald-400">{wingUnlocked}</strong> / {wingTotal}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {wingArtworks.map((art) => {
                    const isUnlocked = unlockedIds.has(art.id);
                    const pct = Math.min(100, Math.round((xp / art.requiredXp) * 100));
                    const missingXp = Math.max(0, art.requiredXp - xp);
                    const showHint = lockedHintId === art.id;
                    const isNext = nextLocked?.id === art.id;

                    return (
                      <div
                        key={art.id}
                        onClick={() => handleCardClick(art)}
                        className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border transition ${
                          isUnlocked
                            ? 'border-amber-300/80 bg-white shadow-sm hover:-translate-y-1 hover:border-amber-400 hover:shadow-xl dark:border-amber-700/60 dark:bg-slate-900 dark:hover:border-amber-500'
                            : isNext
                              ? 'border-amber-400/70 bg-white shadow-sm hover:border-amber-500 dark:border-amber-600/60 dark:bg-slate-900'
                              : 'border-slate-200 bg-white/95 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-slate-700'
                        }`}
                      >
                        {/* Artwork Canvas Frame */}
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
                          {isUnlocked ? (
                            <>
                              {/* Unlocked: Real High-Res Painting! */}
                              <img
                                src={art.imageUrl}
                                alt={`${art.title} — ${art.artist}`}
                                loading="lazy"
                                className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
                                  isFootball ? 'object-top' : 'object-center'
                                }`}
                                onError={(e) => {
                                  const img = e.currentTarget;
                                  if (img.src !== art.fullResUrl) img.src = art.fullResUrl;
                                }}
                              />
                              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-amber-300/30" />
                              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-sm backdrop-blur-xs">
                                <Unlock className="h-3 w-3" /> Đã mở khóa
                              </span>
                              <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-1 text-[11px] font-bold text-amber-200 opacity-0 backdrop-blur-xs transition group-hover:opacity-100">
                                <Maximize2 className="h-3 w-3" /> Ngắm toàn màn hình
                              </span>
                            </>
                          ) : (
                            /* Locked: Strict Anti-Spoiler Velvet Mystery Canvas (Image URL NOT rendered!) */
                            <div
                              className="relative flex h-full w-full flex-col items-center justify-center p-5 text-center"
                              style={{
                                background: `radial-gradient(circle at 30% 25%, ${art.palette[2]}33, transparent 55%), radial-gradient(circle at 75% 80%, ${art.palette[1]}44, transparent 60%), linear-gradient(135deg, #090d16 0%, ${art.palette[0]} 100%)`,
                              }}
                            >
                              {/* Inner museum frame border */}
                              <div className="pointer-events-none absolute inset-3 rounded-xl border border-amber-400/20" />
                              <div className="pointer-events-none absolute inset-4 rounded-lg border border-white/10" />

                              {isNext && (
                                <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-black text-slate-950 shadow-sm">
                                  <Sparkles className="h-3 w-3" /> Mục tiêu kế tiếp
                                </span>
                              )}

                              <span className="absolute top-2.5 right-2.5 rounded-full bg-black/50 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-300 ring-1 ring-amber-400/30">
                                {formatXp(art.requiredXp)} XP
                              </span>

                              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black/45 text-amber-300 ring-1 ring-amber-400/35 backdrop-blur-xs">
                                <Lock className="h-5 w-5" />
                              </div>

                              <p className="mt-3 text-xs font-extrabold tracking-wide text-amber-200/90">
                                {art.artist} · {art.year}
                              </p>
                              <p className="mt-0.5 text-[11px] text-slate-300/85">
                                {art.movement}
                              </p>

                              {showHint ? (
                                <p className="mt-2.5 rounded-lg bg-amber-500/20 px-2.5 py-1 text-[11px] font-bold text-amber-200 ring-1 ring-amber-400/40">
                                  Cần thêm {formatXp(missingXp)} XP để vén màn bức họa này!
                                </p>
                              ) : (
                                <div className="mt-3 w-full max-w-[200px]">
                                  <div className="mb-1 flex justify-between text-[10px] font-bold text-slate-300">
                                    <span>{pct}%</span>
                                    <span>Thiếu {formatXp(missingXp)} XP</span>
                                  </div>
                                  <div className="h-1.5 overflow-hidden rounded-full bg-black/50">
                                    <div
                                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-yellow-200 transition-all"
                                      style={{ width: `${pct}%` }}
                                    />
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Museum Plaque Footer */}
                        <div className="flex flex-1 flex-col p-3.5">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="truncate text-sm font-black text-slate-900 dark:text-white">
                                {art.title}
                              </h3>
                              <p className="truncate text-xs font-semibold text-amber-700 dark:text-amber-400">
                                {art.titleVi}
                              </p>
                            </div>
                            <Frame className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                          </div>

                          <p className="mt-1.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {art.artist} ({art.year}) · {art.museum}
                          </p>

                          {isUnlocked ? (
                            <p className="mt-2 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">
                              {art.storyVi}
                            </p>
                          ) : (
                            <p className="mt-2 text-[11px] italic text-slate-400 dark:text-slate-500">
                              🔒 Tích lũy đủ {formatXp(art.requiredXp)} XP để mở khóa{' '}
                              {isFootball ? 'chân dung & hồ sơ huyền thoại.' : 'bức họa và đọc thuyết minh bảo tàng.'}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* ===================================================================== */}
      {/* FULL-SCREEN MUSEUM LIGHTBOX (ONLY FOR UNLOCKED MASTERPIECES)          */}
      {/* ===================================================================== */}
      {activeArt && unlockedIds.has(activeArt.id) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/92 p-3 backdrop-blur-md sm:p-6"
          onClick={() => {
            stopSpeaking();
            setActiveArt(null);
            setZoomed(false);
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-amber-500/30 bg-slate-900 text-white shadow-2xl lg:flex-row"
          >
            {/* Left: Painting Showcase */}
            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-black p-4 sm:p-6">
              <img
                src={zoomed ? activeArt.fullResUrl : activeArt.imageUrl}
                alt={`${activeArt.title} — ${activeArt.artist}`}
                className={
                  zoomed
                    ? 'max-w-none cursor-zoom-out rounded-lg shadow-2xl'
                    : 'max-h-[55vh] w-auto cursor-zoom-in rounded-lg object-contain shadow-2xl ring-2 ring-amber-400/40 lg:max-h-[82vh]'
                }
                onClick={() => setZoomed((z) => !z)}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src !== activeArt.fullResUrl) img.src = activeArt.fullResUrl;
                }}
              />

              {/* Top-left Zoom & Original HD buttons */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-900/80 px-2.5 py-1.5 text-xs font-bold text-slate-200 ring-1 ring-white/15 backdrop-blur-xs transition hover:bg-slate-800"
                >
                  {zoomed ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                  {zoomed ? 'Thu gọn' : 'Phóng to'}
                </button>
                <a
                  href={activeArt.fullResUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-900/80 px-2.5 py-1.5 text-xs font-bold text-amber-300 ring-1 ring-amber-400/30 backdrop-blur-xs transition hover:bg-slate-800"
                >
                  Ảnh gốc HD <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {/* Prev / Next arrows when >1 unlocked */}
              {unlockedList.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Kiệt tác trước"
                    onClick={() => {
                      const prev =
                        unlockedList[(activeUnlockedIdx - 1 + unlockedList.length) % unlockedList.length];
                      setActiveArt(prev);
                      setZoomed(false);
                    }}
                    className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-slate-900/80 p-2 text-white ring-1 ring-white/20 transition hover:bg-amber-600"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Kiệt tác tiếp theo"
                    onClick={() => {
                      const next = unlockedList[(activeUnlockedIdx + 1) % unlockedList.length];
                      setActiveArt(next);
                      setZoomed(false);
                    }}
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-slate-900/80 p-2 text-white ring-1 ring-white/20 transition hover:bg-amber-600"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Right: Museum Curator Plaque */}
            <div className="flex w-full shrink-0 flex-col overflow-y-auto border-t border-white/10 bg-slate-900 p-5 lg:w-88 lg:border-t-0 lg:border-l">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-300 ring-1 ring-amber-400/30">
                    <Trophy className="h-3 w-3" /> Mốc {formatXp(activeArt.requiredXp)} XP
                  </span>
                  <h2 className="mt-2 text-xl font-black text-white">{activeArt.title}</h2>
                  <p className="text-sm font-bold text-amber-300">{activeArt.titleVi}</p>
                </div>
                <button
                  type="button"
                  aria-label="Đóng"
                  onClick={() => {
                    stopSpeaking();
                    setActiveArt(null);
                    setZoomed(false);
                  }}
                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <dl className="mt-3 space-y-1.5 rounded-xl bg-slate-950/70 p-3 text-xs ring-1 ring-white/10">
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-400">{isFootball ? 'Quốc gia / CLB:' : 'Họa sĩ:'}</dt>
                  <dd className="text-right font-bold text-white">{activeArt.artist}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-400">{isFootball ? 'Sự nghiệp:' : 'Năm sáng tác:'}</dt>
                  <dd className="font-semibold text-slate-200">{activeArt.year}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-400">{isFootball ? 'Vị trí & Danh hiệu:' : 'Trường phái:'}</dt>
                  <dd className="text-right font-semibold text-slate-200">{activeArt.movement}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-400">{isFootball ? 'Dấu ấn lịch sử:' : 'Lưu giữ tại:'}</dt>
                  <dd className="text-right font-semibold text-slate-200">{activeArt.museum}</dd>
                </div>
              </dl>

              <div className="mt-4 space-y-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  {isFootball ? 'Hồ sơ huyền thoại' : 'Thuyết minh bảo tàng'}
                </h3>
                <p className="text-xs leading-relaxed text-slate-200">{activeArt.storyVi}</p>
              </div>

              <div className="mt-4 rounded-xl bg-indigo-950/50 p-3 ring-1 ring-indigo-500/30">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-300">
                    {isFootball ? 'English Legend Bio' : 'English Curator Note'}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakText(`${activeArt.title}. ${activeArt.captionEn}`, accent)}
                    className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2 py-1 text-[11px] font-bold text-white transition hover:bg-indigo-500"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> Nghe
                  </button>
                </div>
                <p className="mt-1.5 text-xs italic leading-relaxed text-indigo-100">
                  “{activeArt.captionEn}”
                </p>
              </div>

              <div className="mt-4 space-y-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                  {isFootball ? 'Từ vựng Bóng đá đi kèm' : 'Từ vựng Mỹ thuật đi kèm'}
                </h3>
                <div className="space-y-1.5">
                  {activeArt.artVocab.map((v) => (
                    <button
                      key={v.term}
                      type="button"
                      onClick={() => speakText(v.term, accent)}
                      className="flex w-full items-center justify-between gap-2 rounded-xl bg-slate-800/80 px-3 py-2 text-left text-xs transition hover:bg-slate-800"
                    >
                      <span className="font-bold text-white">{v.term}</span>
                      <span className="text-right text-slate-300">{v.meaningVi}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
