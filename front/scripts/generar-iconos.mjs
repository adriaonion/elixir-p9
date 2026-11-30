import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

// La carpeta de destino se calcula desde este archivo.
const destino = new URL('../public/icons/', import.meta.url);
await mkdir(destino, { recursive: true });

// E geométrica centrada, con margen para el recorte maskable.
const logo = `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"
     viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#6b1d2a"/>
  <path fill="#ffffff"
        d="M176 136 H336 V184 H224 V232 H320
           V280 H224 V328 H336 V376 H176 Z"/>
</svg>
`;

const iconos = [
  ['icon-192.png', 192],
  ['icon-512.png', 512],
  ['icon-maskable-512.png', 512],
];

for (const [nombre, tamaño] of iconos) {
  await sharp(Buffer.from(logo))
    .resize(tamaño, tamaño)
    .png()
    .toFile(new URL(nombre, destino).pathname.replace(/^\/([A-Za-z]:)/, '$1'));

  console.log(`Creado: ${nombre}`);
}
