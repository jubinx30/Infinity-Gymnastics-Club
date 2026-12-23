import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle, KeyRound, Sparkles } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { useAuth } from '../hooks/useAuth';
import { DEMO_CREDENTIALS } from '../services/authService';
import { isValidEmail } from '../utils/validation';

export default function Login() {
  const navigate = useNavigate();
  const { login, backendConfigured } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    if (!isValidEmail(email)) nextErrors.email = 'Enter a valid email address.';
    if (!password) nextErrors.password = 'Password is required.';
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    setServerError('');
    try {
      await login({ email, password });
      navigate('/');
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function fillDemoCredentials() {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    setErrors({});
    setServerError('');
  }

  async function handleOneTapDemo() {
    fillDemoCredentials();
    setLoading(true);
    try {
      await login(DEMO_CREDENTIALS);
      navigate('/');
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4 pb-6">
      <PageHeader title="Parent Login" subtitle="Access your Infinity Gymnastics account." />

      <div className="px-4 space-y-4">
        {!backendConfigured && (
          <div className="rounded-2xl bg-[#edf3fc] border border-[#d6e4fa] p-3.5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-extrabold text-igc-navy">
              <KeyRound className="h-4 w-4 text-igc-blue" />
              <span>Prototype Demo Credentials</span>
            </div>
            <div className="rounded-xl bg-white p-2.5 text-xs text-slate-700 space-y-1 border border-slate-100">
              <p>
                <span className="font-bold text-igc-navy">Email:</span>{' '}
                <code className="text-igc-blue font-semibold">{DEMO_CREDENTIALS.email}</code>
              </p>
              <p>
                <span className="font-bold text-igc-navy">Password:</span>{' '}
                <code className="text-igc-blue font-semibold">{DEMO_CREDENTIALS.password}</code>
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={fillDemoCredentials}
              >
                Fill Credentials
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                className="flex-1"
                onClick={handleOneTapDemo}
                loading={loading}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Demo Sign In
              </Button>
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 space-y-3.5"
          noValidate
        >
          <Input
            label="Email Address"
            name="email"
            type="email"
            placeholder="parent@infinitygym.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((p) => ({ ...p, email: '' }));
            }}
            error={errors.email}
          />

          <div className="relative">
            <Input
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors((p) => ({ ...p, password: '' }));
              }}
              error={errors.password}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-8 text-slate-400 hover:text-igc-navy"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          <div className="flex justify-end">
            <Link to="/contact" className="text-xs font-bold text-igc-blue hover:underline">
              Forgot password? Contact office
            </Link>
          </div>

          {serverError && (
            <div className="rounded-xl bg-red-50 border border-red-200 p-3 flex gap-2 text-xs text-red-900">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
              <p>{serverError}</p>
            </div>
          )}

          <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
            Login
          </Button>

          <p className="text-center text-xs text-slate-600 pt-1">
            New to Infinity Gymnastics?{' '}
            <Link to="/signup" className="font-bold text-igc-blue hover:underline">
              Create Account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
