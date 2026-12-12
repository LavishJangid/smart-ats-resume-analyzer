import { useCallback, useEffect, useState } from 'react';
import { Briefcase, Send, MessageSquare, Trophy, Plus } from 'lucide-react';
import { Button, Skeleton, StatCard, Tabs } from '../components/ui';
import { applicationsApi } from '../services';
import { useToast } from '../hooks/useToast';

export default function TrackerPage() {
  const { notify } = useToast();
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({ saved: 0, applied: 0, interviewing: 0, offer: 0, rejected: 0 });
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);

  const loadTracker = useCallback(async () => {
    setLoading(true);
    try {
      const [listRes, statsRes] = await Promise.all([
        applicationsApi.list(filterStatus),
        applicationsApi.stats(),
      ]);
      setApplications(listRes.applications || []);
      setStats(statsRes.stats || {});
    } catch (err) {
      notify({ variant: 'error', title: 'Failed to load applications', message: err.message });
    } finally {
      setLoading(false);
    }
  }, [filterStatus, notify]);

  useEffect(() => {
    loadTracker();
  }, [loadTracker]);

  if (loading) return <Skeleton className="h-72 w-full" />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Job Application Tracker</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Track target roles, ATS readiness scores, and interview stages in one pipeline.
          </p>
        </div>
        <Button leftIcon={Plus}>Add Application</Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Saved" value={stats.saved || 0} icon={Briefcase} tone="brand" />
        <StatCard label="Applied" value={stats.applied || 0} icon={Send} tone="brand" />
        <StatCard label="Interviewing" value={stats.interviewing || 0} icon={MessageSquare} tone="warning" />
        <StatCard label="Offers" value={stats.offer || 0} icon={Trophy} tone="success" />
      </div>

      <Tabs
        activeTab={filterStatus}
        onChange={setFilterStatus}
        tabs={[
          { id: 'all', label: 'All' },
          { id: 'saved', label: 'Saved', count: stats.saved },
          { id: 'applied', label: 'Applied', count: stats.applied },
          { id: 'interviewing', label: 'Interviewing', count: stats.interviewing },
          { id: 'offer', label: 'Offer', count: stats.offer },
          { id: 'rejected', label: 'Rejected', count: stats.rejected },
        ]}
      />
      <div className="text-xs text-slate-400">Showing {applications.length} applications.</div>
    </div>
  );
}
