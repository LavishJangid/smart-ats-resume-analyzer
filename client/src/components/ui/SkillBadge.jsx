import { Check, AlertCircle, Sparkles, X } from 'lucide-react';

const STATUS_STYLES = {
  matched:
    'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  missing:
    'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
  bonus:
    'bg-brand-50 text-brand-700 border-brand-200 dark:bg-brand-950/60 dark:text-brand-300 dark:border-brand-800',
  neutral:
    'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
};

const STATUS_ICONS = {
  matched: Check,
  missing: AlertCircle,
  bonus: Sparkles,
};

export function SkillBadge({ name, status = 'neutral', onRemove, className = '' }) {
  const styleCls = STATUS_STYLES[status] || STATUS_STYLES.neutral;
  const Icon = STATUS_ICONS[status];

  return (
    <span
      data-status={status}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${styleCls} ${className}`}
    >
      {Icon ? <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : null}
      <span>{name}</span>
      {onRemove ? (
        <button
          type="button"
          onClick={() => onRemove(name)}
          aria-label={`Remove ${name}`}
          className="ml-0.5 rounded p-0.5 hover:bg-black/10 dark:hover:bg-white/10"
        >
          <X className="h-3 w-3" />
        </button>
      ) : null}
    </span>
  );
}

export default SkillBadge;
