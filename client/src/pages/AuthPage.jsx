import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Briefcase, ArrowRight } from 'lucide-react';
import { Alert, Button, Card, CardBody, CardFooter, CardHeader, CardTitle, Input, Tabs } from '../components/ui';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { ROUTES } from '../constants/routes';
import { isValidEmail } from '../utils/validators';

export default function AuthPage() {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const { notify } = useToast();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', targetRole: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (mode === 'register' && !form.name.trim()) next.name = 'Full name is required.';
    if (!isValidEmail(form.email)) next.email = 'Enter a valid email address.';
    if (form.password.length < 6) next.password = 'Password must be at least 6 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;
    setSubmitting(true);
    try {
      const user =
        mode === 'login'
          ? await login({ email: form.email, password: form.password })
          : await register(form);
      notify({
        variant: 'success',
        title: mode === 'login' ? 'Welcome back' : 'Account created',
        message: `Signed in as ${user.name}`,
      });
      navigate(ROUTES.DASHBOARD);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-8">
      <Card variant="elevated">
        <CardHeader subtitle="Sign in to sync resumes, ATS scans, and job applications">
          <CardTitle>Account Access</CardTitle>
        </CardHeader>
        <CardBody className="space-y-5">
          <Tabs
            activeTab={mode}
            onChange={(val) => {
              setMode(val);
              setErrors({});
              setApiError('');
            }}
            tabs={[
              { id: 'login', label: 'Sign In' },
              { id: 'register', label: 'Create Account' },
            ]}
          />
          {apiError ? <Alert variant="danger" title="Authentication failed">{apiError}</Alert> : null}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' ? (
              <>
                <Input
                  label="Full Name"
                  leftIcon={User}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  error={errors.name}
                  placeholder="Alex Mercer"
                />
                <Input
                  label="Target Role"
                  leftIcon={Briefcase}
                  value={form.targetRole}
                  onChange={(e) => setForm({ ...form, targetRole: e.target.value })}
                  placeholder="Senior Full-Stack Engineer"
                />
              </>
            ) : null}
            <Input
              label="Email Address"
              type="email"
              leftIcon={Mail}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
              placeholder="alex@example.com"
            />
            <Input
              label="Password"
              type="password"
              leftIcon={Lock}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              error={errors.password}
              placeholder="••••••••"
            />
            <Button type="submit" loading={submitting} fullWidth>
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </Button>
          </form>
        </CardBody>
        <CardFooter className="flex items-center justify-between">
          <span className="text-xs text-slate-500 dark:text-slate-400">Prefer to explore first?</span>
          <Button
            variant="ghost"
            size="sm"
            rightIcon={ArrowRight}
            onClick={() => navigate(ROUTES.DASHBOARD)}
          >
            Continue as Guest
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
