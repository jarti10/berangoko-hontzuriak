import { useEffect, useState } from 'react';
import type { AbsenceReason, Attendance, AttendanceStatus, EventKind } from '../types/app';
import { ABSENCE_REASONS, isNegativeStatus, reasonLabel } from '../lib/attendance';
import { CheckIcon, XIcon } from './Icons';
import { StatusBadge } from './StatusBadge';

interface Props {
  eventId: string;
  kind: EventKind;
  current?: Attendance;
  onAnswer: (eventId: string, status: AttendanceStatus, reason?: AbsenceReason, comment?: string) => void;
}

export function AttendanceButtons({ eventId, kind, current, onAnswer }: Props) {
  const [selectedReason, setSelectedReason] = useState<AbsenceReason>('trabajo');
  const [comment, setComment] = useState('');
  const [showReasonForm, setShowReasonForm] = useState(isNegativeStatus(current?.status ?? 'sin_responder'));

  useEffect(() => {
    setShowReasonForm(isNegativeStatus(current?.status ?? 'sin_responder'));
    setSelectedReason(current?.reason ?? 'trabajo');
    setComment(current?.comment ?? '');
  }, [current?.status, current?.reason, current?.comment]);

  const positiveStatus = kind === 'match' ? 'disponible' : 'voy';
  const negativeStatus = kind === 'match' ? 'no_disponible' : 'no_voy';
  const positiveLabel = kind === 'match' ? 'Disponible' : 'Voy';
  const negativeLabel = kind === 'match' ? 'No disponible' : 'No voy';

  function answerPositive() {
    setShowReasonForm(false);
    onAnswer(eventId, positiveStatus);
  }

  function answerNegative() {
    setShowReasonForm(true);
    onAnswer(eventId, negativeStatus, selectedReason, selectedReason === 'otro' ? comment.trim() : undefined);
  }

  function answerDoubt() {
    setShowReasonForm(false);
    onAnswer(eventId, 'duda');
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#111] p-3">
        <span className="text-sm font-semibold text-gray-300">Mi respuesta</span>
        <StatusBadge status={current?.status ?? 'sin_responder'} kind={kind} />
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={answerPositive}
          className="flex min-h-12 items-center justify-center gap-1 rounded-lg bg-green-500 px-2 py-3 text-sm font-black text-black active:opacity-80"
        >
          <CheckIcon className="h-4 w-4" />
          {positiveLabel}
        </button>
        <button
          onClick={answerNegative}
          className="flex min-h-12 items-center justify-center gap-1 rounded-lg bg-red-500 px-2 py-3 text-sm font-black text-white active:opacity-80"
        >
          <XIcon className="h-4 w-4" />
          {negativeLabel}
        </button>
        <button
          onClick={answerDoubt}
          className="min-h-12 rounded-lg bg-yellow-300 px-2 py-3 text-sm font-black text-black active:opacity-80"
        >
          Duda
        </button>
      </div>

      {showReasonForm && (
        <div className="rounded-lg border border-red-500/25 bg-red-500/10 p-3">
          <p className="text-sm font-semibold text-white">Motivo de ausencia</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {ABSENCE_REASONS.map((reason) => (
              <button
                key={reason.value}
                onClick={() => {
                  setSelectedReason(reason.value);
                  onAnswer(eventId, negativeStatus, reason.value, reason.value === 'otro' ? comment.trim() : undefined);
                }}
                className={`rounded-lg border px-3 py-2 text-sm font-semibold ${
                  selectedReason === reason.value
                    ? 'border-red-400 bg-red-500/30 text-white'
                    : 'border-white/10 bg-[#111] text-gray-300'
                }`}
              >
                {reason.label}
              </button>
            ))}
          </div>
          {selectedReason === 'otro' && (
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              onBlur={() => onAnswer(eventId, negativeStatus, selectedReason, comment.trim() || undefined)}
              rows={3}
              className="mt-3 w-full resize-none rounded-lg border border-white/10 bg-[#111] px-3 py-2 text-sm text-white placeholder:text-gray-600 focus:border-red-400 focus:outline-none"
              placeholder="Escribe el motivo..."
            />
          )}
          <p className="mt-2 text-xs text-red-200/80">
            Guardado como: {reasonLabel(selectedReason)}
          </p>
        </div>
      )}
    </div>
  );
}
