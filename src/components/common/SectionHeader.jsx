import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function SectionHeader({ title, actionLabel, actionTo }) {
  return (
    <div className="flex items-center justify-between gap-2 mb-2.5">
      <h2 className="text-lg font-extrabold text-igc-navy leading-none tracking-tight">
        {title}
      </h2>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex items-center gap-1 text-xs font-bold text-igc-blue hover:underline transition"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}
