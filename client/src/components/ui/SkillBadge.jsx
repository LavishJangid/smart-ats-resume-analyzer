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

export function SkillBadge({
  name,
  status = 'neutral',
  category,
  count,
  onClick,
  onRemove,
  className = '',
}) {
  const styleCls = STATUS_STYLES[status] || STATUS_STYLES.neutral;
  const Icon = STATUS_ICONS[status];
  const interactiveCls = onClick ? 'cursor-pointer hover:opacity-85' : '';

  return (
    <span
      data-status={status}
      title={category ? `${name} (${category})` : name}
      onClick={onClick ? () => onClick(name) : undefined}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-all ${styleCls} ${interactiveCls} ${className}`}
    >
      {Icon ? <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : null}
      <span>{name}</span>
      {typeof count === 'number' && count > 1 ? (
        <span className="rounded bg-black/10 dark:bg-white/10 px-1 text-[10px] font-mono">
          ×{count}
        </span>
      ) : null}
      {onRemove ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove(name);
          }}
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
