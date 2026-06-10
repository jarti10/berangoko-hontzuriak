import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { NotificationSettings } from '../components/NotificationSettings';
import { RoleSwitcher } from '../components/RoleSwitcher';
import { useApp } from '../store/AppContext';
import type { Player } from '../types/app';

const POSITION_LABEL: Record<Player['position'], string> = {
  guard: 'Base / Escolta',
  forward: 'Alero / Ala-pivot',
  center: 'Pivot',
};

export function SettingsScreen() {
  const { state, dispatch } = useApp();
  const player = state.currentPlayerData;
  const [name, setName] = useState(player.name);
  const [number, setNumber] = useState(String(player.number));
  const [position, setPosition] = useState<Player['position']>(player.position);
  const [personalPhrase, setPersonalPhrase] = useState(player.personalPhrase ?? player.bio ?? '');

  function save() {
    dispatch({
      type: 'UPDATE_PLAYER',
      updates: {
        name: name.trim() || player.name,
        number: Number(number) || player.number,
        position,
        personalPhrase: personalPhrase.trim() || undefined,
        bio: personalPhrase.trim() || undefined,
      },
    });
  }

  return (
    <AppShell title="Perfil">
      <div className="space-y-5 px-4 py-4">
        <section className="rounded-lg border border-white/10 bg-[#111] p-4 text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[var(--team-accent)] text-2xl font-black text-black">
            {player.avatarInitials}
          </div>
          <h2 className="mt-3 text-xl font-black text-white">{player.name}</h2>
          <p className="text-sm text-gray-400">#{player.number} - {POSITION_LABEL[player.position]}</p>
          <p className="mt-1 text-sm text-gray-500">{state.team.name}</p>
          <span className="mt-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-black uppercase text-gray-300">
            Rol actual: {state.role === 'coach' ? 'Entrenador' : 'Jugador'}
          </span>
        </section>

        <section>
          <h2 className="mb-2 text-xs font-black uppercase tracking-wide text-gray-500">Rol mock local</h2>
          <RoleSwitcher />
        </section>

        <NotificationSettings />

        <section className="rounded-lg border border-white/10 bg-[#111] p-4">
          <h2 className="font-black text-white">Editar perfil local</h2>
          <Field label="Nombre visible">
            <input value={name} onChange={(event) => setName(event.target.value)} className={INPUT_CLS} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Dorsal">
              <input value={number} onChange={(event) => setNumber(event.target.value)} type="number" className={INPUT_CLS} />
            </Field>
            <Field label="Posicion">
              <select value={position} onChange={(event) => setPosition(event.target.value as Player['position'])} className={INPUT_CLS}>
                <option value="guard">Base / Escolta</option>
                <option value="forward">Alero</option>
                <option value="center">Pivot</option>
              </select>
            </Field>
          </div>
          <Field label="Frase personal">
            <textarea value={personalPhrase} onChange={(event) => setPersonalPhrase(event.target.value)} rows={3} className={`${INPUT_CLS} resize-none`} />
          </Field>
          <button onClick={save} className="mt-4 w-full rounded-lg bg-[var(--team-accent)] px-4 py-3 text-sm font-black text-black active:opacity-80">
            Guardar cambios locales
          </button>
        </section>
      </div>
    </AppShell>
  );
}

const INPUT_CLS = 'mt-2 w-full rounded-lg border border-white/10 bg-black/25 px-3 py-3 text-sm text-white focus:border-[var(--team-accent)] focus:outline-none';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="mt-3 block">
      <span className="text-xs font-black uppercase tracking-wide text-gray-500">{label}</span>
      {children}
    </label>
  );
}
