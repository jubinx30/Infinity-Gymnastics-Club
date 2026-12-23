import { Link } from 'react-router-dom';
import SectionHeader from '../common/SectionHeader';
import { PROGRAMS } from '../../data/programs';

export default function ProgramPreview() {
  const featured = PROGRAMS.slice(0, 3);

  return (
    <section className="px-4">
      <SectionHeader title="Our Programs" actionLabel="View All" actionTo="/programs" />

      <div className="grid grid-cols-3 gap-2.5">
        {featured.map((prog) => (
          <Link
            key={prog.id}
            to={`/programs/${prog.id}`}
            className="rounded-2xl bg-white shadow-card border border-slate-100 overflow-hidden active:scale-[0.98] transition flex flex-col"
          >
            <div className="aspect-square w-full bg-slate-100 overflow-hidden">
              <img
                src={prog.image}
                alt={prog.name}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="px-1.5 py-2 text-center flex-1 flex items-center justify-center">
              <h3 className="text-[11px] font-extrabold text-igc-navy leading-tight line-clamp-2">
                {prog.name.replace(' Classes', '')}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
