# Remor d’estels
## el que el cel no oblida

Un autorretrat digital.

Proyecto web de Proyecto Personal — ELISAVA, desarrollado por Ana Zhang.

La propuesta explora cómo los rastros que dejamos en plataformas digitales participan en la construcción de nuestra identidad y en la manera en que recordamos quiénes hemos sido.

> Un viaje por mis rastros digitales para descubrir quién fui, entender quién soy y reconocer en qué me he convertido.

## Estado del proyecto (2026-12-16 · v6.16)

**Publicada** en GitHub Pages: https://anazzzhang.github.io/Proyecto-Personal-WEB-ELISAVA/

La web es una historia que alterna scroll vertical y horizontal, hecha solo con datos reales y agregados de Spotify (desde la v4 se descartan Pinterest e Instagram). La portada es un cielo nocturno: cada estrella es una canción y entre ellas flota una galaxia hecha de letras. Desde la v5 la web está en catalán, es minimalista (Instrument Serif/Sans, siempre de noche) y sigue una retícula de 12 columnas (añade `?grid` a la URL para verla); ningún texto mide menos de 12 px. Desde la v6 tiene un cielo de fondo en toda la página, música ambiente generada en el navegador y un «ding» en las estrellas. El detalle de cada cambio está en `LOG.md` y en `documentacion/fichas-de-scroll.md`.

## Checklist de entrega

- [x] Base documental: SOUL.md, CONTEXT.md, INSTRUCTIONS.md y LOG.md.
- [x] Fichas de loop de los scrolls trabajados, con quién decide y quién verifica.
- [x] Web publicada en GitHub Pages con despliegue automático desde `main`.
- [ ] Test con usuarios externos (pendiente).
- [x] PDF final con enlaces a la web y al repositorio (`documentacion/entrega/`).

## Estructura actual de la web

| | Capítulo | Scroll | Qué pasa |
|---|---|---|---|
| — | Portada | — | Cielo nocturno: 60 estrellas = las 60 canciones más escuchadas, y una galaxia de letras (nebulosas, galaxia espiral, cometa, Saturno, estrella) que se aparta del cursor. Al pasar por una estrella, su dato y un «ding»; al pulsar, zoom con la portada. |
| 01 | La pregunta | ↓ fijo | La pregunta se ilumina palabra a palabra dentro de un anillo de canciones olvidadas que se borran. |
| 02 | L’arxiu | → horizontal | Cuatro paneles: «Cinc anys dins dels meus auriculars», Escoltar, De nit, Tornar. |
| 03 | El ritme | ↓ fijo | 72.898 minutos (Spotify Wrapped 2026) contados con el scroll; días como puntos. 03B: el resto del Wrapped (top 2 %, cifras, top 5 de artistas y canciones, el disco del año, un momento por año). |
| 04 | El que va canviar | ↓ | 04A: tocadiscos de acrílico transparente, sin texto, con la mecánica a la vista (motor, correa, engranajes, placa, muelles) con música real y una estantería con los lomos de los 12 discos (dos por año; el grosor de cada lomo son las horas escuchadas). 04B: canciones que se quedaron atrás. |
| 05 | Joc | — | «En quin any l’escoltava?»: 6 rondas con discos. |
| 06 | El retrat | ↓ | «El que l’arxiu veu de mi»: seis rasgos con prueba y lectura; lo que el archivo no sabe. |
| 07 | I tu | ↓ | El visitante responde, genera su disco descargable y una cápsula del tiempo (.ics). |

Entre capítulos hay frases de narradora que entran con el scroll.

## Contenido del repositorio

```
index.html                   la página
css/style.css                estilos (bloques fechados por versión)
js/
  base/                      piezas comunes a toda la web
    script.js                barra de progreso, apariciones, notas de palabras, ?grid
    scroll.js                titulares que se enfocan y mapa lateral del recorrido
    sound.js                 música ambiente generativa, ding de las estrellas y controles de sonido
    covers.js                portadas de Spotify (oEmbed desde el navegador de quien visita)
    ascii.js                 portadas en ASCII animado dentro de los discos
  cel/                       el cielo
    sky.js                   estrellas de la portada: tarjeta, constelación y zoom
    sky-cosmos.js            galaxia de letras de la portada
    bg-cosmos.js             cielo de fondo de toda la web (estrellas de píxel, polvo, estrella fugaz)
  capitols/                  un archivo por capítulo
    visual.js                pregunta (01), archivo horizontal (02) y contador del ritmo (03)
    data-views.js            días del Wrapped (03) y canciones olvidadas (04B)
    deck.js                  tocadiscos y estantería de lomos (04A), con Spotify Embed
    game.js                  juego «En quin any l’escoltava?» (05)
    portrait.js              el retrato (06)
    wrapped.js               «El meu Wrapped» (03B)
    echo.js                  «El teu eco» (07); las respuestas no salen del navegador
data/echoes-data.js          datos agregados (los genera herramientas/procesar_datos.py)
data/wrapped-2026.js         datos del Spotify Wrapped 2026, copiados a mano de las capturas de la autora
herramientas/
  procesar_datos.py          exportación de Spotify → data/echoes-data.js
  depurar_css.py             quita de css/style.css las reglas que ya no usa la página
documentacion/
  proceso.md                 cómo se trabaja cada scroll y quién decide
  fichas-de-scroll.md        fichas de cada cambio
  entrega/                   PDF de la entrega final, su HTML de origen y las capturas
SOUL.md · CONTEXT.md · INSTRUCTIONS.md · LOG.md   documentos de la asignatura (en la raíz)
.github/workflows/pages.yml  publicación en GitHub Pages (solo index, css, js y data)
```

## Privacidad

Solo se publican cifras agregadas y nombres de artistas, canciones, discos y etiquetas. Nunca se publican mensajes, contactos, nombres de otros usuarios, ubicaciones, búsquedas, fotos ni categorías publicitarias personales. Las exportaciones en bruto no se suben (`.gitignore`).

## Regenerar los datos

```bash
python3 herramientas/procesar_datos.py \
  --spotify "RUTA/Spotify Extended Streaming History" \
  --spotify-log "RUTA/Spotify Technical Log Information"
```

Después de quitar piezas de la web, `python3 herramientas/depurar_css.py --dry-run` dice cuánto CSS sobra (sin `--dry-run`, lo quita).

## Cómo seguir el proceso

1. Leer `SOUL.md`, `CONTEXT.md` e `INSTRUCTIONS.md`.
2. Consultar la entrada más reciente de `LOG.md`.
3. Revisar la ficha del scroll que se vaya a trabajar.
4. Registrar objetivo, contenido, interacción, transición y prueba.
5. Prototipar el cambio directamente en HTML, CSS y JavaScript y comprobarlo en escritorio y móvil.
6. Publicarlo y revisarlo en el navegador: se conserva, se ajusta o se descarta.
7. Actualizar la ficha y añadir el cambio a `LOG.md`.

Consulta [el proceso y las fichas de scroll](documentacion/proceso.md).

## Publicación

Cada push a `main` lanza el workflow **Deploy static site to GitHub Pages**. Solo se publica la web (index, `css/`, `js/`, `data/`). Los archivos CSS y JS llevan `?v=` en `index.html` para evitar la caché del navegador; hay que subir la versión en cada cambio.

## Criterio de documentación

Se diferencian las decisiones **confirmadas**, las **hipótesis**, las **propuestas** y los elementos **pendientes**. No se presentan como resultados las pruebas que todavía no se han realizado.
