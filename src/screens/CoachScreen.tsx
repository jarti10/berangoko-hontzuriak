import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { useApp } from '../store/AppContext';
import { MOCK_MATCHES, MOCK_PLAYERS, MOCK_TRAININGS } from '../data/mockData';
import type { AttendanceStatus } from '../types/app';

const MOCK_ATTENDANCE_LIST: AttendanceStatus[] = [
  'voy', 'voy', 'voy', 'no_voy', 'voy', 'duda', 'voy', 'sin_responder', 'voy', 'voy', 'no_voy', 'voy',
];

export function CoachScreen() {
  const { state } = useApp();
  const nav = useNavigate();
  const nextTraining = MOCK_TRAININGS.find((training) => !training.isPast);
  const nextMatch = MOCK_MATCHES.find((match) => !match.isPast);

  const attendances = MOCK_PLAYERS.map((player, index) => ({
    player,
    status: player.id === state.currentPlayerId
      ? state.attendances[nextTraining?.id ?? '']?.status ?? 'sin_responder'
      : MOCK_ATTENDANCE_LIST[index],
  }));

  const voy = attendances.filter((item) => item.status === 'voy').length;
  const noVoy = attendances.filter((item) => item.status === 'no_voy').length;
  const dudas = attendances.filter((item) => item.status === 'duda').length;
  const pendientes = attendances.filter((item) => item.status === 'sin_responder').length;

  if (state.role !== 'coach') {
    return (
      <AppShell title="Entrenador" showBack>
        <p className="p-4 text-gray-400">Solo accesible en modo entrenador.</p>
      </AppShell>
    );
  }

  return (
    <AppShell title="Panel entrenador" showBack>
      <div className="space-y-5 px-4 py-4">
        <div className="grid grid-cols-4 gap-2">
          <Summary label="Vienen" count={voy} color="text-green-400" />
          <Summary label="No" count={noVoy} color="text-red-400" />
          <Summary label="Dudas" count={dudas} color="text-yellow-300" />
          <Summary label="Pend." count={pendientes} color="text-gray-400" />
        </div>

        {nextTraining && (
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-black text-white">Proximo entreno</h2>
              <button onClick={() => nav(`/training/${nextTraining.id}`)} className="text-sm font-bold text-[var(--team-accent)]">Detalle</button>
            </div>
            <div className="space-y-2">
              {attendances.map(({ player, status }) => (
                <div key={player.id} className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#111] p-3">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#2a2a2a] text-xs font-black text-gray-300">{player.avatarInitials}</div>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-white">{player.name}</span>
                  <StatusBadge status={status} kind="training" size="sm" />
                </div>
              ))}
            </div>
          </section>
        )}

        {nextMatch && (
          <section className="rounded-lg border border-white/10 bg-[#111] p-4">
            <p className="text-xs font-black uppercase tracking-wide text-[var(--team-gold)]">Proximo partido</p>
            <p className="mt-2 font-black text-white">vs {nextMatch.opponent}</p>
            <p className="text-sm text-gray-400">{nextMatch.isHome ? 'Local' : 'Visitante'} - {nextMatch.venue}</p>
            <button onClick={() => nav(`/match/${nextMatch.id}`)} className="mt-3 text-sm font-bold text-[var(--team-gold)]">Ver detalles</button>
          </section>
        )}
      </div>
    </AppShell>
  );
}

function Summary({ label, count, color }: { label: string; count: number; color: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-[#111] p-3 text-center">
      <p className={`text-2xl font-black ${color}`}>{count}</p>
      <p className="text-[10px] font-bold uppercase text-gray-500">{label}</p>
    </div>
  );
}
