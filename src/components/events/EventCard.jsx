import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { formatDate } from '../../utils/formatDate';

export default function EventCard({ item, basePath = '/events' }) {
  return (
    <article className="rounded-2xl bg-white shadow-card border border-slate-100 overflow-hidden">
      <Link to={`${basePath}/${item.id}`} className="block">
        <div className="relative h-40 w-full bg-slate-100">
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          {item.category && (
            <span className="absolute top-3 left-3 rounded-full bg-igc-navy/85 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              {item.category}
            </span>
          )}
        </div>
      </Link>

      <div className="p-4 space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-igc-blue">
          <Calendar className="h-3.5 w-3.5" />
          <span>{formatDate(item.date)}</span>
        </div>

        <h3 className="font-display text-xl text-igc-navy leading-tight">{item.title}</h3>

        {item.excerpt && (
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{item.excerpt}</p>
        )}

        <Link
          to={`${basePath}/${item.id}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-igc-coral hover:text-igc-coralDark pt-1"
        >
          <span>{basePath === '/blog' ? 'Read More' : 'View Details'}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
