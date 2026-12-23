import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Bell, User, ArrowLeft } from 'lucide-react';
import { CLUB_INFO } from '../../utils/constants';
import { useAuth } from '../../hooks/useAuth';

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isHome = pathname === '/';

  return (
    <header className="sticky top-0 z-30 bg-white text-igc-navy border-b border-slate-100 px-4 py-2.5 flex items-center justify-between shrink-0">
      {isHome ? (
        <Link to="/" className="flex items-center gap-2 min-w-0">
          <img
            src={CLUB_INFO.logoUrl}
            alt={CLUB_INFO.name}
            className="h-9 w-auto object-contain"
          />
          <div className="min-w-0 leading-none">
            <p className="text-lg font-extrabold tracking-tight text-igc-navy truncate">
              Infinity
            </p>
            <p className="text-[10px] font-semibold text-slate-600 truncate">
              Gymnastics Club
            </p>
          </div>
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex h-9 w-9 items-center justify-center rounded-full text-igc-navy hover:bg-slate-100 active:scale-95 transition"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      )}

      {!isHome && (
        <Link to="/" className="flex items-center gap-1.5 min-w-0">
          <img
            src={CLUB_INFO.logoUrl}
            alt={CLUB_INFO.name}
            className="h-8 w-auto object-contain"
          />
          <div className="leading-none">
            <p className="text-base font-extrabold tracking-tight text-igc-navy">Infinity</p>
            <p className="text-[9px] font-semibold text-slate-600">Gymnastics Club</p>
          </div>
        </Link>
      )}

      <div className="flex items-center gap-1 shrink-0">
        <Link
          to="/events"
          aria-label="Club events and notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-full text-igc-navy hover:bg-slate-100 active:scale-95 transition"
        >
          <Bell className="h-5 w-5" strokeWidth={1.9} />
        </Link>
        {isHome && (
          <Link
            to={user ? '/profile' : '/login'}
            aria-label={user ? 'Parent profile' : 'Parent login'}
            className="flex h-9 w-9 items-center justify-center rounded-full text-igc-navy hover:bg-slate-100 active:scale-95 transition"
          >
            <User className="h-5 w-5" strokeWidth={1.9} />
          </Link>
        )}
      </div>
    </header>
  );
}
