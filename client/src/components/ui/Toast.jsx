import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';

const VARIANTS = {
  success: {
    container: 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/90 text-emerald-900 dark:text-emerald-100',
    icon: CheckCircle2,
    iconCls: 'text-emerald-600 dark:text-emerald-400',
  },
  error: {
    container: 'border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/90 text-rose-900 dark:text-rose-100',
    icon: XCircle,
    iconCls: 'text-rose-600 dark:text-rose-400',
  },
  warning: {
    container: 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/90 text-amber-900 dark:text-amber-100',
    icon: AlertTriangle,
    iconCls: 'text-amber-600 dark:text-amber-400',
  },
  info: {
    container: 'border-brand-200 dark:border-brand-800 bg-brand-50 dark:bg-brand-950/90 text-brand-900 dark:text-brand-100',
    icon: Info,
    iconCls: 'text-brand-600 dark:text-brand-400',
  },
};

export function Toast({ id, title, message, variant = 'info', onDismiss }) {
  const cfg = VARIANTS[variant] || VARIANTS.info;
  const Icon = cfg.icon;

  return (
    <div
      role="status"
      className={`flex items-start gap-3 w-full max-w-sm rounded-xl border p-4 shadow-lg backdrop-blur-md animate-slide-up ${cfg.container}`}
    >
      <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${cfg.iconCls}`} aria-hidden="true" />
      <div className="flex-1 min-w-0">
        {title ? <p className="text-sm font-semibold">{title}</p> : null}
        {message ? <p className="text-xs opacity-90 mt-0.5">{message}</p> : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={() => onDismiss(id)}
          aria-label="Dismiss notification"
          className="rounded-md p-1 opacity-70 hover:opacity-100 transition-opacity"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}

export default Toast;
