# Fase 5 - APK Android local

## Estado inicial

El proyecto ya tenia Capacitor y carpeta `android`, por lo que no se reinicializo Capacitor.

Estado detectado:

- `capacitor.config.ts` existe.
- `android/` existe.
- Dependencias instaladas: `@capacitor/core`, `@capacitor/cli`, `@capacitor/android`.
- Vite genera `dist`.
- Capacitor usa `webDir: dist`.

## Decision tecnica

Se reparo la configuracion existente. No se reconstruyo la app React y no se recreo la carpeta Android.

## Configuracion Capacitor

Valores actuales:

- `appName`: `HontzApp`
- `appId`: `ai.artitech.hontzapp`
- `webDir`: `dist`

Tambien se alineo Android:

- `namespace`: `ai.artitech.hontzapp`
- `applicationId`: `ai.artitech.hontzapp`
- `MainActivity`: `android/app/src/main/java/ai/artitech/hontzapp/MainActivity.java`

## Comandos usados

Desde:

```powershell
cd "C:\Users\usuario\Documents\4. Proyectos IA\Hontzuriak\App\App"
```

Comandos ejecutados:

```powershell
npm run build
npm test
npx cap sync android
```

Intento de build Android:

```powershell
cd android
.\gradlew.bat assembleDebug
```

El primer intento fallo porque `JAVA_HOME` apuntaba a Java 8.

Se detecto Android Studio JBR en:

```text
C:\Program Files\Android\Android Studio\jbr
```

Tambien se detecto Android SDK en:

```text
C:\Users\usuario\AppData\Local\Android\Sdk
```

Se creo:

```text
android/local.properties
```

con:

```properties
sdk.dir=C:/Users/usuario/AppData/Local/Android/Sdk
```

El segundo intento usando la Java de Android Studio quedo sin salida durante varios minutos y se detuvo para no dejar procesos colgados. No se genero APK por CLI en esta sesion.

## Abrir en Android Studio

1. Abrir Android Studio.
2. Elegir `Open`.
3. Seleccionar esta carpeta:

```text
C:\Users\usuario\Documents\4. Proyectos IA\Hontzuriak\App\App\android
```

4. Esperar a que termine Gradle Sync.
5. Confirmar que Android Studio usa su JBR, no Java 8.
6. Elegir un dispositivo fisico o emulador.
7. Pulsar `Run`.

## Generar APK debug

Desde Android Studio:

1. Abrir el proyecto `android`.
2. Esperar Gradle Sync.
3. Menu `Build`.
4. `Build Bundle(s) / APK(s)`.
5. `Build APK(s)`.

O por CLI, si Java/SDK estan correctamente configurados:

```powershell
cd "C:\Users\usuario\Documents\4. Proyectos IA\Hontzuriak\App\App"
npm run build
npx cap sync android
npm run android:build
```

## Ubicacion esperada de la APK debug

Si el build debug se completa, la APK deberia quedar en:

```text
C:\Users\usuario\Documents\4. Proyectos IA\Hontzuriak\App\App\android\app\build\outputs\apk\debug\app-debug.apk
```

## Errores comunes

- `JAVA_HOME` apunta a Java 8: usar Android Studio JBR o instalar/configurar JDK compatible.
- Falta `android/local.properties`: debe apuntar a la carpeta Android SDK.
- Gradle Sync tarda mucho la primera vez: Android Studio descarga dependencias.
- Licencias Android SDK no aceptadas: aceptar desde Android Studio SDK Manager.
- No existe `dist`: ejecutar `npm run build` antes de `npx cap sync android`.

## Pendiente para APK release

- Iconos y splash definitivos.
- Versionado real (`versionCode`, `versionName`).
- Firma release con keystore.
- Configuracion de build release.
- Pruebas en dispositivo real.
- Politica de actualizacion si se distribuye fuera de Play Store.
