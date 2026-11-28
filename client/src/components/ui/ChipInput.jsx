import { useState } from 'react';
import { X } from 'lucide-react';

export function ChipInput({
  label,
  values = [],
  onChange,
  placeholder = 'Type skill and press Enter...',
  className = '',
}) {
  const [draft, setDraft] = useState('');

  const addValue = () => {
    const trimmed = draft.trim();
    if (trimmed && !values.includes(trimmed)) {
      onChange?.([...values, trimmed]);
    }
    setDraft('');
  };

  return (
    <div className={`w-full ${className}`}>
      {label ? (
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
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
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addValue();
            }
          }}
          placeholder={placeholder}
          className="flex-1 min-w-[140px] bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
        />
      </div>
    </div>
  );
}

export default ChipInput;
