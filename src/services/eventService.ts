import type { Match, TeamEvent, Training } from '../types';

export function getUpcomingEvents(trainings: Training[], matches: Match[]): TeamEvent[] {
  return [
    ...trainings.filter((training) => !training.isPast).map((training) => ({ kind: 'training' as const, event: training, date: new Date(training.date) })),
    ...matches.filter((match) => !match.isPast).map((match) => ({ kind: 'match' as const, event: match, date: new Date(match.date) })),
  ].sort((a, b) => a.date.getTime() - b.date.getTime());
}

export function getNextTraining(trainings: Training[]) {
  return getUpcomingEvents(trainings, []).find((item) => item.kind === 'training')?.event as Training | undefined;
}

export function getNextMatch(matches: Match[]) {
  return getUpcomingEvents([], matches).find((item) => item.kind === 'match')?.event as Match | undefined;
}

export function filterEventsByKind(events: TeamEvent[], kind: 'all' | 'training' | 'match') {
  return kind === 'all' ? events : events.filter((event) => event.kind === kind);
}
