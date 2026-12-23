export function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-white p-3.5 shadow-card border border-slate-100 animate-pulse space-y-3">
      <div className="h-36 w-full rounded-xl bg-slate-200" />
      <div className="h-4 w-2/3 rounded bg-slate-200" />
      <div className="h-3 w-full rounded bg-slate-200" />
      <div className="h-3 w-4/5 rounded bg-slate-200" />
    </div>
  );
}

export function SkeletonList({ count = 3 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="flex gap-3 rounded-2xl bg-white p-3 shadow-card border border-slate-100 animate-pulse"
        >
          <div className="h-20 w-20 shrink-0 rounded-xl bg-slate-200" />
          <div className="flex-1 space-y-2 py-1">
            <div className="h-4 w-3/4 rounded bg-slate-200" />
            <div className="h-3 w-full rounded bg-slate-200" />
            <div className="h-3 w-1/2 rounded bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
