import type { AttendanceStatus, EventKind } from '../types/app';
import { statusLabel } from '../lib/attendance';

interface Props {
  status: AttendanceStatus;
  kind?: EventKind;
  size?: 'sm' | 'md';
}

const COLOR: Record<AttendanceStatus, string> = {
  voy: 'bg-green-500/20 text-green-400',
  disponible: 'bg-green-500/20 text-green-400',
  no_voy: 'bg-red-500/20 text-red-400',
  no_disponible: 'bg-red-500/20 text-red-400',
  duda: 'bg-yellow-400/20 text-yellow-300',
  sin_responder: 'bg-gray-500/20 text-gray-400',
};

export function StatusBadge({ status, kind, size = 'md' }: Props) {
  return (
    <span className={`inline-flex items-center rounded-full font-bold ${COLOR[status]} ${size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'}`}>
      {statusLabel(status, kind)}
    </span>
  );
}
