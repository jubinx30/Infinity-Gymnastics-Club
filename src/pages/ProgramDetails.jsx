import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, CalendarDays, Users, ClipboardCheck } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import { PROGRAMS } from '../data/programs';

export default function ProgramDetails() {
  const { id } = useParams();
  const program = PROGRAMS.find((p) => p.id === id);

  if (!program) {
    return (
      <div className="space-y-4 pb-6">
        <PageHeader title="Program Not Found" backTo="/programs" />
        <div className="px-4">
          <EmptyState
            title="Program Unavailable"
            description="We could not find the requested program."
            actionLabel="Browse Programs"
            onAction={() => (window.location.href = '/programs')}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-6">
      <PageHeader title={program.name} subtitle={program.shortTag} backTo="/programs" />

      <div className="px-4 space-y-4">
        <div className="rounded-2xl overflow-hidden shadow-card bg-white border border-slate-100">
          <img
            src={program.bannerImage || program.image}
            alt={program.name}
            className="aspect-[16/10] w-full object-cover object-center bg-slate-100"
          />
          <div className="p-4 space-y-2">
            <h2 className="font-display text-2xl text-igc-navy">Program Overview</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{program.overview}</p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 space-y-2.5">
          <h3 className="font-display text-xl text-igc-navy">Key Benefits</h3>
          <ul className="space-y-2">
            {program.benefits.map((b, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-igc-coral mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 space-y-3">
          <div className="flex items-start gap-2.5">
            <Users className="h-5 w-5 text-igc-blue shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-lg text-igc-navy leading-none">
                Eligibility & Age Requirements
              </h3>
              <p className="text-sm text-slate-600 mt-1">{program.eligibility}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 pt-2 border-t border-slate-100">
            <CalendarDays className="h-5 w-5 text-igc-blue shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-lg text-igc-navy leading-none">Class Information</h3>
              <p className="text-sm text-slate-600 mt-1">{program.classInfo}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 pt-2 border-t border-slate-100">
            <ClipboardCheck className="h-5 w-5 text-igc-coral shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-lg text-igc-navy leading-none">
                How to Enroll
              </h3>
              <p className="text-sm text-slate-600 mt-1">{program.enrollmentInstructions}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-2.5">
          <Link to={`/enroll?program=${encodeURIComponent(program.name)}`} className="flex-1">
            <Button variant="primary" size="lg" fullWidth>
              Enroll Now
            </Button>
          </Link>
          <Link to="/schedule" className="flex-1">
            <Button variant="outline" size="lg" fullWidth>
              View Schedule
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
