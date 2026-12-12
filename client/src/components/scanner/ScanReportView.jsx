import { Card, CardBody, CardHeader, CardTitle, ProgressBar, ScoreGauge } from '../components/ui';

export function ScanReportView({ analysis, resumeTitle, jdTitle }) {
  if (!analysis) return null;
  const b = analysis.breakdown || analysis;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader subtitle={`${resumeTitle} vs ${jdTitle}`}>
            <CardTitle>Overall ATS Score</CardTitle>
          </CardHeader>
          <CardBody className="flex flex-col items-center justify-center py-8">
            <ScoreGauge score={analysis.overallScore} label="Compatibility Match" />
          </CardBody>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader subtitle="Weighted scoring across 6 ATS evaluation dimensions">
            <CardTitle>Score Breakdown</CardTitle>
          </CardHeader>
          <CardBody className="space-y-4">
            <ProgressBar label="Keyword & Skill Match (40%)" value={b.keywordScore ?? 0} />
            <ProgressBar label="Action Verb Density (15%)" value={b.actionVerbScore ?? 0} />
            <ProgressBar label="Quantifiable Impact Metrics (15%)" value={b.metricsScore ?? 0} />
            <ProgressBar label="Section Completeness (10%)" value={b.sectionScore ?? 0} />
            <ProgressBar label="ATS Formatting Safety (10%)" value={b.formattingScore ?? 0} />
            <ProgressBar label="Readability & Conciseness (10%)" value={b.readabilityScore ?? 0} />
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

export default ScanReportView;
