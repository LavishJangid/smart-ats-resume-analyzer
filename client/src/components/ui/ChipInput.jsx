import { useId, useState } from 'react';
import { X } from 'lucide-react';

export function ChipInput({
  id,
  label,
  values = [],
  onChange,
  maxItems = 30,
  placeholder = 'Type skill and press Enter or comma...',
  hint = '',
  className = '',
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const [draft, setDraft] = useState('');

  const addValue = (raw) => {
    const parts = (raw ?? draft)
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (!parts.length) return;
    const next = [...values];
    for (const part of parts) {
      if (next.length >= maxItems) break;
      if (!next.some((v) => v.toLowerCase() === part.toLowerCase())) {
        next.push(part);
      }
    }
    onChange?.(next);
    setDraft('');
  };

  return (
    <div className={`w-full ${className}`}>
      {label ? (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
        >
          {label}
        </label>
      ) : null}
      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/20">
        {values.map((v) => (
          <span
            key={v}
            className="inline-flex items-center gap-1 rounded-lg bg-brand-50 dark:bg-brand-950/70 border border-brand-200 dark:border-brand-800 px-2.5 py-0.5 text-xs font-medium text-brand-700 dark:text-brand-300"
          >
            <span>{v}</span>
            <button
              type="button"
              aria-label={`Remove ${v}`}
              onClick={() => onChange?.(values.filter((item) => item !== v))}
              className="hover:text-rose-500"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          id={inputId}
          value={draft}
          disabled={values.length >= maxItems}
          onChange={(e) => {
            if (e.target.value.includes(',')) {
              addValue(e.target.value);
            } else {
              setDraft(e.target.value);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addValue();
            } else if (e.key === 'Backspace' && !draft && values.length) {
              onChange?.(values.slice(0, -1));
            }
          }}
          placeholder={values.length >= maxItems ? `Maximum ${maxItems} items` : placeholder}
          className="flex-1 min-w-[140px] bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none disabled:cursor-not-allowed"
        />
      </div>
      {hint ? <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{hint}</p> : null}
    </div>
  );
}

export default ChipInput;
