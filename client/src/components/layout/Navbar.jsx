import { Menu } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';

export function Navbar({ title = 'Dashboard', onOpenMobileMenu, rightSlot }) {
  return (
    <div className="h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 glass-panel border-b border-x-0 border-t-0">
      <div className="flex items-center gap-3 min-w-0">
        {onOpenMobileMenu ? (
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden rounded-xl p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Menu className="h-5 w-5" />
          </button>
        ) : null}
        <h1 className="text-base sm:text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100 truncate">
          {title}
        </h1>
      </div>
      <div className="flex items-center gap-2.5">
        {rightSlot}
        <ThemeToggle />
      </div>
    </div>
  );
}

export default Navbar;
