const TONES = {
  brand: 'bg-brand-600 dark:bg-brand-500',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-500',
};

const HEIGHTS = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-3.5',
};

function resolveAutoTone(pct) {
  if (pct >= 75) return TONES.success;
  if (pct >= 50) return TONES.warning;
  return TONES.danger;
}

export function ProgressBar({
  value = 0,
  max = 100,
  label = '',
  valueText,
  showValue = true,
  tone = 'auto',
  size = 'md',
  className = '',
}) {
  const safeMax = max > 0 ? max : 100;
  const pct = Math.min(100, Math.max(0, Math.round((value / safeMax) * 100)));
  const toneCls = tone === 'auto' ? resolveAutoTone(pct) : TONES[tone] || TONES.brand;
  const heightCls = HEIGHTS[size] || HEIGHTS.md;

  return (
    <div className={`w-full ${className}`}>
      {label || showValue ? (
        <div className="flex items-center justify-between mb-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
          <span>{label}</span>
          {showValue ? <span className="font-mono">{valueText ?? `${pct}%`}</span> : null}
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-label={label || 'Progress'}
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 ${heightCls}`}
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${toneCls}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
