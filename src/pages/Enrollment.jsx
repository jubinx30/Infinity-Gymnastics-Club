import { useSearchParams } from 'react-router-dom';
import { FileDown, Phone } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import EnrollmentForm from '../components/forms/EnrollmentForm';
import { CLUB_INFO } from '../utils/constants';

export default function Enrollment() {
  const [searchParams] = useSearchParams();
  const initialProgram = searchParams.get('program') || '';

  return (
    <div className="space-y-4 pb-6">
      <PageHeader
        title="Enrollment & Application"
        subtitle="Download the official Enrollment Card or submit an inquiry"
      />

      <div className="px-4 space-y-4">
        <div className="rounded-2xl bg-igc-navy text-white p-4 shadow-card space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-igc-ice">
            Official Club Form
          </p>
          <h2 className="font-display text-2xl leading-none">
            Enrollment Card (2025–2026)
          </h2>
          <p className="text-xs text-white/85 leading-relaxed">
            Download the official Infinity Gymnastics Club Enrollment Card PDF to bring in person
            or review with our office team.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <a
              href={CLUB_INFO.documents.enrollmentCard}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-igc-coral px-3.5 py-2 text-xs font-bold text-white hover:bg-igc-coralDark transition"
            >
              <FileDown className="h-4 w-4" />
              Download PDF Application
            </a>
            <a
              href={CLUB_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/25 transition"
            >
              <Phone className="h-4 w-4" />
              Call {CLUB_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 space-y-3">
          <div>
            <h2 className="font-display text-2xl text-igc-navy leading-none">
              Enrollment Inquiry Form
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Share your gymnast’s details and preferred program to get started.
            </p>
          </div>
          <EnrollmentForm initialProgram={initialProgram} />
        </div>
      </div>
    </div>
  );
}
