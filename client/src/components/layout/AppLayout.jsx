import { useState } from 'react';

export function AppLayout({ sidebar, navbar, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {sidebar ? (
        <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 no-print">
          {sidebar({ closeMobile: () => setMobileOpen(false) })}
        </aside>
      ) : null}

      {mobileOpen && sidebar ? (
        <div className="fixed inset-0 z-40 flex lg:hidden no-print">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative flex w-64 max-w-xs flex-1 flex-col bg-white dark:bg-slate-900 z-50">
            {sidebar({ closeMobile: () => setMobileOpen(false) })}
          </aside>
        </div>
      ) : null}

      <div className={sidebar ? 'flex-1 flex flex-col lg:pl-64 min-w-0' : 'flex-1 flex flex-col min-w-0'}>
        {navbar ? (
          <header className="sticky top-0 z-30 no-print">
            {navbar({ onOpenMobileMenu: () => setMobileOpen(true) })}
          </header>
        ) : null}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
