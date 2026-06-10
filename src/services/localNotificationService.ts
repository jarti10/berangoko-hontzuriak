import { Capacitor, type PermissionState, type PluginListenerHandle } from '@capacitor/core';
import {
  LocalNotifications,
  type ActionPerformed,
  type LocalNotificationSchema,
  type PendingLocalNotificationSchema,
  type PermissionStatus,
} from '@capacitor/local-notifications';
import type { Match, Training } from '../types';

export type LocalNotificationPermission = PermissionState | 'web';

interface NotificationExtra {
  kind: 'test' | 'training' | 'match' | 'wall';
  eventId?: string;
  targetPath: string;
}

const CHANNEL_ID = 'hontzapp-reminders';

function isNative() {
  return Capacitor.isNativePlatform();
}

function secondsFromNow(seconds: number) {
  return new Date(Date.now() + seconds * 1000);
}

function permissionFromStatus(status: PermissionStatus): PermissionState {
  return status.display;
}

async function ensureReminderChannel() {
  if (!isNative() || Capacitor.getPlatform() !== 'android') return;
  await LocalNotifications.createChannel({
    id: CHANNEL_ID,
    name: 'Recordatorios HontzApp',
    description: 'Recordatorios locales para confirmar asistencia.',
    importance: 4,
    visibility: 1,
    vibration: true,
  });
}

async function scheduleNotification(notification: LocalNotificationSchema) {
  if (!isNative()) return;
  await ensureReminderChannel();
  await LocalNotifications.schedule({ notifications: [notification] });
}

export async function checkNotificationPermission(): Promise<LocalNotificationPermission> {
  if (!isNative()) return 'web';
  return permissionFromStatus(await LocalNotifications.checkPermissions());
}

export async function requestNotificationPermission(): Promise<LocalNotificationPermission> {
  if (!isNative()) return 'web';
  return permissionFromStatus(await LocalNotifications.requestPermissions());
}

export async function scheduleTestNotification(delaySeconds = 10) {
  await scheduleNotification({
    id: 1001,
    title: 'Nuevo aviso del equipo 📌',
    body: 'Revisa el Vestuario.',
    schedule: { at: secondsFromNow(delaySeconds) },
    channelId: CHANNEL_ID,
    autoCancel: true,
    extra: {
      kind: 'wall',
      targetPath: '/locker-room',
    } satisfies NotificationExtra,
  });
}

export async function scheduleTrainingReminder(training: Training, delaySeconds = 30) {
  await scheduleNotification({
    id: 2000 + Number(training.id.replace(/\D/g, '') || 1),
    title: 'Hoy hay entrenamiento 🏀',
    body: 'Confirma si vienes o no.',
    schedule: { at: secondsFromNow(delaySeconds) },
    channelId: CHANNEL_ID,
    autoCancel: true,
    extra: {
      kind: 'training',
      eventId: training.id,
      targetPath: `/training/${training.id}`,
    } satisfies NotificationExtra,
  });
}

export async function scheduleMatchReminder(match: Match, delaySeconds = 30) {
  await scheduleNotification({
    id: 3000 + Number(match.id.replace(/\D/g, '') || 1),
    title: 'Partido del finde 🏆',
    body: 'Confirma tu disponibilidad.',
    schedule: { at: secondsFromNow(delaySeconds) },
    channelId: CHANNEL_ID,
    autoCancel: true,
    extra: {
      kind: 'match',
      eventId: match.id,
      targetPath: `/match/${match.id}`,
    } satisfies NotificationExtra,
  });
}

export async function cancelAllLocalNotifications() {
  if (!isNative()) return;
  const pending = await LocalNotifications.getPending();
  if (pending.notifications.length === 0) return;
  await LocalNotifications.cancel({
    notifications: pending.notifications.map((notification) => ({ id: notification.id })),
  });
}

export async function getPendingLocalNotifications(): Promise<PendingLocalNotificationSchema[]> {
  if (!isNative()) return [];
  const pending = await LocalNotifications.getPending();
  return pending.notifications;
}

export async function registerLocalNotificationClickHandler(onTargetPath: (path: string) => void): Promise<PluginListenerHandle | null> {
  if (!isNative()) return null;
  return LocalNotifications.addListener('localNotificationActionPerformed', (action: ActionPerformed) => {
    const extra = action.notification.extra as Partial<NotificationExtra> | undefined;
    onTargetPath(extra?.targetPath ?? '/');
  });
}
