import { THEMES } from '../data/themes';
import { useApp } from '../store/AppContext';
import { CheckIcon } from './Icons';

export function ThemeSwitcher() {
  const { state, dispatch } = useApp();

  return (
    <div className="grid grid-cols-2 gap-3">
      {THEMES.map((theme) => {
        const active = state.theme.id === theme.id;
        return (
          <button
            key={theme.id}
            onClick={() => dispatch({ type: 'SET_THEME', theme })}
            className={`p-4 rounded-2xl border-2 flex items-center gap-3 transition-all ${active ? 'border-[var(--team-primary)]' : 'border-[#2a2a2a] bg-[#111]'}`}
            style={active ? { borderColor: theme.primary } : undefined}
          >
            <span
              className="w-8 h-8 rounded-full shrink-0"
              style={{ background: theme.primary }}
            />
            <span className="font-medium text-sm text-white">{theme.name}</span>
            {active && <CheckIcon className="w-4 h-4 ml-auto shrink-0" style={{ color: theme.primary }} />}
          </button>
        );
      })}
    </div>
  );
}
