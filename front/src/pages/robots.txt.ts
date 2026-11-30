import type { APIRoute } from 'astro';
export const prerender = true;
export const GET: APIRoute = ({ site }) => new Response(`User-agent: *
Allow: /
Disallow: /admin
Disallow: /carrito
Disallow: /checkout
Disallow: /pagar
Disallow: /pago/
Disallow: /comprobante
Disallow: /mis-pedidos
Disallow: /verificar-identidad
Disallow: /restablecer-password
Sitemap: ${new URL('/sitemap.xml', site).href}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
