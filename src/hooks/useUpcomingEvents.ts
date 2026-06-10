import { MOCK_MATCHES, MOCK_TRAININGS } from '../data/mockData';
import { getNextMatch, getNextTraining, getUpcomingEvents } from '../services';

export function useUpcomingEvents() {
  const events = getUpcomingEvents(MOCK_TRAININGS, MOCK_MATCHES);
  return {
    events,
    nextTraining: getNextTraining(MOCK_TRAININGS),
    nextMatch: getNextMatch(MOCK_MATCHES),
  };
}
