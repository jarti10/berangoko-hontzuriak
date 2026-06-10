import type { Role } from '../types';

export function canCreateImportantPost(role: Role) {
  return role === 'coach';
}

export function canPinPost(role: Role) {
  return role === 'coach';
}

export function canSeeAttendanceSummary(role: Role) {
  return role === 'coach';
}
