export function Input({ label, id, value, onChange, type = 'text', placeholder = '', className = '' }) {
  return (
    <div className={className}>
      {label ? <label htmlFor={id}>{label}</label> : null}
      <input id={id} type={type} value={value} onChange={onChange} placeholder={placeholder} />
    </div>
  );
}

export default Input;
