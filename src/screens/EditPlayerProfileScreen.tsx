import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { useApp } from '../store/AppContext';

export function EditPlayerProfileScreen() {
  const { state, dispatch } = useApp();
  const nav = useNavigate();
  const p = state.currentPlayerData;

  const [name,   setName]   = useState(p.name);
  const [bio,    setBio]    = useState(p.bio ?? '');
  const [height, setHeight] = useState(p.height ?? '');
  const [age,    setAge]    = useState(String(p.age ?? ''));

  function save() {
    dispatch({
      type: 'UPDATE_PLAYER',
      updates: {
        name: name.trim() || p.name,
        bio:    bio.trim()    || undefined,
        height: height.trim() || undefined,
        age:    age ? Number(age) : undefined,
      },
    });
    nav(`/player/${p.id}`, { replace: true });
  }

  return (
    <AppShell title="Editar perfil" showBack noNav>
      <div className="px-4 py-4 space-y-4">
        <Field label="Nombre completo">
          <input value={name} onChange={(e) => setName(e.target.value)} className={INPUT_CLS} />
        </Field>
        <Field label="Bio">
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3} className={`${INPUT_CLS} resize-none`} placeholder="Cuéntale algo al equipo..." />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Altura (cm)">
            <input value={height} onChange={(e) => setHeight(e.target.value)} type="number" className={INPUT_CLS} />
          </Field>
          <Field label="Edad">
            <input value={age} onChange={(e) => setAge(e.target.value)} type="number" className={INPUT_CLS} />
          </Field>
        </div>

        <p className="text-xs text-gray-600">
          {/* TODO: en fase 2, sincronizar con Supabase para persistir cambios en el servidor */}
          Los cambios solo se guardan localmente en este dispositivo.
        </p>

        <button onClick={save} className="w-full py-4 rounded-2xl bg-[var(--team-primary)] text-white font-semibold active:opacity-80">
          Guardar cambios
        </button>
      </div>
    </AppShell>
  );
}

const INPUT_CLS = 'w-full bg-[#111] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[var(--team-primary)]';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs text-gray-500 mb-1.5 uppercase tracking-wide">{label}</label>
      {children}
    </div>
  );
}
