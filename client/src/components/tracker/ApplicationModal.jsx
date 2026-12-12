import { useEffect, useState } from 'react';
import { Button, Input, Modal, Select, Textarea } from '../components/ui';
import { isValidUrl } from '../../utils/validators';

const STATUS_OPTIONS = [
  { value: 'saved', label: 'Saved' },
  { value: 'applied', label: 'Applied' },
  { value: 'interviewing', label: 'Interviewing' },
  { value: 'offer', label: 'Offer' },
  { value: 'rejected', label: 'Rejected' },
];

export function ApplicationModal({ isOpen, onClose, initialData, onSubmit, loading }) {
  const [form, setForm] = useState({
    company: '',
    roleTitle: '',
    status: 'saved',
    atsScore: '',
    salaryRange: '',
    jobUrl: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm({
      company: initialData?.company || '',
      roleTitle: initialData?.roleTitle || '',
      status: initialData?.status || 'saved',
      atsScore: initialData?.atsScore ?? '',
      salaryRange: initialData?.salaryRange || '',
      jobUrl: initialData?.jobUrl || '',
      notes: initialData?.notes || '',
    });
    setErrors({});
  }, [initialData, isOpen]);

  const handleSave = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.company.trim()) nextErrors.company = 'Company name is required.';
    if (!form.roleTitle.trim()) nextErrors.roleTitle = 'Role title is required.';
    if (!isValidUrl(form.jobUrl)) nextErrors.jobUrl = 'Enter a valid http(s) URL.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    onSubmit({
      ...form,
      atsScore: form.atsScore === '' ? null : Number(form.atsScore),
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Update Job Application' : 'Track New Application'}
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} loading={loading}>
            {initialData ? 'Save Changes' : 'Add Application'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSave} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Company" required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} error={errors.company} placeholder="e.g., Stripe" />
          <Input label="Role Title" required value={form.roleTitle} onChange={(e) => setForm({ ...form, roleTitle: e.target.value })} error={errors.roleTitle} placeholder="e.g., Senior Full-Stack Engineer" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Select label="Stage" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} options={STATUS_OPTIONS} />
          <Input label="ATS Score (%)" type="number" min="0" max="100" value={form.atsScore} onChange={(e) => setForm({ ...form, atsScore: e.target.value })} placeholder="86" />
          <Input label="Salary Range" value={form.salaryRange} onChange={(e) => setForm({ ...form, salaryRange: e.target.value })} placeholder="$180k - $220k" />
        </div>
        <Input label="Job Posting URL" value={form.jobUrl} onChange={(e) => setForm({ ...form, jobUrl: e.target.value })} error={errors.jobUrl} placeholder="https://jobs.example.com/123" />
        <Textarea label="Interview & Recruiter Notes" rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Referral contact, tech stack, interview dates..." />
      </form>
    </Modal>
  );
}

export default ApplicationModal;
