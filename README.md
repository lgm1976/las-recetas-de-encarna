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

Todas las recetas están escritas en un único archivo de texto, `transcripcion/recetas.md`. Para corregir una, basta con cambiar ese texto. La web no lee ese archivo directamente, así que después hay que actualizar una copia que sí lee. En la práctica son tres pasos:

1. **Cambiar el texto.** Abre `transcripcion/recetas.md`, busca la receta por su nombre y corrige lo que haga falta. Fíjate en cómo están escritas las demás y hazlo igual. Por ejemplo:

   ```
   ### Arroz con leche

   **Ingredientes**
   - 1 l de leche
   - 2 tazas de arroz
   - ...

   **Modo de hacerlo**
   1. Ponemos la leche al fuego con la cáscara de limón y la sal...
   2. Cuando empiece a cocer otra vez...
   ```

   Las almohadillas (`###`) marcan el nombre de la receta, los guiones cada ingrediente y los números cada paso.

2. **Actualizar la copia que lee la web.** Desde la carpeta del proyecto, ejecuta esta orden (hace falta tener Python instalado):

   ```bash
   python3 scripts/generar_datos.py
   ```

   Rehace el archivo `data/recetas.json` con el texto nuevo.

3. **Publicar.** Sube a GitHub los dos archivos que han cambiado, `recetas.md` y `recetas.json`. En un par de minutos la web muestra la receta corregida.

### Añadir o cambiar la foto de un plato

Guarda la foto en `img/recetas/` en formato JPG, con el nombre de la receta en minúsculas, sin tildes y con guiones. Por ejemplo, «Paté de morcilla» se llama `pate-de-morcilla.jpg`, igual que el final de su dirección en la web (`#pate-de-morcilla`). Mejor si no pasa de unos 1200 píxeles de ancho.

La foto sale en la ficha junto a los ingredientes (en el móvil, debajo del título). Al imprimir no aparece.
