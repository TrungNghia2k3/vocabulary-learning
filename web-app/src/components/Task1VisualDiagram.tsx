import type { Task1VisualSpec } from '../types';

const PALETTE = [
  '#2563eb', // Blue
  '#dc2626', // Crimson
  '#059669', // Emerald
  '#d97706', // Amber
  '#7c3aed', // Violet
  '#0891b2', // Cyan
  '#db2777', // Pink
];

function niceMax(rawMax: number): number {
  if (rawMax <= 0) return 10;
  const pow = Math.pow(10, Math.floor(Math.log10(rawMax)));
  const scaled = rawMax / pow;
  const step = scaled <= 1.2 ? 1.2 : scaled <= 2 ? 2 : scaled <= 5 ? 5 : 10;
  const target = Math.ceil((rawMax * 1.12) / (step * pow / 5)) * (step * pow / 5);
  return Math.max(rawMax, Number(target.toFixed(2)));
}

function formatTick(n: number): string {
  if (Number.isInteger(n)) return n.toLocaleString('en-US');
  return Number(n.toFixed(1)).toLocaleString('en-US');
}

function truncateText(s: string, maxLen: number): string {
  return s.length > maxLen ? `${s.slice(0, maxLen - 1)}…` : s;
}

function LineGraphSvg({ visual }: { visual: Extract<Task1VisualSpec, { kind: 'line' }> }) {
  const W = 580;
  const H = 330;
  const padL = 60;
  const padR = 24;
  const padT = 38;
  const padB = 68;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const allVals = visual.series.flatMap((s) => s.values);
  const yMax = niceMax(Math.max(...allVals, 1));
  const yTicks = 5;
  const nX = Math.max(1, visual.xLabels.length);

  const xPos = (i: number) => (nX === 1 ? padL + plotW / 2 : padL + (i / (nX - 1)) * plotW);
  const yPos = (v: number) => padT + plotH - (v / yMax) * plotH;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none" role="img" aria-label={visual.title}>
      <rect width={W} height={H} fill="#ffffff" rx={10} />
      <text x={W / 2} y={22} textAnchor="middle" fontSize={14} fontWeight={800} fill="#0f172a">
        {truncateText(visual.title, 62)}
      </text>

      {/* Y-axis label */}
      <text
        x={15}
        y={padT + plotH / 2}
        textAnchor="middle"
        fontSize={11}
        fontWeight={700}
        fill="#475569"
        transform={`rotate(-90 15 ${padT + plotH / 2})`}
      >
        {truncateText(visual.yLabel, 28)}
      </text>

      {/* Horizontal gridlines + Y ticks */}
      {Array.from({ length: yTicks + 1 }, (_, t) => {
        const val = (yMax / yTicks) * t;
        const y = yPos(val);
        return (
          <g key={t}>
            <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="#e2e8f0" strokeWidth={1.1} />
            <text x={padL - 8} y={y + 4} textAnchor="end" fontSize={11} fontWeight={600} fill="#475569">
              {formatTick(val)}
            </text>
          </g>
        );
      })}

      {/* Axes */}
      <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#94a3b8" strokeWidth={1.4} />
      <line x1={padL} y1={padT + plotH} x2={W - padR} y2={padT + plotH} stroke="#94a3b8" strokeWidth={1.4} />

      {/* X ticks */}
      {visual.xLabels.map((lbl, i) => (
        <text
          key={i}
          x={xPos(i)}
          y={padT + plotH + 19}
          textAnchor="middle"
          fontSize={11.5}
          fontWeight={700}
          fill="#1e293b"
        >
          {truncateText(String(lbl), 12)}
        </text>
      ))}

      {/* Series lines & dots */}
      {visual.series.map((s, sIdx) => {
        const color = PALETTE[sIdx % PALETTE.length];
        const pts = s.values.map((v, i) => `${xPos(i)},${yPos(v)}`).join(' ');
        return (
          <g key={s.name}>
            <polyline fill="none" stroke={color} strokeWidth={3} points={pts} />
            {s.values.map((v, i) => (
              <g key={i}>
                <circle cx={xPos(i)} cy={yPos(v)} r={4.5} fill="#ffffff" stroke={color} strokeWidth={2.4} />
                <text
                  x={xPos(i)}
                  y={yPos(v) - 8}
                  textAnchor="middle"
                  fontSize={10.5}
                  fontWeight={800}
                  fill={color}
                  paintOrder="stroke"
                  stroke="#ffffff"
                  strokeWidth={3.5}
                  strokeLinejoin="round"
                >
                  {formatTick(v)}
                </text>
              </g>
            ))}
          </g>
        );
      })}

      {/* Legend */}
      <g transform={`translate(${padL}, ${H - 22})`}>
        {visual.series.map((s, sIdx) => {
          const color = PALETTE[sIdx % PALETTE.length];
          const spacing = Math.min(135, Math.floor(plotW / Math.max(1, visual.series.length)));
          const x = sIdx * spacing;
          return (
            <g key={s.name} transform={`translate(${x}, 0)`}>
              <line x1={0} y1={4} x2={16} y2={4} stroke={color} strokeWidth={3} />
              <circle cx={8} cy={4} r={3.2} fill={color} />
              <text x={22} y={8} fontSize={11} fontWeight={700} fill="#1e293b">
                {truncateText(s.name, 16)}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

function BarChartSvg({ visual }: { visual: Extract<Task1VisualSpec, { kind: 'bar' }> }) {
  const W = 580;
  const H = 335;
  const padL = 60;
  const padR = 20;
  const padT = 38;
  const padB = 72;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const allVals = visual.series.flatMap((s) => s.values);
  const yMax = niceMax(Math.max(...allVals, 1));
  const yTicks = 5;
  const nCats = Math.max(1, visual.categories.length);
  const nSeries = Math.max(1, visual.series.length);
  const groupW = plotW / nCats;
  const innerW = groupW * 0.74;
  const barW = Math.max(10, innerW / nSeries - 2);

  const yPos = (v: number) => padT + plotH - (v / yMax) * plotH;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none" role="img" aria-label={visual.title}>
      <rect width={W} height={H} fill="#ffffff" rx={10} />
      <text x={W / 2} y={22} textAnchor="middle" fontSize={14} fontWeight={800} fill="#0f172a">
        {truncateText(visual.title, 62)}
      </text>

      <text
        x={15}
        y={padT + plotH / 2}
        textAnchor="middle"
        fontSize={11}
        fontWeight={700}
        fill="#475569"
        transform={`rotate(-90 15 ${padT + plotH / 2})`}
      >
        {truncateText(visual.yLabel, 28)}
      </text>

      {Array.from({ length: yTicks + 1 }, (_, t) => {
        const val = (yMax / yTicks) * t;
        const y = yPos(val);
        return (
          <g key={t}>
            <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="#e2e8f0" strokeWidth={1.1} />
            <text x={padL - 8} y={y + 4} textAnchor="end" fontSize={11} fontWeight={600} fill="#475569">
              {formatTick(val)}
            </text>
          </g>
        );
      })}

      <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#94a3b8" strokeWidth={1.4} />
      <line x1={padL} y1={padT + plotH} x2={W - padR} y2={padT + plotH} stroke="#94a3b8" strokeWidth={1.4} />

      {visual.categories.map((cat, cIdx) => {
        const gx = padL + cIdx * groupW + (groupW - innerW) / 2;
        return (
          <g key={cat}>
            {visual.series.map((s, sIdx) => {
              const val = s.values[cIdx] ?? 0;
              const bx = gx + sIdx * (barW + 2);
              const by = yPos(val);
              const bh = Math.max(1, padT + plotH - by);
              const color = PALETTE[sIdx % PALETTE.length];
              return (
                <g key={s.name}>
                  <rect x={bx} y={by} width={barW} height={bh} fill={color} rx={3} />
                  <text
                    x={bx + barW / 2}
                    y={by - 5}
                    textAnchor="middle"
                    fontSize={10}
                    fontWeight={800}
                    fill="#1e293b"
                    paintOrder="stroke"
                    stroke="#ffffff"
                    strokeWidth={3}
                  >
                    {formatTick(val)}
                  </text>
                </g>
              );
            })}
            <text
              x={padL + cIdx * groupW + groupW / 2}
              y={padT + plotH + 19}
              textAnchor="middle"
              fontSize={11}
              fontWeight={700}
              fill="#1e293b"
            >
              {truncateText(cat, 13)}
            </text>
          </g>
        );
      })}

      <g transform={`translate(${padL}, ${H - 22})`}>
        {visual.series.map((s, sIdx) => {
          const color = PALETTE[sIdx % PALETTE.length];
          const spacing = Math.min(140, Math.floor(plotW / Math.max(1, visual.series.length)));
          return (
            <g key={s.name} transform={`translate(${sIdx * spacing}, 0)`}>
              <rect x={0} y={-2} width={12} height={12} rx={3} fill={color} />
              <text x={18} y={8} fontSize={11} fontWeight={700} fill="#1e293b">
                {truncateText(s.name, 18)}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

function PieChartsSvg({ visual }: { visual: Extract<Task1VisualSpec, { kind: 'pie' }> }) {
  const W = 580;
  const H = 330;
  const r = 82;
  const centers = [152, 428];
  const cy = 142;

  const allLabels = Array.from(
    new Set(visual.charts.flatMap((c) => c.slices.map((s) => s.label)))
  );
  const colorByLabel = new Map<string, string>();
  allLabels.forEach((lbl, idx) => colorByLabel.set(lbl, PALETTE[idx % PALETTE.length]));

  const renderSlices = (
    slices: Array<{ label: string; value: number }>,
    cx: number
  ) => {
    const total = slices.reduce((sum, s) => sum + s.value, 0) || 100;
    let startAngle = -Math.PI / 2;

    return slices.map((sl, i) => {
      const frac = sl.value / total;
      const angle = frac * Math.PI * 2;
      const endAngle = startAngle + angle;
      const midAngle = startAngle + angle / 2;

      const x1 = cx + r * Math.cos(startAngle);
      const y1 = cy + r * Math.sin(startAngle);
      const x2 = cx + r * Math.cos(endAngle);
      const y2 = cy + r * Math.sin(endAngle);
      const largeArc = angle > Math.PI ? 1 : 0;
      const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;

      const lx = cx + r * 0.64 * Math.cos(midAngle);
      const ly = cy + r * 0.64 * Math.sin(midAngle);

      startAngle = endAngle;
      return (
        <g key={`${sl.label}-${i}`}>
          <path d={d} fill={colorByLabel.get(sl.label) || PALETTE[i % PALETTE.length]} stroke="#ffffff" strokeWidth={1.6} />
          {sl.value >= 6 && (
            <text
              x={lx}
              y={ly + 4}
              textAnchor="middle"
              fontSize={11.5}
              fontWeight={800}
              fill="#ffffff"
            >
              {sl.value}%
            </text>
          )}
        </g>
      );
    });
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none" role="img" aria-label={visual.title}>
      <rect width={W} height={H} fill="#ffffff" rx={10} />
      <text x={W / 2} y={22} textAnchor="middle" fontSize={14} fontWeight={800} fill="#0f172a">
        {truncateText(visual.title, 62)}
      </text>

      {visual.charts.slice(0, 2).map((ch, idx) => (
        <g key={ch.subtitle}>
          <text
            x={centers[idx]}
            y={46}
            textAnchor="middle"
            fontSize={12.5}
            fontWeight={800}
            fill="#1e293b"
          >
            {ch.subtitle}
          </text>
          {renderSlices(ch.slices, centers[idx])}
        </g>
      ))}

      {/* Shared Legend in 2 neat rows */}
      <g transform="translate(24, 248)">
        {allLabels.map((lbl, idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const x = col * 182;
          const y = row * 24;
          return (
            <g key={lbl} transform={`translate(${x}, ${y})`}>
              <rect x={0} y={0} width={12} height={12} rx={3} fill={colorByLabel.get(lbl)} />
              <text x={18} y={10.5} fontSize={11} fontWeight={700} fill="#1e293b">
                {truncateText(lbl, 22)}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

function TableDiagram({ visual }: { visual: Extract<Task1VisualSpec, { kind: 'table' }> }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <div className="mb-3 text-center">
        <p className="text-sm font-extrabold text-slate-900 sm:text-base">{visual.title}</p>
        {visual.unit && (
          <p className="mt-0.5 text-xs font-medium text-slate-500">({visual.unit})</p>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-900 text-white">
              {visual.headers.map((h, i) => (
                <th
                  key={i}
                  className={`border border-slate-700 px-3 py-2.5 font-bold ${
                    i === 0 ? 'text-left' : 'text-right'
                  }`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visual.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/90'}
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`border border-slate-200 px-3 py-2.5 ${
                      cIdx === 0
                        ? 'font-bold text-slate-900'
                        : 'text-right font-semibold text-slate-700 tabular-nums'
                    }`}
                  >
                    {typeof cell === 'number' ? formatTick(cell) : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const MAP_STYLE_COLORS: Record<
  'road' | 'water' | 'green' | 'building' | 'housing' | 'facility',
  { fill: string; stroke: string; text: string }
> = {
  road: { fill: '#cbd5e1', stroke: '#64748b', text: '#1e293b' },
  water: { fill: '#bae6fd', stroke: '#0284c7', text: '#0369a1' },
  green: { fill: '#bbf7d0', stroke: '#16a34a', text: '#166534' },
  building: { fill: '#fecaca', stroke: '#dc2626', text: '#991b1b' },
  housing: { fill: '#fde68a', stroke: '#d97706', text: '#92400e' },
  facility: { fill: '#ddd6fe', stroke: '#7c3aed', text: '#5b21b6' },
};

function MapComparisonSvg({ visual }: { visual: Extract<Task1VisualSpec, { kind: 'map' }> }) {
  const W = 580;
  const H = 324;
  const mapW = 258;
  const mapH = 214;
  const topY = 54;

  const renderPanel = (
    items: Extract<Task1VisualSpec, { kind: 'map' }>['beforeItems'],
    ox: number,
    subtitle: string
  ) => (
    <g transform={`translate(${ox}, ${topY})`}>
      <text x={mapW / 2} y={-10} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e293b">
        {subtitle}
      </text>
      <rect x={0} y={0} width={mapW} height={mapH} rx={8} fill="#f8fafc" stroke="#94a3b8" strokeWidth={1.5} />
      {items.map((it, idx) => {
        const st = MAP_STYLE_COLORS[it.style] || MAP_STYLE_COLORS.building;
        const x = (it.x / 100) * mapW;
        const y = (it.y / 100) * mapH;
        const w = Math.max(14, (it.w / 100) * mapW);
        const h = Math.max(14, (it.h / 100) * mapH);
        return (
          <g key={`${it.label}-${idx}`}>
            <rect
              x={x}
              y={y}
              width={Math.min(w, mapW - x)}
              height={Math.min(h, mapH - y)}
              rx={it.style === 'road' ? 2 : 5}
              fill={st.fill}
              stroke={st.stroke}
              strokeWidth={1.3}
            />
            <text
              x={x + Math.min(w, mapW - x) / 2}
              y={y + Math.min(h, mapH - y) / 2 + 3.5}
              textAnchor="middle"
              fontSize={w < 55 ? 8.8 : 10}
              fontWeight={800}
              fill={st.text}
              paintOrder="stroke"
              stroke="#ffffff"
              strokeWidth={2.2}
              strokeLinejoin="round"
            >
              {truncateText(it.label, w < 55 ? 11 : 18)}
            </text>
          </g>
        );
      })}
    </g>
  );

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none" role="img" aria-label={visual.title}>
      <rect width={W} height={H} fill="#ffffff" rx={10} />
      <text x={W / 2 - 16} y={22} textAnchor="middle" fontSize={14} fontWeight={800} fill="#0f172a">
        {truncateText(visual.title, 56)}
      </text>

      {/* Compass Rose (N/S/E/W) */}
      <g transform={`translate(${W - 28}, 22)`}>
        <circle cx={0} cy={0} r={14} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={1} />
        <text x={0} y={-5} textAnchor="middle" fontSize={8.5} fontWeight={900} fill="#dc2626">N</text>
        <text x={0} y={11} textAnchor="middle" fontSize={7.5} fontWeight={700} fill="#475569">S</text>
        <text x={-9} y={3} textAnchor="middle" fontSize={7.5} fontWeight={700} fill="#475569">W</text>
        <text x={9} y={3} textAnchor="middle" fontSize={7.5} fontWeight={700} fill="#475569">E</text>
      </g>

      {renderPanel(visual.beforeItems, 16, visual.beforeLabel)}
      {renderPanel(visual.afterItems, 306, visual.afterLabel)}

      {/* Map Color Legend */}
      <g transform="translate(14, 290)">
        {(
          [
            ['green', 'Green / Nature'],
            ['water', 'Water'],
            ['road', 'Road'],
            ['housing', 'Housing'],
            ['building', 'Commercial'],
            ['facility', 'Facility'],
          ] as const
        ).map(([k, lbl], idx) => (
          <g key={k} transform={`translate(${idx * 93}, 0)`}>
            <rect
              x={0}
              y={0}
              width={11}
              height={11}
              rx={2.5}
              fill={MAP_STYLE_COLORS[k].fill}
              stroke={MAP_STYLE_COLORS[k].stroke}
              strokeWidth={1.1}
            />
            <text x={15} y={9.5} fontSize={9.2} fontWeight={700} fill="#334155">
              {lbl}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

function ProcessFlowchartSvg({ visual }: { visual: Extract<Task1VisualSpec, { kind: 'process' }> }) {
  const steps = visual.steps;
  const perRow = Math.min(4, Math.ceil(steps.length / 2));
  const rows = Math.ceil(steps.length / perRow);
  const W = 580;
  const cardW = 124;
  const cardH = 74;
  const gapX = 18;
  const gapY = 34;
  const totalRowW = perRow * cardW + (perRow - 1) * gapX;
  const startX = (W - totalRowW) / 2;
  const startY = 46;
  const H = startY + rows * cardH + (rows - 1) * gapY + (visual.cyclic ? 34 : 18);

  const coords = steps.map((_, idx) => {
    const row = Math.floor(idx / perRow);
    const colInRow = idx % perRow;
    // Snake layout so arrows flow naturally left->right on row 0, then right->left on row 1
    const col = row % 2 === 0 ? colInRow : perRow - 1 - colInRow;
    const x = startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);
    return { x, y, row, col };
  });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none" role="img" aria-label={visual.title}>
      <defs>
        <marker id="t1-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e" />
        </marker>
      </defs>
      <rect width={W} height={H} fill="#ffffff" rx={10} />
      <text x={W / 2} y={24} textAnchor="middle" fontSize={14} fontWeight={800} fill="#0f172a">
        {truncateText(visual.title, 62)} {visual.cyclic ? '(Cyclic Process ↻)' : ''}
      </text>

      {/* Connector Arrows */}
      {coords.map((c, idx) => {
        if (idx === coords.length - 1) return null;
        const next = coords[idx + 1];
        if (c.row === next.row) {
          const goingRight = next.x > c.x;
          const x1 = goingRight ? c.x + cardW : c.x;
          const x2 = goingRight ? next.x - 2 : next.x + cardW + 2;
          const y = c.y + cardH / 2;
          return (
            <line
              key={`a-${idx}`}
              x1={x1}
              y1={y}
              x2={x2}
              y2={y}
              stroke="#0f766e"
              strokeWidth={2}
              markerEnd="url(#t1-arrow)"
            />
          );
        }
        // Vertical drop to next row
        const x = c.x + cardW / 2;
        return (
          <line
            key={`a-${idx}`}
            x1={x}
            y1={c.y + cardH}
            x2={x}
            y2={next.y - 3}
            stroke="#0f766e"
            strokeWidth={2}
            markerEnd="url(#t1-arrow)"
          />
        );
      })}

      {/* Cyclic loop-back indicator */}
      {visual.cyclic && coords.length >= 2 && (
        <path
          d={`M ${coords[coords.length - 1].x + cardW / 2} ${coords[coords.length - 1].y + cardH} L ${coords[coords.length - 1].x + cardW / 2} ${H - 12} L 14 ${H - 12} L 14 ${startY + cardH / 2} L ${coords[0].x - 3} ${startY + cardH / 2}`}
          fill="none"
          stroke="#059669"
          strokeWidth={1.8}
          strokeDasharray="5 3"
          markerEnd="url(#t1-arrow)"
        />
      )}

      {/* Stage Boxes */}
      {steps.map((st, idx) => {
        const { x, y } = coords[idx];
        const accent = idx === 0 ? '#0284c7' : idx === steps.length - 1 ? '#059669' : '#4f46e5';
        return (
          <g key={st.step}>
            <rect
              x={x}
              y={y}
              width={cardW}
              height={cardH}
              rx={9}
              fill="#f8fafc"
              stroke={accent}
              strokeWidth={1.6}
            />
            <rect x={x} y={y} width={cardW} height={20} rx={7} fill={accent} />
            <text x={x + cardW / 2} y={y + 13.5} textAnchor="middle" fontSize={10.2} fontWeight={800} fill="#ffffff">
              Stage {st.step}
            </text>
            <text x={x + cardW / 2} y={y + 37} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#0f172a">
              {truncateText(st.label, 18)}
            </text>
            {st.detail && (
              <text x={x + cardW / 2} y={y + 55} textAnchor="middle" fontSize={8.8} fontWeight={600} fill="#334155">
                {truncateText(st.detail, 22)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function Task1VisualDiagram({ visual }: { visual: Task1VisualSpec }) {
  switch (visual.kind) {
    case 'line':
      return <LineGraphSvg visual={visual} />;
    case 'bar':
      return <BarChartSvg visual={visual} />;
    case 'pie':
      return <PieChartsSvg visual={visual} />;
    case 'table':
      return <TableDiagram visual={visual} />;
    case 'map':
      return <MapComparisonSvg visual={visual} />;
    case 'process':
      return <ProcessFlowchartSvg visual={visual} />;
    default:
      return null;
  }
}
