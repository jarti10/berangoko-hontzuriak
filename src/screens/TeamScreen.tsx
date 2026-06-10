import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { PlayerCard } from '../components/PlayerCard';
import { ClockIcon, LocationIcon, SettingsIcon } from '../components/Icons';
import { useUpcomingEvents } from '../hooks';
import { groupPlayersByPosition } from '../services';
import { useApp } from '../store/AppContext';
import { MOCK_COACH, MOCK_PLAYERS } from '../data/mockData';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export function TeamScreen() {
  const { state } = useApp();
  const nav = useNavigate();
  const { nextTraining, nextMatch } = useUpcomingEvents();
  const { guards, forwards, centers } = groupPlayersByPosition(MOCK_PLAYERS);

  return (
    <AppShell
      title="Equipo"
      rightAction={
        state.role === 'coach' ? (
          <button onClick={() => nav('/team/settings')} className="p-2 text-gray-400 active:opacity-60">
            <SettingsIcon className="h-5 w-5" />
          </button>
        ) : undefined
      }
    >
      <div className="space-y-5 px-4 py-4">
        <section className="overflow-hidden rounded-lg border border-white/10 bg-[#111]">
          <div className="h-24 bg-[linear-gradient(135deg,var(--team-primary),var(--team-accent),var(--team-gold))]" />
          <div className="p-4 text-center">
            <div className="mx-auto -mt-12 grid h-20 w-20 place-items-center rounded-2xl border-4 border-[#111] bg-[var(--team-secondary)] text-3xl font-black text-[var(--team-primary)]">
              {state.team.logoInitial}
            </div>
            <h2 className="mt-3 text-xl font-black text-white">{state.team.name}</h2>
            <p className="mt-1 text-sm text-gray-400">{state.team.category} - Temporada {state.team.season}</p>
            <p className="mt-2 text-sm font-semibold text-[var(--team-gold)]">{state.team.motto}</p>
          </div>
        </section>

        <section className="grid grid-cols-3 gap-2">
          <ColorChip label="Primary" value={state.theme.primary} />
          <ColorChip label="Accent" value={state.theme.accent} />
          <ColorChip label="Gold" value="#D8A83F" />
        </section>

        <section className="grid grid-cols-2 gap-3">
          {nextTraining && (
            <button onClick={() => nav(`/training/${nextTraining.id}`)} className="rounded-lg border border-white/10 bg-[#111] p-3 text-left active:opacity-80">
              <p className="text-xs font-black uppercase text-[var(--team-accent)]">Proximo entreno</p>
              <EventLine icon="clock" text={format(new Date(nextTraining.date), "EEE d MMM, HH:mm", { locale: es })} />
              <EventLine icon="location" text={nextTraining.location} />
            </button>
          )}
          {nextMatch && (
            <button onClick={() => nav(`/match/${nextMatch.id}`)} className="rounded-lg border border-white/10 bg-[#111] p-3 text-left active:opacity-80">
              <p className="text-xs font-black uppercase text-[var(--team-gold)]">Proximo partido</p>
              <p className="mt-2 text-sm font-black text-white">{nextMatch.opponent}</p>
              <EventLine icon="clock" text={format(new Date(nextMatch.date), "EEE d MMM, HH:mm", { locale: es })} />
            </button>
          )}
        </section>

        <section>
          <h3 className="mb-2 text-xs font-black uppercase tracking-wide text-gray-500">Cuerpo tecnico</h3>
          <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#111] p-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--team-accent)] text-sm font-black text-black">
              {MOCK_COACH.avatarInitials}
            </div>
            <div>
              <p className="text-sm font-black text-white">{MOCK_COACH.name}</p>
              <p className="text-xs text-gray-500">Entrenador principal</p>
            </div>
          </div>
        </section>

        {[
          { label: 'Bases y escoltas', players: guards },
          { label: 'Aleros', players: forwards },
          { label: 'Pivots', players: centers },
        ].map(({ label, players }) => (
          <section key={label}>
            <h3 className="mb-2 text-xs font-black uppercase tracking-wide text-gray-500">{label}</h3>
            <div className="space-y-2">
              {players.map((player) => (
                <PlayerCard key={player.id} player={player} isCurrentUser={player.id === state.currentPlayerId} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </AppShell>
  );
}

function ColorChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-[#111] p-3">
      <span className="block h-8 rounded-md" style={{ background: value }} />
      <p className="mt-2 text-[10px] font-black uppercase text-gray-500">{label}</p>
      <p className="text-xs font-semibold text-gray-300">{value}</p>
    </div>
  );
}

function EventLine({ icon, text }: { icon: 'clock' | 'location'; text: string }) {
  const Icon = icon === 'clock' ? ClockIcon : LocationIcon;
  return (
    <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-400">
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span className="truncate capitalize">{text}</span>
    </p>
  );
}
