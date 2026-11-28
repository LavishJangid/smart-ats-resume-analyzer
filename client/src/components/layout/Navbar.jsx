export function Navbar({ title = 'Dashboard', onOpenMobileMenu, rightSlot }) {
  return (
    <div>
      <div>
        {onOpenMobileMenu ? (
          <button type="button" onClick={onOpenMobileMenu} aria-label="Open menu">
            Menu
          </button>
        ) : null}
        <h1>{title}</h1>
      </div>
      <div>{rightSlot}</div>
    </div>
  );
}

export default Navbar;
