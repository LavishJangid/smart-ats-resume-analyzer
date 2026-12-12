import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import {
  Alert,
  Badge,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  ComparisonTable,
  ProgressBar,
  ScoreGauge,
  SkillBadge,
  Tabs,
} from '../components/ui';

export function ScanReportView({ analysis, resumeTitle, jdTitle }) {
  const [tableFilter, setTableFilter] = useState('all');
  if (!analysis) return null;
  const b = analysis.breakdown || analysis;
  const matched = analysis.matchedSkills || [];
  const missing = analysis.missingSkills || [];
  const bonus = analysis.bonusSkills || [];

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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader subtitle={`${matched.length} matched · ${missing.length} missing`}>
            <CardTitle>Skill Signal Matrix</CardTitle>
          </CardHeader>
          <CardBody className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
                Matched Skills
              </p>
              <div className="flex flex-wrap gap-2">
                {matched.length ? (
                  matched.map((s) => (
                    <SkillBadge key={s.skill} name={s.skill} status="matched" category={s.category} count={s.resumeCount} />
                  ))
                ) : (
                  <span className="text-xs text-slate-400">No direct JD skill matches detected.</span>
                )}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-2">
                Missing Skills
              </p>
              <div className="flex flex-wrap gap-2">
                {missing.length ? (
                  missing.map((s) => (
                    <SkillBadge key={s.skill} name={s.skill} status="missing" category={s.category} />
                  ))
                ) : (
                  <span className="text-xs text-emerald-600 dark:text-emerald-400">Zero missing skills from JD!</span>
                )}
              </div>
            </div>
            {bonus.length ? (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-2">
                  Additional Resume Strengths
                </p>
                <div className="flex flex-wrap gap-2">
                  {bonus.slice(0, 10).map((s) => (
                    <SkillBadge key={s.skill} name={s.skill} status="bonus" category={s.category} />
                  ))}
                </div>
              </div>
            ) : null}
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            subtitle="Keyword frequency comparison"
            action={
              <Tabs
                activeTab={tableFilter}
                onChange={setTableFilter}
                tabs={[
                  { id: 'all', label: 'All' },
                  { id: 'matched', label: 'Matched' },
                  { id: 'missing', label: 'Missing' },
                ]}
              />
            }
          >
            <CardTitle>Keyword Comparison</CardTitle>
          </CardHeader>
          <CardBody>
            <ComparisonTable rows={analysis.comparisonRows || []} filter={tableFilter} />
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader subtitle="Automated structural and parser hygiene checks">
            <CardTitle>ATS Formatting Diagnostics</CardTitle>
          </CardHeader>
          <CardBody className="space-y-3">
            {(analysis.metrics?.formattingChecks || []).map((chk) => (
              <div
                key={chk.id}
                className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 px-3.5 py-2.5 text-sm"
              >
                <span className="text-slate-700 dark:text-slate-300">{chk.label}</span>
                {chk.passed ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                ) : (
                  <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                )}
              </div>
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader subtitle="Prioritized changes to improve ATS score">
            <CardTitle>Optimization Recommendations</CardTitle>
          </CardHeader>
          <CardBody className="space-y-3">
            {analysis.suggestions?.length ? (
              analysis.suggestions.map((sug, idx) => (
                <Alert
                  key={idx}
                  variant={sug.priority === 'high' ? 'danger' : sug.priority === 'medium' ? 'warning' : 'info'}
                  title={
                    <span className="flex items-center gap-2">
                      <span>{sug.title}</span>
                      <Badge size="sm" variant={sug.priority === 'high' ? 'danger' : 'warning'}>
                        {sug.priority}
                      </Badge>
                    </span>
                  }
                >
                  {sug.description}
                </Alert>
              ))
            ) : (
              <Alert variant="success" title="Excellent ATS Readiness">
                Your resume passes all major ATS structural and keyword checks!
              </Alert>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

export default ScanReportView;
