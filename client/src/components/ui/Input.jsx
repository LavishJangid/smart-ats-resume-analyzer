import { useId } from 'react';

export function Input({
  label,
  id,
  hint,
  error = '',
  leftIcon: LeftIcon,
  rightAddon,
  required = false,
  disabled = false,
  className = '',
  inputClassName = '',
  ...rest
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className={`w-full ${className}`}>
      {label ? (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
        >
          {label}
          {required ? <span className="ml-1 text-rose-500">*</span> : null}
        </label>
      ) : null}
      <div className="relative flex items-center">
        {LeftIcon ? (
          <LeftIcon
            className="h-4 w-4 text-slate-400 absolute left-3.5 pointer-events-none"
            aria-hidden="true"
          />
        ) : null}
        <input
          id={inputId}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={`w-full rounded-xl border py-2 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 disabled:opacity-60 disabled:cursor-not-allowed ${
            LeftIcon ? 'pl-10' : 'pl-3.5'
          } ${rightAddon ? 'pr-10' : 'pr-3.5'} ${
            error
              ? 'border-rose-500 focus:ring-rose-500/20'
              : 'border-slate-300 dark:border-slate-700 focus:border-brand-500 focus:ring-brand-500/20'
          } ${inputClassName}`}
          {...rest}
        />
        {rightAddon ? <div className="absolute right-3 flex items-center">{rightAddon}</div> : null}
      </div>
      {error ? (
        <p id={errorId} className="mt-1 text-xs text-rose-600 dark:text-rose-400">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export default Input;
