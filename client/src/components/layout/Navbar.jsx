import { Menu, Zap, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ThemeToggle } from '../ui/ThemeToggle';
import { Button } from '../ui/Button';
import { ROUTES } from '../../constants/routes';

export function Navbar({
  title = 'Dashboard',
  subtitle = '',
  onOpenMobileMenu,
  user,
  onQuickScan,
  rightSlot,
}) {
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
        <div className="min-w-0">
          <h1 className="text-base sm:text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100 truncate">
            {title}
          </h1>
          {subtitle ? (
            <p className="hidden sm:block text-xs text-slate-500 dark:text-slate-400 truncate">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        {rightSlot}
        {onQuickScan ? (
          <Button size="sm" leftIcon={Zap} onClick={onQuickScan} className="hidden sm:inline-flex">
            New Scan
          </Button>
        ) : null}
        {user ? (
          <span className="hidden md:inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <UserCheck className="h-3.5 w-3.5" />
            <span>{user.name}</span>
          </span>
        ) : (
          <Link
            to={ROUTES.AUTH}
            className="text-xs font-medium text-brand-600 dark:text-brand-400 hover:underline px-2"
          >
            Sign In
          </Link>
        )}
        <ThemeToggle />
      </div>
    </div>
  );
}

export default Navbar;
