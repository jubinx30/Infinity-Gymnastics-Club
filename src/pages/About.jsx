import { Link } from 'react-router-dom';
import { Award, Building2, ShieldCheck, Target, Users } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';

export default function About() {
  return (
    <div className="space-y-5 pb-6">
      <PageHeader
        title="About IGC"
        subtitle="Our story, mission, facility & USA Gymnastics values"
      />

      <div className="px-4 space-y-5">
        <div className="rounded-2xl bg-white overflow-hidden shadow-card border border-slate-100">
          <img
            src="https://infinitygymnasticsclub.com/wp-content/uploads/2025/04/Infinity_Gymnastics-Club-Coaches-jaime-and-regina-ojeda-05-1024x683.jpg"
            alt="Jaime and Regina Ojeda - Directors of Infinity Gymnastics Club"
            className="h-48 w-full object-cover"
          />
          <div className="p-4 space-y-2.5">
            <h2 className="font-display text-2xl text-igc-navy">
              Infinity Gymnastics Club Story
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Founded by directors <strong>Jaime and Regina (Gina) Ojeda</strong>, Infinity
              Gymnastics Club brings over 30 years of gymnastics leadership to El Paso, Texas.
              Both were inspired by Olympic legend Nadia Comaneci to begin training in Chihuahua
              under pioneer Professor Manuel Perez Jasso.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Jaime trained across the United States alongside renowned mentors including Bela
              Karoly, Svetlana Boginskaya, and Ana Smirnova. Gina—a former gymnast, coach, and
              judge whose Level 4 team won Mexican National Championships—co-directed clubs in
              Oklahoma with Jaime before bringing their vision to El Paso.
            </p>
          </div>
        </div>

        <section
          id="mission"
          className="rounded-2xl bg-igc-navy text-white p-4 shadow-card space-y-3"
        >
          <div className="flex items-center gap-2 text-igc-coral">
            <Target className="h-5 w-5" />
            <h2 className="font-display text-2xl tracking-wide text-white">Mission & Vision</h2>
          </div>
          <p className="text-sm text-igc-ice leading-relaxed">
            “To improve the physical capabilities of each student in a positive and safe learning
            environment through the beautiful sport of gymnastics. We want to help children follow
            the path they enjoy the most, whether recreational fitness or competitive excellence.”
          </p>
        </section>

        <section className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 space-y-3">
          <div className="flex items-center gap-2 text-igc-blue">
            <ShieldCheck className="h-5 w-5" />
            <h2 className="font-display text-2xl text-igc-navy">Training Philosophy</h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Gymnastics at IGC is more than flips and routines—it is about growth, perseverance,
            positive discipline, and teamwork. We uphold a strict zero-bullying policy and celebrate
            every athlete’s victories, both big and small.
          </p>
        </section>

        <section className="rounded-2xl bg-white overflow-hidden shadow-card border border-slate-100">
          <img
            src="https://infinitygymnasticsclub.com/wp-content/uploads/2025/03/Infinity_Gymnastics-Club-Facilities-05.jpg"
            alt="Infinity Gymnastics Club Facility in El Paso"
            loading="lazy"
            className="h-44 w-full object-cover"
          />
          <div className="p-4 space-y-2">
            <div className="flex items-center gap-2 text-igc-blue">
              <Building2 className="h-5 w-5" />
              <h2 className="font-display text-2xl text-igc-navy">Our El Paso Facility</h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Located at <strong>1401 Pendale Rd #200, El Paso, TX 79936</strong>, our clean,
              organized gym features professional, age-appropriate apparatus, padded training zones,
              and dedicated spaces for Preschool, Recreational, Tumbling, and Competitive Team
              training.
            </p>
          </div>
        </section>

        <section className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 space-y-2">
          <div className="flex items-center gap-2 text-igc-coral">
            <Award className="h-5 w-5" />
            <h2 className="font-display text-2xl text-igc-navy">USA Gymnastics Alignment</h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Our coaching staff follows USA Gymnastics progressions, safety standards, and
            competitive pathways—including Compulsory and Xcel levels—preparing athletes safely for
            local, regional, and state competition.
          </p>
        </section>

        <div className="flex gap-2.5">
          <Link to="/coaches" className="flex-1">
            <Button variant="secondary" fullWidth>
              <Users className="h-4 w-4" />
              Meet Coaches
            </Button>
          </Link>
          <Link to="/enroll" className="flex-1">
            <Button variant="primary" fullWidth>
              Enroll Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
