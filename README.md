# EcoBusiness AI · Entrada 3D al proyecto

Un pozo de pantallas: bajas por la página y eliges una de las 6 piezas del proyecto
(software, tríptico, banner, credencial, diapositivas y documentación).

## Abrirlo en Visual Studio Code
1. Descomprime el .zip (clic derecho → Extraer todo).
2. En VS Code: **Archivo → Abrir carpeta…** y elige la carpeta `ecobusiness-entrada` (la que tiene `index.html` adentro).
3. Instala la extensión **Live Server** (Ritwick Dey) si aún no la tienes.
4. Clic derecho en `index.html` → **Open with Live Server**.

(No lo abras con doble clic en el archivo: el logo del piso 3D necesita Live Server.)

## Cómo usarlo
- **Baja** con la rueda o el dedo: la cámara desciende por el pozo.
- Toca una pantalla o usa **Índice**: aparece el objeto 3D de esa pieza.
- **Arrastra** el objeto para girarlo 360°. Acercar: botón **+**, rueda sobre el objeto, flecha ↑ o **W**. Alejar: **−**, flecha ↓ o **S**.
- Flechas ← → cambian de pieza. El botón naranja abre la pieza (Canva y software en pestaña nueva; la documentación se descarga).

## Qué editar
- `js/hub.js` → lista `PIEZAS` (textos, colores y enlaces) y `COLORES`.
- `docs/Documentacion-EcoBusiness-AI.docx` → reemplázalo por la versión nueva con el mismo nombre.
- `css/hub.css` → colores de la página (arriba, en `:root`).

## Subirlo a Render
Sube el contenido de esta carpeta a un repositorio de GitHub (con `index.html` en la raíz) y créalo en Render como **Static Site**, con la *Publish Directory* en `.`
