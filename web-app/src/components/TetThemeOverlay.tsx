import { useMemo } from 'react';

interface PetalSpec {
  id: number;
  leftPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  swaySec: number;
  opacity: number;
  kind: 'mai' | 'dao' | 'spark';
}

/**
 * Deterministic pseudo-random generator so falling blossoms stay stable across re-renders.
 */
function seeded(i: number, salt: number): number {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Lightweight pure-CSS ambient Tết blossom overlay:
 * - Soft golden Hoa Mai (apricot blossom) & pink Hoa Đào (peach blossom) drifting petals + gold sparkles.
 * - Pointer-events-none so it never interferes with clicks, typing, or scrolling.
 */
export function TetBlossomFall() {
  const petals = useMemo<PetalSpec[]>(() => {
    const list: PetalSpec[] = [];
    const count = 26;
    for (let i = 0; i < count; i++) {
      const r1 = seeded(i + 1, 1);
      const r2 = seeded(i + 1, 2);
      const r3 = seeded(i + 1, 3);
      const r4 = seeded(i + 1, 4);
      const r5 = seeded(i + 1, 5);
      const kind: PetalSpec['kind'] = i % 5 === 0 ? 'spark' : i % 2 === 0 ? 'mai' : 'dao';
      list.push({
        id: i,
        leftPct: Math.round((i / count) * 98 * 10 + r1 * 26) / 10,
        sizePx: kind === 'spark' ? Math.round(8 + r2 * 6) : Math.round(11 + r2 * 9),
        durationSec: Math.round((12 + r3 * 13) * 10) / 10,
        delaySec: -Math.round(r4 * 24 * 10) / 10,
        swaySec: Math.round((4.5 + r5 * 4) * 10) / 10,
        opacity: Math.round((0.42 + r2 * 0.38) * 100) / 100,
        kind,
      });
    }
    return list;
  }, []);

  return (
    <div
      aria-hidden="true"
      className="tet-blossom-container pointer-events-none fixed inset-0 z-40 overflow-hidden select-none"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className={`tet-petal tet-petal-${p.kind}`}
          style={{
            left: `${p.leftPct}%`,
            fontSize: `${p.sizePx}px`,
            opacity: p.opacity,
            animationDuration: `${p.durationSec}s, ${p.swaySec}s`,
            animationDelay: `${p.delaySec}s, ${p.delaySec / 2}s`,
          }}
        >
          {p.kind === 'mai' ? '✿' : p.kind === 'dao' ? '❀' : '✦'}
        </span>
      ))}
    </div>
  );
}

const LANTERN_COLORS = [
  { fill: '#dc2626', glow: 'rgba(239, 68, 68, 0.9)', tassel: '#fbbf24' }, // Vermilion Lucky Red
  { fill: '#f59e0b', glow: 'rgba(251, 191, 36, 0.9)', tassel: '#ef4444' }, // Imperial Apricot Gold
  { fill: '#e11d48', glow: 'rgba(244, 63, 94, 0.85)', tassel: '#fde047' }, // Peach Blossom Rose
  { fill: '#fbbf24', glow: 'rgba(253, 224, 71, 0.9)', tassel: '#dc2626' }, // Bright Hoa Mai Gold
];

/**
 * Festive Vietnamese Tết glowing lantern & gold-brocade garland pinned along the top edge of the Navbar.
 */
export function TetLanternGarland() {
  const lanterns = useMemo(() => {
    const count = 24;
    return Array.from({ length: count }, (_, idx) => {
      const x = ((idx + 0.5) / count) * 100;
      const color = LANTERN_COLORS[idx % LANTERN_COLORS.length];
      const phase = (idx % 4) / 4;
      const dropPx = phase === 0 ? 1 : phase === 0.25 || phase === 0.75 ? 3.5 : 5;
      const delay = `${((idx % 5) * 0.5).toFixed(2)}s`;
      return { idx, x, color, dropPx, delay };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="tet-lights-strip pointer-events-none relative h-4 w-full overflow-hidden border-b border-amber-300/45 bg-gradient-to-r from-[#6b0710] via-[#991b1b] to-[#6b0710] select-none dark:border-amber-500/35 dark:from-[#3b0509] dark:via-[#6b0f16] dark:to-[#3b0509]"
    >
      {/* Golden silk cord */}
      <div className="absolute inset-x-0 top-0.5 h-[1.5px] bg-gradient-to-r from-amber-500/60 via-yellow-300/90 to-amber-500/60" />
      {lanterns.map((l) => (
        <span
          key={l.idx}
          className="tet-lantern absolute flex flex-col items-center"
          style={{
            left: `${l.x}%`,
            top: `${l.dropPx}px`,
            animationDelay: l.delay,
          }}
        >
          {/* Gold cap */}
          <span className="h-[2px] w-[4px] rounded-t-[1px] bg-amber-300" />
          {/* Glowing round lantern body */}
          <span
            className="h-[7px] w-[7.5px] rounded-full ring-1 ring-amber-200/70"
            style={{
              backgroundColor: l.color.fill,
              boxShadow: `0 0 8px 1.5px ${l.color.glow}`,
            }}
          />
          {/* Tiny golden silk tassel */}
          <span
            className="h-[3px] w-[1.5px] rounded-b-full opacity-90"
            style={{ backgroundColor: l.color.tassel }}
          />
        </span>
      ))}
    </div>
  );
}
