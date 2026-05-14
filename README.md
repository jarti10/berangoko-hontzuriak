# Berangoko Hontzuriak

Web estatica conmemorativa, lista para publicar desde GitHub en Cloudflare Pages.

## Estructura

```text
/
|-- index.html          # entrada principal
|-- src/                # componentes React cargados por Babel en navegador
|   |-- app.jsx
|   |-- components.jsx
|   |-- components2.jsx
|   |-- components3.jsx
|   `-- data.jsx
`-- public/             # imagenes y assets
    |-- logo.png
    |-- logo-detalle.png
    |-- buho-copa.png
    |-- buho-color.png
    |-- funkos/
    `-- photos/
```

## Despliegue en Cloudflare Pages

Conecta este repositorio desde Cloudflare Pages y usa esta configuracion:

- Framework preset: `None`
- Build command: dejar vacio
- Build output directory: `/`
- Root directory: `/`

La web no necesita instalacion de dependencias ni paso de build.

## Notas tecnicas

- 100% estatica, sin backend y sin CMS.
- Todas las rutas son relativas (`public/...`, `src/...`).
- Carga React, Tailwind y Babel desde CDN.
- Galeria con lightbox y navegacion por teclado.
- Diseno responsive mobile-first.
