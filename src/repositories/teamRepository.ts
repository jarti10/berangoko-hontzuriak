import { MOCK_PLAYERS, MOCK_TEAM } from '../data/mockData';
import { DEFAULT_THEME } from '../data/themes';
import type { Player, TeamProfile, TeamTheme } from '../types';

export interface TeamRepository {
  getCurrentTeam(): Promise<TeamProfile>;
  getTeamMembers(teamId: string): Promise<Player[]>;
  getTeamTheme(teamId: string): Promise<TeamTheme>;
}

export const mockTeamRepository: TeamRepository = {
  async getCurrentTeam() {
    return MOCK_TEAM;
  },

  async getTeamMembers(teamId) {
    return teamId === MOCK_TEAM.id ? MOCK_PLAYERS : [];
  },

  async getTeamTheme() {
    return DEFAULT_THEME;
  },
};
