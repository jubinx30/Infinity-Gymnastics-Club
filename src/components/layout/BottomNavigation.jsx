import { NavLink } from 'react-router-dom';
import { Home, Trophy, CalendarDays, CalendarCheck, MoreHorizontal } from 'lucide-react';
import { BOTTOM_NAV_ITEMS } from '../../data/navigation';

const ICONS = {
  Home,
  Award: Trophy,
  CalendarDays,
  Sparkles: CalendarCheck,
  Menu: MoreHorizontal,
};

export default function BottomNavigation() {
  return (
    <nav
      aria-label="Primary Mobile Navigation"
      className="fixed md:sticky bottom-0 left-0 right-0 z-30 bg-white border-t border-slate-200/90 bottom-nav-safe shrink-0"
    >
      <div className="grid grid-cols-5 h-16 max-w-[430px] mx-auto">
        {BOTTOM_NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-[11px] font-bold transition-all duration-150 active:scale-95 ${
                  isActive ? 'text-igc-blue' : 'text-slate-500 hover:text-igc-navy'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={isActive ? 2.4 : 1.8}
                    fill={isActive && item.id === 'home' ? 'currentColor' : 'none'}
                  />
                  <span className="leading-none">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
