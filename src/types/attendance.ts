export type TrainingAttendanceStatus = 'voy' | 'no_voy' | 'duda' | 'sin_responder';
export type MatchAvailabilityStatus = 'disponible' | 'no_disponible' | 'duda' | 'sin_responder';
export type AttendanceStatus = TrainingAttendanceStatus | MatchAvailabilityStatus;

export type AbsenceReason =
  | 'lesion'
  | 'trabajo'
  | 'estudios'
  | 'viaje'
  | 'enfermedad'
  | 'personal'
  | 'otro';

export type DeclineReason = AbsenceReason;

export interface Attendance {
  status: AttendanceStatus;
  reason?: AbsenceReason;
  comment?: string;
}

export interface AttendanceResponse extends Attendance {
  eventId: string;
  userId: string;
  teamId: string;
}

export interface AttendanceSummary {
  positive: number;
  negative: number;
  doubts: number;
  pending: number;
  reasons: AttendanceResponse[];
}
