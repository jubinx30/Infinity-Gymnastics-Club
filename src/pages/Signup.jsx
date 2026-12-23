import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, KeyRound } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { useAuth } from '../hooks/useAuth';
import { isValidEmail, isValidPhone } from '../utils/validation';

export default function Signup() {
  const navigate = useNavigate();
  const { signup, backendConfigured } = useAuth();

  const [values, setValues] = useState({
    parentName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!values.parentName.trim()) next.parentName = 'Parent/Guardian name is required.';
    if (!isValidEmail(values.email)) next.email = 'Enter a valid email address.';
    if (!isValidPhone(values.phone)) next.phone = 'Enter a valid 10-digit phone number.';
    if (values.password.length < 6) next.password = 'Password must be at least 6 characters.';
    if (values.password !== values.confirmPassword) {
      next.confirmPassword = 'Passwords do not match.';
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setLoading(true);
    setServerError('');
    try {
      await signup(values);
      navigate('/');
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4 pb-6">
      <PageHeader title="Create Account" subtitle="Parent & Guardian Registration" />

      <div className="px-4 space-y-4">
        {!backendConfigured && (
          <div className="rounded-2xl bg-[#edf3fc] border border-[#d6e4fa] p-3.5 flex gap-2.5 text-xs text-igc-navy">
            <KeyRound className="h-4 w-4 shrink-0 text-igc-blue mt-0.5" />
            <p>
              <strong>Prototype Mode:</strong> Creating an account saves a local demo session so you
              can preview the Parent Profile, or{' '}
              <Link to="/login" className="font-bold text-igc-blue underline">
                sign in with the demo account
              </Link>
              .
            </p>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 space-y-3"
          noValidate
        >
          <Input
            label="Parent / Guardian Name"
            name="parentName"
            placeholder="Full name"
            value={values.parentName}
            onChange={handleChange}
            error={errors.parentName}
          />
          <Input
            label="Email Address"
            name="email"
            type="email"
            placeholder="parent@example.com"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
          />
          <Input
            label="Phone Number"
            name="phone"
            type="tel"
            placeholder="915-555-0199"
            value={values.phone}
            onChange={handleChange}
            error={errors.phone}
          />
          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="At least 6 characters"
            value={values.password}
            onChange={handleChange}
            error={errors.password}
          />
          <Input
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            placeholder="Re-enter password"
            value={values.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
          />

          {serverError && (
            <div className="rounded-xl bg-red-50 border border-red-200 p-3 flex gap-2 text-xs text-red-900">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
              <p>{serverError}</p>
            </div>
          )}

          <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
            Create Account
          </Button>

          <p className="text-center text-xs text-slate-600 pt-1">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-igc-blue hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
