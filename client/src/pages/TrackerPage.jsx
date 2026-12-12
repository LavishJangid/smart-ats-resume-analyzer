import { useCallback, useEffect, useState } from 'react';
import { Briefcase, Send, MessageSquare, Trophy, Plus, ExternalLink, Pencil, Trash2, Download } from 'lucide-react';
import { Badge, Button, ConfirmDialog, DataTable, Select, Skeleton, StatCard, Tabs } from '../components/ui';
import { ApplicationModal } from '../components/tracker/ApplicationModal';
import { applicationsApi } from '../services';
import { useToast } from '../hooks/useToast';
import { downloadTextFile } from '../utils/exportReport';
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
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);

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

  const handleSave = async (payload) => {
    setSaving(true);
    try {
      if (editingItem) {
        await applicationsApi.update(editingItem.id, payload);
        notify({ variant: 'success', title: 'Application updated' });
      } else {
        await applicationsApi.create(payload);
        notify({ variant: 'success', title: 'Application added' });
      }
      setModalOpen(false);
      setEditingItem(null);
      await loadTracker();
    } catch (err) {
      notify({ variant: 'error', title: 'Save failed', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await applicationsApi.update(id, { status });
      notify({ variant: 'success', title: 'Stage updated', message: `Moved to ${status}.` });
      await loadTracker();
    } catch (err) {
      notify({ variant: 'error', title: 'Update failed', message: err.message });
    }
  };

  const handleDelete = async () => {
    if (!deleteItem) return;
    try {
      await applicationsApi.remove(deleteItem.id);
      notify({ variant: 'info', title: 'Application removed' });
      setDeleteItem(null);
      await loadTracker();
    } catch (err) {
      notify({ variant: 'error', title: 'Delete failed', message: err.message });
    }
  };

  const handleExportCsv = () => {
    const header = 'Company,Role,Stage,ATS Score,Salary Range,URL\n';
    const rows = applications
      .map((a) => [a.company, a.roleTitle, a.status, a.atsScore ?? '', a.salaryRange, a.jobUrl].map((v) => `"${String(v || '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    downloadTextFile('job-applications.csv', header + rows, 'text/csv;charset=utf-8');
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
    {
      key: 'actions',
      label: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={`Edit ${r.company}`}
            onClick={() => {
              setEditingItem(r);
              setModalOpen(true);
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-brand-600"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={`Delete ${r.company}`}
            onClick={() => setDeleteItem(r)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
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
        <div className="flex items-center gap-2">
          {applications.length ? (
            <Button variant="outline" size="sm" leftIcon={Download} onClick={handleExportCsv}>
              Export CSV
            </Button>
          ) : null}
          <Button
            leftIcon={Plus}
            onClick={() => {
              setEditingItem(null);
              setModalOpen(true);
            }}
          >
            Add Application
          </Button>
        </div>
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

      <ApplicationModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingItem(null);
        }}
        initialData={editingItem}
        onSubmit={handleSave}
        loading={saving}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteItem)}
        onClose={() => setDeleteItem(null)}
        onConfirm={handleDelete}
        title="Delete Application"
        message={`Remove "${deleteItem?.roleTitle}" at "${deleteItem?.company}" from your tracker?`}
        confirmLabel="Remove"
      />
    </div>
  );
}
