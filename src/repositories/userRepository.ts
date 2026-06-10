import { MOCK_PLAYERS } from '../data/mockData';
import type { CurrentUser, Player, Role } from '../types';

export interface UserRepository {
  getCurrentUser(): Promise<CurrentUser>;
  updateCurrentUserProfile(input: Partial<Player>): Promise<Player>;
  setCurrentRole(role: Role): Promise<Role>;
}

let currentPlayer: Player = MOCK_PLAYERS[0];
let currentRole: Role = 'player';

export const mockUserRepository: UserRepository = {
  async getCurrentUser() {
    return {
      id: currentPlayer.id,
      role: currentRole,
      player: currentPlayer,
    };
  },

  async updateCurrentUserProfile(input) {
    currentPlayer = { ...currentPlayer, ...input };
    return currentPlayer;
  },

  async setCurrentRole(role) {
    currentRole = role;
    return currentRole;
  },
};

export function setMockCurrentRole(role: Role) {
  currentRole = role;
}
