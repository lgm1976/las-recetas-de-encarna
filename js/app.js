// Las Recetas de Encarna: carga data/recetas.json y muestra índice, búsqueda y fichas.
(function () {
  "use strict";

  const main = document.getElementById("contenido");
  let recetas = [];
  let secciones = [];
  let filtroActivo = "Todas";
  let textoBusqueda = "";

  const escapar = (t) =>
    String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Convierte las marcas [?] en un resaltado visible.
  const conDudas = (t) => escapar(t).replace(/\[\?\]/g, '<span class="duda" title="Lectura dudosa">[?]</span>');

  const normalizar = (t) =>
    String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  const idDe = (r) => normalizar(r.titulo).replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  function resumen(r) {
    const ing = r.ingredientes.slice(0, 3).join(", ");
    return ing ? ing + (r.ingredientes.length > 3 ? "…" : "") : "";
  }

  function vistaIndice() {
    const q = normalizar(textoBusqueda).trim();
    const visibles = recetas.filter((r) => {
      if (filtroActivo !== "Todas" && r.seccion !== filtroActivo) return false;
      if (!q) return true;
      // Las notas también cuentan: ahí Encarna apunta variantes («podemos hacerlo con cordero o conejo»).
      const texto = normalizar([r.titulo, r.seccion, ...r.ingredientes, ...r.pasos.map((p) => p.texto || ""), ...r.notas].join(" "));
      return texto.includes(q);
    });

    const filtros = ["Todas", ...secciones]
      .map((s) => `<button class="filtro" type="button" data-filtro="${escapar(s)}" aria-pressed="${s === filtroActivo}">${escapar(s)}</button>`)
      .join("");

    let cuerpo;
    if (!visibles.length) {
      cuerpo = `<p class="vacio">No hay recetas que coincidan con la búsqueda.</p>`;
    } else if (filtroActivo === "Todas" && !q) {
      cuerpo = secciones
        .map((s) => {
          const items = visibles.filter((r) => r.seccion === s);
          if (!items.length) return "";
          return `<section class="grupo"><h2 class="grupo-titulo">${escapar(s)}</h2><div class="rejilla">${items.map(tarjeta).join("")}</div></section>`;
        })
        .join("");
    } else {
      cuerpo = `<div class="rejilla">${visibles.map((r) => tarjeta(r, q)).join("")}</div>`;
    }

    main.innerHTML = `
      <div class="barra">
        <label class="sr-only" for="buscar">Buscar receta</label>
        <input id="buscar" class="buscador" type="search" placeholder="Buscar por nombre o ingrediente…" value="${escapar(textoBusqueda)}" autocomplete="off">
        <div class="filtros" role="group" aria-label="Filtrar por sección">${filtros}</div>
      </div>
      <p class="contador">${visibles.length} ${visibles.length === 1 ? "receta" : "recetas"}</p>
      ${cuerpo}`;

    const input = document.getElementById("buscar");
    input.addEventListener("input", (e) => {
      textoBusqueda = e.target.value;
      const pos = e.target.selectionStart;
      vistaIndice();
      const nuevo = document.getElementById("buscar");
      nuevo.focus();
      nuevo.setSelectionRange(pos, pos);
    });
    main.querySelectorAll("[data-filtro]").forEach((b) =>
      b.addEventListener("click", () => {
        filtroActivo = b.dataset.filtro;
        vistaIndice();
      })
    );
  }

  // Si la búsqueda solo aparece en una nota de Encarna (p. ej. una variante con otro
  // ingrediente), se enseña esa nota en la tarjeta para que se vea por qué sale la receta.
  function notaCoincidente(r, q) {
    if (!q) return "";
    const resto = normalizar([r.titulo, r.seccion, ...r.ingredientes, ...r.pasos.map((p) => p.texto || "")].join(" "));
    if (resto.includes(q)) return "";
    return r.notas.find((n) => normalizar(n).includes(q)) || "";
  }

  function tarjeta(r, q) {
    const nota = notaCoincidente(r, q);
    return `<a class="tarjeta" href="#${idDe(r)}">
      <span class="tarjeta-seccion">${escapar(r.seccion)}</span>
      <h3 class="tarjeta-titulo">${conDudas(r.titulo)}</h3>
      <p class="tarjeta-resumen">${conDudas(resumen(r))}</p>
      ${nota ? `<p class="tarjeta-nota">${conDudas(nota)}</p>` : ""}
    </a>`;
  }

  function vistaReceta(r) {
    const ingredientes = r.ingredientes.length
      ? `<h2>Ingredientes</h2><ul class="ingredientes">${r.ingredientes.map((i) => `<li>${conDudas(i)}</li>`).join("")}</ul>`
      : "";

    const pasos = r.pasos.length
      ? `<h2>Cómo se hace</h2><ol class="pasos">${r.pasos
          .map((p) => (p.subtitulo ? `<li class="subtitulo-paso">${conDudas(p.subtitulo)}</li>` : `<li>${conDudas(p.texto)}</li>`))
          .join("")}</ol>`
      : "";

    const notas = r.notas.length
      ? `<div class="notas">${r.notas.map((n) => `<p>${conDudas(n)}</p>`).join("")}</div>`
      : "";

    main.innerHTML = `
      <a class="volver" href="#">← Volver al índice</a>
      <article class="ficha">
        <p class="ficha-seccion">${escapar(r.seccion)}</p>
        <h1 class="ficha-titulo">${conDudas(r.titulo)}</h1>
        <figure class="ilus" id="ilus" hidden></figure>
        ${ingredientes}
        ${pasos}
        ${notas}
        <p class="firma"><span>— Encarna</span></p>
        <div class="acciones">
          <button class="boton" type="button" id="imprimir">Imprimir esta receta</button>
        </div>
      </article>`;

    document.getElementById("imprimir").addEventListener("click", () => window.print());
    ponerImagen(r);
    document.title = `${r.titulo} · Las Recetas de Encarna`;
  }

  // Si existe img/recetas/<id-de-la-receta>.jpg, se muestra como una foto pegada en la hoja.
  function ponerImagen(r) {
    const marco = document.getElementById("ilus");
    const img = new Image();
    img.alt = r.titulo;
    img.decoding = "async";
    img.addEventListener("load", () => {
      if (!marco.isConnected) return;
      marco.appendChild(img);
      marco.hidden = false;
    });
    img.addEventListener("error", () => marco.remove());
    img.src = `img/recetas/${idDe(r)}.jpg`;
  }

  function enrutar() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) {
      document.title = "Las Recetas de Encarna";
      vistaIndice();
      return;
    }
    const r = recetas.find((x) => idDe(x) === id);
    if (r) vistaReceta(r);
    else {
      location.hash = "";
      return;
    }
    window.scrollTo({ top: 0 });
  }

  async function iniciar() {
    try {
      const resp = await fetch("data/recetas.json?t=" + Date.now(), { cache: "no-store" });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      recetas = await resp.json();
    } catch (err) {
      main.innerHTML = `<p class="vacio">No se han podido cargar las recetas. Revisa la conexión e inténtalo de nuevo.</p>`;
      return;
    }
    const orden = [];
    recetas.forEach((r) => {
      if (!orden.includes(r.seccion)) orden.push(r.seccion);
    });
    secciones = orden;
    window.addEventListener("hashchange", enrutar);
    enrutar();
  }

  iniciar();
})();
