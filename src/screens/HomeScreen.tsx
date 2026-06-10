import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { ClockIcon, LocationIcon, PinIcon } from '../components/Icons';
import { StatusBadge } from '../components/StatusBadge';
import { useAttendanceSummary, useUpcomingEvents, useWallPosts } from '../hooks';
import { useApp } from '../store/AppContext';
import type { AttendanceStatus } from '../types/app';

function eventTime(iso: string) {
  return format(new Date(iso), "EEE d MMM, HH:mm", { locale: es });
}

export function HomeScreen() {
  const { state, dispatch } = useApp();
  const nav = useNavigate();

  const { nextTraining, nextMatch } = useUpcomingEvents();
  const { posts, pinnedPost } = useWallPosts();
  const noticePost = pinnedPost ?? posts[0];
  const trainingStatus = nextTraining ? state.attendances[nextTraining.id]?.status ?? 'sin_responder' : 'sin_responder';
  const { summary } = useAttendanceSummary(nextTraining?.id ?? 'no-event', state.team.id, 'training');

  function answer(status: AttendanceStatus) {
    if (!nextTraining) return;
    dispatch({ type: 'SET_ATTENDANCE', eventId: nextTraining.id, status });
  }

  return (
    <AppShell>
      <div className="min-h-dvh bg-[var(--team-primary)] text-white">
        <section className="bg-[var(--team-secondary)] px-4 pb-4 pt-5 text-[var(--team-primary)]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase tracking-wide text-[var(--team-accent)]">{state.team.name}</p>
              <h1 className="mt-1 text-2xl font-black">Hola, {state.currentPlayerData.name.split(' ')[0]}</h1>
              <p className="mt-1 text-sm text-black/65">Responde en menos de 10 segundos.</p>
            </div>
            <button
              onClick={() => nav('/profile')}
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--team-primary)] text-sm font-black text-[var(--team-secondary)]"
            >
              {state.currentPlayerData.avatarInitials}
            </button>
          </div>
        </section>

        <div className="space-y-4 px-4 py-4">
          <section className="rounded-lg border border-white/10 bg-[#111] p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase tracking-wide text-[var(--team-accent)]">Respuesta pendiente</p>
                <h2 className="mt-1 text-xl font-black">Vienes?</h2>
                {nextTraining && <p className="mt-1 text-sm text-gray-400">{eventTime(nextTraining.date)}</p>}
              </div>
              <StatusBadge status={trainingStatus} kind="training" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <button onClick={() => answer('voy')} className="rounded-lg bg-green-500 px-3 py-3 text-sm font-black text-black active:opacity-80">Voy</button>
              <button onClick={() => nav(nextTraining ? `/training/${nextTraining.id}` : '/calendar')} className="rounded-lg bg-red-500 px-3 py-3 text-sm font-black text-white active:opacity-80">No voy</button>
              <button onClick={() => answer('duda')} className="rounded-lg bg-yellow-300 px-3 py-3 text-sm font-black text-black active:opacity-80">Duda</button>
            </div>
            <p className="mt-2 text-xs text-gray-500">Para elegir motivo de ausencia, entra al detalle.</p>
          </section>

          {state.role === 'coach' && (
            <section className="rounded-lg border border-white/10 bg-[#111] p-4">
              <p className="text-xs font-black uppercase tracking-wide text-[var(--team-gold)]">Resumen entrenador</p>
              <div className="mt-3 grid grid-cols-4 gap-2 text-center">
                <MiniStat label="Vienen" value={summary.positive} color="text-green-400" />
                <MiniStat label="No" value={summary.negative} color="text-red-400" />
                <MiniStat label="Dudas" value={summary.doubts} color="text-yellow-300" />
                <MiniStat label="Pend." value={summary.pending} color="text-gray-400" />
              </div>
            </section>
          )}

          {nextTraining && (
            <button onClick={() => nav(`/training/${nextTraining.id}`)} className="w-full rounded-lg border border-white/10 bg-[#111] p-4 text-left active:opacity-80">
              <p className="text-xs font-black uppercase tracking-wide text-[var(--team-accent)]">Proximo entrenamiento</p>
              <EventLine icon="clock" text={eventTime(nextTraining.date)} tone="accent" />
              <EventLine icon="location" text={nextTraining.location} tone="accent" />
              {nextTraining.notes && <p className="mt-2 text-sm text-gray-500">{nextTraining.notes}</p>}
            </button>
          )}

          {nextMatch && (
            <button onClick={() => nav(`/match/${nextMatch.id}`)} className="w-full rounded-lg border border-white/10 bg-[#111] p-4 text-left active:opacity-80">
              <p className="text-xs font-black uppercase tracking-wide text-[var(--team-gold)]">Proximo partido</p>
              <h2 className="mt-2 text-lg font-black">{nextMatch.isHome ? `${state.team.shortName} vs ${nextMatch.opponent}` : `${nextMatch.opponent} vs ${state.team.shortName}`}</h2>
              <p className="mt-1 text-xs text-gray-500">{nextMatch.competition}</p>
              <EventLine icon="clock" text={eventTime(nextMatch.date)} tone="gold" />
              {nextMatch.venue && <EventLine icon="location" text={nextMatch.venue} tone="gold" />}
            </button>
          )}

          {noticePost && (
            <button onClick={() => nav('/locker-room')} className="w-full rounded-lg border border-[var(--team-gold)]/50 bg-[var(--team-gold)]/10 p-4 text-left active:opacity-80">
              <div className="flex items-center gap-2 text-[var(--team-gold)]">
                <PinIcon className="h-4 w-4" />
                <p className="text-xs font-black uppercase tracking-wide">Aviso importante</p>
              </div>
              <h2 className="mt-2 font-black text-white">{noticePost.title}</h2>
              <p className="mt-1 text-sm text-gray-300">{noticePost.body}</p>
            </button>
          )}
        </div>
      </div>
    </AppShell>
  );
}

function MiniStat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="rounded-lg bg-black/30 px-2 py-3">
      <p className={`text-xl font-black ${color}`}>{value}</p>
      <p className="mt-0.5 text-[10px] font-bold uppercase text-gray-500">{label}</p>
    </div>
  );
}

function EventLine({ icon, text, tone }: { icon: 'clock' | 'location'; text: string; tone: 'accent' | 'gold' }) {
  const Icon = icon === 'clock' ? ClockIcon : LocationIcon;
  const color = tone === 'accent' ? 'text-[var(--team-accent)]' : 'text-[var(--team-gold)]';
  return (
    <p className="mt-2 flex items-center gap-2 text-sm text-gray-300">
      <Icon className={`h-4 w-4 ${color}`} />
      <span className="capitalize">{text}</span>
    </p>
  );
}
