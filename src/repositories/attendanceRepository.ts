import type { AttendanceResponse, AttendanceSummary } from '../types';
import { getAttendanceSummary } from '../services/attendanceService';

export interface AttendanceRepository {
  getMyAttendanceResponses(userId: string, teamId: string): Promise<Record<string, AttendanceResponse>>;
  saveAttendanceResponse(response: AttendanceResponse): Promise<AttendanceResponse>;
  getEventAttendanceSummary(eventId: string): Promise<AttendanceSummary>;
}

const responses: Record<string, AttendanceResponse> = {};

export const mockAttendanceRepository: AttendanceRepository = {
  async getMyAttendanceResponses(userId, teamId) {
    return Object.fromEntries(
      Object.entries(responses).filter(([, response]) => response.userId === userId && response.teamId === teamId),
    );
  },

  async saveAttendanceResponse(response) {
    responses[response.eventId] = response;
    return response;
  },

  async getEventAttendanceSummary(eventId) {
    return getAttendanceSummary(Object.values(responses).filter((response) => response.eventId === eventId));
  },
};
