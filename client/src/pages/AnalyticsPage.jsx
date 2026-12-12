import { useCallback, useEffect, useState } from 'react';
import { Alert, Card, CardBody, CardHeader, CardTitle, Skeleton, TrendChart } from '../components/ui';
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

  return (
    <div className="space-y-6">
      {error ? <Alert variant="danger" title="Failed to load analytics">{error}</Alert> : null}
      <Card>
        <CardHeader subtitle="Historical ATS score trajectory">
          <CardTitle>Score Progression</CardTitle>
        </CardHeader>
        <CardBody>
          <TrendChart points={trends} />
        </CardBody>
      </Card>
      <div className="hidden">{distribution.strong + skillGaps.topMissing.length + scans.length}</div>
    </div>
  );
}
