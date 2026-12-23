import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Clock, ShieldCheck, Award, HeartHandshake, Trophy } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { DAYS_OF_WEEK, WEEKLY_SCHEDULE } from '../../data/schedule';

const HIGHLIGHTS = [
  {
    icon: Award,
    title: 'Experienced Coaches',
    desc: '30+ years of USA Gymnastics leadership.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe Environment',
    desc: 'Zero-bullying policy & padded zones.',
  },
  {
    icon: HeartHandshake,
    title: 'Skill & Character',
    desc: 'Builds confidence, discipline & focus.',
  },
  {
    icon: Trophy,
    title: 'Competitive Track',
    desc: 'Pathways from beginner to State meets.',
  },
];

export default function WelcomeSection() {
  const todayIdx = new Date().getDay();
  const activeDayName = DAYS_OF_WEEK[todayIdx === 0 ? 0 : todayIdx - 1];
  const nextClass =
    (WEEKLY_SCHEDULE[activeDayName] && WEEKLY_SCHEDULE[activeDayName][0]) ||
    WEEKLY_SCHEDULE.Monday[0];

  return (
    <section className="px-4 space-y-4">
      {/* Upcoming Schedule Card matching reference UI */}
      <div className="rounded-2xl bg-[#edf3fc] border border-[#dce7f7] p-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-igc-blue text-white">
              <CalendarDays className="h-3.5 w-3.5" />
            </span>
            <h2 className="text-sm font-extrabold text-igc-navy">Upcoming Schedule</h2>
          </div>
          <Link
            to="/schedule"
            className="inline-flex items-center gap-1 text-xs font-bold text-igc-blue hover:underline"
          >
            View Schedule
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <Link
          to="/schedule"
          className="flex items-center gap-3 rounded-xl bg-white p-2.5 shadow-sm border border-slate-100 active:scale-[0.99] transition"
        >
          <img
            src="https://infinitygymnasticsclub.com/wp-content/uploads/2025/04/20250222_115346-480x320.jpg"
            alt="Upcoming class"
            loading="lazy"
            className="h-14 w-16 shrink-0 rounded-lg object-cover"
          />
          <div className="min-w-0 flex-1 space-y-0.5">
            <p className="text-xs font-extrabold text-igc-navy">{activeDayName}</p>
            <p className="text-xs font-semibold text-slate-700 truncate">{nextClass.title}</p>
            <p className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
              <Clock className="h-3 w-3 text-igc-blue" />
              {nextClass.time}
            </p>
          </div>
        </Link>
      </div>

      {/* Welcome & Why Choose IGC */}
      <div className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 space-y-2">
        <SectionHeader title="Welcome to IGC" actionLabel="Our Story" actionTo="/about" />
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          At <strong className="text-igc-navy">Infinity Gymnastics Club</strong>, we develop
          stronger bodies, focused minds, and lifelong confidence in a safe, supportive El Paso
          training center.
        </p>
      </div>

      <div>
        <SectionHeader title="Why Choose Infinity?" />
        <div className="grid grid-cols-2 gap-2.5">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-3.5 shadow-card border border-slate-100 space-y-1.5"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-igc-ice text-igc-blue">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-xs font-extrabold text-igc-navy leading-tight">{item.title}</h3>
                <p className="text-[11px] text-slate-600 leading-snug">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
