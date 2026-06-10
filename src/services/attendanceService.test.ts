import { describe, expect, it } from 'vitest';
import { attendanceRequiresReason, getAttendanceSummary } from './attendanceService';
import type { AttendanceResponse } from '../types';

const baseResponse = {
  eventId: 'event-1',
  teamId: 'team-1',
};

describe('attendanceService', () => {
  it('calculates training attendance summary', () => {
    const responses: AttendanceResponse[] = [
      { ...baseResponse, userId: 'p1', status: 'voy' },
      { ...baseResponse, userId: 'p2', status: 'no_voy', reason: 'trabajo' },
      { ...baseResponse, userId: 'p3', status: 'duda' },
      { ...baseResponse, userId: 'p4', status: 'sin_responder' },
    ];

    expect(getAttendanceSummary(responses, 'training')).toMatchObject({
      positive: 1,
      negative: 1,
      doubts: 1,
      pending: 1,
    });
  });

  it('requires reason only for negative responses', () => {
    expect(attendanceRequiresReason('no_voy')).toBe(true);
    expect(attendanceRequiresReason('no_disponible')).toBe(true);
    expect(attendanceRequiresReason('voy')).toBe(false);
    expect(attendanceRequiresReason('duda')).toBe(false);
  });
});
