import { useCallback, useEffect, useState } from 'react';
import { Briefcase, Send, MessageSquare, Trophy, Plus, ExternalLink } from 'lucide-react';
import { Badge, Button, DataTable, Select, Skeleton, StatCard, Tabs } from '../components/ui';
import { applicationsApi } from '../services';
import { useToast } from '../hooks/useToast';
import { getScoreVariant } from '../utils/formatters';

const STAGE_OPTIONS = [
  { value: 'saved', label: 'Saved' },
  { value: 'applied', label: 'Applied' },
  { value: 'interviewing', label: 'Interviewing' },
  { value: 'offer', label: 'Offer' },
  { value: 'rejected', label: 'Rejected' },
];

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

  const handleStatusChange = async (id, status) => {
    try {
      await applicationsApi.update(id, { status });
      notify({ variant: 'success', title: 'Stage updated', message: `Moved to ${status}.` });
      await loadTracker();
    } catch (err) {
      notify({ variant: 'error', title: 'Update failed', message: err.message });
    }
  };

  if (loading) return <Skeleton className="h-72 w-full" />;

  const columns = [
    { key: 'company', label: 'Company', sortable: true },
    {
      key: 'roleTitle',
      label: 'Role',
      sortable: true,
      render: (r) => (
        <div className="flex items-center gap-1.5">
          <span className="font-medium">{r.roleTitle}</span>
          {r.jobUrl ? (
            <a href={r.jobUrl} target="_blank" rel="noreferrer" className="text-brand-600 hover:text-brand-500">
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>
      ),
    },
    {
      key: 'atsScore',
      label: 'ATS Score',
      sortable: true,
      render: (r) =>
        r.atsScore !== null ? (
          <Badge variant={getScoreVariant(r.atsScore)} dot>{r.atsScore}%</Badge>
        ) : (
          <span className="text-xs text-slate-400">—</span>
        ),
    },
    { key: 'salaryRange', label: 'Compensation', render: (r) => r.salaryRange || '—' },
    {
      key: 'status',
      label: 'Stage',
      render: (r) => (
        <div className="w-36">
          <Select value={r.status} options={STAGE_OPTIONS} onChange={(e) => handleStatusChange(r.id, e.target.value)} />
        </div>
      ),
    },
  ];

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

      <DataTable
        columns={columns}
        data={applications}
        emptyMessage="No applications in this stage yet. Click Add Application to start tracking."
      />
    </div>
  );
}
