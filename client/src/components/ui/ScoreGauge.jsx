function getScoreColor(score) {
  if (score >= 80) return { stroke: 'text-emerald-500', text: 'text-emerald-600 dark:text-emerald-400', label: 'Excellent' };
  if (score >= 60) return { stroke: 'text-amber-500', text: 'text-amber-600 dark:text-amber-400', label: 'Good Fit' };
  return { stroke: 'text-rose-500', text: 'text-rose-600 dark:text-rose-400', label: 'Needs Work' };
}

export function ScoreGauge({ score = 0, label = 'ATS Match', size = 152 }) {
  const clamped = Math.min(100, Math.max(0, Math.round(score)));
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;
  const palette = getScoreColor(clamped);

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90 transform"
          role="img"
          aria-label={`${label}: ${clamped} percent`}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            className="text-slate-200 dark:text-slate-800"
            stroke="currentColor"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={`${palette.stroke} transition-all duration-700 ease-out`}
            stroke="currentColor"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className={`text-3xl font-extrabold font-mono tracking-tight ${palette.text}`}>
            {clamped}%
          </span>
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {palette.label}
          </span>
        </div>
      </div>
      {label ? (
        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{label}</span>
      ) : null}
    </div>
  );
}

export default ScoreGauge;
