import { useParams, useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { EditIcon } from '../components/Icons';
import { useApp } from '../store/AppContext';
import { MOCK_PLAYERS } from '../data/mockData';

const POSITION_LABEL: Record<string, string> = {
  guard:   'Base / Escolta',
  forward: 'Alero / Ala-pívot',
  center:  'Pívot',
};

export function PlayerProfileScreen() {
  const { id } = useParams<{ id: string }>();
  const { state } = useApp();
  const nav = useNavigate();

  const isCurrentUser = id === state.currentPlayerId;
  const player = isCurrentUser
    ? state.currentPlayerData
    : MOCK_PLAYERS.find((p) => p.id === id);

  if (!player) return <AppShell title="Jugador" showBack><p className="p-4 text-gray-400">No encontrado.</p></AppShell>;

  return (
    <AppShell
      title={isCurrentUser ? 'Mi perfil' : player.name}
      showBack
      rightAction={
        isCurrentUser ? (
          <button onClick={() => nav('/player/current/edit')} className="p-2 text-gray-400 active:opacity-60">
            <EditIcon className="w-5 h-5" />
          </button>
        ) : undefined
      }
    >
      <div className="px-4 py-4 space-y-4">
        <div className="bg-[#111] border border-[#1f1f1f] rounded-2xl p-6 text-center">
          <div className="relative inline-block mb-4">
            <div className="w-20 h-20 rounded-full bg-[#2a2a2a] flex items-center justify-center text-2xl font-bold text-gray-300 mx-auto">
              {player.avatarInitials}
            </div>
            <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[var(--team-primary)] flex items-center justify-center text-white text-sm font-bold">
              {player.number}
            </span>
          </div>
          <h2 className="text-xl font-bold text-white">{player.name}</h2>
          <p className="text-sm text-gray-400 mt-1">{POSITION_LABEL[player.position]}</p>
          {isCurrentUser && <span className="mt-2 inline-block text-xs bg-[var(--team-primary)]/20 text-[var(--team-primary)] px-3 py-1 rounded-full">Mi perfil</span>}
        </div>

        {player.bio && (
          <div className="bg-[#111] border border-[#1f1f1f] rounded-2xl p-4">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Bio</p>
            <p className="text-sm text-gray-300">{player.bio}</p>
          </div>
        )}

        <div className="grid grid-cols-3 gap-3">
          {player.height && (
            <div className="bg-[#111] border border-[#1f1f1f] rounded-2xl p-3 text-center">
              <p className="text-xl font-bold text-white">{player.height}</p>
              <p className="text-xs text-gray-500 mt-0.5">cm</p>
            </div>
          )}
          {player.age && (
            <div className="bg-[#111] border border-[#1f1f1f] rounded-2xl p-3 text-center">
              <p className="text-xl font-bold text-white">{player.age}</p>
              <p className="text-xs text-gray-500 mt-0.5">años</p>
            </div>
          )}
          {player.joinedYear && (
            <div className="bg-[#111] border border-[#1f1f1f] rounded-2xl p-3 text-center">
              <p className="text-xl font-bold text-white">{player.joinedYear}</p>
              <p className="text-xs text-gray-500 mt-0.5">desde</p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
