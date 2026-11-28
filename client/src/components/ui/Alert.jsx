import { Info, CheckCircle2, AlertTriangle, XCircle, X } from 'lucide-react';

const VARIANTS = {
  info: {
    box: 'border-brand-200 bg-brand-50/70 text-brand-900 dark:border-brand-800 dark:bg-brand-950/40 dark:text-brand-100',
    icon: Info,
    iconCls: 'text-brand-600 dark:text-brand-400',
  },
  success: {
    box: 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100',
    icon: CheckCircle2,
    iconCls: 'text-emerald-600 dark:text-emerald-400',
  },
  warning: {
    box: 'border-amber-200 bg-amber-50/70 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100',
    icon: AlertTriangle,
    iconCls: 'text-amber-600 dark:text-amber-400',
  },
  danger: {
    box: 'border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100',
    icon: XCircle,
    iconCls: 'text-rose-600 dark:text-rose-400',
  },
};

export function Alert({
  title,
  children,
  variant = 'info',
  onDismiss,
  action,
  className = '',
}) {
  const cfg = VARIANTS[variant] || VARIANTS.info;
  const Icon = cfg.icon;

  return (
    <div
      role="alert"
      data-variant={variant}
      className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${cfg.box} ${className}`}
    >
      <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${cfg.iconCls}`} aria-hidden="true" />
      <div className="flex-1 min-w-0">
        {title ? <p className="font-semibold">{title}</p> : null}
        {children ? <div className="mt-0.5 text-xs opacity-90">{children}</div> : null}
        {action ? <div className="mt-2">{action}</div> : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss alert"
          className="rounded-lg p-1 opacity-70 hover:opacity-100 transition-opacity"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}

export default Alert;
