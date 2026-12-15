# Las Recetas de Encarna

**👉 [Ver el recetario](https://lgm1976.github.io/las-recetas-de-encarna/)**

Encarna tiene un cuaderno donde ha ido apuntando a mano sus recetas: el caldo gallego, la fabada, las croquetas, el arroz con leche y muchas más. Lo hemos pasado a limpio para que toda la familia pueda tenerlas a mano en el móvil o en el ordenador, y para que no se pierdan.

Son 84 recetas, ordenadas en 12 secciones (entrantes, ensaladas, sopas y potajes, arroces, carnes, pescados, postres…). En la web se pueden buscar por nombre o por ingrediente, y cada receta se puede imprimir.

Hemos copiado las recetas tal y como las escribió ella, con sus cantidades y sus palabras. Solo hemos corregido alguna tilde y alguna falta de ortografía. Las fotos de los platos son solo de ejemplo; las páginas del cuaderno no se publican.

Si ves algo que no cuadra con lo que recuerdas, avísanos.

---

## Para quien mantiene la web

La web es una página estática que se publica con GitHub Pages desde la rama `main`. No hace falta instalar nada para verla.

### Dónde está cada cosa

- `transcripcion/recetas.md`: el texto de las recetas. Es lo único que hay que tocar para corregirlas.
- `data/recetas.json`: las mismas recetas en el formato que lee la web. Se genera solo, no se edita a mano.
- `scripts/generar_datos.py`: el programa que crea `data/recetas.json` a partir del texto.
- `index.html`, `css/estilo.css` y `js/app.js`: la web en sí.
- `img/recetas/`: las fotos de los platos.

### Corregir una receta

1. Abre `transcripcion/recetas.md` y cambia lo que haga falta. Respeta el formato de las demás: `### Título`, luego `**Ingredientes**` con una línea por ingrediente empezando por guion, y `**Modo de hacerlo**` con los pasos numerados.
2. Regenera los datos:

   ```bash
   python3 scripts/generar_datos.py
   ```

3. Sube los dos archivos (`recetas.md` y `recetas.json`) a `main`. En un par de minutos el cambio aparece en la web.

Si algo no se lee bien en el cuaderno, márcalo con `[?]` en lugar de adivinarlo. La web lo resalta para que se revise.

### Añadir o cambiar la foto de un plato

Guarda la foto en `img/recetas/` en formato JPG, con el nombre de la receta en minúsculas, sin tildes y con guiones. Por ejemplo, «Paté de morcilla» se llama `pate-de-morcilla.jpg`, igual que el final de su dirección en la web (`#pate-de-morcilla`). Mejor si no pasa de unos 1200 píxeles de ancho.

La foto sale en la ficha junto a los ingredientes (en el móvil, debajo del título). Al imprimir no aparece.
