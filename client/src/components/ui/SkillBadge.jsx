export function SkillBadge({ name, status = 'neutral', onRemove, className = '' }) {
  return (
    <span className={className} data-status={status}>
      <span>{name}</span>
      {onRemove ? (
        <button type="button" onClick={() => onRemove(name)} aria-label={`Remove ${name}`}>
          ×
        </button>
      ) : null}
    </span>
  );
}

export default SkillBadge;
