const VARIANTS = {
  default: 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm',
  glass: 'glass-panel shadow-glass dark:shadow-glass-dark',
  elevated:
    'bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-md',
};

export function Card({ children, variant = 'default', className = '' }) {
  const variantCls = VARIANTS[variant] || VARIANTS.default;
  return <div className={`rounded-2xl ${variantCls} ${className}`}>{children}</div>;
}

export function CardHeader({ children, className = '' }) {
  return (
    <div
      className={`px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4 ${className}`}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children, className = '' }) {
  return (
    <h3 className={`text-base font-semibold text-slate-900 dark:text-slate-100 ${className}`}>
      {children}
    </h3>
  );
}

export function CardBody({ children, className = '' }) {
  return <div className={`p-6 ${className}`}>{children}</div>;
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
