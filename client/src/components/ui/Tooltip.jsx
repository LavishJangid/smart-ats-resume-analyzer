import { useState } from 'react';

const PLACEMENTS = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
};

export function Tooltip({ content, placement = 'top', disabled = false, children, className = '' }) {
  const [open, setOpen] = useState(false);
  const posCls = PLACEMENTS[placement] || PLACEMENTS.top;

  return (
    <span
      className={`relative inline-flex items-center ${className}`}
      onMouseEnter={() => !disabled && setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => !disabled && setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open && !disabled && content ? (
        <span
          role="tooltip"
          className={`pointer-events-none absolute z-50 whitespace-nowrap rounded-lg bg-slate-900 dark:bg-slate-700 px-2.5 py-1 text-xs font-medium text-white shadow-md animate-fade-in ${posCls}`}
        >
          {content}
        </span>
      ) : null}
    </span>
  );
}

export default Tooltip;
