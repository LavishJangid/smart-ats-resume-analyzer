export function Modal({ isOpen, onClose, title, children, footer }) {
  if (!isOpen) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label={title || 'Dialog'}>
      <div onClick={onClose} />
      <div>
        <div>
          {title ? <h2>{title}</h2> : null}
          <button type="button" onClick={onClose} aria-label="Close modal">
            ×
          </button>
        </div>
        <div>{children}</div>
        {footer ? <div>{footer}</div> : null}
      </div>
    </div>
  );
}

export default Modal;
