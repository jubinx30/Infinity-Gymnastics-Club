import { useState, useMemo } from 'react';
import { CalendarX } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import EventCard from '../components/events/EventCard';
import { SkeletonCard } from '../components/common/Skeleton';
import EmptyState from '../components/common/EmptyState';
import { useEvents } from '../hooks/useEvents';

export default function Events() {
  const { events, loading, error, reload } = useEvents();
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(events.map((e) => e.category).filter(Boolean)));
    return ['All', ...unique];
  }, [events]);

  const filtered = useMemo(() => {
    if (category === 'All') return events;
    return events.filter((e) => e.category === category);
  }, [events, category]);

  return (
    <div className="space-y-4 pb-6">
      <PageHeader
        title="Club Events"
        subtitle="Camps, clinics, parties & seasonal announcements"
        backTo={false}
      />

      <div className="px-4 space-y-4">
        {categories.length > 1 && (
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  category === cat
                    ? 'bg-igc-coral text-white'
                    : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : error ? (
          <EmptyState
            icon={CalendarX}
            title="Unable to Load Events"
            description={error}
            actionLabel="Try Again"
            onAction={reload}
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={CalendarX}
            title="No Events Found"
            description="No events match this filter right now."
          />
        ) : (
          <div className="space-y-3.5">
            {filtered.map((item) => (
              <EventCard key={item.id} item={item} basePath="/events" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
