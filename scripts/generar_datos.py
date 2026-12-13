#!/usr/bin/env python3
"""Convierte transcripcion/recetas.md en data/recetas.json.

Formato esperado del markdown:
  ## Sección
  ### Nombre de la receta
  **Ingredientes**  - lista con guiones
  **Modo de hacerlo**  - pasos numerados (1. 2. 3.)
  *Nota...*  - notas
Las marcas [?] indican palabras o frases que no se leen con seguridad.
"""
import json
import pathlib
import re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
ORIGEN = RAIZ / "transcripcion" / "recetas.md"
DESTINO = RAIZ / "data" / "recetas.json"


def limpiar(texto):
    return texto.strip()


def generar():
    recetas = []
    seccion = "Sin sección"
    actual = None
    modo = None  # "ingredientes" | "pasos" | None

    def cerrar():
        nonlocal actual, modo
        if actual and (actual["ingredientes"] or actual["pasos"]):
            recetas.append(actual)
        actual = None
        modo = None

    for linea in ORIGEN.read_text(encoding="utf-8").splitlines():
        s = linea.strip()
        if not s:
            continue
        if s.startswith("## "):
            cerrar()
            seccion = s[3:].strip()
            continue
        if s.startswith("### "):
            cerrar()
            actual = {
                "titulo": s[4:].strip(),
                "seccion": seccion,
                "ingredientes": [],
                "pasos": [],
                "notas": [],
            }
            continue
        if actual is None:
            continue
        if s.startswith("**Ingredientes**"):
            modo = "ingredientes"
            continue
        if s.startswith("**Modo de hacerlo**"):
            modo = "pasos"
            continue
        if s.startswith("*") and s.endswith("*") and not s.startswith("**"):
            actual["notas"].append(s.strip("*").strip())
            continue
        if s.startswith("*Nota"):
            actual["notas"].append(re.sub(r"^\*(Nota[^*]*)\*\s*", r"\1 ", s).strip("* ").strip())
            continue
        if s.startswith("**") and s.endswith("**"):
            # Subtítulo dentro de los pasos (p. ej. "Otro relleno")
            actual["pasos"].append({"subtitulo": s.strip("*")})
            modo = "pasos"
            continue
        if s.startswith("- ") and modo == "ingredientes":
            actual["ingredientes"].append(s[2:].strip())
            continue
        m = re.match(r"^(\d+)\.\s+(.*)$", s)
        if m and modo == "pasos":
            actual["pasos"].append({"texto": m.group(2).strip()})
            continue
        if s.startswith("- ") and modo == "pasos":
            actual["pasos"].append({"texto": s[2:].strip()})
            continue
        # Texto suelto: se trata como nota
        actual["notas"].append(s)

    cerrar()
    DESTINO.parent.mkdir(parents=True, exist_ok=True)
    DESTINO.write_text(json.dumps(recetas, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"{len(recetas)} recetas escritas en {DESTINO.relative_to(RAIZ)}")


if __name__ == "__main__":
    generar()
