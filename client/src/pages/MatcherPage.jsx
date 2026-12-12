import { useCallback, useEffect, useState } from 'react';
import { Plus, Trash2, GitCompare } from 'lucide-react';
import { Badge, Button, Card, CardBody, CardHeader, CardTitle, EmptyState, Skeleton } from '../components/ui';
import { ResumeFormModal } from '../components/matcher/ResumeFormModal';
import { JdFormModal } from '../components/matcher/JdFormModal';
import { jdsApi, resumesApi } from '../services';
import { useToast } from '../hooks/useToast';

export default function MatcherPage() {
  const { notify } = useToast();
  const [resumes, setResumes] = useState([]);
  const [jds, setJds] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState(null);
  const [selectedJdId, setSelectedJdId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [jdModalOpen, setJdModalOpen] = useState(false);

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

  if (loading) {
    return <Skeleton className="h-72 w-full" />;
  }

  return (
    <div className="space-y-6">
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
                  <Badge variant={selectedResumeId === r.id ? 'brand' : 'neutral'} size="sm">
                    {selectedResumeId === r.id ? 'Selected' : 'Select'}
                  </Badge>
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
                  <Badge variant={selectedJdId === j.id ? 'brand' : 'neutral'} size="sm">
                    {selectedJdId === j.id ? 'Selected' : 'Select'}
                  </Badge>
                </div>
              ))
            ) : (
              <EmptyState compact title="No saved JDs" description="Save a job description to compare." />
            )}
          </CardBody>
        </Card>
      </div>

      <ResumeFormModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} onSubmit={handleCreateResume} loading={saving} />
      <JdFormModal isOpen={jdModalOpen} onClose={() => setJdModalOpen(false)} onSubmit={handleCreateJd} loading={saving} />
      <span className="hidden"><Trash2 /><GitCompare /></span>
    </div>
  );
}
