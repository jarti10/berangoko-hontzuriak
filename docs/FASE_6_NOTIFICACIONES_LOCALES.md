# Fase 6 - Notificaciones locales Android

## Locales vs push remotas

Las notificaciones locales se programan desde la propia app instalada. No necesitan backend, Firebase ni conexion con servidor.

Las push remotas se envian desde un servidor a traves de Firebase Cloud Messaging u otro proveedor. Eso queda pendiente.

## Implementado

- Plugin `@capacitor/local-notifications` compatible con Capacitor 6.
- Servicio `src/services/localNotificationService.ts`.
- Bloque visual `Recordatorios` en Perfil.
- Permiso Android 13 `POST_NOTIFICATIONS`.
- Programacion local de:
  - aviso de prueba en 10 segundos;
  - recordatorio de entrenamiento en 30 segundos;
  - recordatorio de partido en 30 segundos.
- Consulta de pendientes.
- Cancelacion de recordatorios.
- Listener basico al tocar notificacion para navegar a Inicio, Vestuario o detalle mock.
- Fallback no-op en navegador web.

## Como probar en Android

1. Ejecutar:

```powershell
npm run build
npx cap sync android
```

2. Abrir Android Studio con:

```text
C:\Users\usuario\Documents\4. Proyectos IA\Hontzuriak\App\App\android
```

3. Ejecutar la app en movil o emulador.
4. Ir a `Perfil`.
5. En `Recordatorios`, pulsar `Activar notificaciones`.
6. Aceptar el permiso si Android lo pide.
7. Pulsar `Probar notificacion en 10 segundos`.
8. Esperar 10 segundos.
9. Tocar la notificacion y comprobar que abre la app.

## Permisos

Android 13+ requiere `android.permission.POST_NOTIFICATIONS`.

El permiso se solicita desde la app con:

```ts
LocalNotifications.requestPermissions()
```

En navegador web, el servicio devuelve `web` y no intenta programar nada.

## Limitaciones

- No hay Firebase.
- No hay push remota.
- No hay backend ni Supabase.
- Los recordatorios se programan manualmente desde Perfil.
- Los tiempos de entrenamiento/partido son de prueba: 30 segundos.
- No hay deep linking avanzado.
- El comportamiento exacto puede depender de ahorro de bateria y permisos del dispositivo.

## Futuro hacia Firebase/Push

1. Definir backend emisor de avisos.
2. Instalar/configurar Push Notifications.
3. Integrar Firebase Cloud Messaging.
4. Guardar tokens por usuario/equipo.
5. Permitir que entrenador/admin envie avisos reales.
6. Mantener locales como fallback o recordatorios personales.

## Comandos tras cambios

```powershell
npm run build
npm test
npx cap sync android
```

Despues, abrir Android Studio y ejecutar `Run`.
