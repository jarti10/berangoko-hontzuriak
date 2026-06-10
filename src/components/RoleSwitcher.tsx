import { useApp } from '../store/AppContext';

export function RoleSwitcher() {
  const { state, dispatch } = useApp();

  return (
    <div className="flex items-center gap-1 p-1 bg-[#1a1a1a] rounded-xl">
      {(['player', 'coach'] as const).map((role) => (
        <button
          key={role}
          onClick={() => dispatch({ type: 'SET_ROLE', role })}
          className={`flex-1 py-1.5 px-3 rounded-lg text-sm font-medium transition-all ${
            state.role === role
              ? 'bg-[var(--team-primary)] text-white shadow'
              : 'text-gray-400'
          }`}
        >
          {role === 'player' ? 'Jugador' : 'Entrenador'}
        </button>
      ))}
    </div>
  );
}
