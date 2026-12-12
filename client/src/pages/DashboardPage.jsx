import { useCallback, useEffect, useState } from 'react';
import { FileSearch, Award, Briefcase, TrendingUp } from 'lucide-react';
import { Alert, Skeleton, StatCard } from '../components/ui';
import { analyticsApi, scansApi } from '../services';

export default function DashboardPage() {
  const [overview, setOverview] = useState(null);
  const [trends, setTrends] = useState([]);
  const [skillGaps, setSkillGaps] = useState({ topMissing: [], topMatched: [] });
  const [recentScans, setRecentScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [ov, tr, sg, sc] = await Promise.all([
        analyticsApi.overview(),
        analyticsApi.trends(),
        analyticsApi.skillGaps(),
        scansApi.list(8),
      ]);
      setOverview(ov.overview);
      setTrends(tr.trends || []);
      setSkillGaps(sg);
      setRecentScans(sc.scans || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28 w-full" />
          ))}
        </div>
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const appStats = overview?.applicationStats || {};
  const activeApps = (appStats.applied || 0) + (appStats.interviewing || 0) + (appStats.offer || 0);

  return (
    <div className="space-y-6">
      {error ? <Alert variant="danger" title="Unable to load dashboard">{error}</Alert> : null}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Average ATS Score"
          value={`${overview?.avgScore ?? 0}%`}
          icon={TrendingUp}
          tone="brand"
          helper={`${overview?.totalResumes ?? 0} saved resumes`}
        />
        <StatCard
          label="Best Match Score"
          value={`${overview?.bestScore ?? 0}%`}
          icon={Award}
          tone="success"
          helper={`Latest: ${overview?.latestScore ?? 0}%`}
        />
        <StatCard
          label="Total Scans Run"
          value={overview?.totalScans ?? 0}
          icon={FileSearch}
          tone="warning"
          helper={`${overview?.totalJds ?? 0} target JDs`}
        />
        <StatCard
          label="Active Applications"
          value={activeApps}
          icon={Briefcase}
          tone="brand"
          helper={`${appStats.interviewing || 0} interviewing`}
        />
      </div>
      <div className="text-xs text-slate-400">
        Loaded {trends.length} trend points, {skillGaps.topMissing.length} gaps, {recentScans.length} recent scans.
      </div>
    </div>
  );
}
