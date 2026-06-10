import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { PlusIcon } from '../components/Icons';
import { WallPostCard } from '../components/WallPostCard';
import { usePermissions, useWallPosts } from '../hooks';
import { sanitizeWallPostInput } from '../services';
import { useApp } from '../store/AppContext';

export function LockerRoomScreen() {
  const { state, dispatch } = useApp();
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [important, setImportant] = useState(false);
  const [pinned, setPinned] = useState(false);

  const permissions = usePermissions();
  const { posts } = useWallPosts();

  function createPost() {
    if (!title.trim() || !body.trim()) return;
    dispatch({
      type: 'ADD_POST',
      post: {
        id: `local-${Date.now()}`,
        ...sanitizeWallPostInput({
          teamId: state.team.id,
          title,
          body,
          authorId: state.role === 'coach' ? 'c1' : state.currentPlayerId,
          authorName: state.role === 'coach' ? 'Patxi Arrizabalaga' : state.currentPlayerData.name,
          authorInitials: state.role === 'coach' ? 'PA' : state.currentPlayerData.avatarInitials,
          isCoach: state.role === 'coach',
          important,
          pinned,
        }, state.role),
        timestamp: new Date().toISOString(),
      },
    });
    setTitle('');
    setBody('');
    setImportant(false);
    setPinned(false);
    setCreating(false);
  }

  return (
    <AppShell
      title="Vestuario"
      rightAction={
        <button
          onClick={() => setCreating((value) => !value)}
          className="grid h-9 w-9 place-items-center rounded-full bg-[var(--team-accent)] text-black active:opacity-80"
        >
          <PlusIcon className="h-5 w-5" />
        </button>
      }
    >
      <div className="space-y-4 px-4 py-4">
        {creating && (
          <section className="rounded-lg border border-white/10 bg-[#111] p-4">
            <h2 className="font-black text-white">Nueva publicacion</h2>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className={INPUT_CLS}
              placeholder="Titulo"
            />
            <textarea
              value={body}
              onChange={(event) => setBody(event.target.value)}
              rows={4}
              className={`${INPUT_CLS} resize-none`}
              placeholder="Mensaje para el equipo"
            />
            <div className="mt-3 grid grid-cols-2 gap-2">
              <label className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/25 px-3 py-2 text-sm font-semibold text-gray-300">
                <input type="checkbox" checked={important} disabled={!permissions.canCreateImportantPost} onChange={(event) => setImportant(event.target.checked)} className="accent-[var(--team-accent)]" />
                Importante
              </label>
              <label className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/25 px-3 py-2 text-sm font-semibold text-gray-300">
                <input type="checkbox" checked={pinned} disabled={!permissions.canPinPost} onChange={(event) => setPinned(event.target.checked)} className="accent-[var(--team-accent)]" />
                Fijada
              </label>
            </div>
            {!permissions.canPinPost && <p className="mt-2 text-xs text-gray-500">Solo entrenador puede marcar importante o fijar.</p>}
            <button onClick={createPost} className="mt-3 w-full rounded-lg bg-[var(--team-accent)] px-4 py-3 text-sm font-black text-black active:opacity-80">
              Publicar mock
            </button>
          </section>
        )}

        <div className="space-y-3">
          {posts.map((post) => (
            <WallPostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}

const INPUT_CLS = 'mt-3 w-full rounded-lg border border-white/10 bg-black/25 px-3 py-3 text-sm text-white placeholder:text-gray-600 focus:border-[var(--team-accent)] focus:outline-none';
