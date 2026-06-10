import type { Attendance } from './attendance';
import type { TeamProfile, TeamTheme } from './team';
import type { Player, Role } from './user';
import type { WallPost } from './wall';

export interface AppState {
  isLoggedIn: boolean;
  role: Role;
  currentPlayerId: string;
  theme: TeamTheme;
  team: TeamProfile;
  attendances: Record<string, Attendance>;
  wallPosts: WallPost[];
  currentPlayerData: Player;
}
