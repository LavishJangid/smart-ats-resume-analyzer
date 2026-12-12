import { useCallback, useEffect, useState } from 'react';
import { Download, Eye, Printer, Trash2 } from 'lucide-react';
import {
  Alert,
  Badge,
  BarChart,
  Button,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  DataTable,
  Modal,
  Skeleton,
  TrendChart,
} from '../components/ui';
import { ScanReportView } from '../components/scanner/ScanReportView';
import { analyticsApi, scansApi } from '../services';
import { useToast } from '../hooks/useToast';
import { buildMarkdownReport, downloadTextFile, triggerPdfPrint } from '../utils/exportReport';
import { formatDate, getScoreVariant } from '../utils/formatters';

export default function AnalyticsPage() {
  const { notify } = useToast();
  const [trends, setTrends] = useState([]);
  const [distribution, setDistribution] = useState({ strong: 0, moderate: 0, low: 0 });
  const [skillGaps, setSkillGaps] = useState({ topMissing: [], topMatched: [] });
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedScan, setSelectedScan] = useState(null);

  const loadAnalytics = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [tr, dist, sg, sc] = await Promise.all([
        analyticsApi.trends(),
        analyticsApi.distribution(),
        analyticsApi.skillGaps(),
        scansApi.list(50),
      ]);
      setTrends(tr.trends || []);
      setDistribution(dist.distribution || { strong: 0, moderate: 0, low: 0 });
      setSkillGaps(sg);
      setScans(sc.scans || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  const handleDeleteScan = async (id) => {
    try {
      await scansApi.remove(id);
      notify({ variant: 'info', title: 'Scan deleted' });
      await loadAnalytics();
    } catch (err) {
      notify({ variant: 'error', title: 'Delete failed', message: err.message });
    }
  };

  if (loading) return <Skeleton className="h-80 w-full" />;

  const distBars = [
    { label: 'Strong Match (80–100%)', value: distribution.strong, valueLabel: `${distribution.strong} scans`, tone: 'success' },
    { label: 'Moderate Fit (60–79%)', value: distribution.moderate, valueLabel: `${distribution.moderate} scans`, tone: 'warning' },
    { label: 'Needs Work (<60%)', value: distribution.low, valueLabel: `${distribution.low} scans`, tone: 'danger' },
  ];

  const missingBars = (skillGaps.topMissing || []).map((s) => ({
    label: s.skill,
    value: s.count,
    valueLabel: `${s.count}×`,
    tone: 'danger',
  }));

  const matchedBars = (skillGaps.topMatched || []).map((s) => ({
    label: s.skill,
    value: s.count,
    valueLabel: `${s.count}×`,
    tone: 'success',
  }));

  const columns = [
    { key: 'resumeTitle', label: 'Resume', sortable: true },
    { key: 'jdTitle', label: 'Job Description', sortable: true },
    {
      key: 'overallScore',
      label: 'Overall',
      sortable: true,
      render: (r) => <Badge variant={getScoreVariant(r.overallScore)} dot>{r.overallScore}%</Badge>,
    },
    { key: 'keywordScore', label: 'Keywords', sortable: true, render: (r) => <span className="font-mono text-xs">{r.keywordScore}%</span> },
    { key: 'createdAt', label: 'Date', render: (r) => <span className="text-xs text-slate-500">{formatDate(r.createdAt)}</span> },
    {
      key: 'actions',
      label: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-1.5">
          <Button variant="ghost" size="sm" leftIcon={Eye} onClick={() => setSelectedScan(r)}>
            Inspect
          </Button>
          <button
            type="button"
            aria-label={`Delete scan ${r.id}`}
            onClick={() => handleDeleteScan(r.id)}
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
      {error ? <Alert variant="danger" title="Failed to load analytics">{error}</Alert> : null}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader subtitle="Historical ATS score trajectory">
            <CardTitle>Score Progression</CardTitle>
          </CardHeader>
          <CardBody>
            <TrendChart points={trends} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader subtitle="Scans grouped by ATS band">
            <CardTitle>Score Distribution</CardTitle>
          </CardHeader>
          <CardBody>
            <BarChart items={distBars} />
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader subtitle="Most frequently missing skills across scans">
            <CardTitle>Recurring Skill Gaps</CardTitle>
          </CardHeader>
          <CardBody>
            <BarChart items={missingBars} emptyMessage="No skill gaps recorded yet." />
          </CardBody>
        </Card>
        <Card>
          <CardHeader subtitle="Strongest verified resume skills">
            <CardTitle>Top Matched Skills</CardTitle>
          </CardHeader>
          <CardBody>
            <BarChart items={matchedBars} emptyMessage="No matched skills recorded yet." />
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader subtitle={`${scans.length} saved audit records`}>
          <CardTitle>Historical Scan Log</CardTitle>
        </CardHeader>
        <CardBody padding="none">
          <DataTable columns={columns} data={scans} pageSize={8} emptyMessage="No scans saved yet." />
        </CardBody>
      </Card>

      <Modal
        isOpen={Boolean(selectedScan)}
        onClose={() => setSelectedScan(null)}
        title={selectedScan ? `${selectedScan.resumeTitle} — Audit Report` : 'Audit Report'}
        subtitle={selectedScan?.jdTitle}
        size="xl"
        footer={
          selectedScan ? (
            <>
              <Button
                variant="outline"
                size="sm"
                leftIcon={Download}
                onClick={() => {
                  const md = buildMarkdownReport(selectedScan);
                  downloadTextFile(`ats-scan-${selectedScan.id}.md`, md);
                }}
              >
                Export .MD
              </Button>
              <Button variant="outline" size="sm" leftIcon={Printer} onClick={triggerPdfPrint}>
                Print PDF
              </Button>
              <Button size="sm" onClick={() => setSelectedScan(null)}>Close</Button>
            </>
          ) : null
        }
      >
        {selectedScan ? (
          <ScanReportView
            analysis={{
              ...selectedScan,
              breakdown: {
                keywordScore: selectedScan.keywordScore,
                actionVerbScore: selectedScan.actionVerbScore,
                metricsScore: selectedScan.metrics?.quantifiableCount ? Math.min(100, selectedScan.metrics.quantifiableCount * 17) : 50,
                sectionScore: selectedScan.sectionScore,
                formattingScore: selectedScan.formattingScore,
                readabilityScore: selectedScan.readabilityScore,
              },
            }}
            resumeTitle={selectedScan.resumeTitle}
            jdTitle={selectedScan.jdTitle}
          />
        ) : null}
      </Modal>
    </div>
  );
}
