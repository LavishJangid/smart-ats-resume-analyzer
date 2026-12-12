import { useState } from 'react';
import { Card, CardBody, CardHeader, CardTitle, Tabs } from '../components/ui';

export default function AuthPage() {
  const [mode, setMode] = useState('login');

  return (
    <div className="max-w-md mx-auto py-8">
      <Card variant="elevated">
        <CardHeader subtitle="Sign in to sync resumes, ATS scans, and job applications">
          <CardTitle>Account Access</CardTitle>
        </CardHeader>
        <CardBody className="space-y-5">
          <Tabs
            activeTab={mode}
            onChange={setMode}
            tabs={[
              { id: 'login', label: 'Sign In' },
              { id: 'register', label: 'Create Account' },
            ]}
          />
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {mode === 'login' ? 'Enter your credentials.' : 'Create your workspace account.'}
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
