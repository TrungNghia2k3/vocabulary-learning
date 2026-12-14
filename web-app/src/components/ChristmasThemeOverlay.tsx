import { useMemo } from 'react';

interface SnowflakeSpec {
  id: number;
  leftPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  swaySec: number;
  opacity: number;
  glyph: string;
}

const SNOW_GLYPHS = ['❄', '❅', '❆', '•', '✦', '•'];

/**
 * Deterministic pseudo-random generator so snowflakes stay stable across re-renders.
 */
function seeded(i: number, salt: number): number {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Lightweight pure-CSS ambient snowfall overlay.
 * Pointer-events-none so it never interferes with clicks, typing, or scrolling.
 */
export function ChristmasSnowfall() {
  const flakes = useMemo<SnowflakeSpec[]>(() => {
    const list: SnowflakeSpec[] = [];
    const count = 30;
    for (let i = 0; i < count; i++) {
      const r1 = seeded(i + 1, 1);
      const r2 = seeded(i + 1, 2);
      const r3 = seeded(i + 1, 3);
      const r4 = seeded(i + 1, 4);
      const r5 = seeded(i + 1, 5);
      const glyph = SNOW_GLYPHS[i % SNOW_GLYPHS.length];
      const isDot = glyph === '•';
      list.push({
        id: i,
        leftPct: Math.round((i / count) * 98 * 10 + r1 * 28) / 10,
        sizePx: isDot ? Math.round(7 + r2 * 6) : Math.round(10 + r2 * 10),
        durationSec: Math.round((11 + r3 * 12) * 10) / 10,
        delaySec: -Math.round(r4 * 22 * 10) / 10,
        swaySec: Math.round((4 + r5 * 4) * 10) / 10,
        opacity: Math.round((0.35 + r2 * 0.4) * 100) / 100,
        glyph,
      });
    }
    return list;
  }, []);

  return (
    <div
      aria-hidden="true"
      className="xmas-snow-container pointer-events-none fixed inset-0 z-40 overflow-hidden select-none"
    >
      {flakes.map((f) => (
        <span
          key={f.id}
          className="xmas-snowflake"
          style={{
            left: `${f.leftPct}%`,
            fontSize: `${f.sizePx}px`,
            opacity: f.opacity,
            animationDuration: `${f.durationSec}s, ${f.swaySec}s`,
            animationDelay: `${f.delaySec}s, ${f.delaySec / 2}s`,
          }}
        >
          {f.glyph}
        </span>
      ))}
    </div>
  );
}

const BULB_COLORS = [
  { fill: '#ef4444', glow: 'rgba(239, 68, 68, 0.85)' }, // Crimson red
  { fill: '#fbbf24', glow: 'rgba(251, 191, 36, 0.9)' }, // Warm gold
  { fill: '#10b981', glow: 'rgba(16, 185, 129, 0.85)' }, // Pine emerald
  { fill: '#38bdf8', glow: 'rgba(56, 189, 248, 0.85)' }, // Frost ice blue
  { fill: '#f43f5e', glow: 'rgba(244, 63, 94, 0.85)' }, // Berry rose
];

/**
 * Festive twinkling fairy-light string pinned along the top edge of the Navbar.
 */
export function ChristmasLightsGarland() {
  const bulbs = useMemo(() => {
    const count = 26;
    return Array.from({ length: count }, (_, idx) => {
      const x = ((idx + 0.5) / count) * 100;
      const color = BULB_COLORS[idx % BULB_COLORS.length];
      // Slight scalloped drape height
      const phase = (idx % 4) / 4;
      const dropPx = phase === 0 ? 1 : phase === 0.25 || phase === 0.75 ? 4 : 6;
      const delay = `${((idx % 5) * 0.45).toFixed(2)}s`;
      return { idx, x, color, dropPx, delay };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="xmas-lights-strip pointer-events-none relative h-3.5 w-full overflow-hidden border-b border-red-200/40 bg-gradient-to-r from-red-950/90 via-emerald-950/95 to-red-950/90 select-none dark:border-emerald-900/50"
    >
      {/* Delicate pine wire */}
      <div className="absolute inset-x-0 top-0.5 h-[1.5px] bg-emerald-700/70" />
      {bulbs.map((b) => (
        <span
          key={b.idx}
          className="xmas-bulb absolute flex flex-col items-center"
          style={{
            left: `${b.x}%`,
            top: `${b.dropPx}px`,
            animationDelay: b.delay,
          }}
        >
          <span className="h-[2.5px] w-[3px] rounded-t-[1px] bg-emerald-800" />
          <span
            className="h-[6.5px] w-[5.5px] rounded-full"
            style={{
              backgroundColor: b.color.fill,
              boxShadow: `0 0 7px 1.5px ${b.color.glow}`,
            }}
          />
        </span>
      ))}
    </div>
  );
}
