# Publicar esta copia en Vercel

Importa el repositorio elixir-p9 desde GitHub. Selecciona Astro y Root Directory = front. Usa Node.js 24, Build Command = npm run build y las demás opciones automáticas.

Agrega PUBLIC_API_URL = https://ppw2.onrender.com/graphql en Environment Variables. PUBLIC_SITE_URL puede fijarse a la URL pública definitiva; si falta, se usa VERCEL_PROJECT_PRODUCTION_URL. Después de cambiarla, vuelve a desplegar. Canonical, Open Graph, sitemap y robots usan esta dirección.

Cuando exista la URL de Vercel, pide a Diego que la añada a CORS_ORIGINS en Render, sin quitar sus otros orígenes. El catálogo estático puede verse antes de ese permiso, pero las consultas desde React necesitan CORS correcto.

No se necesitan contraseñas de MongoDB ni claves de pagos en Vercel. El backend continúa en Render. No ejecutes seed contra la base compartida.

Esta adaptación no cambia las evidencias anteriores: los informes de P9 corresponden a la compilación local auditada, no a una auditoría del despliegue de Vercel. La configuración local para reproducirlas se conserva.
