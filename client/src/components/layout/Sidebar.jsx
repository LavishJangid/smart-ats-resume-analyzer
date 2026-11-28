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

export function Sidebar({ onNavigate }) {
  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
      <div className="flex items-center gap-2.5 px-6 h-16 border-b border-slate-100 dark:border-slate-800">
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
        {NAV_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.icon] || FileText;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

export default Sidebar;
