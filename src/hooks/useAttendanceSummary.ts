import { MOCK_PLAYERS } from '../data/mockData';
import { getAttendanceSummary } from '../services';
import { useApp } from '../store/AppContext';
import type { AbsenceReason, AttendanceResponse, AttendanceStatus, EventKind } from '../types';

const TRAINING_STATUSES: AttendanceStatus[] = ['voy', 'voy', 'voy', 'no_voy', 'voy', 'duda', 'sin_responder', 'voy', 'voy', 'sin_responder', 'no_voy', 'voy'];
const MATCH_STATUSES: AttendanceStatus[] = ['disponible', 'disponible', 'duda', 'no_disponible', 'disponible', 'disponible', 'sin_responder', 'disponible', 'disponible', 'no_disponible', 'sin_responder', 'disponible'];
const REASONS: AbsenceReason[] = ['trabajo', 'lesion', 'viaje', 'personal'];

export function useAttendanceSummary(eventId: string, teamId: string, kind: EventKind) {
  const { state } = useApp();
  const statuses = kind === 'training' ? TRAINING_STATUSES : MATCH_STATUSES;
  const negativeStatus = kind === 'training' ? 'no_voy' : 'no_disponible';

  const responses: AttendanceResponse[] = MOCK_PLAYERS.map((player, index) => {
    const ownAttendance = state.attendances[eventId];
    const status = player.id === state.currentPlayerId
      ? ownAttendance?.status ?? 'sin_responder'
      : statuses[index] ?? 'sin_responder';
    return {
      eventId,
      teamId,
      userId: player.id,
      status,
      reason: status === negativeStatus ? ownAttendance?.reason ?? REASONS[index % REASONS.length] : undefined,
      comment: player.id === state.currentPlayerId ? ownAttendance?.comment : undefined,
    };
  });

  return {
    responses,
    summary: getAttendanceSummary(responses, kind),
  };
}
