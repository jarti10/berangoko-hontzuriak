import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import type { WallPost } from '../types/app';
import { PinIcon } from './Icons';

interface Props {
  post: WallPost;
}

export function WallPostCard({ post }: Props) {
  return (
    <article className={`rounded-lg border p-4 ${post.important ? 'border-[var(--team-gold)]/50 bg-[var(--team-gold)]/10' : 'border-white/10 bg-[#111]'}`}>
      <div className="flex items-start gap-3">
        <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-black ${post.isCoach ? 'bg-[var(--team-accent)] text-black' : 'bg-[#2a2a2a] text-gray-300'}`}>
          {post.authorInitials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-black text-white">{post.title}</h2>
            {post.important && <span className="rounded-full bg-[var(--team-gold)] px-2 py-0.5 text-[10px] font-black uppercase text-black">Importante</span>}
            {post.pinned && <PinIcon className="h-3.5 w-3.5 text-[var(--team-gold)]" />}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-gray-300">{post.body}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-gray-500">
            <span>{post.authorName}</span>
            {post.isCoach && <span className="text-[var(--team-accent)]">Entrenador</span>}
            <span>{format(new Date(post.timestamp), "d MMM, HH:mm", { locale: es })}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
