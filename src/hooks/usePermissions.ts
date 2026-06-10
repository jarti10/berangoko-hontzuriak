import { canCreateImportantPost, canPinPost, canSeeAttendanceSummary } from '../services';
import { useApp } from '../store/AppContext';

export function usePermissions() {
  const { state } = useApp();
  return {
    canCreateImportantPost: canCreateImportantPost(state.role),
    canPinPost: canPinPost(state.role),
    canSeeAttendanceSummary: canSeeAttendanceSummary(state.role),
  };
}
