export default function PageHeader({ title, subtitle, rightAction }) {
  return (
    <div className="bg-white px-4 pt-3 pb-3.5 border-b border-slate-100">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 space-y-1">
          <h1 className="text-[26px] font-extrabold text-igc-navy leading-tight tracking-tight">
            {title}
          </h1>
          {subtitle && <p className="text-xs sm:text-sm text-slate-600">{subtitle}</p>}
          <div className="h-1 w-14 rounded-full bg-igc-blue pt-0.5" />
        </div>
        {rightAction && <div className="shrink-0">{rightAction}</div>}
      </div>
    </div>
  );
}
