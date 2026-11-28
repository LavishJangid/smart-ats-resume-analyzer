export function ProgressBar({ value = 0, max = 100, label = '', className = '' }) {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  return (
    <div className={className} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      {label ? <span>{label}</span> : null}
      <div>
        <div style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default ProgressBar;
