import { FileSearch, Award, Briefcase, TrendingUp } from 'lucide-react';
import { StatCard } from '../components/ui';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Average ATS Score" value="0%" icon={TrendingUp} tone="brand" helper="Across all scans" />
        <StatCard label="Best Match Score" value="0%" icon={Award} tone="success" helper="Personal benchmark" />
        <StatCard label="Total Scans Run" value="0" icon={FileSearch} tone="warning" helper="Saved audits" />
        <StatCard label="Active Applications" value="0" icon={Briefcase} tone="brand" helper="Job pipeline" />
      </div>
    </div>
  );
}
