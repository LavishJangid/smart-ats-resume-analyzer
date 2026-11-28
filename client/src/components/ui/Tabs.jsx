export function Tabs({ tabs = [], activeTab, onChange, variant = 'pills', className = '' }) {
  const containerCls =
    variant === 'underline'
      ? 'flex items-center gap-6 border-b border-slate-200 dark:border-slate-800 overflow-x-auto scrollbar-thin'
      : 'inline-flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 p-1 overflow-x-auto max-w-full';

  const handleKeyDown = (e, index) => {
    const enabledTabs = tabs.filter((t) => !t.disabled);
    if (!enabledTabs.length) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const step = e.key === 'ArrowRight' ? 1 : -1;
      for (let i = 1; i <= tabs.length; i += 1) {
        const nextIndex = (index + step * i + tabs.length) % tabs.length;
        if (!tabs[nextIndex].disabled) {
          onChange(tabs[nextIndex].id);
          break;
        }
      }
    }
  };

  return (
    <div className={`${containerCls} ${className}`} role="tablist">
      {tabs.map((tab, index) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;
        const btnCls =
          variant === 'underline'
            ? `pb-3 text-sm font-medium border-b-2 -mb-px transition-colors ${
                isActive
                  ? 'border-brand-600 text-brand-600 dark:border-brand-400 dark:text-brand-400'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`
            : `px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            disabled={tab.disabled}
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`inline-flex items-center gap-2 whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed ${btnCls}`}
          >
            {Icon ? <Icon className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
            <span>{tab.label}</span>
            {tab.count !== undefined ? (
              <span className="rounded-full bg-slate-200/80 dark:bg-slate-700 px-1.5 py-0.5 text-[11px] font-mono">
                {tab.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
