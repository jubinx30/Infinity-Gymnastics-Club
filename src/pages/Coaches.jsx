import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import CoachCard from '../components/coaches/CoachCard';
import Button from '../components/common/Button';
import { FEATURED_COACHES, FULL_TEAM } from '../data/coaches';

export default function Coaches() {
  const [showAllTeam, setShowAllTeam] = useState(true);

  return (
    <div className="space-y-5 pb-6">
      <PageHeader
        title="Coaches & Team"
        subtitle="Experienced directors, team coaches & instructors"
      />

      <div className="px-4 space-y-4">
        <div className="space-y-3">
          {FEATURED_COACHES.map((coach) => (
            <CoachCard key={coach.id} coach={coach} />
          ))}
        </div>

        <section id="team" className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-igc-blue" />
              <h2 className="font-display text-2xl text-igc-navy leading-none">
                Whole IGC Team
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowAllTeam((v) => !v)}
              className="text-xs font-bold text-igc-coral"
            >
              {showAllTeam ? 'Collapse' : 'View Whole Team'}
            </button>
          </div>

          {showAllTeam && (
            <div className="divide-y divide-slate-100">
              {FULL_TEAM.map((member) => (
                <div key={member.name} className="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-igc-navy">{member.name}</p>
                    <p className="text-xs text-slate-500">{member.role}</p>
                  </div>
                  <span className="rounded-full bg-igc-light px-2.5 py-0.5 text-[10px] font-bold text-igc-navy shrink-0">
                    {member.department}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <div className="rounded-2xl bg-igc-navy text-white p-4 flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-xl tracking-wide">Interested in Joining IGC?</p>
            <p className="text-xs text-igc-ice">We welcome applications to coach at IGC.</p>
          </div>
          <Link to="/contact">
            <Button variant="primary" size="sm">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
