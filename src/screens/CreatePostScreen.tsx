import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { sanitizeWallPostInput } from '../services';
import { useApp } from '../store/AppContext';
import type { WallPost } from '../types/app';

export function CreatePostScreen() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const { state, dispatch } = useApp();
  const nav = useNavigate();

  function submit() {
    if (!title.trim() || !body.trim()) return;
    const post: WallPost = {
      id: `wp_${Date.now()}`,
      ...sanitizeWallPostInput({
        teamId: state.team.id,
        title,
        body,
        authorId: state.role === 'coach' ? 'c1' : state.currentPlayerId,
        authorName: state.role === 'coach' ? 'Patxi Arrizabalaga' : state.currentPlayerData.name,
        authorInitials: state.role === 'coach' ? 'PA' : state.currentPlayerData.avatarInitials,
        isCoach: state.role === 'coach',
        important: state.role === 'coach',
        pinned: false,
      }, state.role),
      timestamp: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_POST', post });
    nav('/locker-room', { replace: true });
  }

  return (
    <AppShell title="Nueva publicacion" showBack noNav>
      <div className="flex flex-col gap-4 px-4 py-4">
        <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Titulo" className={INPUT_CLS} autoFocus />
        <textarea value={body} onChange={(event) => setBody(event.target.value)} placeholder="Mensaje para el equipo" className={`${INPUT_CLS} min-h-[160px] resize-none`} />
        <button onClick={submit} disabled={!title.trim() || !body.trim()} className="w-full rounded-lg bg-[var(--team-accent)] py-4 font-black text-black active:opacity-80 disabled:opacity-40">
          Publicar
        </button>
      </div>
    </AppShell>
  );
}

const INPUT_CLS = 'w-full rounded-lg border border-white/10 bg-[#111] p-4 text-sm text-white placeholder:text-gray-600 focus:border-[var(--team-accent)] focus:outline-none';
