import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';
import { PROGRAMS } from '../../data/programs';
import { validateEnrollmentForm } from '../../utils/validation';
import { submitEnrollmentInquiry } from '../../services/enrollmentService';
import { CLUB_INFO } from '../../utils/constants';

export default function EnrollmentForm({ initialProgram = '' }) {
  const [values, setValues] = useState({
    studentName: '',
    studentAge: '',
    parentName: '',
    phone: '',
    email: '',
    program: initialProgram || '',
    message: '',
    acceptTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateEnrollmentForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setStatus(null);
    try {
      const result = await submitEnrollmentInquiry(values);
      if (result.ok) {
        setStatus({
          type: 'success',
          message: 'Your enrollment inquiry has been submitted. Our office team will contact you soon!',
        });
      } else {
        setStatus({
          type: 'handoff',
          message: result.message,
          mailtoUrl: result.mailtoUrl,
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Submission failed. Please call or email the club directly.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
      <Input
        label="Student Full Name *"
        name="studentName"
        placeholder="e.g. Sofia Martinez"
        value={values.studentName}
        onChange={handleChange}
        error={errors.studentName}
      />

      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Student Age *"
          name="studentAge"
          type="number"
          min="3"
          max="18"
          placeholder="e.g. 7"
          value={values.studentAge}
          onChange={handleChange}
          error={errors.studentAge}
        />

        <Input
          as="select"
          label="Program *"
          name="program"
          value={values.program}
          onChange={handleChange}
          error={errors.program}
        >
          <option value="">Select program</option>
          {PROGRAMS.map((p) => (
            <option key={p.id} value={p.name}>
              {p.name}
            </option>
          ))}
        </Input>
      </div>

      <Input
        label="Parent / Guardian Name *"
        name="parentName"
        placeholder="Full name"
        value={values.parentName}
        onChange={handleChange}
        error={errors.parentName}
      />

      <Input
        label="Contact Phone *"
        name="phone"
        type="tel"
        placeholder="915-555-0199"
        value={values.phone}
        onChange={handleChange}
        error={errors.phone}
      />

      <Input
        label="Email Address *"
        name="email"
        type="email"
        placeholder="parent@example.com"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
      />

      <Input
        as="textarea"
        rows={3}
        label="Additional Message (Optional)"
        name="message"
        placeholder="Preferred days, prior gymnastics experience, or questions..."
        value={values.message}
        onChange={handleChange}
      />

      <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
        <input
          type="checkbox"
          name="acceptTerms"
          checked={values.acceptTerms}
          onChange={handleChange}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-igc-coral focus:ring-igc-coral"
        />
        <span>
          I agree to the{' '}
          <Link to="/terms" className="font-bold text-igc-blue underline">
            Terms & Conditions
          </Link>{' '}
          and{' '}
          <Link to="/privacy-policy" className="font-bold text-igc-blue underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      {errors.acceptTerms && <p className="text-xs font-medium text-red-600">{errors.acceptTerms}</p>}

      {status?.type === 'success' && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 flex gap-2.5 text-xs text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
          <p>{status.message}</p>
        </div>
      )}

      {status?.type === 'error' && (
        <div className="rounded-xl bg-red-50 border border-red-200 p-3 flex gap-2.5 text-xs text-red-900">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
          <p>{status.message}</p>
        </div>
      )}

      {status?.type === 'handoff' && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 space-y-2.5 text-xs text-amber-950">
          <p className="font-semibold">{status.message}</p>
          <div className="flex flex-wrap gap-2">
            <a
              href={status.mailtoUrl}
              className="inline-flex items-center gap-1.5 rounded-lg bg-igc-navy px-3 py-2 font-bold text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              Send via Email App
            </a>
            <a
              href={CLUB_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-lg bg-igc-coral px-3 py-2 font-bold text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              Call {CLUB_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}

      <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
        Submit Application Inquiry
      </Button>
    </form>
  );
}
