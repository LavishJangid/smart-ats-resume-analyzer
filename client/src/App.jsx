import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import { ThemeProvider } from './context/ThemeContext';
import AppLayout from './components/layout/AppLayout';
import { ROUTES } from './constants/routes';

function PlaceholderHome() {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm">
      <h1 className="text-2xl font-bold tracking-tight">TalentPulse ATS Platform</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">
        Enterprise Smart ATS &amp; Resume Optimization SaaS Platform.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <BrowserRouter>
          <AppLayout>
            <Routes>
              <Route path={ROUTES.DASHBOARD} element={<PlaceholderHome />} />
              <Route path="*" element={<PlaceholderHome />} />
            </Routes>
          </AppLayout>
        </BrowserRouter>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
