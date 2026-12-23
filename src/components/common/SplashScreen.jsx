import { CLUB_INFO } from '../../utils/constants';

export default function SplashScreen({ onFinish }) {
  return (
    <div className="fixed md:absolute inset-0 z-50 flex flex-col items-center justify-between bg-gradient-to-b from-[#0a2558] via-[#0d3b86] to-[#1246a0] px-6 py-12 text-white animate-page-in">
      <div />

      <div className="flex flex-col items-center text-center space-y-5">
        <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-white p-3.5 shadow-xl">
          <img
            src={CLUB_INFO.logoUrl}
            alt={CLUB_INFO.name}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="space-y-1.5">
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Infinity Gymnastics
          </h1>
          <p className="text-xs font-bold uppercase tracking-widest text-[#f5c542]">
            El Paso, Texas
          </p>
        </div>

        <p className="max-w-[260px] text-sm text-white/85 leading-relaxed">
          Where Focus, Strength, and Growth Have{' '}
          <span className="font-bold text-[#f5c542]">No Limits!</span>
        </p>

        <div className="flex items-center gap-2 pt-3">
          <span className="h-2 w-2 rounded-full bg-[#f5c542] animate-bounce" />
          <span className="h-2 w-2 rounded-full bg-white/80 animate-bounce [animation-delay:0.15s]" />
          <span className="h-2 w-2 rounded-full bg-white/60 animate-bounce [animation-delay:0.3s]" />
        </div>
      </div>

      <button
        type="button"
        onClick={onFinish}
        className="text-xs font-bold uppercase tracking-wider text-white/70 hover:text-white transition"
      >
        Tap to Enter →
      </button>
    </div>
  );
}
