import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CalendarOff, Clock, ChevronRight, ArrowRight } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import EmptyState from '../components/common/EmptyState';
import EnrollmentBanner from '../components/home/EnrollmentBanner';
import { WEEKLY_SCHEDULE } from '../data/schedule';
import { useEvents } from '../hooks/useEvents';

const SUNDAY_FIRST_DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export default function Schedule() {
  const { events } = useEvents();
  const today = new Date();
  const [selectedDayIndex, setSelectedDayIndex] = useState(today.getDay());
  const [weekOffset, setWeekOffset] = useState(0);

  const weekDays = useMemo(() => {
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + weekOffset * 7);
    return SUNDAY_FIRST_DAYS.map((name, idx) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + idx);
      return {
        name,
        short: name.slice(0, 3),
        dateNum: date.getDate(),
        fullLabel: date.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'short',
          day: 'numeric',
        }),
      };
    });
  }, [weekOffset]);

  const activeDay = weekDays[selectedDayIndex];
  const dayClasses = WEEKLY_SCHEDULE[activeDay.name] || [];
  const nextEvent = events[0];

  const eventDateParts = useMemo(() => {
    if (!nextEvent?.date) return { month: 'SOON', day: 'IGC' };
    const d = new Date(nextEvent.date);
    return {
      month: d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
      day: String(d.getDate()),
    };
  }, [nextEvent]);

  return (
    <div className="space-y-4 pb-6">
      <PageHeader title="Class Schedule" subtitle="View our weekly class schedule." />

      <div className="px-4 space-y-4">
        {/* 7-Day Strip matching reference UI */}
        <div className="rounded-2xl bg-white p-2.5 shadow-card border border-slate-100">
          <div className="grid grid-cols-7 gap-1">
            {weekDays.map((d, idx) => {
              const isSelected = idx === selectedDayIndex;
              return (
                <button
                  key={d.name}
                  type="button"
                  onClick={() => setSelectedDayIndex(idx)}
                  className={`flex flex-col items-center justify-center rounded-xl py-2 transition ${
                    isSelected
                      ? 'bg-igc-blue text-white shadow-sm'
                      : 'text-igc-navy hover:bg-igc-ice'
                  }`}
                >
                  <span
                    className={`text-[10px] font-semibold ${
                      isSelected ? 'text-white/85' : 'text-slate-500'
                    }`}
                  >
                    {d.short}
                  </span>
                  <span className="text-sm font-extrabold leading-tight mt-0.5">{d.dateNum}</span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-100 px-1">
            <button
              type="button"
              onClick={() => setWeekOffset((w) => w - 1)}
              className="text-[11px] font-bold text-igc-blue hover:underline"
            >
              ← Prev Week
            </button>
            <button
              type="button"
              onClick={() => setWeekOffset(0)}
              className="text-[11px] font-bold text-slate-500 hover:text-igc-navy"
            >
              This Week
            </button>
            <button
              type="button"
              onClick={() => setWeekOffset((w) => w + 1)}
              className="text-[11px] font-bold text-igc-blue hover:underline"
            >
              Next Week →
            </button>
          </div>
        </div>

        {/* Selected Day Heading */}
        <h2 className="text-base font-extrabold text-igc-navy">{activeDay.fullLabel}</h2>

        {/* Classes List */}
        {dayClasses.length === 0 ? (
          <EmptyState
            icon={CalendarOff}
            title={`No Classes on ${activeDay.name}`}
            description="Infinity Gymnastics Club is closed on Sundays. Select Monday–Saturday to view scheduled classes."
          />
        ) : (
          <div className="space-y-2.5">
            {dayClasses.map((slot) => (
              <Link
                key={slot.id}
                to={`/enroll?program=${encodeURIComponent(slot.category)}`}
                className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-card border border-slate-100 active:scale-[0.99] transition"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-igc-ice text-igc-blue">
                  <Clock className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-extrabold text-igc-navy leading-tight">{slot.time}</p>
                  <p className="text-xs font-medium text-slate-600 truncate mt-0.5">
                    {slot.title} ({slot.details})
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
              </Link>
            ))}
          </div>
        )}

        {/* Upcoming Events Preview matching reference UI */}
        {nextEvent && (
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-igc-navy">Upcoming Events</h2>
              <Link
                to="/events"
                className="inline-flex items-center gap-1 text-xs font-bold text-igc-blue hover:underline"
              >
                View All
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <Link
              to={`/events/${nextEvent.id}`}
              className="flex items-center gap-3 rounded-2xl bg-white p-2.5 shadow-card border border-slate-100 active:scale-[0.99] transition"
            >
              <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-igc-blue text-white">
                <span className="text-[10px] font-bold uppercase leading-none">
                  {eventDateParts.month}
                </span>
                <span className="text-lg font-extrabold leading-tight">{eventDateParts.day}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-extrabold text-igc-navy line-clamp-1">
                  {nextEvent.title}
                </p>
                <p className="text-[11px] text-slate-600 line-clamp-2 mt-0.5">
                  {nextEvent.excerpt}
                </p>
              </div>
              <img
                src={nextEvent.image}
                alt={nextEvent.title}
                loading="lazy"
                className="h-14 w-16 shrink-0 rounded-xl object-cover"
              />
            </Link>
          </div>
        )}
      </div>

      <EnrollmentBanner />
    </div>
  );
}
