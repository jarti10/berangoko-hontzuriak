# Fase 4 - Data Provider y repositorios intercambiables

## Objetivo

La app deja preparado un punto central para elegir de donde vienen los datos sin reescribir pantallas. Hoy solo funciona `mock`, pero la forma ya permite introducir una API propia en VPS o Supabase como adaptadores futuros.

## Piezas creadas

- `src/repositories/types.ts`: contrato `AppRepositories`.
- `src/repositories/mock/index.ts`: implementacion agrupada `mockRepositories`.
- `src/repositories/api/index.ts`: placeholder `createApiRepositories`.
- `src/repositories/supabase/index.ts`: placeholder `createSupabaseRepositories`.
- `src/config/dataSource.ts`: selector `VITE_DATA_SOURCE`.
- `src/providers/RepositoryProvider.tsx`: provider React y hook `useRepositories`.

## Modo de datos

La variable futura es:

```env
VITE_DATA_SOURCE=mock
```

Valores previstos:

- `mock`: funcional ahora.
- `api`: reservado para backend propio en VPS.
- `supabase`: reservado para Supabase.

Si se activa `api` o `supabase` ahora, la app falla con un error claro indicando que no esta implementado.

## Como funciona ahora

`App.tsx` monta:

```tsx
<RepositoryProvider>
  <AppProvider>
    <AppRoutes />
  </AppProvider>
</RepositoryProvider>
```

`AppContext` usa `useRepositories()` para hidratar usuario, equipo, tema, asistencia y posts. Tambien persiste acciones locales como respuesta de asistencia, edicion de perfil y creacion de posts a traves de repositorios mock.

## Conexion futura con API propia en VPS

1. Implementar `createApiRepositories`.
2. Usar `VITE_API_BASE_URL`.
3. Crear adaptadores con `fetch` para users, teams, events, attendance y wall.
4. Mantener los mismos tipos de dominio.
5. Cambiar `VITE_DATA_SOURCE=api`.

## Conexion futura con Supabase

1. Implementar `createSupabaseRepositories`.
2. Configurar `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
3. Mapear tablas/queries a las interfaces de repositorio.
4. Activar Auth y RLS en una fase posterior.
5. Cambiar `VITE_DATA_SOURCE=supabase`.

## Sigue siendo mock

- Auth.
- Usuarios y permisos.
- Equipo y miembros.
- Eventos.
- Asistencia.
- Vestuario.
- Storage y fotos.

## Deuda pendiente

- Algunas pantallas aun importan mocks para listas o detalles. El siguiente paso es mover esas lecturas a hooks/actions basados en repositorios.
- `AppContext` conserva `localStorage` como persistencia local auxiliar.
- No existe inyeccion por entorno en tests de componentes.
- No hay adaptadores reales de API/Supabase.
