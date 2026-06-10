import { describe, expect, it } from 'vitest';
import { canCreateImportantPost, canPinPost } from './permissionService';
import { sortWallPosts } from './wallService';
import type { WallPost } from '../types';

const basePost = {
  teamId: 'team-1',
  authorId: 'p1',
  authorName: 'Iker',
  authorInitials: 'IA',
  isCoach: false,
  body: 'Body',
};

describe('wallService', () => {
  it('orders pinned, important and normal posts', () => {
    const posts: WallPost[] = [
      { ...basePost, id: 'normal-new', title: 'Normal new', timestamp: '2026-06-03T10:00:00' },
      { ...basePost, id: 'pinned', title: 'Pinned', timestamp: '2026-06-01T10:00:00', pinned: true },
      { ...basePost, id: 'important', title: 'Important', timestamp: '2026-06-02T10:00:00', important: true },
    ];

    expect(sortWallPosts(posts).map((post) => post.id)).toEqual(['pinned', 'important', 'normal-new']);
  });

  it('allows only coach to pin or create important posts', () => {
    expect(canPinPost('coach')).toBe(true);
    expect(canCreateImportantPost('coach')).toBe(true);
    expect(canPinPost('player')).toBe(false);
    expect(canCreateImportantPost('player')).toBe(false);
  });
});
