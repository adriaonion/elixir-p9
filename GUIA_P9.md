# Cómo abrir y presentar la P9

## 1. Abrir el proyecto

Descomprime P9_Codigo_Adrian_Aguirre.zip en una carpeta nueva. En Visual Studio Code selecciona Archivo > Abrir carpeta y abre P9_Codigo. No necesitas copiar código archivo por archivo: el ZIP ya contiene los cambios.

Abre Terminal > Nueva terminal. Desde la carpeta P9_Codigo, ejecuta:

```powershell
cd front
Copy-Item .env.example .env
npm.cmd ci
npm.cmd run build:local
npm.cmd run start:local
```

Espera a que cada comando termine antes de ejecutar el siguiente. El último queda ejecutándose: déjalo abierto. Entra a http://localhost:4321. Para detenerlo pulsa Ctrl+C. Las siguientes veces, si no cambiaste archivos, basta con `cd front` y `npm.cmd run start:local`.

Node.js ejecuta el proyecto, npm instala sus dependencias y Astro construye las páginas. No debes iniciar back: el catálogo se consulta en el servidor de Render compartido con Diego. No ejecutes el seed del backend; podría borrar sus datos.

Si aparece un error de conexión, abre https://ppw2.onrender.com/graphql, espera a que Render responda e intenta otra vez `npm.cmd run build:local`. Si el puerto 4321 está ocupado, cierra la terminal que ya esté ejecutando el proyecto.

## 2. Páginas de la práctica

- Home: http://localhost:4321/
- Categoría Tequila: http://localhost:4321/categoria/6ac040b50c8384a7ccbbd311
- Producto Don Julio 70: http://localhost:4321/producto/6ac040b50c8384a7ccbbd313

Las páginas compiladas guardan una fotografía del catálogo. React consulta precios y existencias al conectarse. Si Diego agrega, elimina o cambia productos, recompila para actualizar rutas y datos SEO.

## 3. Ver las pruebas ya realizadas

Descomprime P9_Reportes_Adrian_Aguirre.zip. Abre reporte-p31.md en VS Code y pulsa Ctrl+Shift+V. Las capturas están en assets/antes y assets/despues. Puedes abrir cada archivo .html en Chrome para consultar el informe Lighthouse completo.

Los resultados son de producción local: no significan que estos cambios ya estén publicados en Netlify. No se modificó el sitio compartido.

## 4. Repetir Lighthouse manualmente

1. Abre Chrome y una de las tres direcciones. En las páginas del catálogo, responde el aviso de edad de acuerdo con tu caso. Las mediciones adjuntas utilizan un perfil de prueba con ese aviso ya confirmado, para que no tape el contenido.
2. Pulsa F12 y busca Lighthouse; puede estar dentro del menú de pestañas `>>`.
3. Selecciona Navigation, Mobile y Performance, Accessibility y SEO.
4. En las opciones de Lighthouse, desactiva Clear storage si necesitas conservar el estado de prueba del aviso de edad. No inicies sesión ni uses una cuenta personal para medir.
5. Genera el reporte, captura las puntuaciones y exporta el HTML. Repite para categoría y producto. No sustituyas las capturas del antes por una medición de la versión mejorada.
6. Cierra otras tareas pesadas. Usa el mismo navegador, dispositivo simulado y condiciones en cada comparación. Los valores pueden variar entre ejecuciones y según la respuesta de Render.

## 5. Qué mostrar al profesor

Abre primero el reporte y explica que mediste tres páginas. Muestra la tabla y una captura antes/después. Después abre el proyecto y enseña:

| Archivo dentro de front | Qué puedes explicar |
| --- | --- |
| src/index.css | El texto Sin imagen ahora usa un color más oscuro. También se usan fuentes del sistema. |
| src/layouts/Base.astro | Se quitó la descarga de Google Fonts; se conservaron canonical y Open Graph. |
| src/imagenes.js y public/imagenes | Dos fotos locales ahora se muestran en WebP, con menos peso. |
| src/components/islands/CatalogoVivo.jsx | Las dos primeras imágenes tienen prioridad; las demás siguen en lazy. |
| src/pages/categoria/[id].astro y producto/[id].astro | prerender y getStaticPaths generan el HTML antes de recibir visitas. |
| src/components/islands/ProductoVivo.jsx | Consulta el precio actual al conectarse, además de escuchar cambios. |
| src/pages/index.astro | Título y descripción propios para el inicio. |

No digas que agregaste todo el SEO o toda la accesibilidad: buena parte ya venía en el proyecto compartido y se verificó. Las puntuaciones exigidas se cumplen, pero el LCP de categoría/producto aún no baja de 2.5 segundos. INP no se midió con esta auditoría de carga.

## 6. Entregar

Adjunta ambos archivos: P9_Codigo_Adrian_Aguirre.zip y P9_Reportes_Adrian_Aguirre.zip. Revisa la portada y las conclusiones antes de entregar. No subas node_modules ni .env.
