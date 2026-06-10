import type { AbsenceReason, AttendanceStatus, EventKind } from '../types/app';

export const ABSENCE_REASONS: { value: AbsenceReason; label: string }[] = [
  { value: 'lesion', label: 'Lesion' },
  { value: 'trabajo', label: 'Trabajo' },
  { value: 'estudios', label: 'Estudios' },
  { value: 'viaje', label: 'Viaje' },
  { value: 'enfermedad', label: 'Enfermedad' },
  { value: 'personal', label: 'Personal' },
  { value: 'otro', label: 'Otro' },
];

export function statusLabel(status: AttendanceStatus, kind?: EventKind) {
  if (status === 'voy') return 'Voy';
  if (status === 'no_voy') return 'No voy';
  if (status === 'disponible') return 'Disponible';
  if (status === 'no_disponible') return 'No disponible';
  if (status === 'duda') return 'Duda';
  return kind === 'match' ? 'Sin responder' : 'Sin responder';
}

export function reasonLabel(reason?: AbsenceReason) {
  return ABSENCE_REASONS.find((item) => item.value === reason)?.label;
}

export function isNegativeStatus(status: AttendanceStatus) {
  return status === 'no_voy' || status === 'no_disponible';
}

export function defaultStatus(kind: EventKind): AttendanceStatus {
  return kind === 'match' ? 'sin_responder' : 'sin_responder';
}
