# AMA Yucatán

Sitio de la Asociación Mexicana de Arboricultura, Delegación Yucatán. HTML, CSS y JavaScript, sin compilación.

- `index.html`: página principal
- `solicitud-ciudadana.html`: formulario
- `estilos.css`, `sitio.js`: diseño y comportamiento
- `descargar_imagenes.py`: copia al repositorio las fotos que hoy se cargan desde Wix

## Publicar

En el repositorio: Settings > Pages > Deploy from a branch > `main` / `(root)`.

## Antes de cancelar Wix

Las fotos se cargan desde los servidores de Wix. Ejecuta `python3 descargar_imagenes.py` en esta carpeta y sube los cambios; las páginas quedarán usando copias locales en `img/`.

## Formularios

GitHub Pages no recibe formularios. Al enviar, se abre el correo del visitante con un mensaje dirigido a ama-yucatan@arboricultura.mx.
