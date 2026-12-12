import { useEffect, useState } from 'react';
import { Button, Input, Modal, Textarea } from '../components/ui';

export function JdFormModal({ isOpen, onClose, initialData, onSubmit, loading }) {
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [rawText, setRawText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setTitle(initialData?.title || '');
    setCompany(initialData?.company || '');
    setLocation(initialData?.location || '');
    setRawText(initialData?.rawText || '');
    setError('');
  }, [initialData, isOpen]);

  const handleSave = (e) => {
    e.preventDefault();
    if (!title.trim() || rawText.trim().length < 20) {
      setError('Role title and at least 20 characters of job description are required.');
      return;
    }
    onSubmit({ title: title.trim(), company: company.trim(), location: location.trim(), rawText });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Job Description' : 'Save Target Job Description'}
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} loading={loading}>Save Job Description</Button>
        </>
      }
    >
      <form onSubmit={handleSave} className="space-y-4">
        <Input label="Role Title" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="e.g., Staff Frontend Engineer" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Company" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="e.g., Stripe" />
          <Input label="Location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g., Remote" />
        </div>
        <Textarea label="Job Description" rows={9} showCount value={rawText} onChange={(e) => setRawText(e.target.value)} error={error} placeholder="Paste requirements and responsibilities..." />
      </form>
    </Modal>
  );
}

export default JdFormModal;
