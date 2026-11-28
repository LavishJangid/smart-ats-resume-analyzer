import { useState } from 'react';

export function Tooltip({ content, children }) {
  const [open, setOpen] = useState(false);

  return (
    <span
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open && content ? <span role="tooltip">{content}</span> : null}
    </span>
  );
}

export default Tooltip;
