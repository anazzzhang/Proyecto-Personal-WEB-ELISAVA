# ECHOES OF WHO I WAS
## A digital self-portrait

Proyecto web de Proyecto Personal — ELISAVA, desarrollado por Ana Zhang.

La propuesta explora cómo los rastros que dejamos en plataformas digitales participan en la construcción de nuestra identidad y en la manera en que recordamos quiénes hemos sido.

> Un viaje por mis rastros digitales para descubrir quién fui, entender quién soy y reconocer en qué me he convertido.

## Estado del proyecto (2026-12-14 · v5)

**Publicada** en GitHub Pages: https://anazzzhang.github.io/Proyecto-Personal-WEB-ELISAVA/

La web es una historia que alterna scroll vertical y horizontal, hecha solo con datos reales y agregados de Spotify (desde la v4 se descartan Pinterest e Instagram). La portada es un cielo nocturno: cada estrella es una canción. Desde la v5, la web está en catalán, es minimalista (Instrument Serif/Sans, siempre de noche) y sigue una retícula de 12 columnas; añade `?grid` a la URL para verla. El detalle de cada cambio está en `LOG.md` y en `documentacion/fichas-de-scroll.md`.

## Checklist de entrega

- [x] Base documental: SOUL.md, CONTEXT.md, INSTRUCTIONS.md y LOG.md.
- [x] Fichas de loop de los scrolls trabajados, con quién decide y quién verifica.
- [x] Web publicada en GitHub Pages con despliegue automático desde `main`.
- [ ] Test con usuarios externos (pendiente).
- [ ] PDF final con enlaces a la web y al repositorio.

## Estructura actual de la web

| | Capítulo | Scroll | Qué pasa |
|---|---|---|---|
| — | Portada | — | Cielo nocturno sobre la ciudad: 180 estrellas = 180 canciones. Se encienden en orden; al pasar, su dato y la constelación del año; al pulsar, zoom con la portada. |
| 01 | La pregunta | ↓ fijo | La pregunta se ilumina palabra a palabra; las portadas se desenfocan (se olvidan). |
| 02 | El archivo | → horizontal | Cuatro paneles: «Cinco años dentro de mis cascos», Escuché, De noche, Volví. |
| 03 | El ritmo | ↓ fijo | 72.000 minutos (Spotify Wrapped 2026) contados con el scroll; días como puntos. |
| 04 | Lo que cambió | → horizontal, ↓ | Un disco por año (con su canción y sus horas); tocadiscos con música real; canciones que se quedaron atrás. |
| 05 | Juega | — | «¿En qué año lo escuchaba?»: 6 rondas con discos. |
| 06 | El retrato | ↓ | «Lo que el archivo ve de mí»: seis rasgos con prueba y lectura; lo que el archivo no sabe. |
| 07 | Y tú | ↓ | El visitante responde, genera su disco descargable y una cápsula del tiempo (.ics). |

Entre capítulos hay frases de narradora que entran con el scroll. Todo sigue la forma del disco (sin esquinas ni símbolos).

## Contenido del repositorio

- `index.html`, `style.css`: estructura y estilos (los bloques de `style.css` están fechados por versión).
- `script.js`: tema claro/oscuro, notas de palabras, etiqueta de plataforma y utilidades.
- `scroll.js`: titulares que se enfocan, números de capítulo y mapa lateral del recorrido.
- `ascii.js`: portadas convertidas en ASCII animado dentro de discos (al pasar el cursor, la portada normal).
- `sky.js, sky-cosmos.js, bg-cosmos.js, sound.js`: el cielo de la portada (estrellas, tarjeta, constelaciones, zoom, skyline).
- `visual.js`: anillo de portadas, pregunta que se ilumina, archivo horizontal, contador del año, desfile de años y frases de narradora. Reparte las portadas para que no se repitan.
- `covers.js`: portadas de Spotify (oEmbed desde el navegador de quien visita; no se guardan en el repositorio).
- `deck.js`: tocadiscos de la Sala de escucha (Spotify Embed).
- `data-views.js`: datos y cifras calculados para varias secciones.
- `game.js`: mini juego «¿En qué año lo escuchaba?».
- `portrait.js`: «Lo que el archivo ve de mí».
- `echo.js`: «Tu eco»; las respuestas no salen del navegador del visitante.
- `memory.js`: calendario de discos (código conservado; la sección ya no está en la página).
- `data/echoes-data.js`: datos agregados generados por `herramientas/procesar_datos.py`.
- `herramientas/generar_figma_svg.py`: frames SVG para Figma (de la versión de diciembre, anterior a la v3).
- `SOUL.md`, `CONTEXT.md`, `INSTRUCTIONS.md`, `LOG.md`, `documentacion/`: proceso y fichas.
- `.github/workflows/pages.yml`: publicación en GitHub Pages.

## Privacidad

Solo se publican cifras agregadas y nombres de tableros, artistas y etiquetas. Nunca se publican mensajes, contactos, nombres de otros usuarios, ubicaciones, búsquedas, fotos ni categorías publicitarias personales. Las exportaciones en bruto no se suben (`.gitignore`).

## Regenerar los datos

```bash
python3 herramientas/procesar_datos.py \
  --spotify "RUTA/Spotify Extended Streaming History" \
  --spotify-log "RUTA/Spotify Technical Log Information" \
  --pinterest "RUTA/PINTEREST" \
  --instagram "RUTA/instagram-anazzzhang-FECHA"
```

## Cómo seguir el proceso

1. Leer `SOUL.md`, `CONTEXT.md` e `INSTRUCTIONS.md`.
2. Consultar la entrada más reciente de `LOG.md`.
3. Revisar la ficha del scroll que se vaya a trabajar.
4. Registrar objetivo, contenido, interacción, transición y prueba.
5. Diseñar y probar el scroll en Figma.
6. Trasladar la iteración decidida a HTML, CSS y JavaScript.
7. Actualizar la ficha y añadir el cambio a `LOG.md`.

Consulta [el proceso y las fichas de scroll](documentacion/proceso.md).

## Publicación

Cada push a `main` lanza el workflow **Deploy static site to GitHub Pages**. Los archivos CSS y JS llevan `?v=` en `index.html` para evitar la caché del navegador; hay que subir la versión en cada cambio.

## Criterio de documentación

Se diferencian las decisiones **confirmadas**, las **hipótesis**, las **propuestas** y los elementos **pendientes**. No se presentan como resultados las pruebas que todavía no se han realizado.
