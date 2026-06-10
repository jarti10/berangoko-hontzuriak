import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';
import type { AttendanceStatus, Match, Training } from '../types/app';
import { ClockIcon, LocationIcon } from './Icons';
import { StatusBadge } from './StatusBadge';

interface TrainingCardProps {
  training: Training;
  attendance?: AttendanceStatus;
}

interface MatchCardProps {
  match: Match;
  attendance?: AttendanceStatus;
  teamName: string;
}

function dateStr(iso: string) {
  return format(new Date(iso), "EEE d MMM, HH:mm", { locale: es });
}

export function TrainingCard({ training, attendance = 'sin_responder' }: TrainingCardProps) {
  const nav = useNavigate();
  return (
    <button
      onClick={() => nav(`/training/${training.id}`)}
      className="w-full rounded-lg border border-white/10 bg-[#111] p-4 text-left active:opacity-80"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <span className="text-xs font-black uppercase tracking-wide text-[var(--team-accent)]">Entrenamiento</span>
          <div className="mt-2 flex items-center gap-2 text-sm text-gray-300">
            <ClockIcon className="h-4 w-4 shrink-0 text-[var(--team-accent)]" />
            <span className="truncate capitalize">{dateStr(training.date)}</span>
          </div>
          <div className="mt-1 flex items-center gap-2 text-sm text-gray-400">
            <LocationIcon className="h-4 w-4 shrink-0" />
            <span className="truncate">{training.location}</span>
          </div>
          {training.notes && <p className="mt-2 line-clamp-2 text-sm text-gray-500">{training.notes}</p>}
        </div>
        {!training.isPast && <StatusBadge status={attendance} kind="training" size="sm" />}
      </div>
    </button>
  );
}

export function MatchCard({ match, attendance = 'sin_responder', teamName }: MatchCardProps) {
  const nav = useNavigate();
  const title = match.isHome ? `${teamName} vs ${match.opponent}` : `${match.opponent} vs ${teamName}`;

  return (
    <button
      onClick={() => nav(`/match/${match.id}`)}
      className="w-full rounded-lg border border-white/10 bg-[#111] p-4 text-left active:opacity-80"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <span className="text-xs font-black uppercase tracking-wide text-[var(--team-gold)]">Partido</span>
          <p className="mt-2 truncate text-base font-black text-white">{title}</p>
          <p className="mt-1 text-xs text-gray-500">{match.competition}</p>
          <div className="mt-2 flex items-center gap-2 text-sm text-gray-300">
            <ClockIcon className="h-4 w-4 shrink-0 text-[var(--team-gold)]" />
            <span className="truncate capitalize">{dateStr(match.date)}</span>
          </div>
          {match.venue && (
            <div className="mt-1 flex items-center gap-2 text-sm text-gray-400">
              <LocationIcon className="h-4 w-4 shrink-0" />
              <span className="truncate">{match.venue}</span>
            </div>
          )}
        </div>
        {!match.isPast && <StatusBadge status={attendance} kind="match" size="sm" />}
      </div>
    </button>
  );
}
