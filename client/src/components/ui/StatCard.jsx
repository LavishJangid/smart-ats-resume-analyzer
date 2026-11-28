import { TrendingUp, TrendingDown } from 'lucide-react';

const ICON_TONES = {
  brand: 'bg-brand-50 dark:bg-brand-950/70 text-brand-600 dark:text-brand-400',
  success: 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400',
  warning: 'bg-amber-50 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400',
  danger: 'bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400',
};

export function StatCard({
  label,
  value,
  helper,
  delta,
  tone = 'brand',
  icon: Icon,
  className = '',
}) {
  const iconToneCls = ICON_TONES[tone] || ICON_TONES.brand;
  const isPositive = typeof delta === 'number' ? delta >= 0 : null;

  return (
    <div
      className={`rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm transition-shadow hover:shadow-md ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">
            {label}
          </p>
          <p className="mt-2 text-2xl font-bold font-mono tracking-tight text-slate-900 dark:text-slate-100">
            {value}
          </p>
        </div>
        {Icon ? (
          <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${iconToneCls}`}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        ) : null}
      </div>
      <div className="mt-2.5 flex items-center gap-2">
        {isPositive !== null ? (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold font-mono ${
              isPositive
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                : 'bg-rose-50 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
            }`}
          >
            {isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {isPositive ? `+${delta}%` : `${delta}%`}
          </span>
        ) : null}
        {helper ? <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{helper}</p> : null}
      </div>
    </div>
  );
}

export default StatCard;
