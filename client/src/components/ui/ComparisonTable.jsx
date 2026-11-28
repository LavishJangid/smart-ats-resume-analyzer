import { Badge } from './Badge';

export function ComparisonTable({ rows = [], className = '' }) {
  return (
    <div className={`overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 ${className}`}>
      <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-sm">
        <thead className="bg-slate-50 dark:bg-slate-800/60">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Keyword
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Category
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              JD Freq
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Resume Freq
            </th>
            <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
          {rows.map((row) => (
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
