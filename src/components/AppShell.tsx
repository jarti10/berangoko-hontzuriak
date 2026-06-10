import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon } from './Icons';
import { BottomNav } from './BottomNav';

interface Props {
  title?: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
  noNav?: boolean;
  children: React.ReactNode;
}

export function AppShell({ title, showBack, rightAction, noNav, children }: Props) {
  const nav = useNavigate();

  return (
    <div className="flex flex-col min-h-dvh bg-[#0a0a0a]">
      {title !== undefined && (
        <header className="sticky top-0 z-40 bg-[#0a0a0a]/95 backdrop-blur border-b border-[#1f1f1f] pt-[env(safe-area-inset-top)]">
          <div className="flex items-center gap-2 px-4 h-14">
            {showBack && (
              <button onClick={() => nav(-1)} className="p-1 -ml-1 text-gray-400 active:opacity-60">
                <ArrowLeftIcon className="w-6 h-6" />
              </button>
            )}
            <h1 className="flex-1 font-semibold text-lg text-white truncate">{title}</h1>
            {rightAction && <div className="shrink-0">{rightAction}</div>}
          </div>
        </header>
      )}
      <main className={`flex-1 overflow-y-auto ${!noNav ? 'pb-20' : ''}`}>
        {children}
      </main>
      {!noNav && <BottomNav />}
    </div>
  );
}
