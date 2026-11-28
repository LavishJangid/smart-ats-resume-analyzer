export function Skeleton({ variant = 'rect', width, height, lines = 1, className = '' }) {
  const shapeCls =
    variant === 'circle'
      ? 'rounded-full'
      : variant === 'text'
      ? 'h-4 rounded-md'
      : 'rounded-xl';

  if (variant === 'text' && lines > 1) {
    return (
      <div className={`space-y-2 ${className}`} aria-hidden="true">
        {Array.from({ length: lines }).map((_, idx) => (
          <div
            key={idx}
            className={`animate-pulse bg-slate-200 dark:bg-slate-800 h-4 rounded-md ${
              idx === lines - 1 ? 'w-3/4' : 'w-full'
            }`}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      style={{ width, height }}
      className={`animate-pulse bg-slate-200 dark:bg-slate-800 ${shapeCls} ${className}`}
    />
  );
}

export default Skeleton;
