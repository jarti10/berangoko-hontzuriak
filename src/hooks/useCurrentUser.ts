import { useApp } from '../store/AppContext';

export function useCurrentUser() {
  const { state } = useApp();
  return {
    role: state.role,
    player: state.currentPlayerData,
    playerId: state.currentPlayerId,
  };
}
