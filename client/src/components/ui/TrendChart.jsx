import { useState } from 'react';

export function TrendChart({
  points = [],
  width = 540,
  height = 190,
  emptyMessage = 'Run your first scan to see historical ATS score trends.',
  className = '',
}) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!points.length) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center">
        {emptyMessage}
      </p>
    );
  }

  const padX = 32;
  const padY = 24;
  const coords = points.map((pt, idx) => {
    const clamped = Math.min(100, Math.max(0, Number(pt.value) || 0));
    const x =
      points.length === 1
        ? width / 2
        : padX + (idx / (points.length - 1)) * (width - padX * 2);
    const y = height - padY - (clamped / 100) * (height - padY * 2);
    return { x, y, clamped, ...pt };
  });

  const linePoints = coords.map((c) => `${c.x},${c.y}`).join(' ');
  const areaPath = `M ${coords[0].x},${height - padY} L ${coords
    .map((c) => `${c.x},${c.y}`)
    .join(' L ')} L ${coords[coords.length - 1].x},${height - padY} Z`;

  const activePoint = hoveredIdx !== null ? coords[hoveredIdx] : null;

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Historical ATS Score Trend"
        className="w-full h-auto overflow-visible"
      >
        <defs>
          <linearGradient id="atsTrendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {[0, 25, 50, 75, 100].map((tick) => {
          const y = height - padY - (tick / 100) * (height - padY * 2);
          return (
            <g key={tick}>
              <line
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeDasharray="4 4"
              />
              <text
                x={padX - 6}
                y={y + 3}
                textAnchor="end"
                className="fill-slate-400 text-[10px] font-mono"
              >
                {tick}
              </text>
            </g>
          );
        })}
        <path d={areaPath} fill="url(#atsTrendFill)" />
        <polyline
          fill="none"
          stroke="#6366f1"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={linePoints}
        />
        {coords.map((c, idx) => (
          <g key={idx}>
            <circle
              cx={c.x}
              cy={c.y}
              r={hoveredIdx === idx ? 6 : 4.5}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="fill-white dark:fill-slate-900 stroke-brand-600 dark:stroke-brand-400 cursor-pointer transition-all"
              strokeWidth="2.5"
            />
            <text
              x={c.x}
              y={height - 4}
              textAnchor="middle"
              className="fill-slate-400 text-[10px]"
            >
              {c.label}
            </text>
          </g>
        ))}
      </svg>
      {activePoint ? (
        <div className="mt-2 flex items-center justify-between rounded-xl bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-xs">
          <span className="font-medium text-slate-700 dark:text-slate-200">
            {activePoint.tooltip || activePoint.label}
          </span>
          <span className="font-mono font-bold text-brand-600 dark:text-brand-400">
            {activePoint.clamped}%
          </span>
        </div>
      ) : null}
    </div>
  );
}

export default TrendChart;
