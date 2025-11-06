import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import InputField from '../components/ui/InputField.jsx';
import StatusMessage from '../components/ui/StatusMessage.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const Login = () => {
  const navigate = useNavigate();
  const { login, authLoading, authError, setAuthError, token } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (authError) {
      setAuthError(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    try {
      await login(form);
      navigate('/uploads', { replace: true });
    } catch {
      // errors handled in context
    }
  };

  useEffect(() => {
    if (token) {
      navigate('/uploads', { replace: true });
    }
  }, [navigate, token]);

  return (
    <div className="mx-auto mt-10 max-w-4xl">
      <Card
        className="grid gap-10 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
        padding="p-8 md:p-12"
      >
        <div className="space-y-6 text-slate-700">
          <div className="space-y-2">
            <p className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-600">
              Stargate Workspace
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              Sign in to keep your CSV pipelines flowing.
            </h1>
            <p className="text-sm leading-relaxed text-slate-500">
              Review data drops instantly, catch errors faster, and collaborate with your team in a unified hub.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-slate-600">
            <li className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 rounded-full bg-indigo-500" aria-hidden="true" />
              Instant previews of uploaded CSVs with tidy formatting.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 rounded-full bg-indigo-500" aria-hidden="true" />
              Admin oversight for uploads and user management.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 rounded-full bg-indigo-500" aria-hidden="true" />
              Secure access with role-aware dashboards.
            </li>
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white/80 p-6 backdrop-blur">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <InputField
              label="Email"
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              placeholder="you@example.com"
              onChange={handleChange}
            />
            <InputField
              label="Password"
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              value={form.password}
              placeholder="••••••••"
              onChange={handleChange}
            />

            {submitted && authError && (
              <StatusMessage tone="danger" title="Unable to sign in">
                {authError}
              </StatusMessage>
            )}

            <Button type="submit" className="w-full" disabled={authLoading}>
              {authLoading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Need an account?{' '}
            <Link to="/signup" className="font-semibold text-indigo-600 hover:text-indigo-500">
              Sign up
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Login;
