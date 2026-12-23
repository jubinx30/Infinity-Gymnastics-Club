import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';

export default function ProgramCard({ program }) {
  return (
    <article className="rounded-2xl bg-white p-2.5 shadow-card border border-slate-100 flex items-center gap-3">
      <Link to={`/programs/${program.id}`} className="shrink-0">
        <img
          src={program.image}
          alt={program.name}
          loading="lazy"
          className="h-28 w-28 rounded-xl object-cover bg-slate-100"
        />
      </Link>

      <div className="min-w-0 flex-1 space-y-1.5 py-0.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-extrabold text-igc-navy leading-tight">
            {program.name}
          </h3>
          <Link
            to={`/programs/${program.id}`}
            aria-label={`Open ${program.name}`}
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-200 text-igc-blue hover:bg-igc-ice transition"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <p className="text-xs text-slate-600 line-clamp-2 leading-snug">
          {program.shortDescription}
        </p>

        <div className="pt-1">
          <Link to={`/programs/${program.id}`}>
            <Button variant="primary" size="sm">
              View Details
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
