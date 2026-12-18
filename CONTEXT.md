# CONTEXT — Contexto del proyecto

## Enunciado de la entrega
**Texto compartido por la autora:** «Comparte del proceso con el que estás construyendo tu web, las fichas del loop de cada scroll. Todo en tu repositorio de GitHub y con la web publicada en GitHub Pages. Se valora que el proceso se pueda seguir y repetir, no que la web esté acabada.»

La documentación y el desarrollo deben permitir que otra persona entienda qué se ha hecho, por qué, cómo se ha probado y cómo se puede repetir.

## Identificación
- **Título (desde el 15.12.2026):** *Remor d’estels — el que el cel no oblida*, elegido por la autora. Nombre de trabajo anterior: ECHOES OF WHO I WAS — A digital self-portrait.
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
- **Spotify (único material de la web desde la v4, 2026-12-14):** historial ampliado de escuchas (27.08.2021–17.12.2026; actualizado el 19.12.2026), registro técnico (daylists) y el Spotify Wrapped 2026 de la autora (72.898 minutos, top 5, el disco del año y un momento por año), copiado de sus capturas del 16.12.2026; antes solo se usaba la cifra redondeada «72.000 minutos».
- **Pinterest e Instagram:** se exploraron hasta la v3.2 y se descartaron en la v4 para centrar la historia en la música. Sus datos ya no se generan ni se publican.

## Preguntas y ejes de investigación
- ¿Cómo cambian nuestros gustos y nuestra identidad con el tiempo?
- ¿Qué recuerdan las plataformas que nosotros ya hemos olvidado?
- ¿Qué dice de mí lo que escucho, cuándo lo escucho y lo que dejo de escuchar?
- ¿Cómo me nombra el algoritmo (daylists) y coincide con quien soy?

## Estructura narrativa actual (v6.10, 2026-12-14)
La web está en catalán, es siempre de noche y alterna scroll vertical y horizontal:
- **Portada · el cielo:** 60 estrellas = las 60 canciones más escuchadas (la luz de una estrella como metáfora del pasado); galaxia de letras que se aparta del cursor; «ding» al pasar por una estrella.
1. **La pregunta:** «I si les plataformes recordessin versions de mi que jo ja he oblidat?», con un anillo de canciones olvidadas.
2. **L’arxiu:** scroll horizontal (escoltar, de nit, tornar).
3. **El ritme:** 72.898 minutos del Wrapped 2026 y «El meu Wrapped» (top 5, el disco del año, un momento por año).
4. **El que va canviar:** tocadiscos de acrílico transparente, sin texto, con la mecánica a la vista (motor, correa, engranajes, placa, muelles) con música real y una estantería con los lomos de los 12 discos (dos por año; el grosor de cada lomo son las horas escuchadas); canciones que se quedaron atrás.
5. **Joc:** «En quin any l’escoltava?».
6. **El retrat:** lo que el archivo ve de mí y lo que no sabe.
7. **I tu:** el visitante responde y se lleva su disco.
En toda la web: cielo de fondo, música ambiente generada en el navegador con controles de sonido, cabecera que se esconde al bajar.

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

## Requisitos exactos de la entrega (actualizados 2026-12-15)
1. Carpeta del proyecto en GitHub con SOUL.md, CONTEXT.md, INSTRUCTIONS.md y LOG.md actualizado.
2. Fichas de loop: una por cada scroll trabajado, mínimo dos; cada ficha debe indicar quién decide y quién verifica el resultado.
3. Web publicada en GitHub Pages y funcionando.
4. **Miércoles 16.12.2026:** presentación del proyecto a la clase (5 minutos) y entrega online.
5. **Entrega online:** PDF con el enlace final al repositorio y a la web operativa, que responda a cuatro preguntas: qué papel ha tenido la IA en el proyecto, cómo se ha trabajado, qué mejoraría de la web y qué mejoraría de la clase.

La documentación debe distinguir entre trabajo conceptual, prototipo, implementación y validación. Dos fichas pueden documentar trabajo conceptual ya realizado, pero no se deben presentar como pruebas de diseño o test de usuario si no existen esas evidencias.

## Estado actual (2026-12-15)
- **Implementado y publicado:** v6.22 en GitHub Pages (https://anazzzhang.github.io/Proyecto-Personal-WEB-ELISAVA/). Comprobado con Playwright en escritorio (1440 y 1280 px) y móvil (390 px): sin errores de JavaScript, capturas antes/después de cada limpieza. La reproducción de Spotify la confirmó la autora en su navegador (v0.8.1).
- **Confirmado:** concepto, estructura, solo Spotify, catalán, estética nocturna y monocroma con Instrument Serif/Sans, retícula de 12 columnas (márgenes `--m`, separación `--g`), texto de 12 px como mínimo e interlineado de 1,45 en los textos pequeños (v6.22).
- **Entrega:** borrador del PDF final en `documentacion/entrega/Remor-destels-entrega-final-Ana-Zhang.pdf` (respuestas redactadas a partir del LOG para que la autora las revise y las haga suyas).
- **Pendiente:** test con usuarios externos; prueba en un móvil real; revisión por la autora de los textos de «La meva lectura» del retrato y de las frases de narradora; decisión sobre «encara no eres» (es correcto en catalán; hay una alternativa propuesta).

### Historial de estado
- **2026-12-14 · v4:** la web usa solo Spotify; se descartan Pinterest e Instagram. Portada nueva: cielo nocturno.
- **2026-12-09 · v3.2:** siete capítulos con datos de Spotify, Pinterest e Instagram; probada en escritorio y móvil con Playwright.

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
