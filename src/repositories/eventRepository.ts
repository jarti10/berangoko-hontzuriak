import { MOCK_MATCHES, MOCK_TRAININGS } from '../data/mockData';
import type { Match, TeamEvent, Training } from '../types';
import { getUpcomingEvents } from '../services/eventService';

export interface EventRepository {
  getUpcomingEvents(teamId: string): Promise<TeamEvent[]>;
  getTrainingById(id: string): Promise<Training | undefined>;
  getMatchById(id: string): Promise<Match | undefined>;
}

export const mockEventRepository: EventRepository = {
  async getUpcomingEvents(teamId) {
    return getUpcomingEvents(
      MOCK_TRAININGS.filter((training) => training.teamId === teamId),
      MOCK_MATCHES.filter((match) => match.teamId === teamId),
    );
  },

  async getTrainingById(id) {
    return MOCK_TRAININGS.find((training) => training.id === id);
  },

  async getMatchById(id) {
    return MOCK_MATCHES.find((match) => match.id === id);
  },
};
