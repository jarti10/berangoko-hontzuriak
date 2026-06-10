import type { AttendanceResponse, AttendanceStatus, AttendanceSummary, EventKind } from '../types';

export function attendanceRequiresReason(status: AttendanceStatus) {
  return status === 'no_voy' || status === 'no_disponible';
}

export function isPositiveAttendance(status: AttendanceStatus, kind?: EventKind) {
  if (kind === 'training') return status === 'voy';
  if (kind === 'match') return status === 'disponible';
  return status === 'voy' || status === 'disponible';
}

export function isNegativeAttendance(status: AttendanceStatus, kind?: EventKind) {
  if (kind === 'training') return status === 'no_voy';
  if (kind === 'match') return status === 'no_disponible';
  return status === 'no_voy' || status === 'no_disponible';
}

export function getAttendanceSummary(responses: AttendanceResponse[], kind?: EventKind): AttendanceSummary {
  return responses.reduce<AttendanceSummary>(
    (summary, response) => {
      if (isPositiveAttendance(response.status, kind)) summary.positive += 1;
      if (isNegativeAttendance(response.status, kind)) summary.negative += 1;
      if (response.status === 'duda') summary.doubts += 1;
      if (response.status === 'sin_responder') summary.pending += 1;
      if (response.reason) summary.reasons.push(response);
      return summary;
    },
    { positive: 0, negative: 0, doubts: 0, pending: 0, reasons: [] },
  );
}
