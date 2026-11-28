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

export function ProgressBar({
  value = 0,
  max = 100,
  label = '',
  tone = 'brand',
  size = 'md',
  className = '',
}) {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  const toneCls = TONES[tone] || TONES.brand;
  const heightCls = HEIGHTS[size] || HEIGHTS.md;

  return (
    <div className={`w-full ${className}`}>
      {label ? (
        <div className="flex items-center justify-between mb-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
          <span>{label}</span>
          <span className="font-mono">{pct}%</span>
        </div>
      ) : null}
      <div
        role="progressbar"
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
