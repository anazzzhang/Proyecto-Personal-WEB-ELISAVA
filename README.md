# ECHOES OF WHO I WAS
## A digital self-portrait

Proyecto web de Proyecto Personal — ELISAVA, desarrollado por Ana Zhang.

La propuesta explora cómo los rastros que dejamos en plataformas digitales participan en la construcción de nuestra identidad y en la manera en que recordamos quiénes hemos sido.

> Un viaje por mis rastros digitales para descubrir quién fui, entender quién soy y reconocer en qué me he convertido.

## Estado del proyecto

**Fase actual:** desarrollo de una segunda iteración visual y funcional. La estructura de scrolls sigue siendo provisional y la web no se considera terminada ni validada.

El objetivo de esta entrega es hacer visible un proceso que se pueda seguir y repetir: documentar las decisiones, las iteraciones de cada scroll, las pruebas y los cambios entre diseño y desarrollo.

## Checklist de entrega

- [x] Base documental: SOUL.md, CONTEXT.md, INSTRUCTIONS.md y LOG.md.
- [x] Fichas de los dos primeros scrolls trabajados a nivel conceptual, con responsable de decisión y verificación; la validación visual y externa queda indicada como pendiente.
- [x] Despliegue de GitHub Actions completado correctamente; queda la comprobación visual final de la URL en navegador.
- [ ] PDF final con enlaces a la web y al repositorio.

## Contenido del repositorio

- `index.html`, `style.css`, `script.js`: prototipo narrativo responsive v0.2, con dirección editorial monocromática e interacciones; pendiente de revisión visual y contraste con Figma.
- `SOUL.md`: criterio de colaboración, prioridades y rigor.
- `CONTEXT.md`: brief, concepto, materiales y estado actual.
- `INSTRUCTIONS.md`: procedimiento de trabajo y continuidad.
- `LOG.md`: único registro cronológico de sesiones.
- `documentacion/proceso.md`: metodología para documentar y repetir el proceso.
- `documentacion/fichas-de-scroll.md`: fichas de loop de cada scroll.
- `.github/workflows/pages.yml`: workflow para publicar el sitio con GitHub Pages.
- `herramientas/procesar_datos.py`: convierte las exportaciones de Spotify, Pinterest e Instagram en `data/echoes-data.js` (solo agregados). Las exportaciones en bruto no se suben.
- `data-views.js`: dibuja las secciones de datos reales.
- `deck.js`: tocadiscos vintage de la Sala de escucha y disco de la portada.
- `covers.js`: portadas de Spotify compartidas (tocadiscos, calendario, ruleta).
- `memory.js`: calendario de discos (la ruleta ya no se usa en la página).
- `visual.js`: anillo de portadas, archivo tipográfico en movimiento y desfile de discos.
- `game.js`: mini juego «¿En qué año lo escuchaba?».
- `portrait.js`: «Lo que el archivo ve de mí», seis rasgos calculados desde los datos.
- `echo.js`: «Tu eco», preguntas al visitante, su disco descargable y la cápsula del tiempo (.ics). Las respuestas no salen de su navegador.
- `scroll.js`: efectos de scroll con luz y tipografía.

## Regenerar los datos

```bash
python3 herramientas/procesar_datos.py \
  --spotify "RUTA/Spotify Extended Streaming History" \
  --spotify-log "RUTA/Spotify Technical Log Information" \
  --pinterest "RUTA/PINTEREST" \
  --instagram "RUTA/instagram-anazzzhang-FECHA"
```

## Estructura de trabajo provisional

1. Introduction
2. Research question
3. Digital traces
4. References
5. Narrative
6. Findings
7. Project concept

Esta secuencia recoge la estructura que se ha explorado hasta ahora. No es todavía una arquitectura definitiva.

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

El workflow de GitHub Actions está configurado para desplegar la carpeta raíz. La ejecución **Deploy static site to GitHub Pages** terminó correctamente (run 45506876303). Abre la URL de GitHub Pages para comprobar visualmente la carga y el comportamiento desde distintos dispositivos.

## Criterio de documentación

Se diferencian las decisiones **confirmadas**, las **hipótesis**, las **propuestas** y los elementos **pendientes**. No se presentan como resultados las pruebas que todavía no se han realizado.
