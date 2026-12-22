# Al Norte

Web de una sola página del restaurante Al Norte, en Gijón (Asturias), en alnorte-restaurante.com. Enseña la carta y el menú, informa de los alérgenos y da el contacto: teléfono +34 984 08 94 24, Instagram alnorte_restaurante, horario y mapa.

Secciones, en este orden: portada, Carta, Menú (primeros y segundos), Alérgenos, Contacto (ubicación, horario y mapa) y Reseñas (“Lo que dicen”).

## Dónde vive

- Repositorio santyx98/AlNorteRestaurante, público. GitHub Pages publica `main` con `.github/workflows/static.yml`, que quita antes los archivos de trabajo (`CLAUDE.md`, `docs`, `.claude`, `herramientas`). Todo lo demás que se suba se publica. Se sube a `main` directamente, como dicen las normas comunes.
- Toda la web está en `index.html` y `styles.css`, con imágenes y documentos en `assets`. El JavaScript está en línea al final de `index.html` (menú móvil, iconos de alérgenos y nombres de los platos en inglés).
- `index.html` y `styles.css` se guardan con CRLF también en el repositorio. `.gitattributes` (`* -text`) evita cualquier conversión.
- `.gitignore` excluye los `.docx`: la carta en Word se queda en la carpeta del ordenador como fuente de trabajo y no está en GitHub ni en las sesiones en la nube.
- Colores en variables de `styles.css`: fondo #0e1a14, verdes #2a4a35 y #3d6b4f, dorado #c9a84c, crema #f5efe2 y texto #e8e0d0. Tipografías: Playfair Display en títulos e Inter en el texto (las dos de la lista de rasgos que se evitan; no se cambian sin que lo pida el usuario).
- Material real de referencia en `assets`: la carta impresa en PDF (ESP-EN, DIN A5), el cartel de 130 x 20, fotos de la entrada y de la estatua de Pelayo y cinco capturas “assets referencias web al norte”.

## Carta y alérgenos

- La fuente de la carta es el Word más reciente (hoy, “ENGLISH Carta Al Norte - 2 abril 2026.docx”, en la carpeta del ordenador). Si la carta cambia, se actualiza la web a partir de él, manteniendo los nombres en inglés.
- La sección Carta enlaza `assets/Carta Al Norte Esp-Eng.pdf` (“Ver la carta en PDF (español e inglés)”), que se abre en la misma pestaña en el visor del navegador. Si la carta cambia, se sustituye con el mismo nombre. Ese nombre, con mayúsculas y espacios, es una decisión expresa.
- Cada plato lleva sus alérgenos según los 14 grupos del Reglamento (UE) 1169/2011, con los iconos de `assets`. Si no tienes los alérgenos de un plato nuevo, pregúntalos. Nunca los supongas.
- Precios con el euro detrás y coma decimal (12,50 €), alineados como en una carta impresa. La comprobación (`herramientas/datos.mjs`) lo revisa.

## Notas

Las notas (estado, decisiones y pendientes) están en `notas/al-norte.md` del repositorio privado santyx98/webs-privado, porque este es público. Donde las normas comunes dicen `docs/notas.md`, vale ese archivo. En el ordenador está en `C:\dev\webs-privado` (haz `git pull` antes de leerlo). En la nube, añade o clona ese repositorio. Léelas si la tarea depende de algo decidido o pendiente. Se cambian allí con ediciones puntuales y se suben a su `main` después de subir el cambio de la web. Si no tienes acceso, dilo y no crees otras notas aquí.

@docs/normas-comunes.md
