import { useNavigate } from 'react-router-dom';
import type { Player } from '../types/app';
import { ChevronRightIcon } from './Icons';

const POSITION_LABEL: Record<Player['position'], string> = {
  guard:   'Base / Escolta',
  forward: 'Alero / Ala-pívot',
  center:  'Pívot',
};

interface Props {
  player: Player;
  isCurrentUser?: boolean;
  compact?: boolean;
}

export function PlayerCard({ player, isCurrentUser, compact }: Props) {
  const nav = useNavigate();

  return (
    <button
      onClick={() => nav(`/player/${player.id}`)}
      className="w-full text-left flex items-center gap-3 p-3 bg-[#111] border border-[#1f1f1f] rounded-2xl active:opacity-70 transition-opacity"
    >
      <div className="relative shrink-0">
        <div className="w-11 h-11 rounded-full bg-[#2a2a2a] flex items-center justify-center text-sm font-bold text-gray-300">
          {player.avatarInitials}
        </div>
        <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[var(--team-primary)] flex items-center justify-center text-white text-[10px] font-bold">
          {player.number}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-sm text-white truncate">{player.name}</span>
          {isCurrentUser && <span className="text-xs text-[var(--team-primary)]">(tú)</span>}
        </div>
        {!compact && (
          <p className="text-xs text-gray-500 mt-0.5">{POSITION_LABEL[player.position]}</p>
        )}
      </div>
      <ChevronRightIcon className="w-4 h-4 text-gray-600 shrink-0" />
    </button>
  );
}
