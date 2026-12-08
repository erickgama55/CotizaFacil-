# CotizaFácil 1.0

Miniapp de cotizaciones para eventos. HTML, CSS y JavaScript; almacenamiento local del navegador.

## Archivos
- `index.html`: aplicación.
- `manifest.json`: configuración instalable (PWA).
- `sw.js`: caché para uso sin conexión después de la primera visita.
- `icons/`: iconos de la aplicación.

## Publicar gratis en Netlify
1. Descarga y descomprime este proyecto.
2. Entra a Netlify y crea un sitio nuevo mediante despliegue manual.
3. Arrastra la carpeta que contiene `index.html`, `manifest.json`, `sw.js` e `icons/`.
4. Abre la dirección HTTPS que Netlify te asigne.
5. En iPhone, abre el sitio en Safari y usa Compartir > Añadir a pantalla de inicio.

## Publicar mediante GitHub
1. Crea un repositorio para CotizaFácil.
2. Sube todos los archivos y conserva la estructura de carpetas.
3. Conecta el repositorio con Netlify para que publique cada actualización.

## Datos y respaldos
Los datos se guardan en `localStorage` del navegador y dispositivo. Usa la opción **Respaldo** regularmente. La aplicación no sincroniza datos entre dispositivos.

## Importante
El modo sin conexión requiere una primera visita con internet para instalar la caché. El almacenamiento local puede borrarse si se eliminan los datos del navegador.
