import { sortWallPosts } from '../services';
import { useApp } from '../store/AppContext';

export function useWallPosts() {
  const { state } = useApp();
  const posts = sortWallPosts(state.wallPosts);
  return {
    posts,
    pinnedPost: posts.find((post) => post.pinned),
  };
}
