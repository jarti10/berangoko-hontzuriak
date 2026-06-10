# Documento base actualizado — App Berangoko Hontzuriak

## 1. Contexto general

Berangoko Hontzuriak es un equipo/club de baloncesto de Bizkaia. La app debe ser una herramienta interna para gestionar entrenamientos, partidos, asistencia, disponibilidad y comunicación del equipo.

La web conmemorativa del título es un proyecto separado.  
La app no debe ser una web promocional, sino una herramienta práctica para el día a día del club.

---

# 2. Visión de producto

La app debe resolver dos grandes necesidades:

## 1. Gestión deportiva semanal

Que cada jugador pueda:

- ver entrenamientos;
- ver partidos;
- recibir avisos;
- confirmar si va o no va;
- indicar motivo si no va;
- consultar el estado de la semana.

## 2. Espacio digital de equipo

Que cada equipo tenga un espacio propio donde:

- comunicarse;
- dejar notas;
- compartir avisos;
- mantener una identidad visual configurable;
- personalizar perfil de equipo;
- personalizar perfil de jugador.

La app debe poder sentirse como “la app de cada equipo”, no como una herramienta genérica cerrada.

---

# 3. Principio clave: personalización

La app debe estar pensada desde el inicio para ser configurable.

Cada equipo debe poder tener su propia identidad:

- colores principales;
- logo o imagen del equipo;
- foto de portada;
- nombre visible;
- lema o descripción;
- estilo visual.

Cada jugador debe poder personalizar su perfil:

- foto de perfil;
- nombre visible;
- dorsal si se quiere;
- posición si se quiere;
- frase personal opcional;
- datos deportivos opcionales.

Esto permite que la app sirva para Berangoko Hontzuriak, pero también para otros equipos del club o incluso otros clubes en el futuro.

---

# 4. Objetivo principal del MVP

Crear una app sencilla, móvil y práctica que permita:

- login de usuario;
- perfil personal configurable;
- equipo configurable;
- entrenamientos;
- partidos;
- confirmación de asistencia;
- motivos de ausencia;
- muro de equipo;
- notas y comunicados;
- vista de entrenador;
- configuración visual básica por equipo.

---

# 5. Separación web/app

## Web conmemorativa

- Pública.
- Estática.
- Sin login.
- Celebración del título.
- Dominio previsto: `infernutik-hontzuriak.artitech.ai`.

## App

- Privada.
- Con login.
- Funcional.
- Configurable.
- Multi-equipo.
- Con muro interno.
- Pensada para PWA y futura APK.

---

# 6. Roles

## Jugador

Puede:

- iniciar sesión;
- editar su perfil;
- subir o cambiar su foto de perfil;
- ver su equipo;
- ver entrenamientos;
- ver partidos;
- confirmar asistencia;
- justificar ausencias;
- publicar o comentar en el muro si el equipo lo permite;
- leer notas y comunicados;
- recibir notificaciones.

## Entrenador

Puede:

- hacer todo lo anterior;
- crear entrenamientos;
- crear o editar partidos;
- ver disponibilidad del equipo;
- ver motivos de ausencia;
- publicar avisos importantes;
- fijar notas en el muro;
- configurar datos básicos del equipo si tiene permiso.

## Administrador de equipo

Puede:

- editar perfil del equipo;
- subir logo;
- subir foto de portada;
- configurar colores;
- gestionar miembros;
- definir permisos del muro;
- asignar entrenadores.

## Administrador de club

Fase posterior:

- crear equipos;
- gestionar varios equipos;
- asignar responsables;
- configurar identidad general del club;
- supervisar uso.

---

# 7. Personalización visual

## Configuración por equipo

Cada equipo debe tener configuración propia.

Campos sugeridos:

```text
team_name
short_name
primary_color
secondary_color
accent_color
background_color
logo_url
cover_image_url
theme_mode
team_slogan
```

## Colores configurables

La app debe permitir elegir al menos:

- color principal;
- color secundario;
- color de acento.

Ejemplo para Berangoko Hontzuriak:

```text
primary_color: #080808
secondary_color: #F4F1EA
accent_color: #FF4D00
gold_color: #D8A83F
```

Pero otro equipo podría elegir azul, verde, amarillo, etc.

## Temas predefinidos

Además de colores libres, se pueden ofrecer temas:

- Hontzuriak oscuro;
- clásico claro;
- rojo/negro;
- azul/blanco;
- verde/blanco;
- minimal.

## Recomendación técnica

Guardar los colores en base de datos y aplicarlos en el frontend mediante CSS variables.

Ejemplo:

```css
:root {
  --team-primary: #080808;
  --team-secondary: #F4F1EA;
  --team-accent: #FF4D00;
}
```

Así cada equipo puede tener la misma app con apariencia propia.

---

# 8. Perfil de jugador

Cada jugador debe tener un perfil editable.

## Campos iniciales

```text
id
name
display_name
email
profile_photo_url
team_id
role
number
position
bio
created_at
updated_at
```

## Campos visibles

En el MVP, mostrar:

- foto;
- nombre;
- dorsal opcional;
- posición opcional;
- estado de asistencia reciente;
- equipo;
- rol.

## Foto de perfil

El usuario debe poder:

- subir una imagen;
- cambiarla;
- eliminarla;
- usar avatar por defecto si no sube nada.

## Consideraciones

- Redimensionar imágenes.
- Validar peso máximo.
- Usar almacenamiento tipo Supabase Storage.
- Evitar fotos demasiado pesadas.
- Mantener privacidad: las fotos sólo deben ser visibles para miembros del equipo o club.

---

# 9. Perfil de equipo

Cada equipo debe tener su propia página o pantalla.

## Campos sugeridos

```text
id
club_id
name
category
season
description
slogan
logo_url
cover_image_url
primary_color
secondary_color
accent_color
created_at
updated_at
```

## Pantalla de equipo

Debe mostrar:

- logo;
- foto de portada;
- nombre;
- categoría;
- temporada;
- descripción;
- miembros;
- próximo entrenamiento;
- próximo partido;
- acceso al muro;
- estadísticas básicas.

## Configuración del equipo

El entrenador o admin puede cambiar:

- nombre visible;
- foto de portada;
- logo;
- colores;
- descripción;
- lema;
- permisos del muro.

---

# 10. Muro del equipo

La app debe incluir un muro o tablón interno para comunicación del equipo.

## Objetivo

Que el equipo tenga un espacio común donde publicar:

- avisos;
- notas;
- recordatorios;
- mensajes motivacionales;
- instrucciones;
- cambios de horario;
- convocatorias;
- enlaces;
- fotos o documentos en fases posteriores.

## Nombre posible

- Muro
- Tablón
- Vestuario
- Avisos
- Equipo

Para mantener carácter de equipo, una buena opción es:

```text
Vestuario
```

O una opción más clara:

```text
Muro del equipo
```

## Tipos de publicación

### Nota normal

Publicación estándar.

Ejemplo:

```text
Hoy intentad estar 10 minutos antes. Empezamos con tiro.
```

### Aviso importante

Publicación destacada.

Ejemplo:

```text
Cambio de hora: entrenamos a las 21:00.
```

### Nota fijada

Publicación que queda arriba.

Ejemplo:

```text
Normas de asistencia temporada 2026–27.
```

### Convocatoria

Fase posterior.

Ejemplo:

```text
Convocados para el domingo.
```

## Funciones del muro MVP

Imprescindible:

- ver publicaciones del equipo;
- crear publicación;
- marcar publicación como importante;
- fijar publicación arriba;
- eliminar publicación propia o si eres entrenador/admin;
- mostrar autor y fecha.

Deseable:

- comentarios;
- reacciones;
- adjuntar imagen;
- confirmar lectura.

Fase 2:

- menciones;
- archivos;
- encuestas;
- lectura obligatoria;
- notificaciones por publicación importante.

---

# 11. Permisos del muro

Configurable por equipo.

## Opciones

### Modo abierto

Todos los jugadores pueden publicar.

### Modo controlado

Jugadores pueden comentar, pero sólo entrenadores/admins pueden publicar.

### Modo sólo avisos

Sólo entrenadores/admins publican. Jugadores sólo leen.

## Recomendación MVP

Empezar con modo controlado configurable:

- entrenadores/admins pueden publicar avisos importantes;
- jugadores pueden publicar notas normales si el equipo lo permite;
- entrenadores/admins pueden fijar y eliminar.

---

# 12. Notas de equipo

Además del muro, puede existir una zona de notas permanentes.

## Diferencia entre muro y notas

### Muro

Flujo temporal de publicaciones.

### Notas

Información estable.

Ejemplos:

- horarios habituales;
- normas del equipo;
- ubicación del pabellón;
- lista de material;
- pautas de asistencia;
- enlaces útiles;
- instrucciones de partido.

## MVP

Se puede integrar inicialmente como publicaciones fijadas en el muro.  
Más adelante crear sección específica “Notas”.

---

# 13. Entrenamientos

## Flujo jugador

1. Recibe notificación por la mañana.
2. Entra en la app.
3. Ve entrenamiento del día.
4. Responde:
   - Voy
   - No voy
   - Duda
5. Si responde “No voy”, indica motivo.

## Datos entrenamiento

```text
id
team_id
date
start_time
end_time
location
notes
created_by
created_at
updated_at
```

## Respuestas

```text
voy
no_voy
duda
sin_responder
```

---

# 14. Partidos

## Flujo jugador

1. El jueves por la mañana recibe aviso del partido del fin de semana.
2. Entra en la app.
3. Ve rival, fecha, hora y lugar.
4. Responde:
   - Disponible
   - No disponible
   - Duda
5. Si responde “No disponible”, indica motivo.

## Datos partido

```text
id
team_id
date
start_time
home_team
away_team
location
competition
external_url
status
home_score
away_score
created_at
updated_at
```

## Bizkaia Basket

Los partidos aparecen en:

```text
https://bizkaiabasket.com/es/pagina-de-grupo/?id=2486
```

Para MVP se recomienda carga manual, dejando arquitectura preparada para importación futura.

---

# 15. Asistencia y motivos

## Estados entrenamiento

```text
voy
no_voy
duda
sin_responder
```

## Estados partido

```text
disponible
no_disponible
duda
sin_responder
```

## Motivos

```text
lesion
trabajo
estudios
viaje
enfermedad
personal
otro
```

Si se elige “otro”, permitir comentario libre.

---

# 16. Notificaciones

## Entrenamientos

- Día del entrenamiento.
- Hora sugerida: 09:00.

Texto:

```text
Hoy hay entrenamiento 🏀
Confirma si vienes o no.
```

## Partidos

- Jueves por la mañana.
- Hora sugerida: 09:00.

Texto:

```text
Partido del finde 🏆
Confirma tu disponibilidad.
```

## Muro

Notificaciones para:

- aviso importante;
- nota fijada nueva;
- cambio de horario;
- convocatoria.

Ejemplo:

```text
Nuevo aviso del equipo 📌
Cambio de hora del entrenamiento.
```

---

# 17. Pantallas principales

## 1. Login

- email;
- contraseña;
- recordar sesión;
- recuperación de contraseña.

## 2. Home

Vista rápida:

- próximo entrenamiento;
- próximo partido;
- pendientes de responder;
- último aviso importante;
- acceso rápido al muro.

## 3. Calendario

- entrenamientos;
- partidos;
- filtros por tipo;
- estados de respuesta.

## 4. Detalle de evento

- datos del entrenamiento/partido;
- botones de asistencia;
- motivo si no va;
- resumen del equipo si entrenador.

## 5. Muro / Vestuario

- publicaciones;
- avisos importantes;
- notas fijadas;
- crear publicación;
- comentarios en fase posterior.

## 6. Equipo

- perfil del equipo;
- foto de portada;
- logo;
- miembros;
- colores configurados;
- estadísticas básicas.

## 7. Perfil jugador

- foto de perfil;
- nombre visible;
- dorsal;
- posición;
- equipo;
- preferencias.

## 8. Ajustes

- notificaciones;
- tema;
- privacidad;
- cerrar sesión.

## 9. Panel entrenador/admin

- crear entrenamiento;
- crear partido;
- ver asistencia;
- publicar aviso;
- configurar equipo;
- gestionar miembros.

---

# 18. Navegación recomendada

Usar bottom navigation.

```text
Inicio
Calendario
Vestuario
Equipo
Perfil
```

Para entrenador/admin, añadir accesos de gestión dentro de cada pantalla o un botón flotante.

---

# 19. Modelo de datos actualizado

## users

```text
id
email
name
display_name
profile_photo_url
global_role
created_at
updated_at
```

## clubs

```text
id
name
logo_url
created_at
updated_at
```

## teams

```text
id
club_id
name
short_name
category
season
description
slogan
logo_url
cover_image_url
primary_color
secondary_color
accent_color
theme_mode
created_at
updated_at
```

## team_members

```text
id
team_id
user_id
role_in_team
number
position
active
joined_at
```

## trainings

```text
id
team_id
date
start_time
end_time
location
notes
created_by
created_at
updated_at
```

## matches

```text
id
team_id
date
start_time
home_team
away_team
location
competition
external_url
status
home_score
away_score
created_by
created_at
updated_at
```

## attendance_responses

```text
id
user_id
team_id
event_type
event_id
status
absence_reason
absence_comment
created_at
updated_at
```

## wall_posts

```text
id
team_id
author_id
title
body
type
is_pinned
is_important
created_at
updated_at
deleted_at
```

## wall_comments

```text
id
post_id
author_id
body
created_at
updated_at
deleted_at
```

## notifications

```text
id
team_id
user_id
type
title
body
event_type
event_id
post_id
scheduled_for
sent_at
status
created_at
```

## media_files

```text
id
owner_id
team_id
file_url
file_type
purpose
created_at
```

---

# 20. Tecnología recomendada

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS

## App

- PWA primero;
- Capacitor para APK en fase posterior.

## Backend recomendado

### Supabase

Muy recomendable para este caso:

- autenticación;
- PostgreSQL;
- Row Level Security;
- Storage para fotos de perfil, logos y portadas;
- API automática;
- Edge Functions para notificaciones o tareas programadas.

## Notificaciones

Opciones:

- Supabase + Web Push;
- Firebase Cloud Messaging si se empaqueta como APK;
- Capacitor Push Notifications en fase APK.

## Recomendación

Fase 1:

- Supabase Auth.
- Supabase Database.
- Supabase Storage.
- PWA.

Fase 2:

- notificaciones push.
- Capacitor/APK.

---

# 21. Seguridad y privacidad

La app manejará datos personales:

- nombres;
- fotos;
- disponibilidad;
- motivos de ausencia;
- mensajes internos.

Debe protegerse con:

- login obligatorio;
- Row Level Security;
- permisos por equipo;
- sólo miembros ven datos del equipo;
- sólo entrenadores/admins gestionan eventos;
- fotos visibles sólo dentro del equipo/club;
- control de borrado de publicaciones.

---

# 22. MVP actualizado

## Imprescindible

- Login.
- Usuario asociado a equipo.
- Perfil jugador editable.
- Foto de perfil.
- Perfil de equipo editable.
- Logo/foto de equipo.
- Colores configurables por equipo.
- Ver entrenamientos.
- Ver partidos.
- Confirmar asistencia.
- Motivo de ausencia.
- Vista entrenador.
- Muro del equipo básico.
- Notas/avisos importantes.
- Diseño mobile-first.

## Fase 2

- Push notifications avanzadas.
- Comentarios en muro.
- Reacciones.
- Adjuntos.
- Importación Bizkaia Basket.
- Multi-equipo completo.
- Estadísticas.
- APK con Capacitor.
- Panel admin avanzado.

---

# 23. Diseño visual

La app debe combinar dos cosas:

1. **Identidad configurable de equipo.**
2. **Interfaz funcional, clara y rápida.**

## Principios

- mobile-first;
- botones grandes;
- estados claros;
- pocos pasos;
- responder asistencia en menos de 10 segundos;
- muro accesible;
- configuración visual sencilla;
- perfiles con foto.

## Estados visuales

```text
Voy / Disponible: verde
No voy / No disponible: rojo
Duda: amarillo
Pendiente: gris
Aviso importante: dorado o rojo
Nota fijada: dorado
```

---

# 24. Prompt actualizado para Claude Design

```md
Eres Claude Design trabajando como diseñador senior UX/UI mobile-first.

Quiero diseñar una app interna para Berangoko Hontzuriak, un equipo/club de baloncesto de Bizkaia.

La app debe servir para gestionar entrenamientos, partidos, asistencia, disponibilidad y comunicación interna del equipo.

La app debe ser configurable y personalizable por equipo.

Objetivo principal:
Que cada jugador pueda ver sus entrenamientos y partidos, recibir avisos y confirmar si va o no va. Si no va, debe indicar el motivo.

Objetivo secundario:
Que cada equipo tenga un espacio propio con identidad visual configurable, muro interno y perfiles personalizables.

Usuarios:
- jugador;
- entrenador;
- administrador de equipo;
- administrador de club en fase posterior.

Pantallas necesarias:
1. Login.
2. Home semanal.
3. Detalle de entrenamiento.
4. Detalle de partido.
5. Calendario.
6. Muro del equipo / Vestuario.
7. Crear publicación en el muro.
8. Equipo.
9. Configuración del equipo.
10. Perfil de jugador.
11. Editar perfil de jugador.
12. Vista entrenador.
13. Ajustes.

Funcionalidades MVP:
- login;
- usuario asociado a equipo;
- perfil de jugador editable;
- subida/cambio de foto de perfil;
- perfil de equipo configurable;
- subida/cambio de logo y foto de portada del equipo;
- colores configurables por equipo;
- ver entrenamientos;
- ver partidos;
- responder asistencia;
- responder disponibilidad;
- indicar motivo de ausencia;
- ver resumen de disponibilidad;
- muro interno para notas y avisos;
- publicaciones importantes;
- publicaciones fijadas;
- entrenador puede ver quién viene, quién no, quién duda y quién no ha respondido.

Personalización:
Cada equipo debe poder configurar:
- color principal;
- color secundario;
- color de acento;
- logo;
- foto de portada;
- nombre visible;
- lema o descripción.

Cada jugador debe poder configurar:
- foto de perfil;
- nombre visible;
- dorsal opcional;
- posición opcional;
- frase personal opcional.

Muro:
Debe existir una sección tipo “Vestuario” o “Muro del equipo”, donde se puedan dejar notas, avisos y comunicados para todo el equipo.
Debe haber publicaciones normales, importantes y fijadas.

Estética:
- mobile-first;
- deportiva;
- clara;
- funcional;
- configurable por colores;
- por defecto oscura estilo Hontzuriak;
- estados claros:
  - verde para voy/disponible;
  - rojo para no voy/no disponible;
  - amarillo para duda;
  - gris para pendiente;
  - dorado para avisos importantes o fijados.

Navegación inferior:
- Inicio;
- Calendario;
- Vestuario;
- Equipo;
- Perfil.

No quiero una app sobrecargada. Quiero una herramienta rápida para que un jugador pueda responder en menos de 10 segundos, pero con suficiente personalidad para que cada equipo la sienta suya.

Genera un diseño completo de la app, con componentes reutilizables, estados de UI, flujo de navegación, pantallas clave y variantes para jugador/entrenador/admin.
```

---

# 25. Prompt actualizado para Claude Code / Codex

```md
Eres Claude Code/Codex trabajando como desarrollador full-stack.

Quiero crear el MVP de una app interna para Berangoko Hontzuriak.

Objetivo:
App para gestionar entrenamientos, partidos, asistencia, disponibilidad, muro de equipo y perfiles configurables.

Stack recomendado:
- React + TypeScript + Vite;
- Tailwind CSS;
- Supabase para auth, base de datos y storage;
- PWA desde el principio;
- arquitectura preparada para Capacitor/APK en fase posterior.

Funcionalidades MVP:
1. Login.
2. Equipos.
3. Usuarios asociados a equipos.
4. Perfil de jugador editable.
5. Subida de foto de perfil.
6. Perfil de equipo configurable.
7. Logo y foto de portada del equipo.
8. Colores configurables por equipo.
9. Entrenamientos.
10. Partidos.
11. Respuestas de asistencia.
12. Motivos de ausencia.
13. Muro interno del equipo.
14. Publicaciones normales, importantes y fijadas.
15. Vista jugador.
16. Vista entrenador.
17. Permisos por rol.

Modelo de datos:
- users;
- clubs;
- teams;
- team_members;
- trainings;
- matches;
- attendance_responses;
- wall_posts;
- wall_comments;
- notifications;
- media_files.

La app debe ser mobile-first, con navegación inferior:
- Inicio;
- Calendario;
- Vestuario;
- Equipo;
- Perfil.

La pantalla Inicio debe mostrar:
- próximos entrenamientos;
- próximo partido;
- estado de respuesta;
- botones rápidos para confirmar;
- último aviso importante del muro.

La vista entrenador debe mostrar:
- disponibles;
- no disponibles;
- dudas;
- pendientes;
- motivos de ausencia;
- acceso rápido para publicar aviso.

No implementar scraping de Bizkaia Basket en el MVP. Dejar la arquitectura preparada para importación futura.

No implementar APK en la primera fase. Dejar el proyecto como PWA preparada para empaquetar con Capacitor más adelante.

Implementar Supabase Storage para:
- fotos de perfil;
- logos de equipo;
- portadas de equipo.

Aplicar Row Level Security:
- un usuario sólo puede ver equipos a los que pertenece;
- jugadores pueden editar su perfil;
- entrenadores/admins pueden gestionar eventos y publicaciones importantes;
- sólo admins/entrenadores pueden configurar equipo.

Prioridad:
Simplicidad, claridad, mobile-first, personalización y facilidad de uso.
```

---

# 26. Decisiones pendientes

1. ¿El muro se llamará “Muro”, “Vestuario” o “Avisos”?
2. ¿Los jugadores pueden publicar libremente o sólo comentar?
3. ¿Los comentarios entran en MVP?
4. ¿El entrenador puede borrar publicaciones de jugadores?
5. ¿Los colores serán libres o mediante temas predefinidos?
6. ¿Los jugadores pueden cambiar su nombre visible?
7. ¿Se permite dorsal y posición?
8. ¿Fotos de perfil obligatorias u opcionales?
9. ¿Supabase será la base definitiva?
10. ¿Notificaciones push entran en MVP o fase 2?

---

# 27. Recomendación final

La app debe construirse alrededor de tres pilares:

## 1. Responder rápido

El jugador debe poder responder en menos de 10 segundos:

```text
¿Vienes?
Sí / No / Duda
```

## 2. Comunicar claro

El equipo necesita un muro interno para notas y avisos:

```text
Hoy 10 minutos antes.
Cambio de hora.
Convocatoria del domingo.
```

## 3. Sentirlo propio

Cada equipo debe poder personalizar:

```text
colores
logo
foto de portada
perfil de jugadores
```

Esa combinación hace que la app no sea sólo útil, sino también adoptable por el equipo.
