import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { AttendanceButtons } from '../components/AttendanceButtons';
import { ClockIcon, LocationIcon } from '../components/Icons';
import { StatusBadge } from '../components/StatusBadge';
import { useAttendanceSummary } from '../hooks';
import { reasonLabel } from '../lib/attendance';
import { useApp } from '../store/AppContext';
import { MOCK_MATCHES, MOCK_PLAYERS } from '../data/mockData';

export function MatchDetailScreen() {
  const { id } = useParams<{ id: string }>();
  const { state, dispatch } = useApp();
  const match = MOCK_MATCHES.find((item) => item.id === id);

  if (!match) return <AppShell title="Partido" showBack><p className="p-4 text-gray-400">No encontrado.</p></AppShell>;

  const attendance = state.attendances[match.id];
  const { responses, summary } = useAttendanceSummary(match.id, match.teamId, 'match');
  const homeTeam = match.isHome ? state.team.shortName : match.opponent;
  const awayTeam = match.isHome ? match.opponent : state.team.shortName;
  const playerAttendances = MOCK_PLAYERS.map((player) => ({
    player,
    attendance: responses.find((response) => response.userId === player.id) ?? { status: 'sin_responder' as const },
  }));

  return (
    <AppShell title="Partido" showBack>
      <div className="space-y-5 px-4 py-4">
        <section className="rounded-lg border border-white/10 bg-[#111] p-5 text-center">
          <p className="text-xs font-black uppercase tracking-wide text-[var(--team-gold)]">{match.competition}</p>
          <div className="mt-4 flex items-center justify-center gap-4">
            <p className="text-xl font-black text-white">{homeTeam}</p>
            <span className="text-sm font-black text-gray-500">vs</span>
            <p className="text-xl font-black text-white">{awayTeam}</p>
          </div>
          <span className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-black ${match.isHome ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'}`}>
            {match.isHome ? 'En casa' : 'Fuera'}
          </span>
        </section>

        <section className="rounded-lg border border-white/10 bg-[#111] p-4">
          <InfoLine icon="clock" label="Fecha" value={format(new Date(match.date), "EEEE d 'de' MMMM", { locale: es })} />
          <InfoLine icon="clock" label="Hora" value={format(new Date(match.date), 'HH:mm')} />
          {match.venue && <InfoLine icon="location" label="Ubicacion" value={match.venue} />}
          {match.externalUrl && (
            <a href={match.externalUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex rounded-lg border border-[var(--team-gold)]/40 px-3 py-2 text-sm font-bold text-[var(--team-gold)]">
              Enlace externo mock
            </a>
          )}
        </section>

        {!match.isPast && (
          <section>
            <h2 className="mb-3 font-black text-white">Tu disponibilidad</h2>
            <AttendanceButtons
              eventId={match.id}
              kind="match"
              current={attendance}
              onAnswer={(eventId, status, reason, comment) => dispatch({ type: 'SET_ATTENDANCE', eventId, status, reason, comment })}
            />
          </section>
        )}

        {state.role === 'coach' && (
          <section className="rounded-lg border border-white/10 bg-[#111] p-4">
            <h2 className="font-black text-white">Resumen de disponibilidad</h2>
            <div className="mt-3 grid grid-cols-4 gap-2 text-center">
              <Summary label="Disp." value={summary.positive} color="text-green-400" />
              <Summary label="No" value={summary.negative} color="text-red-400" />
              <Summary label="Dudas" value={summary.doubts} color="text-yellow-300" />
              <Summary label="Pend." value={summary.pending} color="text-gray-400" />
            </div>
            {summary.reasons.length > 0 && (
              <div className="mt-4 space-y-2">
                <p className="text-xs font-black uppercase tracking-wide text-gray-500">Motivos</p>
                {summary.reasons.map((response) => (
                  <p key={response.userId} className="text-sm text-gray-300">
                    {MOCK_PLAYERS.find((player) => player.id === response.userId)?.name}: {reasonLabel(response.reason)}
                    {response.comment ? ` - ${response.comment}` : ''}
                  </p>
                ))}
              </div>
            )}
          </section>
        )}

        <section>
          <h2 className="mb-2 font-black text-white">Disponibilidad del equipo</h2>
          <div className="space-y-2">
            {playerAttendances.map(({ player, attendance: item }) => (
              <div key={player.id} className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#111] p-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#2a2a2a] text-xs font-black text-gray-300">{player.avatarInitials}</div>
                <span className="min-w-0 flex-1 truncate text-sm font-semibold text-white">{player.name}</span>
                <StatusBadge status={item.status} kind="match" size="sm" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}

function InfoLine({ icon, label, value }: { icon: 'clock' | 'location'; label: string; value: string }) {
  const Icon = icon === 'clock' ? ClockIcon : LocationIcon;
  return (
    <div className="mt-3 flex items-start gap-2 text-sm text-gray-300">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--team-gold)]" />
      <div>
        <p className="text-xs font-bold uppercase text-gray-500">{label}</p>
        <p className="font-semibold capitalize">{value}</p>
      </div>
    </div>
  );
}

function Summary({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="rounded-lg bg-black/30 px-2 py-3">
      <p className={`text-xl font-black ${color}`}>{value}</p>
      <p className="text-[10px] font-bold uppercase text-gray-500">{label}</p>
    </div>
  );
}
