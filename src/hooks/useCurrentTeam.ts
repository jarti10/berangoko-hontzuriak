import { useApp } from '../store/AppContext';

export function useCurrentTeam() {
  const { state } = useApp();
  return {
    team: state.team,
    theme: state.theme,
  };
}
