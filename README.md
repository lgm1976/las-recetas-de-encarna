# Las Recetas de Encarna

Web sencilla y responsive con el recetario familiar de Encarna. Todo el texto proviene de la transcripción de sus páginas manuscritas. No se publican fotografías.

## Estructura

- `index.html`: página principal (la carga la aplicación de `js/app.js`).
- `css/estilo.css`: diseño, pensado para lectura cómoda en móvil, tableta y ordenador, con letra grande.
- `js/app.js`: índice por secciones, búsqueda, filtros y ficha de cada receta.
- `data/recetas.json`: recetas en formato de datos. Se genera automáticamente.
- `transcripcion/recetas.md`: texto original de la transcripción, fuente de los datos.
- `scripts/generar_datos.py`: convierte la transcripción en `data/recetas.json`.

## Cómo corregir una receta

1. Edita la receta en `transcripcion/recetas.md`. Mantén el formato: `### Título`, `**Ingredientes**` con guiones, `**Modo de hacerlo**` con pasos numerados.
2. Regenera los datos:

   ```bash
   python3 scripts/generar_datos.py
   ```

3. Haz commit de los dos archivos y publícalos.

## Marcas de duda

Las palabras o frases que no se leen con seguridad en la fotografía aparecen marcadas con `[?]`. Están resaltadas en la web para que se revisen.

## Publicación

Es un sitio estático. Se puede publicar con GitHub Pages desde la rama principal, carpeta raíz.
