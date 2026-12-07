# Legacy Agency — sitio web

Sitio estático de cuatro páginas para Legacy Agency (Santiago, Chile).

## Estructura

- `index.html` — Inicio
- `nosotros.html` — Nosotros
- `servicios.html` — Servicios y productos
- `contacto.html` — Contacto y ubicación
- `css/styles.css` — Estilos compartidos
- `js/main.js` — Menú móvil, animaciones progresivas y enlaces de WhatsApp

## Cómo abrir

Abre `index.html` directamente en tu navegador. No requiere instalación, servidor ni dependencias. Google Fonts necesita conexión a internet; el resto del sitio funciona localmente.

## Antes de publicar

1. En `js/main.js`, reemplaza `56900000000` en `WHATSAPP_NUMBER` por el número real con código de país, sin `+`, espacios ni guiones.
2. Si corresponde, ajusta la ubicación y los perfiles sociales.
3. Reemplaza las imágenes `placehold.co` por fotografías reales y optimizadas del negocio.
4. Cuando tengas el dominio, actualiza los metadatos Open Graph y agrega las URLs canónicas.

## Publicar en GitHub Pages

En GitHub, abre **Settings → Pages**, elige **Deploy from a branch**, selecciona `main` y la carpeta `/ (root)`, y guarda. El sitio quedará publicado en la URL que GitHub Pages asigne al repositorio.
