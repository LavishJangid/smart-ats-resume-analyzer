export function Textarea({ label, id, value, onChange, rows = 4, placeholder = '', className = '' }) {
  return (
    <div className={className}>
      {label ? <label htmlFor={id}>{label}</label> : null}
      <textarea id={id} rows={rows} value={value} onChange={onChange} placeholder={placeholder} />
    </div>
  );
}

export default Textarea;
