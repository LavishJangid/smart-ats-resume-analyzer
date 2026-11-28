import { useId } from 'react';

export function Textarea({
  label,
  id,
  value = '',
  rows = 5,
  error = '',
  hint = '',
  maxLength,
  showCount = false,
  monospace = false,
  required = false,
  className = '',
  ...rest
}) {
  const generatedId = useId();
  const areaId = id || generatedId;
  const charCount = typeof value === 'string' ? value.length : 0;

  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-center justify-between mb-1.5">
        {label ? (
          <label
            htmlFor={areaId}
            className="block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            {label}
            {required ? <span className="ml-1 text-rose-500">*</span> : null}
          </label>
        ) : (
          <span />
        )}
        {showCount ? (
          <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
            {charCount}
            {maxLength ? ` / ${maxLength}` : ' chars'}
          </span>
        ) : null}
      </div>
      <textarea
        id={areaId}
        rows={rows}
        value={value}
        maxLength={maxLength}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 resize-y scrollbar-thin ${
          monospace ? 'font-mono text-xs leading-relaxed' : ''
        } ${
          error
            ? 'border-rose-500 focus:ring-rose-500/20'
            : 'border-slate-300 dark:border-slate-700 focus:border-brand-500 focus:ring-brand-500/20'
        }`}
        {...rest}
      />
      {error ? (
        <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{error}</p>
      ) : hint ? (
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{hint}</p>
      ) : null}
    </div>
  );
}

export default Textarea;
