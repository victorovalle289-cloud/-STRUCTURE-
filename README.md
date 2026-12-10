# STRUCTURE AI Web

Web app para realzar detalles de videos en el navegador.

## Local
- Node.js 20+
- `npm install`
- `npm run dev`

## GitHub + Render
Sube todos los archivos a GitHub. En Render crea un **Static Site**, conecta el repo y usa:
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`

## Procesamiento y límites
Usa FFmpeg.wasm en el navegador. Estructura utiliza `cas` (Contrast Adaptive Sharpen), Afilar utiliza `unsharp` y Claridad un ajuste de contraste moderado. Es procesamiento clásico, no el algoritmo propietario de Koloro ni IA. Los videos se procesan en la memoria del dispositivo; videos largos/4K pueden superar la memoria disponible. La primera carga descarga el motor WebAssembly. Render solo aloja la página, no procesa los videos.
