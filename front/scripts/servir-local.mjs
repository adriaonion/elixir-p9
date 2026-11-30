// Ejecuta la versión compilada, sin herramientas de desarrollo.
process.env.HOST = 'localhost';
process.env.PORT = '4321';
await import('../dist-local/server/entry.mjs');
