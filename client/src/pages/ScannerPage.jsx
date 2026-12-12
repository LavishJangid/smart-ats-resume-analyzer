import { useEffect, useState } from 'react';
import { Sparkles, Download, Printer, Save } from 'lucide-react';
import { Button, Card, CardBody, CardHeader, CardTitle, FileDropzone, Input, Select, Textarea } from '../components/ui';
import { ScanReportView } from '../components/scanner/ScanReportView';
import { jdsApi, resumesApi, scansApi } from '../services';
import { useToast } from '../hooks/useToast';
import { buildMarkdownReport, downloadTextFile, triggerPdfPrint } from '../utils/exportReport';
import { validateScanInputs } from '../utils/validators';

export default function ScannerPage() {
  const { notify } = useToast();
  const [resumeTitle, setResumeTitle] = useState('My Target Resume');
  const [resumeText, setResumeText] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileType, setFileType] = useState('text');
  const [jdTitle, setJdTitle] = useState('Senior Software Engineer');
  const [jdText, setJdText] = useState('');
  const [savedResumes, setSavedResumes] = useState([]);
  const [savedJds, setSavedJds] = useState([]);
  const [errors, setErrors] = useState({});
  const [analyzing, setAnalyzing] = useState(false);
  const [savingResume, setSavingResume] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    Promise.all([resumesApi.list(), jdsApi.list()])
      .then(([r, j]) => {
        setSavedResumes(r.resumes || []);
        setSavedJds(j.jobDescriptions || []);
      })
      .catch(() => {});
  }, []);

  const handleSaveResume = async () => {
    if (resumeText.trim().length < 20) {
      notify({ variant: 'warning', title: 'Resume too short', message: 'Paste or upload resume text before saving.' });
      return;
    }
    setSavingResume(true);
    try {
      const res = await resumesApi.create({ title: resumeTitle, rawText: resumeText, fileName, fileType });
      setSavedResumes((prev) => [res.resume, ...prev]);
      notify({ variant: 'success', title: 'Resume Saved', message: `Saved "${res.resume.title}" to library.` });
    } catch (err) {
      notify({ variant: 'error', title: 'Save failed', message: err.message });
    } finally {
      setSavingResume(false);
    }
  };

  const handleAnalyze = async () => {
    const nextErrors = validateScanInputs({ resumeText, jdText });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setAnalyzing(true);
    try {
      const res = await scansApi.analyze({
        resumeTitle,
        resumeText,
        jdTitle,
        jdText,
        fileType,
        save: true,
      });
      setAnalysis(res.analysis);
      notify({
        variant: 'success',
        title: 'ATS Scan Complete',
        message: `Overall compatibility score: ${res.analysis.overallScore}%`,
      });
    } catch (err) {
      notify({ variant: 'error', title: 'Analysis failed', message: err.message });
    } finally {
      setAnalyzing(false);
    }
  };

  const handleExportMarkdown = () => {
    if (!analysis) return;
    const md = buildMarkdownReport(analysis, { resumeTitle, jdTitle });
    downloadTextFile(`ats-report-${Date.now()}.md`, md);
    notify({ variant: 'info', title: 'Report Downloaded', message: 'Saved Markdown ATS report.' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Smart ATS Resume Scanner</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Analyze keyword coverage, action verb density, and ATS formatting safety.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" leftIcon={Save} loading={savingResume} onClick={handleSaveResume}>
            Save Resume
          </Button>
          {analysis ? (
            <>
              <Button variant="outline" size="sm" leftIcon={Download} onClick={handleExportMarkdown}>
                Export .MD
              </Button>
              <Button variant="outline" size="sm" leftIcon={Printer} onClick={triggerPdfPrint}>
                Print PDF
              </Button>
            </>
          ) : null}
          <Button leftIcon={Sparkles} loading={analyzing} onClick={handleAnalyze}>
            Run ATS Analysis
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 no-print">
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
              error={errors.resumeText}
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
              error={errors.jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste full job description, requirements, and preferred skills..."
            />
          </CardBody>
        </Card>
      </div>

      <ScanReportView analysis={analysis} resumeTitle={resumeTitle} jdTitle={jdTitle} />
    </div>
  );
}
