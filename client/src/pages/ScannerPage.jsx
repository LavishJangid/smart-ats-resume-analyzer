import { useEffect, useState } from 'react';
import { Card, CardBody, CardHeader, CardTitle, FileDropzone, Input, Select, Textarea } from '../components/ui';
import { jdsApi, resumesApi } from '../services';

export default function ScannerPage() {
  const [resumeTitle, setResumeTitle] = useState('My Target Resume');
  const [resumeText, setResumeText] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileType, setFileType] = useState('text');
  const [jdTitle, setJdTitle] = useState('Senior Software Engineer');
  const [jdText, setJdText] = useState('');
  const [savedResumes, setSavedResumes] = useState([]);
  const [savedJds, setSavedJds] = useState([]);

  useEffect(() => {
    Promise.all([resumesApi.list(), jdsApi.list()])
      .then(([r, j]) => {
        setSavedResumes(r.resumes || []);
        setSavedJds(j.jobDescriptions || []);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader subtitle="Paste your resume or upload .txt, .md, or .json">
            <CardTitle>Resume Input</CardTitle>
          </CardHeader>
          <CardBody className="space-y-4">
            {savedResumes.length ? (
              <Select
                label="Load Saved Resume"
                placeholder="Choose a saved resume..."
                defaultValue=""
                options={savedResumes.map((r) => ({ value: String(r.id), label: r.title }))}
                onChange={(e) => {
                  const found = savedResumes.find((r) => String(r.id) === e.target.value);
                  if (found) {
                    setResumeTitle(found.title);
                    setResumeText(found.rawText);
                    setFileName(found.fileName || '');
                  }
                }}
              />
            ) : null}
            <FileDropzone
              fileName={fileName}
              onFileLoaded={({ name, content }) => {
                setFileName(name);
                setResumeTitle(name.replace(/\.(txt|md|json)$/i, ''));
                setResumeText(content);
                setFileType(name.toLowerCase().endsWith('.json') ? 'json' : name.toLowerCase().endsWith('.md') ? 'markdown' : 'text');
              }}
              onClear={() => {
                setFileName('');
                setFileType('text');
              }}
            />
            <Input label="Resume Title" value={resumeTitle} onChange={(e) => setResumeTitle(e.target.value)} />
            <Textarea
              label="Resume Content"
              rows={9}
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
            {savedJds.length ? (
              <Select
                label="Load Saved Job Description"
                placeholder="Choose a saved JD..."
                defaultValue=""
                options={savedJds.map((j) => ({
                  value: String(j.id),
                  label: j.company ? `${j.title} — ${j.company}` : j.title,
                }))}
                onChange={(e) => {
                  const found = savedJds.find((j) => String(j.id) === e.target.value);
                  if (found) {
                    setJdTitle(found.title);
                    setJdText(found.rawText);
                  }
                }}
              />
            ) : null}
            <Input label="Role / JD Title" value={jdTitle} onChange={(e) => setJdTitle(e.target.value)} />
            <Textarea
              label="Job Description"
              rows={12}
              showCount
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste full job description, requirements, and preferred skills..."
            />
          </CardBody>
        </Card>
      </div>
      <span className="hidden">{fileType}</span>
    </div>
  );
}
