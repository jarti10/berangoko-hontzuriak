# Fase 3 - Arquitectura local desacoplada

## Estado

HontzApp sigue funcionando como PWA local con React, TypeScript, Vite y Tailwind. No se ha conectado Supabase, una API propia, storage, auth real, Nginx ni despliegue.

## Capas creadas

- `src/types/`: tipos de dominio separados por usuario, equipo, eventos, asistencia, vestuario y estado.
- `src/repositories/`: interfaces de repositorio y adaptadores mock. Son el punto futuro para cambiar mocks por Supabase o una API propia.
- `src/services/`: logica pura de aplicacion, sin UI ni backend real.
- `src/hooks/`: hooks pequenos que leen `AppContext` y servicios para limpiar pantallas.

## Por que no queda acoplada a Supabase

La UI no llama a Supabase. `src/lib/supabase.ts` sigue siendo un placeholder. La frontera futura esta en los repositorios: se puede mantener la interfaz y sustituir `mockEventRepository`, `mockAttendanceRepository` o `mockWallRepository` por adaptadores de Supabase.

## Como conectar Supabase despues

1. Crear cliente real en `src/lib/supabase.ts`.
2. Crear adaptadores `supabase*Repository` que implementen las interfaces actuales.
3. Mapear tablas a tipos de dominio.
4. Activar Auth y RLS en una fase especifica.
5. Cambiar la inyeccion de repositorios sin modificar pantallas.

## Como conectar API propia en VPS despues

1. Definir `VITE_API_BASE_URL`.
2. Crear adaptadores `api*Repository` con `fetch`.
3. Mantener las mismas interfaces de repositorio.
4. Dejar Auth/token handling fuera de componentes visuales.
5. Servir la PWA con Nginx y apuntar a la API propia.

## Sigue mock

- Usuarios y roles.
- Equipo y miembros.
- Eventos.
- Asistencia.
- Publicaciones del Vestuario.
- Permisos.
- Persistencia local en `AppContext/localStorage`.

## Decisiones

- Se conserva `src/types/app.ts` como fachada de compatibilidad.
- Los repositorios mock existen como contrato futuro, aunque la UI todavia usa `AppContext` en varias acciones.
- Los servicios puros ya tienen tests.
- No se toca Capacitor ni la configuracion PWA.

## Riesgos y deuda tecnica

- `AppContext` sigue siendo fuente principal de estado local; en Fase 4 conviene introducir un proveedor de repositorios o actions async.
- Algunas pantallas aun importan mocks para renderizar listas. Es aceptable en local, pero deberia sustituirse por hooks/repositorios al conectar persistencia real.
- No hay tests de componentes visuales.
- No hay estrategia real de auth, permisos de servidor ni migraciones de base de datos.
