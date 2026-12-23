import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';
import { validateContactForm } from '../../utils/validation';
import { submitContactInquiry } from '../../services/enrollmentService';

export default function ContactForm() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    message: '',
    acceptTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setStatus(null);
    try {
      const result = await submitContactInquiry(values);
      if (result.ok) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent to Infinity Gymnastics Club.',
        });
        setValues({ name: '', email: '', message: '', acceptTerms: false });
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
        message: err.message || 'Unable to send message right now.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <Input
        label="Your Name *"
        name="name"
        placeholder="Full name"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
      />
      <Input
        label="Your Email *"
        name="email"
        type="email"
        placeholder="you@example.com"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
      />
      <Input
        as="textarea"
        rows={4}
        label="Message *"
        name="message"
        placeholder="How can we help you?"
        value={values.message}
        onChange={handleChange}
        error={errors.message}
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
          Please accept{' '}
          <Link to="/terms" className="font-bold text-igc-blue underline">
            terms and conditions
          </Link>
        </span>
      </label>
      {errors.acceptTerms && <p className="text-xs font-medium text-red-600">{errors.acceptTerms}</p>}

      {status?.type === 'success' && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 flex gap-2 text-xs text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
          <p>{status.message}</p>
        </div>
      )}

      {status?.type === 'error' && (
        <div className="rounded-xl bg-red-50 border border-red-200 p-3 flex gap-2 text-xs text-red-900">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
          <p>{status.message}</p>
        </div>
      )}

      {status?.type === 'handoff' && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-2 text-xs text-amber-950">
          <p>{status.message}</p>
          <a
            href={status.mailtoUrl}
            className="inline-flex items-center gap-1.5 rounded-lg bg-igc-navy px-3 py-2 font-bold text-white"
          >
            <Mail className="h-3.5 w-3.5" />
            Send via Email App
          </a>
        </div>
      )}

      <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
        Send Message
      </Button>
    </form>
  );
}
