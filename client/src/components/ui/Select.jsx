export function Select({ label, id, value, onChange, options = [], className = '' }) {
  return (
    <div className={className}>
      {label ? <label htmlFor={id}>{label}</label> : null}
      <select id={id} value={value} onChange={onChange}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
