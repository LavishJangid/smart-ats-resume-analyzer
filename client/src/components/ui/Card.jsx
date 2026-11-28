const VARIANTS = {
  default: 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm',
  glass: 'glass-panel shadow-glass dark:shadow-glass-dark',
  elevated:
    'bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-md',
};

const PADDINGS = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export function Card({
  children,
  variant = 'default',
  hoverable = false,
  className = '',
  ...rest
}) {
  const variantCls = VARIANTS[variant] || VARIANTS.default;
  const hoverCls = hoverable
    ? 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-brand-300 dark:hover:border-brand-700'
    : '';
  return (
    <div className={`rounded-2xl ${variantCls} ${hoverCls} ${className}`} {...rest}>
      {children}
    </div>
  );
}

export function CardHeader({ children, subtitle, action, className = '' }) {
  return (
    <div
      className={`px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-start sm:items-center justify-between gap-4 ${className}`}
    >
      <div className="min-w-0">
        {children}
        {subtitle ? (
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function CardTitle({ children, as: Component = 'h3', className = '' }) {
  return (
    <Component className={`text-base font-semibold text-slate-900 dark:text-slate-100 ${className}`}>
      {children}
    </Component>
  );
}

export function CardBody({ children, padding = 'md', className = '' }) {
  const padCls = PADDINGS[padding] || PADDINGS.md;
  return <div className={`${padCls} ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
  return (
    <div
      className={`px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 rounded-b-2xl ${className}`}
    >
      {children}
    </div>
  );
}

export default Card;
