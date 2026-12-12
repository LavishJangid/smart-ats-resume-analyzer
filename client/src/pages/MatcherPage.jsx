import { useCallback, useEffect, useState } from 'react';
import { Plus, Trash2, GitCompare } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  ComparisonTable,
  ConfirmDialog,
  EmptyState,
  ScoreGauge,
  Skeleton,
  Tabs,
} from '../components/ui';
import { ResumeFormModal } from '../components/matcher/ResumeFormModal';
import { JdFormModal } from '../components/matcher/JdFormModal';
import { jdsApi, resumesApi, scansApi } from '../services';
import { useToast } from '../hooks/useToast';

export default function MatcherPage() {
  const { notify } = useToast();
  const [resumes, setResumes] = useState([]);
  const [jds, setJds] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState(null);
  const [selectedJdId, setSelectedJdId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [comparing, setComparing] = useState(false);
  const [matchResult, setMatchResult] = useState(null);
  const [filter, setFilter] = useState('all');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [jdModalOpen, setJdModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [r, j] = await Promise.all([resumesApi.list(), jdsApi.list()]);
      setResumes(r.resumes || []);
      setJds(j.jobDescriptions || []);
      if (r.resumes?.[0]) setSelectedResumeId((prev) => prev || r.resumes[0].id);
      if (j.jobDescriptions?.[0]) setSelectedJdId((prev) => prev || j.jobDescriptions[0].id);
    } catch (err) {
      notify({ variant: 'error', title: 'Failed to load library', message: err.message });
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCreateResume = async (payload) => {
    setSaving(true);
    try {
      const res = await resumesApi.create(payload);
      setResumes((prev) => [res.resume, ...prev]);
      setSelectedResumeId(res.resume.id);
      setResumeModalOpen(false);
      notify({ variant: 'success', title: 'Resume Added' });
    } catch (err) {
      notify({ variant: 'error', title: 'Error', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleCreateJd = async (payload) => {
    setSaving(true);
    try {
      const res = await jdsApi.create(payload);
      setJds((prev) => [res.jobDescription, ...prev]);
      setSelectedJdId(res.jobDescription.id);
      setJdModalOpen(false);
      notify({ variant: 'success', title: 'Job Description Saved' });
    } catch (err) {
      notify({ variant: 'error', title: 'Error', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirmed = async () => {
    if (!deleteTarget) return;
    try {
      if (deleteTarget.type === 'resume') {
        await resumesApi.remove(deleteTarget.id);
        setResumes((prev) => prev.filter((r) => r.id !== deleteTarget.id));
        if (selectedResumeId === deleteTarget.id) setSelectedResumeId(null);
      } else {
        await jdsApi.remove(deleteTarget.id);
        setJds((prev) => prev.filter((j) => j.id !== deleteTarget.id));
        if (selectedJdId === deleteTarget.id) setSelectedJdId(null);
      }
      notify({ variant: 'info', title: 'Deleted', message: `Removed "${deleteTarget.title}".` });
    } catch (err) {
      notify({ variant: 'error', title: 'Delete failed', message: err.message });
    } finally {
      setDeleteTarget(null);
    }
  };

  const handleRunComparison = async () => {
    const resume = resumes.find((r) => r.id === selectedResumeId);
    const jd = jds.find((j) => j.id === selectedJdId);
    if (!resume || !jd) {
      notify({ variant: 'warning', title: 'Select both items', message: 'Choose a resume and a job description first.' });
      return;
    }
    setComparing(true);
    try {
      const res = await scansApi.analyze({
        resumeId: resume.id,
        jdId: jd.id,
        resumeTitle: resume.title,
        jdTitle: jd.title,
        resumeText: resume.rawText,
        jdText: jd.rawText,
        fileType: resume.fileType,
        save: true,
      });
      setMatchResult(res.analysis);
    } catch (err) {
      notify({ variant: 'error', title: 'Comparison failed', message: err.message });
    } finally {
      setComparing(false);
    }
  };

  if (loading) return <Skeleton className="h-72 w-full" />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">JD Matrix Matcher</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Select any saved resume and job description to compare skill and keyword coverage.
          </p>
        </div>
        <Button leftIcon={GitCompare} loading={comparing} onClick={handleRunComparison} disabled={!selectedResumeId || !selectedJdId}>
          Compare Selected Pair
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader
            subtitle={`${resumes.length} saved resumes`}
            action={<Button size="sm" leftIcon={Plus} onClick={() => setResumeModalOpen(true)}>Add Resume</Button>}
          >
            <CardTitle>Resume Library</CardTitle>
          </CardHeader>
          <CardBody className="space-y-2.5">
            {resumes.length ? (
              resumes.map((r) => (
                <div
                  key={r.id}
                  onClick={() => setSelectedResumeId(r.id)}
                  className={`cursor-pointer rounded-xl border p-3.5 flex items-center justify-between gap-3 transition-all ${
                    selectedResumeId === r.id
                      ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/30'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">{r.title}</p>
                    <p className="text-xs text-slate-500">{r.wordCount} words · {r.parsed?.skills?.length || 0} skills</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant={selectedResumeId === r.id ? 'brand' : 'neutral'} size="sm">
                      {selectedResumeId === r.id ? 'Selected' : 'Select'}
                    </Badge>
                    <button
                      type="button"
                      aria-label={`Delete ${r.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteTarget({ type: 'resume', id: r.id, title: r.title });
                      }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <EmptyState compact title="No saved resumes" description="Save a resume to run comparisons." />
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            subtitle={`${jds.length} saved job descriptions`}
            action={<Button size="sm" leftIcon={Plus} onClick={() => setJdModalOpen(true)}>Add JD</Button>}
          >
            <CardTitle>Target Job Descriptions</CardTitle>
          </CardHeader>
          <CardBody className="space-y-2.5">
            {jds.length ? (
              jds.map((j) => (
                <div
                  key={j.id}
                  onClick={() => setSelectedJdId(j.id)}
                  className={`cursor-pointer rounded-xl border p-3.5 flex items-center justify-between gap-3 transition-all ${
                    selectedJdId === j.id
                      ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/30'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">{j.title}</p>
                    <p className="text-xs text-slate-500">{j.company || 'General'} · {j.extractedSkills?.length || 0} extracted skills</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant={selectedJdId === j.id ? 'brand' : 'neutral'} size="sm">
                      {selectedJdId === j.id ? 'Selected' : 'Select'}
                    </Badge>
                    <button
                      type="button"
                      aria-label={`Delete ${j.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteTarget({ type: 'jd', id: j.id, title: j.title });
                      }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <EmptyState compact title="No saved JDs" description="Save a job description to compare." />
            )}
          </CardBody>
        </Card>
      </div>

      {matchResult ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader subtitle="Pairwise match score">
              <CardTitle>Match Score</CardTitle>
            </CardHeader>
            <CardBody className="flex justify-center py-8">
              <ScoreGauge score={matchResult.overallScore} />
            </CardBody>
          </Card>
          <Card className="lg:col-span-2">
            <CardHeader
              subtitle="Skill & keyword matrix"
              action={
                <Tabs
                  activeTab={filter}
                  onChange={setFilter}
                  tabs={[
                    { id: 'all', label: 'All' },
                    { id: 'matched', label: 'Matched' },
                    { id: 'missing', label: 'Missing' },
                  ]}
                />
              }
            >
              <CardTitle>Comparison Matrix</CardTitle>
            </CardHeader>
            <CardBody>
              <ComparisonTable rows={matchResult.comparisonRows || []} filter={filter} />
            </CardBody>
          </Card>
        </div>
      ) : null}

      <ResumeFormModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} onSubmit={handleCreateResume} loading={saving} />
      <JdFormModal isOpen={jdModalOpen} onClose={() => setJdModalOpen(false)} onSubmit={handleCreateJd} loading={saving} />
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirmed}
        title="Delete Saved Item"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
        confirmLabel="Delete"
      />
    </div>
  );
}
