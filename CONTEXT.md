# CONTEXT — Contexto del proyecto

## Enunciado de la entrega
**Texto compartido por la autora:** «Comparte del proceso con el que estás construyendo tu web, las fichas del loop de cada scroll. Todo en tu repositorio de GitHub y con la web publicada en GitHub Pages. Se valora que el proceso se pueda seguir y repetir, no que la web esté acabada.»

La documentación y el desarrollo deben permitir que otra persona entienda qué se ha hecho, por qué, cómo se ha probado y cómo se puede repetir.

## Identificación
- **Título de trabajo:** ECHOES OF WHO I WAS — A digital self-portrait.
- **Autora:** Ana Zhang.
- **Asignatura:** Proyecto Personal — WEB ELISAVA.
- **Repositorio:** anazzzhang/Proyecto-Personal-WEB-ELISAVA.
- **Rama principal:** main.
- **Formato:** web narrativa que alterna scroll vertical y horizontal, visual e interactiva.
- **Herramienta de prototipado inicial:** Figma Desktop, marco de 1440 × 1024 px.

## Punto de partida conceptual
El proyecto investiga la relación entre identidad, memoria, nostalgia y rastros digitales. Parte de una pregunta personal: ¿cuánto de lo que fuimos sigue presente en nuestros datos y contenidos digitales, y cuánto queda fuera de nuestra memoria actual?

La web recorre esos fragmentos para observar cómo cambian los gustos, los intereses y la forma de representarnos, y cómo los algoritmos participan en esa construcción.

**Frase conceptual trabajada:** «Un viaje por mis rastros digitales para descubrir quién fui, entender quién soy y reconocer en qué me he convertido».

El tono buscado es introspectivo, personal, nostálgico y crítico, sin convertir la web en una simple recopilación de estadísticas.

## Material de investigación personal
- **Spotify:** historial musical y evolución de las escuchas.
- **Pinterest:** tableros, pins y búsquedas como archivo indirecto de intereses y referencias.
- **Instagram:** contenidos y señales de la selección algorítmica.

En sesiones anteriores se mencionaron métricas concretas de Pinterest. No publicarlas hasta volver a comprobar su exactitud, contexto y procedencia, y confirmar que la autora quiere compartirlas. Aplicar el mismo criterio a cualquier dato personal de las plataformas.

## Preguntas y ejes de investigación
- ¿Cómo cambian nuestros gustos y nuestra identidad con el tiempo?
- ¿Qué recuerdan las plataformas que nosotros ya hemos olvidado?
- ¿Hasta qué punto Pinterest funciona como una memoria visual indirecta?
- ¿Cómo influye el algoritmo en lo que vemos y en la imagen que construimos de nosotros mismos?
- ¿Qué ocurre cuando una plataforma conserva solo una parte de nuestra historia?

## Estructura narrativa actual (v3.2, 2026-12-09)
Tras varias iteraciones (siete scrolls provisionales → cuatro momentos del documento maestro → capítulos por plataforma → capítulos por temas), la web se organiza como una historia en siete capítulos:
1. **La pregunta**: ¿y si las plataformas recordaran versiones de mí que yo ya he olvidado?
2. **El archivo**: tres sitios donde dejé rastro (Spotify, Pinterest, Instagram), en scroll horizontal.
3. **El ritmo**: cuánto tiempo les di este año.
4. **Lo que cambió**: un año, tres huellas; tocadiscos; canciones olvidadas.
5. **Juega**: ¿en qué año lo escuchaba?
6. **El retrato**: lo que el archivo ve de mí y lo que no sabe.
7. **Y tú**: el visitante reflexiona sobre su propio archivo.

Las fichas de cada cambio están en `documentacion/fichas-de-scroll.md`; el detalle, en `LOG.md`.

## Dirección de diseño
- Construir una experiencia editorial y narrativa, no un dashboard de estadísticas.
- Tratar los datos como fragmentos de memoria y no como cifras aisladas.
- Dar sentido a la interacción, al ritmo del scroll y a las transiciones.
- Mantener una relación clara entre contenido, jerarquía, composición y movimiento.
- Evitar recursos nostálgicos genéricos si no responden a una decisión conceptual.
- La interacción y el movimiento deben ayudar a leer los rastros y relacionar pasado, presente y construcción de identidad; no ser decoración sin función.

## Método de trabajo
Cada scroll sigue un ciclo documentado:
**objetivo → contenido → composición → interacción → prueba → observación → iteración**.

En cada vuelta se registra qué se quería comprobar, qué se modificó, qué evidencia existe y qué decisión se tomó. No se marcan como realizadas pruebas que aún no se han hecho.

## Requisitos exactos de la entrega (actualizados 2026-11-25)
1. Carpeta del proyecto en GitHub con SOUL.md, CONTEXT.md, INSTRUCTIONS.md y LOG.md actualizado.
2. Fichas de loop: una por cada scroll trabajado, mínimo dos; cada ficha debe indicar quién decide y quién verifica el resultado.
3. Web publicada en GitHub Pages y funcionando.
4. Entrega final: PDF con enlace a la web y al repositorio.

La documentación debe distinguir entre trabajo conceptual, prototipo, implementación y validación. Dos fichas pueden documentar trabajo conceptual ya realizado, pero no se deben presentar como pruebas de diseño o test de usuario si no existen esas evidencias.

## Estado actual (2026-12-14)
- **Decisión v4 (2026-12-14):** la web usa solo Spotify; se descartan Pinterest e Instagram. Portada nueva: cielo nocturno en el que cada estrella es una canción (la luz de las estrellas como metáfora del pasado).

### Estado a 2026-12-09
- **Confirmado:** título, concepto, estructura en siete capítulos, dirección visual (monocroma, formas de disco, tipografía grande, scroll que cuenta una historia) y datos reales agregados de las tres plataformas.
- **Implementado y publicado:** v3.2 en GitHub Pages. Probado en escritorio (1440 y 1024 px, claro y oscuro) y móvil (390 px) con Playwright; reproducción de Spotify confirmada por la autora en su navegador.
- **Pendiente:** test con usuarios externos; prueba en un móvil real; PDF final; datos de Instagram de 2021 a 2026 (la autora ha pedido una descarga nueva que cubre ese periodo; falta incorporarla); revisión por la autora de los textos de «Mi lectura» del retrato y de las frases de narradora.
- **Fuentes de datos:** exportaciones de Spotify (historial ampliado, 27.08.2021–22.10.2026), Pinterest e Instagram (me gusta y guardados de 2025–2026; vistas de dos semanas de septiembre de 2026); «72.000 minutos» de Spotify Wrapped 2026, aportado por la autora.

## Criterios de evaluación del proceso
- **Trazabilidad:** que se entienda la evolución.
- **Repetibilidad:** que el método pueda aplicarse de nuevo a cada scroll.
- **Justificación:** que las decisiones tengan relación con el concepto y el contenido.
- **Evidencia:** capturas, prototipos, pruebas, enlaces y commits reales.
- **Honestidad:** distinguir lo realizado de lo pendiente.

## Documentos de referencia
- `SOUL.md`: personalidad, criterios de colaboración y toma de decisiones.
- `INSTRUCTIONS.md`: procedimiento operativo de continuidad.
- `LOG.md`: historial cronológico de sesiones.
- `documentacion/proceso.md`: metodología para repetir el loop.
- `documentacion/fichas-de-scroll.md`: fichas de cada scroll.
