import { useState } from 'react';
import { Card, CardBody, CardHeader, CardTitle, Input, Textarea } from '../components/ui';

export default function ScannerPage() {
  const [resumeTitle, setResumeTitle] = useState('My Target Resume');
  const [resumeText, setResumeText] = useState('');
  const [jdTitle, setJdTitle] = useState('Senior Software Engineer');
  const [jdText, setJdText] = useState('');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader subtitle="Paste your resume or upload .txt, .md, or .json">
            <CardTitle>Resume Input</CardTitle>
          </CardHeader>
          <CardBody className="space-y-4">
            <Input label="Resume Title" value={resumeTitle} onChange={(e) => setResumeTitle(e.target.value)} />
            <Textarea
              label="Resume Content"
              rows={10}
              showCount
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your plain-text, Markdown, or JSON resume..."
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader subtitle="Paste the target job posting to evaluate compatibility">
            <CardTitle>Target Job Description</CardTitle>
          </CardHeader>
          <CardBody className="space-y-4">
            <Input label="Role / JD Title" value={jdTitle} onChange={(e) => setJdTitle(e.target.value)} />
            <Textarea
              label="Job Description"
              rows={10}
              showCount
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste full job description, requirements, and preferred skills..."
            />
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
