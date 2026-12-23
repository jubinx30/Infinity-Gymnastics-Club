import { Link } from 'react-router-dom';
import { Calendar, ChevronRight } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { SkeletonList } from '../common/Skeleton';
import { formatDate } from '../../utils/formatDate';

export default function EventPreview({ events, loading, error }) {
  return (
    <section className="px-4">
      <SectionHeader title="Upcoming Events" actionLabel="All Events" actionTo="/events" />

      {loading ? (
        <SkeletonList count={2} />
      ) : error ? (
        <div className="rounded-2xl bg-white p-4 text-xs text-slate-600 border border-slate-200">
          Live events feed is currently unavailable.{' '}
          <Link to="/events" className="font-bold text-igc-coral underline">
            Open Events
          </Link>
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-2xl bg-white p-4 text-xs text-slate-600 border border-slate-200">
          No upcoming events posted right now. Check back soon!
        </div>
      ) : (
        <div className="space-y-2.5">
          {events.slice(0, 3).map((ev) => (
            <Link
              key={ev.id}
              to={`/events/${ev.id}`}
              className="flex items-center gap-3 rounded-2xl bg-white p-2.5 shadow-card border border-slate-100 active:scale-[0.98] transition"
            >
              <img
                src={ev.image}
                alt={ev.title}
                loading="lazy"
                className="h-18 w-20 shrink-0 rounded-xl object-cover bg-slate-100"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-igc-blue">
                  <Calendar className="h-3 w-3 shrink-0" />
                  <span>{formatDate(ev.date)}</span>
                </div>
                <h3 className="font-display text-lg text-igc-navy leading-tight line-clamp-1">
                  {ev.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-1">{ev.excerpt}</p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
