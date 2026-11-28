const BAR_TONES = {
  brand: 'bg-brand-600 dark:bg-brand-500',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-500',
};

export function BarChart({
  items = [],
  maxValue,
  tone = 'brand',
  emptyMessage = 'No chart data available.',
  onBarClick,
  className = '',
}) {
  if (!items.length) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center">
        {emptyMessage}
      </p>
    );
  }

  const max = maxValue || Math.max(1, ...items.map((i) => i.value));

  return (
    <div className={`space-y-3 ${className}`} role="list">
      {items.map((item) => {
        const pct = Math.min(100, Math.max(0, Math.round((item.value / max) * 100)));
        const barCls = BAR_TONES[item.tone || tone] || BAR_TONES.brand;

        return (
          <div
            key={item.label}
            role="listitem"
            onClick={onBarClick ? () => onBarClick(item) : undefined}
            className={`space-y-1 ${onBarClick ? 'cursor-pointer group' : ''}`}
          >
            <div className="flex items-center justify-between text-xs font-medium gap-3">
              <span className="text-slate-700 dark:text-slate-300 truncate group-hover:text-brand-600 dark:group-hover:text-brand-400">
                {item.label}
              </span>
              <span className="font-mono text-slate-600 dark:text-slate-400 shrink-0">
                {item.valueLabel ?? item.value}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${barCls}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default BarChart;
