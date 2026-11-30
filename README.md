# P9 - Auditoría de calidad de Elixir

Adrian Israel Aguirre Castillo · 23300645 · 7F

Este es el mismo proyecto Astro + React compartido con Diego, con mejoras puntuales de accesibilidad, imágenes, fuentes y generación de páginas. No es una tienda nueva. Consulta GUIA_P9.md para todos los pasos de instalación, medición y presentación.

## Ejecutar en Windows

Con Node.js 24 instalado, desde esta carpeta:

```powershell
cd front
Copy-Item .env.example .env
npm.cmd ci
npm.cmd run build:local
npm.cmd run start:local
```

Abre http://localhost:4321 y deja la terminal encendida. Detén con Ctrl+C. El frontend consulta https://ppw2.onrender.com/graphql; no es necesario iniciar el backend incluido. No ejecutes seed contra la base compartida.

## Cambios

- Contraste del texto Sin imagen y fuentes del sistema.
- Versiones WebP de dos fotos locales; prioridad para las dos primeras imágenes y lazy para las demás.
- Categoría y producto prerenderizados; React conserva filtros, carrito y actualización de datos.
- Título y descripción específicos para Home.
- Configuración adicional para medir una compilación local sin herramientas de desarrollo.

## Límites

El catálogo requiere el servidor compartido. Reconstruye si cambian los productos para actualizar rutas, HTML y SEO. Las métricas se obtuvieron localmente; no se ha publicado esta revisión en Netlify. Se cumplieron los mínimos de Performance, Accessibility y SEO; el LCP de categoría/producto aún supera 2.5 s. INP no se midió en esta auditoría de carga.

El código del backend se conserva sin cambios. El npm audit de la instalación inicial informó 17 avisos de dependencias (9 moderados y 8 altos); esta P9 no es una auditoría de seguridad ni una actualización integral de dependencias.

La publicación de esta copia está preparada para Vercel. Consulta VERCEL.md: Root Directory = front y PUBLIC_API_URL apuntando a Render. Los informes de Lighthouse existentes siguen siendo mediciones locales, no de Vercel.

El ZIP de reportes separado incluye reporte-p31.md, capturas y los informes Lighthouse HTML/JSON. README_PROYECTO.md conserva la documentación previa del proyecto.
