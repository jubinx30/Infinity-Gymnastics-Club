import { Link, useNavigate } from 'react-router-dom';
import {
  Info,
  Target,
  Users,
  UserCheck,
  Image,
  BookOpen,
  HelpCircle,
  ClipboardCheck,
  FileDown,
  FileText,
  Phone,
  Shield,
  ScrollText,
  ChevronRight,
  ExternalLink,
  UserCircle,
  LogOut,
} from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';
import { MORE_MENU_SECTIONS } from '../data/navigation';
import { CLUB_INFO } from '../utils/constants';
import { useAuth } from '../hooks/useAuth';

const ICONS = {
  Info,
  Target,
  Users,
  UserCheck,
  Image,
  BookOpen,
  HelpCircle,
  ClipboardCheck,
  FileDown,
  FileText,
  Phone,
  Shield,
  ScrollText,
};

export default function More() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="space-y-4 pb-6">
      <PageHeader title="More" subtitle="Club resources, team, downloads & support" backTo={false} />

      <div className="px-4 space-y-4">
        {/* Dedicated Profile Menu Row Button */}
        <Link
          to="/profile"
          className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-card border border-slate-100 hover:bg-slate-50 active:scale-[0.99] transition"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-igc-blue text-white">
            <UserCircle className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-extrabold text-igc-navy leading-tight truncate">
              {user?.parentName || 'My Profile'}
            </p>
            <p className="text-xs text-slate-500 truncate mt-0.5">
              Edit profile details & sign out
            </p>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
        </Link>

        {MORE_MENU_SECTIONS.map((section) => (
          <div key={section.title} className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
              {section.title}
            </h2>
            <div className="rounded-2xl bg-white shadow-card border border-slate-100 divide-y divide-slate-100 overflow-hidden">
              {section.items.map((item) => {
                const Icon = ICONS[item.icon] || Info;
                const content = (
                  <div className="flex items-center gap-3 p-3.5 hover:bg-slate-50 active:bg-slate-100 transition">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-igc-light text-igc-navy">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-igc-navy leading-tight">{item.label}</p>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{item.subtitle}</p>
                    </div>
                    {item.external ? (
                      <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                    ) : (
                      <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                    )}
                  </div>
                );

                if (item.external) {
                  return (
                    <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="block">
                      {content}
                    </a>
                  );
                }

                return (
                  <Link key={item.label} to={item.path} className="block">
                    {content}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        {/* Social Links */}
        <div className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 flex items-center justify-between">
          <p className="text-xs font-bold text-igc-navy">Follow IGC</p>
          <div className="flex items-center gap-3 text-xs font-bold text-igc-blue">
            <a href={CLUB_INFO.socials.facebook} target="_blank" rel="noreferrer" className="hover:underline">
              Facebook
            </a>
            <a href={CLUB_INFO.socials.instagram} target="_blank" rel="noreferrer" className="hover:underline">
              Instagram
            </a>
            <a href={CLUB_INFO.socials.youtube} target="_blank" rel="noreferrer" className="hover:underline">
              YouTube
            </a>
          </div>
        </div>

        {/* Logout Button */}
        <Button
          type="button"
          variant="primary"
          size="lg"
          fullWidth
          onClick={() => {
            logout();
            navigate('/login');
          }}
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}
