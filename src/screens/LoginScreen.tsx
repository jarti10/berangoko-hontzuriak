import { useNavigate } from 'react-router-dom';
import type { Role } from '../types/app';
import { useApp } from '../store/AppContext';

export function LoginScreen() {
  const { dispatch } = useApp();
  const nav = useNavigate();

  function login(role: Role) {
    dispatch({ type: 'LOGIN', role });
    nav('/');
  }

  return (
    <div className="min-h-dvh bg-[#0a0a0a] flex flex-col items-center justify-center px-6 gap-8">
      <div className="text-center">
        <div className="w-24 h-24 rounded-3xl bg-[var(--team-primary)] flex items-center justify-center mx-auto mb-4 shadow-lg">
          <span className="text-4xl font-black text-white">H</span>
        </div>
        <h1 className="text-3xl font-black text-white">HontzApp</h1>
        <p className="mt-1 text-gray-400 text-sm">Berangoko Hontzuriak</p>
      </div>

      <div className="w-full max-w-sm space-y-3">
        <button
          onClick={() => login('player')}
          className="w-full py-4 rounded-2xl bg-[var(--team-primary)] text-white font-semibold text-lg active:opacity-80 shadow-lg"
        >
          Entrar como Jugador
        </button>
        <button
          onClick={() => login('coach')}
          className="w-full py-4 rounded-2xl bg-[#1a1a1a] border border-[#2a2a2a] text-gray-300 font-semibold text-lg active:opacity-80"
        >
          Entrar como Entrenador
        </button>
      </div>

      <p className="text-xs text-gray-600 text-center">
        Modo prototipo — sin autenticación real{'\n'}
        {/* TODO: Integrar Supabase Auth en fase 2 */}
      </p>
    </div>
  );
}
