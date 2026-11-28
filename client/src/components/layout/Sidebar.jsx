import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileSearch,
  GitCompare,
  BarChart3,
  Briefcase,
  FileText,
  Settings,
  Sparkles,
  LogOut,
} from 'lucide-react';
import { NAV_ITEMS } from '../../constants/routes';

const ICON_MAP = {
  LayoutDashboard,
  FileSearch,
  GitCompare,
  BarChart3,
  Briefcase,
  FileText,
  Settings,
};

export function Sidebar({ user, onLogout, onNavigate, badges = {}, items = NAV_ITEMS }) {
  const initials = (user?.name || 'Guest User')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
      <div className="flex items-center gap-2.5 px-6 h-16 border-b border-slate-100 dark:border-slate-800 shrink-0">
        <div className="h-9 w-9 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-glow">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-slate-100 block">
            TalentPulse
          </span>
          <span className="text-[11px] font-medium text-brand-600 dark:text-brand-400">
            Smart ATS Suite
          </span>
        </div>
      </div>

      <nav aria-label="Primary navigation" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
        {items.map((item) => {
          const Icon = ICON_MAP[item.icon] || FileText;
          const badgeCount = badges[item.path];
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100'
                }`
              }
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </span>
              {badgeCount > 0 ? (
                <span className="rounded-full bg-brand-100 dark:bg-brand-900/60 text-brand-700 dark:text-brand-300 px-2 py-0.5 text-[11px] font-mono">
                  {badgeCount}
                </span>
              ) : null}
            </NavLink>
          );
        })}
      </nav>

      {user ? (
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 shrink-0">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="h-8 w-8 rounded-full bg-brand-100 dark:bg-brand-900/60 text-brand-700 dark:text-brand-300 flex items-center justify-center text-xs font-bold shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold truncate text-slate-900 dark:text-slate-100">
                  {user.name}
                </p>
                <p className="text-[11px] truncate text-slate-500 dark:text-slate-400">
                  {user.email}
                </p>
              </div>
            </div>
            {onLogout ? (
              <button
                type="button"
                onClick={onLogout}
                title="Sign out"
                aria-label="Sign out"
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
              >
                <LogOut className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default Sidebar;
