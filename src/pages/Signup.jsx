import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import InputField from '../components/ui/InputField.jsx';
import StatusMessage from '../components/ui/StatusMessage.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const Signup = () => {
  const navigate = useNavigate();
  const { signup, authLoading, setAuthError, authError } = useAuth();
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    password: '',
  });
  const [feedback, setFeedback] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (authError) {
      setAuthError(null);
    }
    setFeedback(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFeedback(null);
    try {
      const payload = {
        full_name: form.full_name?.trim(),
        email: form.email?.trim(),
        password: form.password,
      };
      await signup(payload);
      setFeedback('Account created. You can sign in now.');
      setTimeout(() => navigate('/login'), 1200);
    } catch {
      // handled globally
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-4xl">
      <Card className="grid gap-10 md:grid-cols-2" padding="p-8 md:p-12">
        <div className="space-y-5 text-slate-700">
          <div className="space-y-2">
            <p className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-600">
              Get started
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              Create your Stargate account.
            </h1>
            <p className="text-sm leading-relaxed text-slate-500">
              Collaborate on CSV uploads, review versioned files, and keep stakeholders informed with a streamlined handoff.
            </p>
          </div>
          <dl className="grid gap-4 text-sm">
            <div>
              <dt className="font-semibold text-slate-600">Upload-ready</dt>
              <dd className="text-slate-500">
                Admins can import CSVs in seconds and share them instantly with clients and collaborators.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-600">Role aware</dt>
              <dd className="text-slate-500">
                Permissions adapt to your role so sensitive data stays secure while teams stay productive.
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white/80 p-6 backdrop-blur">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <InputField
              label="Full name"
              id="full_name"
              name="full_name"
              type="text"
              required
              autoComplete="name"
              value={form.full_name}
              placeholder="Ada Lovelace"
              onChange={handleChange}
            />

            <InputField
              label="Email"
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              placeholder="ada@stargate.io"
              onChange={handleChange}
            />

            <InputField
              label="Password"
              id="password"
              name="password"
              type="password"
              required
              autoComplete="new-password"
              value={form.password}
              placeholder="Create a secure password"
              onChange={handleChange}
            />

            {authError && (
              <StatusMessage tone="danger" title="Unable to sign up">
                {authError}
              </StatusMessage>
            )}

            {feedback && (
              <StatusMessage tone="success" title="Account created">
                {feedback}
              </StatusMessage>
            )}

            <Button type="submit" className="w-full" disabled={authLoading}>
              {authLoading ? 'Creating account...' : 'Create account'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-500">
              Sign in
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Signup;
