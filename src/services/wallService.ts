import type { CreateWallPostInput, Role, WallPost } from '../types';
import { canCreateImportantPost, canPinPost } from './permissionService';

export function sortWallPosts(posts: WallPost[]) {
  return [...posts].sort((a, b) => {
    const pinnedDiff = Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
    if (pinnedDiff !== 0) return pinnedDiff;
    const importantDiff = Number(Boolean(b.important)) - Number(Boolean(a.important));
    if (importantDiff !== 0) return importantDiff;
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });
}

export function sanitizeWallPostInput(input: CreateWallPostInput, role: Role): CreateWallPostInput {
  return {
    ...input,
    title: input.title.trim(),
    body: input.body.trim(),
    important: canCreateImportantPost(role) ? input.important : false,
    pinned: canPinPost(role) ? input.pinned : false,
  };
}
