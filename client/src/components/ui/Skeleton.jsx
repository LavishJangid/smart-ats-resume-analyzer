export function Skeleton({ variant = 'rect', className = '' }) {
  const shapeCls =
    variant === 'circle'
      ? 'rounded-full'
      : variant === 'text'
      ? 'h-4 rounded-md'
      : 'rounded-xl';

  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-slate-200 dark:bg-slate-800 ${shapeCls} ${className}`}
    />
  );
}

export default Skeleton;
