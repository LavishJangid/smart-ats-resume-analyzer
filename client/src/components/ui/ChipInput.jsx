import { useState } from 'react';

export function ChipInput({ label, values = [], onChange, placeholder = 'Add keyword...' }) {
  const [draft, setDraft] = useState('');

  const addValue = () => {
    const trimmed = draft.trim();
    if (trimmed && !values.includes(trimmed)) {
      onChange?.([...values, trimmed]);
    }
    setDraft('');
  };

  return (
    <div>
      {label ? <label>{label}</label> : null}
      <div>
        {values.map((v) => (
          <span key={v}>
            {v}
            <button type="button" onClick={() => onChange?.(values.filter((item) => item !== v))}>
              ×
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
        />
      </div>
    </div>
  );
}

export default ChipInput;
