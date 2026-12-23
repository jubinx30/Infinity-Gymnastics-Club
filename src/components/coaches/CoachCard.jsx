export default function CoachCard({ coach }) {
  return (
    <article className="rounded-2xl bg-white p-3.5 shadow-card border border-slate-100 flex gap-3.5 items-start">
      <img
        src={coach.image}
        alt={coach.name}
        loading="lazy"
        className="h-20 w-20 shrink-0 rounded-2xl object-cover bg-slate-100 border border-slate-200"
      />
      <div className="min-w-0 flex-1 space-y-1">
        <div>
          <h3 className="font-display text-xl text-igc-navy leading-none">{coach.name}</h3>
          <p className="text-xs font-bold uppercase tracking-wide text-igc-coral mt-1">
            {coach.role}
          </p>
        </div>
        {coach.bio && <p className="text-xs text-slate-600 leading-relaxed">{coach.bio}</p>}
      </div>
    </article>
  );
}
