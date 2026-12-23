export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3 text-igc-navy/70">
      <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-igc-coral border-t-transparent" />
      <p className="text-xs font-semibold tracking-wide uppercase">{label}</p>
    </div>
  );
}
