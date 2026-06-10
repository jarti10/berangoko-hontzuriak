import { useNavigate, useLocation } from 'react-router-dom';
import { HomeIcon, CalendarIcon, ChatIcon, TeamIcon, UserIcon } from './Icons';
import { useApp } from '../store/AppContext';

const TABS = [
  { path: '/',           icon: HomeIcon,     label: 'Inicio' },
  { path: '/calendar',   icon: CalendarIcon, label: 'Calendario' },
  { path: '/locker-room',icon: ChatIcon,     label: 'Vestuario' },
  { path: '/team',       icon: TeamIcon,     label: 'Equipo' },
  { path: '/profile',    icon: ProfileTabIcon, label: 'Perfil' },
] as const;

function ProfileTabIcon({ className }: { className?: string }) {
  const { state } = useApp();
  return (
    <span title={state.currentPlayerData.name}>
      <UserIcon className={className} />
    </span>
  );
}

export function BottomNav() {
  const nav = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-[#0a0a0a]/95 backdrop-blur border-t border-[#1f1f1f] pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center">
        {TABS.map(({ path, icon: Icon, label }) => {
          const active = pathname === path || (path !== '/' && pathname.startsWith(path));
          return (
            <button
              key={path}
              onClick={() => nav(path)}
              className="flex-1 flex flex-col items-center gap-0.5 py-2 active:opacity-60"
            >
              <Icon className={`w-6 h-6 transition-colors ${active ? 'text-[var(--team-accent)]' : 'text-gray-500'}`} />
              <span className={`text-[10px] font-medium transition-colors ${active ? 'text-[var(--team-accent)]' : 'text-gray-500'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
