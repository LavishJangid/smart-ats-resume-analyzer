export function TrendChart({ points = [], width = 540, height = 190, className = '' }) {
  if (!points.length) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center">
        Run your first scan to see historical ATS score trends.
      </p>
    );
  }

  const padX = 28;
  const padY = 24;
  const coords = points.map((pt, idx) => {
    const x =
      points.length === 1
        ? width / 2
        : padX + (idx / (points.length - 1)) * (width - padX * 2);
    const y = height - padY - (Math.min(100, Math.max(0, pt.value)) / 100) * (height - padY * 2);
    return { x, y, ...pt };
  });

  const linePoints = coords.map((c) => `${c.x},${c.y}`).join(' ');
  const areaPath = `M ${coords[0].x},${height - padY} L ${coords
    .map((c) => `${c.x},${c.y}`)
    .join(' L ')} L ${coords[coords.length - 1].x},${height - padY} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={`w-full h-auto overflow-visible ${className}`}>
      <defs>
        <linearGradient id="atsTrendFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {[25, 50, 75, 100].map((tick) => {
        const y = height - padY - (tick / 100) * (height - padY * 2);
        return (
          <line
            key={tick}
            x1={padX}
            y1={y}
            x2={width - padX}
            y2={y}
            stroke="currentColor"
            className="text-slate-200 dark:text-slate-800"
            strokeDasharray="4 4"
          />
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
        <circle
          key={idx}
          cx={c.x}
          cy={c.y}
          r="4.5"
          className="fill-white dark:fill-slate-900 stroke-brand-600 dark:stroke-brand-400"
          strokeWidth="2.5"
        />
      ))}
    </svg>
  );
}

export default TrendChart;
