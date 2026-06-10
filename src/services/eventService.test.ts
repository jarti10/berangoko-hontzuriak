import { describe, expect, it } from 'vitest';
import { getUpcomingEvents } from './eventService';
import type { Match, Training } from '../types';

describe('eventService', () => {
  it('orders upcoming trainings and matches by date', () => {
    const trainings: Training[] = [
      { id: 't-late', teamId: 'team-1', date: '2026-06-10T19:00:00', endDate: '2026-06-10T20:30:00', location: 'A', isPast: false },
      { id: 't-past', teamId: 'team-1', date: '2026-05-01T19:00:00', endDate: '2026-05-01T20:30:00', location: 'A', isPast: true },
    ];
    const matches: Match[] = [
      { id: 'm-first', teamId: 'team-1', date: '2026-06-03T18:00:00', opponent: 'Rival', isHome: true, competition: 'Liga', isPast: false },
    ];

    expect(getUpcomingEvents(trainings, matches).map((item) => item.event.id)).toEqual(['m-first', 't-late']);
  });
});
