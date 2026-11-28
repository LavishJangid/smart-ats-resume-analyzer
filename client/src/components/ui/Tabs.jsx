export function Tabs({ tabs = [], activeTab, onChange, variant = 'pills', className = '' }) {
  const containerCls =
    variant === 'underline'
      ? 'flex items-center gap-6 border-b border-slate-200 dark:border-slate-800'
      : 'inline-flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 p-1';

  return (
    <div className={`${containerCls} ${className}`} role="tablist">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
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
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`inline-flex items-center gap-2 whitespace-nowrap ${btnCls}`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
