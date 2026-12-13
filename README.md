# Las Recetas de Encarna

Web sencilla y responsive con el recetario familiar de Encarna. Todo el texto proviene de la transcripción de sus páginas manuscritas. No se publican las fotografías del recetario.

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

## Imagen de una receta

Cada receta puede llevar una imagen del plato. Se guarda en `img/recetas/` con el nombre de la receta en minúsculas, sin tildes y con guiones, en formato JPG. Por ejemplo, «Paté de morcilla» es `img/recetas/pate-de-morcilla.jpg`. El nombre coincide con el final de la dirección de la receta en la web (`#pate-de-morcilla`). Conviene reducirla antes a unos 1200 píxeles de ancho.

Si la imagen existe, aparece en la ficha como una foto pegada junto a los ingredientes; en el móvil, debajo del título. No sale al imprimir.

## Marcas de duda

Las palabras o frases que no se leen con seguridad en la fotografía aparecen marcadas con `[?]`. Están resaltadas en la web para que se revisen.

## Publicación

Es un sitio estático. Se puede publicar con GitHub Pages desde la rama principal, carpeta raíz.
