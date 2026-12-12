import { useEffect, useState } from 'react';
import { Button, Input, Modal, Textarea } from '../components/ui';

export function ResumeFormModal({ isOpen, onClose, initialData, onSubmit, loading }) {
  const [title, setTitle] = useState('');
  const [rawText, setRawText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setTitle(initialData?.title || '');
    setRawText(initialData?.rawText || '');
    setError('');
  }, [initialData, isOpen]);

  const handleSave = (e) => {
    e.preventDefault();
    if (!title.trim() || rawText.trim().length < 20) {
      setError('Title and at least 20 characters of resume text are required.');
      return;
    }
    onSubmit({ title: title.trim(), rawText });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Saved Resume' : 'Add Resume to Library'}
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} loading={loading}>Save Resume</Button>
        </>
      }
    >
      <form onSubmit={handleSave} className="space-y-4">
        <Input label="Resume Title" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="e.g., Senior Backend Engineer v4" />
        <Textarea label="Resume Text" rows={10} showCount value={rawText} onChange={(e) => setRawText(e.target.value)} error={error} placeholder="Paste resume content..." />
      </form>
    </Modal>
  );
}

export default ResumeFormModal;
