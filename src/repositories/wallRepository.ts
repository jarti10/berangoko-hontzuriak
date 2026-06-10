import { MOCK_WALL_POSTS } from '../data/mockData';
import type { CreateWallPostInput, WallPost } from '../types';
import { sortWallPosts } from '../services/wallService';

export interface WallRepository {
  getWallPosts(teamId: string): Promise<WallPost[]>;
  createWallPost(post: CreateWallPostInput): Promise<WallPost>;
}

let posts: WallPost[] = MOCK_WALL_POSTS;

export const mockWallRepository: WallRepository = {
  async getWallPosts(teamId) {
    return sortWallPosts(posts.filter((post) => post.teamId === teamId));
  },

  async createWallPost(post) {
    const created: WallPost = {
      ...post,
      id: `local-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    posts = [created, ...posts];
    return created;
  },
};
