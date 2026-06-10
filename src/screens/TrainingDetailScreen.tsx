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
import { MOCK_PLAYERS, MOCK_TRAININGS } from '../data/mockData';

export function TrainingDetailScreen() {
  const { id } = useParams<{ id: string }>();
  const { state, dispatch } = useApp();
  const training = MOCK_TRAININGS.find((item) => item.id === id);

  if (!training) return <AppShell title="Entrenamiento" showBack><p className="p-4 text-gray-400">No encontrado.</p></AppShell>;

  const attendance = state.attendances[training.id];
  const { responses, summary } = useAttendanceSummary(training.id, training.teamId, 'training');
  const playerAttendances = MOCK_PLAYERS.map((player) => ({
    player,
    attendance: responses.find((response) => response.userId === player.id) ?? { status: 'sin_responder' as const },
  }));

  return (
    <AppShell title="Entrenamiento" showBack>
      <div className="space-y-5 px-4 py-4">
        <section className="rounded-lg border border-white/10 bg-[#111] p-4">
          <p className="text-xs font-black uppercase tracking-wide text-[var(--team-accent)]">Entrenamiento</p>
          <InfoLine icon="clock" label="Fecha" value={format(new Date(training.date), "EEEE d 'de' MMMM", { locale: es })} />
          <InfoLine icon="clock" label="Horario" value={`${format(new Date(training.date), 'HH:mm')} - ${format(new Date(training.endDate), 'HH:mm')}`} />
          <InfoLine icon="location" label="Ubicacion" value={training.location} />
          {training.notes && <p className="mt-3 rounded-lg bg-black/25 p-3 text-sm text-gray-300">{training.notes}</p>}
        </section>

        {!training.isPast && (
          <section>
            <h2 className="mb-3 font-black text-white">Tu asistencia</h2>
            <AttendanceButtons
              eventId={training.id}
              kind="training"
              current={attendance}
              onAnswer={(eventId, status, reason, comment) => dispatch({ type: 'SET_ATTENDANCE', eventId, status, reason, comment })}
            />
          </section>
        )}

        {state.role === 'coach' && (
          <section className="rounded-lg border border-white/10 bg-[#111] p-4">
            <h2 className="font-black text-white">Resumen del equipo</h2>
            <div className="mt-3 grid grid-cols-4 gap-2 text-center">
              <Summary label="Vienen" value={summary.positive} color="text-green-400" />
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
          <h2 className="mb-2 font-black text-white">Convocatoria</h2>
          <div className="space-y-2">
            {playerAttendances.map(({ player, attendance: item }) => (
              <div key={player.id} className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#111] p-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#2a2a2a] text-xs font-black text-gray-300">{player.avatarInitials}</div>
                <span className="min-w-0 flex-1 truncate text-sm font-semibold text-white">{player.name}</span>
                <StatusBadge status={item.status} kind="training" size="sm" />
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
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--team-accent)]" />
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
