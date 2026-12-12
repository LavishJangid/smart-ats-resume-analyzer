import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileSearch, Award, Briefcase, TrendingUp, Sparkles, Zap } from 'lucide-react';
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
  EmptyState,
  ScoreGauge,
  Skeleton,
  StatCard,
  TrendChart,
} from '../components/ui';
import { analyticsApi, demoApi, scansApi } from '../services';
import { useToast } from '../hooks/useToast';
import { ROUTES } from '../constants/routes';
import { formatDate, getScoreVariant } from '../utils/formatters';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { notify } = useToast();
  const [overview, setOverview] = useState(null);
  const [trends, setTrends] = useState([]);
  const [skillGaps, setSkillGaps] = useState({ topMissing: [], topMatched: [] });
  const [recentScans, setRecentScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [ov, tr, sg, sc] = await Promise.all([
        analyticsApi.overview(),
        analyticsApi.trends(),
        analyticsApi.skillGaps(),
        scansApi.list(8),
      ]);
      setOverview(ov.overview);
      setTrends(tr.trends || []);
      setSkillGaps(sg);
      setRecentScans(sc.scans || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleSeedDemo = async () => {
    setSeeding(true);
    try {
      await demoApi.seed();
      notify({
        variant: 'success',
        title: 'Sample workspace loaded',
        message: 'Added sample resume, JD, scan history, and job applications.',
      });
      await loadDashboard();
    } catch (err) {
      notify({ variant: 'error', title: 'Seed failed', message: err.message });
    } finally {
      setSeeding(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28 w-full" />
          ))}
        </div>
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const appStats = overview?.applicationStats || {};
  const activeApps = (appStats.applied || 0) + (appStats.interviewing || 0) + (appStats.offer || 0);
  const gapBars = (skillGaps.topMissing || []).slice(0, 6).map((item) => ({
    label: item.skill,
    value: item.count,
    valueLabel: `${item.count} scans`,
    tone: 'danger',
  }));

  const scanColumns = [
    { key: 'resumeTitle', label: 'Resume', sortable: true },
    { key: 'jdTitle', label: 'Target Role', sortable: true },
    {
      key: 'overallScore',
      label: 'ATS Score',
      sortable: true,
      render: (row) => (
        <Badge variant={getScoreVariant(row.overallScore)} dot>
          {row.overallScore}%
        </Badge>
      ),
    },
    {
      key: 'createdAt',
      label: 'Scanned',
      render: (row) => <span className="text-xs text-slate-500">{formatDate(row.createdAt)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      {error ? <Alert variant="danger" title="Unable to load dashboard">{error}</Alert> : null}

      {overview?.totalScans === 0 ? (
        <EmptyState
          icon={Sparkles}
          title="Welcome to TalentPulse Smart ATS"
          description="Run your first resume compatibility scan against a job description or load sample enterprise data to explore analytics."
          action={
            <Button leftIcon={Zap} onClick={() => navigate(ROUTES.SCANNER)}>
              Launch Resume Scanner
            </Button>
          }
          secondaryAction={
            <Button variant="outline" loading={seeding} onClick={handleSeedDemo}>
              Load Sample Workspace
            </Button>
          }
        />
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Average ATS Score"
          value={`${overview?.avgScore ?? 0}%`}
          icon={TrendingUp}
          tone="brand"
          helper={`${overview?.totalResumes ?? 0} saved resumes`}
        />
        <StatCard
          label="Best Match Score"
          value={`${overview?.bestScore ?? 0}%`}
          icon={Award}
          tone="success"
          helper={`Latest: ${overview?.latestScore ?? 0}%`}
        />
        <StatCard
          label="Total Scans Run"
          value={overview?.totalScans ?? 0}
          icon={FileSearch}
          tone="warning"
          helper={`${overview?.totalJds ?? 0} target JDs`}
        />
        <StatCard
          label="Active Applications"
          value={activeApps}
          icon={Briefcase}
          tone="brand"
          helper={`${appStats.interviewing || 0} interviewing`}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader subtitle="Historical ATS score progression across recent scans">
            <CardTitle>ATS Score Trend</CardTitle>
          </CardHeader>
          <CardBody>
            <TrendChart points={trends} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader subtitle="Most recent resume compatibility check">
            <CardTitle>Latest Scan Score</CardTitle>
          </CardHeader>
          <CardBody className="flex flex-col items-center justify-center py-8">
            <ScoreGauge
              score={overview?.latestScore ?? 0}
              label={recentScans[0]?.jdTitle || 'No scans yet'}
            />
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader subtitle="Most frequently missing skills across your job descriptions">
            <CardTitle>Top Skill Gaps</CardTitle>
          </CardHeader>
          <CardBody>
            <BarChart items={gapBars} emptyMessage="No missing skill gaps recorded yet." />
          </CardBody>
        </Card>
        <Card>
          <CardHeader
            subtitle="Latest ATS audit history"
            action={
              <Button variant="ghost" size="sm" onClick={() => navigate(ROUTES.ANALYTICS)}>
                View All
              </Button>
            }
          >
            <CardTitle>Recent Scans</CardTitle>
          </CardHeader>
          <CardBody padding="none">
            <DataTable
              columns={scanColumns}
              data={recentScans}
              pageSize={5}
              emptyMessage="Run your first scan in Resume Scanner to see results here."
            />
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
