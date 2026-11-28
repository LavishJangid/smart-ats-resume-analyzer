import { useMemo, useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { Badge } from './Badge';

export function ComparisonTable({
  rows = [],
  filter = 'all',
  emptyMessage = 'No keyword comparison data available.',
  className = '',
}) {
  const [sortBy, setSortBy] = useState('matched');
  const [sortDir, setSortDir] = useState('asc');

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortDir('asc');
    }
  };

  const visibleRows = useMemo(() => {
    const filtered = rows.filter((row) => {
      if (filter === 'matched') return Boolean(row.matched);
      if (filter === 'missing') return !row.matched;
      return true;
    });

    return [...filtered].sort((a, b) => {
      const mul = sortDir === 'asc' ? 1 : -1;
      if (sortBy === 'keyword') return a.keyword.localeCompare(b.keyword) * mul;
      if (sortBy === 'jdCount') return ((a.jdCount ?? 1) - (b.jdCount ?? 1)) * mul;
      if (sortBy === 'resumeCount') return ((a.resumeCount ?? 0) - (b.resumeCount ?? 0)) * mul;
      return (Number(a.matched) - Number(b.matched)) * mul;
    });
  }, [rows, filter, sortBy, sortDir]);

  if (!visibleRows.length) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={`overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 ${className}`}>
      <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-sm">
        <thead className="bg-slate-50 dark:bg-slate-800/60">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <button type="button" onClick={() => toggleSort('keyword')} className="inline-flex items-center gap-1 hover:text-slate-800 dark:hover:text-slate-200">
                <span>Keyword</span>
                <ArrowUpDown className="h-3 w-3" />
              </button>
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Category
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <button type="button" onClick={() => toggleSort('jdCount')} className="inline-flex items-center gap-1 hover:text-slate-800 dark:hover:text-slate-200">
                <span>JD Freq</span>
                <ArrowUpDown className="h-3 w-3" />
              </button>
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <button type="button" onClick={() => toggleSort('resumeCount')} className="inline-flex items-center gap-1 hover:text-slate-800 dark:hover:text-slate-200">
                <span>Resume Freq</span>
                <ArrowUpDown className="h-3 w-3" />
              </button>
            </th>
            <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <button type="button" onClick={() => toggleSort('matched')} className="inline-flex items-center gap-1 hover:text-slate-800 dark:hover:text-slate-200">
                <span>Status</span>
                <ArrowUpDown className="h-3 w-3" />
              </button>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
          {visibleRows.map((row) => (
            <tr key={row.keyword} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
              <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                {row.keyword}
              </td>
              <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                {row.category || 'General'}
              </td>
              <td className="px-4 py-3 text-right font-mono text-slate-700 dark:text-slate-300">
                {row.jdCount ?? 1}
              </td>
              <td className="px-4 py-3 text-right font-mono text-slate-700 dark:text-slate-300">
                {row.resumeCount ?? 0}
              </td>
              <td className="px-4 py-3 text-center">
                <Badge variant={row.matched ? 'success' : 'danger'} size="sm" dot>
                  {row.matched ? 'Matched' : 'Missing'}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ComparisonTable;
