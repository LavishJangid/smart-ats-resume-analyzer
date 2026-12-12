import { useCallback, useEffect, useState } from 'react';
import { Alert, BarChart, Card, CardBody, CardHeader, CardTitle, Skeleton, TrendChart } from '../components/ui';
import { analyticsApi, scansApi } from '../services';

export default function AnalyticsPage() {
  const [trends, setTrends] = useState([]);
  const [distribution, setDistribution] = useState({ strong: 0, moderate: 0, low: 0 });
  const [skillGaps, setSkillGaps] = useState({ topMissing: [], topMatched: [] });
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

      <div className="hidden">{scans.length}</div>
    </div>
  );
}
