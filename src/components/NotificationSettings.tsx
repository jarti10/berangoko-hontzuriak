import { useEffect, useState } from 'react';
import { useUpcomingEvents } from '../hooks';
import {
  cancelAllLocalNotifications,
  checkNotificationPermission,
  getPendingLocalNotifications,
  requestNotificationPermission,
  scheduleMatchReminder,
  scheduleTestNotification,
  scheduleTrainingReminder,
  type LocalNotificationPermission,
} from '../services/localNotificationService';

interface PendingNotification {
  id: number;
  title: string;
}

const PERMISSION_LABEL: Record<LocalNotificationPermission, string> = {
  granted: 'Concedido',
  denied: 'Denegado',
  prompt: 'Pendiente',
  'prompt-with-rationale': 'Pendiente',
  web: 'Solo APK Android',
};

export function NotificationSettings() {
  const { nextTraining, nextMatch } = useUpcomingEvents();
  const [permission, setPermission] = useState<LocalNotificationPermission>('prompt');
  const [pending, setPending] = useState<PendingNotification[]>([]);
  const [message, setMessage] = useState('Listo para probar en Android.');

  async function refresh() {
    const [permissionStatus, pendingNotifications] = await Promise.all([
      checkNotificationPermission(),
      getPendingLocalNotifications(),
    ]);
    setPermission(permissionStatus);
    setPending(pendingNotifications.map((notification) => ({ id: notification.id, title: notification.title })));
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function activateNotifications() {
    const status = await requestNotificationPermission();
    setPermission(status);
    setMessage(status === 'granted' ? 'Notificaciones activadas.' : 'Permiso no concedido.');
  }

  async function runAction(action: () => Promise<void>, success: string) {
    try {
      await action();
      await refresh();
      setMessage(success);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'No se pudo programar el recordatorio.');
    }
  }

  return (
    <section className="rounded-lg border border-white/10 bg-[#111] p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-black text-white">Recordatorios</h2>
          <p className="mt-1 text-sm text-gray-500">Notificaciones locales para confirmar asistencia.</p>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black text-gray-300">
          {PERMISSION_LABEL[permission]}
        </span>
      </div>

      <div className="mt-4 space-y-2">
        <button onClick={activateNotifications} className={PRIMARY_BUTTON}>Activar notificaciones</button>
        <button onClick={() => runAction(() => scheduleTestNotification(10), 'Notificacion de prueba programada en 10 segundos.')} className={SECONDARY_BUTTON}>
          Probar notificacion en 10 segundos
        </button>
        <button
          disabled={!nextTraining}
          onClick={() => nextTraining && runAction(() => scheduleTrainingReminder(nextTraining, 30), 'Recordatorio de entrenamiento programado en 30 segundos.')}
          className={SECONDARY_BUTTON}
        >
          Programar recordatorio de entrenamiento
        </button>
        <button
          disabled={!nextMatch}
          onClick={() => nextMatch && runAction(() => scheduleMatchReminder(nextMatch, 30), 'Recordatorio de partido programado en 30 segundos.')}
          className={SECONDARY_BUTTON}
        >
          Programar recordatorio de partido
        </button>
        <button onClick={() => runAction(refresh, 'Notificaciones pendientes actualizadas.')} className={SECONDARY_BUTTON}>Ver notificaciones pendientes</button>
        <button onClick={() => runAction(cancelAllLocalNotifications, 'Recordatorios cancelados.')} className="w-full rounded-lg border border-red-500/30 px-4 py-3 text-sm font-black text-red-400 active:opacity-80">
          Cancelar recordatorios
        </button>
      </div>

      <p className="mt-3 text-xs text-gray-500">{message}</p>
      {pending.length > 0 && (
        <div className="mt-3 rounded-lg bg-black/25 p-3">
          <p className="text-xs font-black uppercase tracking-wide text-gray-500">Pendientes</p>
          <div className="mt-2 space-y-1">
            {pending.map((notification) => (
              <p key={notification.id} className="text-sm text-gray-300">
                #{notification.id} - {notification.title}
              </p>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

const PRIMARY_BUTTON = 'w-full rounded-lg bg-[var(--team-accent)] px-4 py-3 text-sm font-black text-black active:opacity-80';
const SECONDARY_BUTTON = 'w-full rounded-lg border border-white/10 bg-black/25 px-4 py-3 text-sm font-black text-white active:opacity-80 disabled:opacity-40';
