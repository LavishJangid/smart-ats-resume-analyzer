export function Alert({ title, children, variant = 'info' }) {
  return (
    <div role="alert" data-variant={variant}>
      {title ? <strong>{title}</strong> : null}
      <div>{children}</div>
    </div>
  );
}

export default Alert;
