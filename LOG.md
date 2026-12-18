## 2026-12-19 — Datos de Spotify actualizados hasta el 17.12.2026 (v6.28)

- Ana sube una exportación nueva del historial ampliado de Spotify, más larga que la anterior.
- **Nueva exportación:** 77.320 registros (antes 73.067), del 27.08.2021 al **17.12.2026** (antes terminaba el 22.10.2026).
- `data/echoes-data.js` regenerado con `herramientas/procesar_datos.py`. El registro técnico (daylists) no ha cambiado.
- **Lo que cambia en la web (todo se calcula solo a partir de los datos):**
  - total: 3.177 h → **3.379 h**;
  - 2026: 1.144 h → **1.347 h**; 24.986 → 29.238 reproducciones; 1.353 → 1.560 artistas;
  - top 5 de 2026: Daniel Caesar (100,3 h), Tate McRae, **Bad Bunny pasa delante de BTS**, BTS, Malcolm Todd;
  - discos de 2026: SO CLOSE TO WHAT??? (deluxe) 48,0 h y DeBÍ TiRAR MáS FOToS 31,0 h (el grosor de sus lomos se actualiza);
  - escucha de madrugada en 2026: 30 → **29** de cada 100 canciones;
  - BTS sigue siendo el único artista en el top 5 los seis años, así que el texto del retrato sigue siendo cierto.
- No hay cifras escritas a mano en la web que dependan de esta exportación; el bloque del Wrapped (03B) usa sus propios datos y no cambia.
- CONTEXT actualizado con el nuevo rango de fechas.
- Comprobado en escritorio y móvil: sin errores, ningún texto por debajo de 12 px, sin desbordamiento.

---

## 2026-12-16 (12) — Menos frases (v6.27)

- Ana: «quita de la web algunas frases para reducir un poco el contenido».
- Se eliminan o acortan las frases secundarias (notas técnicas, aclaraciones y textos que repetían lo que ya se ve):
  - **03A:** la nota «Spotify Wrapped 2026. La meva exportació (fins al…) suma 1.144 h d’aquell any» queda en «Spotify Wrapped 2026.».
  - **03B:** fuera la nota final «Dades del meu Spotify Wrapped 2026, copiades de les captures…», «Reproduccions ponderades.» y «Vegades que les vaig escoltar.». Se mantiene «Tate McRae: estic al 0,1 % dels seus fans».
  - **04B:** la lista de canciones que se quedaron atrás pasa de 10 a 5.
  - **06 · Un retrat possible:** el párrafo resumen, que repetía los rasgos de arriba, queda en una frase: «Un retrat possible, no l’únic: fet del que vaig escoltar, no del que vaig sentir.»
- Se mantienen la nota de privacidad, las frases de la narradora, los rasgos del retrato y las instrucciones para pedir los datos.
- Sin errores; la retícula sigue cuadrada.

---

## 2026-12-16 (11) — «El retrat»: texto alineado (v6.26)

- Ana (captura de 06 · El retrat): «el texto que esté bien alineado».
- Causa: el título del rasgo abierto se desplazaba 8 px a la derecha (efecto al pasar el cursor y al abrirlo), así que quedaba descuadrado respecto a «LA PROVA» y al texto de debajo.
- Ahora el título no se mueve: título, «LA PROVA» y texto empiezan exactamente en la columna 2 (194 px a 1440; también en móvil). Al pasar el cursor, el título se subraya en lugar de desplazarse.
- El número (01, 02, 03) se alinea con el título por la línea base.

---

## 2026-12-16 (10) — Lomos blancos, negros y grises que se iluminan (v6.25)

- Ana: «que los discos sean blancos, negros, grises, y se iluminen cuando pase el cursor por encima».
- Los 12 lomos alternan solo tres tonos: blanco roto, negro y gris (fuera el color de las portadas y los lomos de contorno).
- **Al pasar el cursor** (o con el teclado), el lomo sube como antes y además se ilumina: el blanco se vuelve blanco puro con un halo, el gris se aclara con un borde de luz y el negro se enciende con un filo blanco y un resplandor suave.
- Comprobado en escritorio y móvil, sin errores.

---

## 2026-12-16 (9) — Tocadiscos sin texto y con más mecánica a la vista (v6.24)

- Ana: «elimina el texto del tocadiscos y añade más mecanismo en la translucidez».
- **Fuera todo el texto del tocadiscos:** «remor», «model 33 · acrílic», los rótulos «PCB» y «MOTOR», «PITCH», el valor del pitch, el año y el título de la etiqueta del disco.
  - START/STOP pasa a ser un icono (▶ / ■), con su descripción para lectores de pantalla.
  - El valor del pitch sigue existiendo para lectores de pantalla, pero no se ve.
  - Si no carga la portada, la etiqueta del disco queda lisa.
  - El botón «CRUIXIT · ON/OFF» sale del tocadiscos y pasa a la columna de la derecha, junto a la línea de lo que suena.
- **Más mecánica visible a través del acrílico** (SVG, líneas finas):
  - rodamiento de bolas bajo el eje del plato;
  - tren de dos engranajes junto al plato y un sensor de velocidad;
  - transformador de alimentación y dos conectores RCA en el borde trasero;
  - condensadores y disipador junto a la placa, con un LED;
  - muelles de suspensión en las esquinas y el muelle antiskating junto al brazo;
  - refuerzos del chasis y más cables.
  - **Mientras suena:** giran los engranajes (en sentidos opuestos) y el rodamiento, y el LED se enciende y parpadea (además de la correa y la polea). Sin animación si el sistema pide movimiento reducido.
- Comprobado en escritorio y móvil: ningún texto visible dentro del tocadiscos, sin errores ni desbordamiento.

---

## 2026-12-16 (8) — Fuera textos que sobraban (v6.23)

- Ana: «quita “recorregut”, “un autorretrat digital”, “spotify 2021-2026”, “elisava 2026”».
- Fuera la etiqueta «RECORREGUT» del índice lateral (se quedan los números 01–07, que siguen llevando a cada capítulo).
- Fuera «UN AUTORRETRAT DIGITAL · SPOTIFY 2021—2026» encima del título de la portada.
- Fuera «ELISAVA · 2026» de la cabecera (sigue en el pie de página).
- Estilos que ya no se usan eliminados con `depurar_css.py`.

---

## 2026-12-16 (7) — Retícula, alineación, interlineado y texto de 12 px como mínimo (v6.22)

- Ana: «alinea el tocadiscos con los discos de arriba a abajo; para toda la web, una retícula buena, textos bien interlineados y alineados; tamaño mínimo 12 pt». Se confirmó con ella que «12» quiere decir **12 px** en pantalla (12 pt serían 16 px).
- **Tamaño mínimo de 12 px:** todos los tamaños de letra por debajo de 12 px (83 reglas: etiquetas, menú, años, notas, rótulos del tocadiscos, lomos) pasan a 12 px. Comprobado con un script que recorre todos los textos visibles: ninguno mide menos de 12 px en 390, 1024 y 1440.
  - Excepción documentada: los rótulos «PCB» y «MOTOR» del dibujo del tocadiscos están en unidades del SVG; miden 12 px reales o más a partir de 1200 px de ancho y por debajo se ocultan.
  - En los lomos, el título se reduce como mucho hasta 12 px; si aun así no cabe, se corta con puntos suspensivos.
- **Interlineado:** los textos de 12–16 px que no tenían interlineado ahora tienen 1,45; los títulos que se parten en dos líneas en listas (Wrapped, canciones olvidadas, artistas) tienen 1,3. Comprobado con un script que mide las líneas reales.
- **04A alineado:** el tocadiscos ocupa las columnas 1–7 y la colección las 8–12. El lado derecho tiene la misma altura que el tocadiscos: la estantería empieza a la altura de su borde superior y la última línea de texto acaba en su borde inferior (comprobado en 1280, 1440 y 1920).
- **Retícula en toda la web** (márgenes `--m` y separación `--g` comunes, 12 columnas):
  - Las listas (canciones olvidadas, «El retrat», «Els anys d’abans») ponen el número en la columna 1 y el texto desde la columna 2.
  - Las dos listas del Wrapped empiezan en las columnas 1 y 7.
  - La nota de privacidad empieza en la columna 3, como los encabezados de datos.
  - «No som un arxiu tancat» empieza en la columna 7.
  - El pie de página va en tres columnas de la retícula (1, 5 y 10).
  - La pregunta grande del inicio ocupa exactamente las columnas 3–10.
  - Los encabezados de bloque alinean la etiqueta y la indicación por la línea base.
  - Comprobado con un script que mide el borde de cada título, etiqueta y párrafo contra las columnas (1280, 1440, 1920).
- Móvil: los encabezados de bloque se apilan en lugar de partirse en dos columnas estrechas; «CRUIXIT» vuelve debajo del tocadiscos; START/STOP más grande.
- Sin errores ni desbordamiento horizontal en 390, 1024, 1280 y 1440.

---

## 2026-12-16 (6) — La colección como estantería de lomos (v6.21)

- Ana (con una referencia de lomos de libros de tipografías): «quiero que sea de discos».
- **La colección ahora es una estantería:** los discos están de canto y solo se ven los lomos, apoyados sobre una línea (la balda).
  - Son **12 discos, dos por año** (antes seis): los dos álbumes más escuchados de cada año, de 2021 a 2026.
  - **El grosor de cada lomo es proporcional a las horas escuchadas** de ese disco (dato real). Debajo: «LA COL·LECCIÓ · 12 DISCOS» y «GRUIX DEL LLOM = HORES ESCOLTADES».
  - En cada lomo: el título en vertical, el artista en pequeño y el año abajo (21…26).
  - Para dar ritmo, los lomos alternan cuatro acabados (color de la portada, papel crema, negro, solo contorno) y tres letras (serif, serif cursiva, sans en mayúsculas); algunas alturas varían un poco.
  - El título se ajusta de tamaño hasta caber entero, sin puntos suspensivos, en cualquier pantalla.
  - El último disco queda inclinado, apoyado al final de la balda.
- **Interacción igual que antes:** al pasar el cursor el lomo sube (se «saca» el disco); se pone en el plato pulsándolo o arrastrándolo; el hueco del que está en el plato queda como un contorno con «AL PLAT», que brilla con la música.
- El título del bloque pasa a «04A · DOS DISCOS PER ANY».
- Se eliminan los estilos de la cuadrícula de fundas (`depurar_css.py`).
- README, CONTEXT y PDF actualizados.
- Comprobado en escritorio (1440) y móvil (390): sin errores ni desbordamiento.

---

## 2026-12-16 (5) — Tocadiscos de acrílico transparente y colección de fundas (v6.19–v6.20)

- Ana: «más elegante; por translúcido me refiero a que se vea la mecánica del tocadiscos; y los discos, mejor que sean solo las cajas».
- **Tocadiscos de metacrilato** (sustituye el vidrio oscuro y lo «mono» de la v6.17–6.18):
  - Una capa SVG dentro de la carcasa dibuja la mecánica que se ve a través: borde interior del acrílico, cuatro tornillos, subplato con radios (debajo del plato), correa alrededor del plato, motor con polea, placa (PCB) con chips y pistas, y cables del brazo a la placa y de la placa al motor y al START. Rótulos pequeños «PCB» y «MOTOR».
  - Líneas crema muy finas; el plato es un anillo de vidrio.
  - El brazo vuelve a ser una línea fina; el contrapeso es una cápsula pequeña.
  - Fuera las patitas, el adhesivo «33⅓» y el balanceo.
  - **Mientras suena,** la correa corre y la polea del motor gira.
- **La colección son solo las fundas:** una cuadrícula de 3 × 2 portadas cuadradas, sin vinilos ni perspectiva.
  - Debajo de cada una: título (en serif), artista y año.
  - Al pasar el cursor, la funda sube y recupera el color.
  - La que está en el plato queda como una funda vacía (contorno) con «AL PLAT», que brilla con la música.
  - Se elimina el código de la pila en perspectiva (`layoutStack`) y sus estilos (53 reglas, con `depurar_css.py`).
- **Corregido:** quedaba una regla antigua que añadía «· EN EL PLATO» (en castellano) al título del disco que suena.
- README, CONTEXT y PDF actualizados («colección de fundas»).
- Comprobado en escritorio y móvil sin errores ni desbordamiento.

---

## 2026-12-16 (4) — Tocadiscos translúcido y discos arreglados (v6.18)

- Ana: «arregla los discos y el tocadiscos, hazlo translúcido, que siga la estética de la web».
- **Tocadiscos de vidrio oscuro:** se mantienen las formas redondas y las patitas de la v6.17, pero:
  - la carcasa es translúcida, con desenfoque (`backdrop-filter`): se ven el cielo y las estrellas a través;
  - un borde fino de luz y una línea de brillo arriba;
  - el plato es un anillo de vidrio y el brazo, una línea crema con un brillo suave;
  - el START/STOP, el «33⅓», el pitch y «CRUIXIT» son de contorno; al pulsarlos se rellenan de crema.
- **Discos de la colección:**
  - menos inclinados (66° en lugar de 76°), así el vinilo y su etiqueta se ven mejor;
  - las etiquetas a todo color;
  - las barras de nombre son de vidrio, más anchas que el disco, para que quepan el título y el artista enteros, y al pasar el cursor se encienden.
- **Corregido:** en el móvil la colección ensanchaba la página (columna de la rejilla sin `minmax(0, …)`); ya no hay desbordamiento. El botón «CRUIXIT» pasa debajo del tocadiscos para no tapar el brazo.
- Comprobado en escritorio y móvil sin errores.

---

## 2026-12-16 (3) — Tocadiscos más mono (v6.17)

- Ana: «haz el tocadiscos más mono».
- Carcasa crema cálida, esquinas muy redondeadas y relieve suave (luz arriba, sombra abajo), con dos **patitas** debajo.
- La marca pasa a «remor✶» en Instrument Serif cursiva, con «model 33» pequeño debajo.
- Un adhesivo redondo «33⅓» un poco torcido.
- Plato con borde crema. El brazo es más grueso, con las puntas redondas, el contrapeso redondo y la cápsula redondeada.
- El START/STOP es un botón redondo «de caramelo» que se hunde al pulsarlo.
- La luz es un punto redondo que brilla cálido y parpadea mientras suena.
- El pitch es un carril redondo con una perla, y «CRUIXIT» un botón píldora.
- **Mientras suena,** el tocadiscos se balancea un poco y la ✶ de la marca gira. Con «reducir movimiento» no se anima nada.
- Comprobado en escritorio y móvil sin errores.

---

## 2026-12-16 (2) — Fuera el «jo musical» y repositorio limpio (v6.16)

- Ana pidió quitar «edat d’escolta», «estat sonor», «lloc d’escolta» y «gènere» de 03B. Del bloque «El meu jo musical» solo queda **el disc de l’any**, como una línea propia: *SO CLOSE TO WHAT??? (deluxe)* · Tate McRae · 2.441 minuts. Los cuatro datos también salen de `data/wrapped-2026.js`.
- **Limpieza del repositorio** (lo que ya no servía):
  - Fuera `documentacion/arxiu/`: el documento maestro de noviembre (estructura con Spotify, Pinterest e Instagram) y los textos de la v1.1 (web en castellano). Siguen en el historial de Git (commit 6a52fdf).
  - `depurar_css.py` quita las reglas del bloque eliminado (7 reglas).
  - `documentacion/proceso.md` puesto al día: nombre nuevo, solo Spotify, prototipado directo en la web desde la v1, quién hace qué (Claude en el desarrollo; ChatGPT aparece en SOUL e INSTRUCTIONS como revisor), publicación solo de la web y estado actual. Antes decía Figma, tres plataformas y v0.1.
  - README: estado v6.16, PDF marcado como hecho, árbol con `documentacion/entrega/` y los pasos reales del proceso, sin Figma.
  - CONTEXT y PDF de entrega sin el «jo musical».
- Se mantienen las reglas de `.gitignore` de Pinterest e Instagram: aunque ya no se usan, impiden subir por error esas exportaciones en bruto.
- Comprobado en escritorio y móvil sin errores.

---

## 2026-12-16 — Más datos del Spotify Wrapped 2026 (v6.15)

- Ana compartió 20 capturas de su Spotify Wrapped 2026 (1 de enero – 15 de noviembre) y pidió más datos del Wrapped en la web.
- **03A:** la cifra pasa de «72.000» (redondeada) a la real, **72.898 minutos** (51 días sencers). El contador termina en la cifra exacta.
- **03B · El meu Wrapped** (nuevo, `js/capitols/wrapped.js` + `data/wrapped-2026.js`):
  - **Frase:** «Al 2 % d’oients que més escolten: més que 988 milions de persones».
  - **Cuatro cifras** que cuentan al entrar en pantalla: 1.274 artistes · 2.841 cançons · 324 gèneres · 62 playlists.
  - **Dos rankings con barras:**
    - top 5 de artistas (Tate McRae, Bad Bunny, Daniel Caesar, BTS, Malcolm Todd; reproducciones ponderadas). Tate McRae: «estic al 0,1 % dels seus fans»;
    - top 5 de canciones (Housewife 146, NOBODY’S GIRL 91, ANYTHING BUT LOVE 91, Perro 70, TIT FOR TAT 69).
  - **«El meu jo musical, segons Spotify»**, traducido al catalán: edat d’escolta 20 · estat sonor «Relació a distància» · lloc d’escolta «Una limusina amb drama extra i espai per a les cames» · gènere K-pop · disc SO CLOSE TO WHAT??? (deluxe), 2.441 minuts.
  - **«I els anys d’abans»:**
    - 2023: «Like Crazy» de Jimin, 545 min;
    - 2024: «HIT ME HARD AND SOFT» de Billie Eilish, 2.047 min; «SKINNY» sigue sonando;
    - 2025: ROSALÍA, 1.487 min y 116 veces «Dios Es Un Stalker».
- **Privacidad:** no se usan las imágenes del Wrapped (fotos de artistas). Las playlists no se nombran porque algunas tienen nombres personales; solo se da su número.
- **Fuente:** los datos se han copiado a mano de las capturas (no salen de la exportación) y están en un archivo aparte, con su fuente.
- README, CONTEXT y PDF de entrega actualizados con la cifra nueva.
- Comprobado en escritorio y móvil: sin errores ni desbordamiento horizontal. Los rankings y las barras entran escalonados.

---

## 2026-12-15 (5) — Constelaciones que crecen como un árbol (v6.14)

- Ana subió otra versión de `sky.js`. Se integra en `js/cel/sky.js` cambiando solo el comentario de cabecera, que aún decía «ECHOES OF WHO I WAS».
- Cambia la animación de la constelación: el árbol (Prim, sin cruces) se recorre en anchura desde la estrella más escuchada. **Nivel a nivel**, todas las líneas de un mismo nivel crecen a la vez desde su estrella madre, durante 0,3 s cada nivel. Los círculos de cada nivel se encienden cuando llegan sus líneas. El árbol crece al mismo compás, como una rama.
- Comprobado: a media animación las líneas están a medio dibujar y al acabar quedan completas en constelaciones de 1 a 11 líneas. Sin errores.

---

## 2026-12-15 (4) — Menos BTS, más artistas (v6.13)

- Ana: «reduce la palabra BTS o que no aparezca tanto; reparte algunos artistas».
- En el texto visible de la página, «BTS» aparecía 5 veces; ahora aparece 2 (en la lista de artistas más escuchados de 02 y como una fila más del panel «Tornar»).
- **02 · Tornar:** antes era un panel solo de BTS (sus horas año a año). Ahora muestra los **8 artistas que volvieron a mi top 5 en más de un año**, con un punto por año (lleno si ese año estaban):
  - BTS (6 años);
  - ENHYPEN, TOMORROW X TOGETHER, SEVENTEEN, Jung Kook, Bad Bunny, Tate McRae y Daniel Caesar (2 años cada uno).
  - Se calcula a partir de los datos, sin escribir nada a mano.
- **06 · El retrat:**
  - El rasgo «moltes llengües» compara el artista más escuchado del primer y del último año (ENHYPEN → Daniel Caesar), en lugar de listas en las que BTS salía dos veces.
  - El rasgo «sempre torna als mateixos llocs» habla de los 8 artistas que vuelven y cierra con «Només un hi és els 6 anys», sin repetir el nombre.
- Comprobado en escritorio y móvil sin errores.

---

## 2026-12-15 (3) — Constelaciones sin cruces y fuera «Echoes of who I was» (v6.12)

- Ana subió una versión nueva de `sky.js`, que se integra tal cual en `js/cel/sky.js`. Cambia cómo se dibuja la constelación de cada año:
  - Antes era una sola línea que iba de estrella en estrella por la más cercana y podía cruzarse.
  - Ahora es un **árbol de expansión mínimo** (algoritmo de Prim) sobre las estrellas del año: las líneas nunca se cruzan, porque el árbol mínimo euclídeo está dentro de la triangulación de Delaunay.
  - Cada línea se dibuja por separado y se enciende en secuencia a partir de la estrella más escuchada.
- Ana pidió **quitar «Echoes of who I was»**. Sale del pie de la web, de la portada del PDF, del README y de los encabezados de los archivos de código. Las claves internas (`ECHOES_DATA`, `echoes-…`) y el nombre del repositorio no cambian, porque no se ven y cambiarlos rompería enlaces y preferencias guardadas.
- PDF regenerado.
- Comprobado: constelaciones de 2, 6 y 12 estrellas (con 1, 5 y 11 líneas) sin errores; el pie dice «REMOR D’ESTELS — EL QUE EL CEL NO OBLIDA».

---

## 2026-12-15 (2) — Título nuevo: «Remor d’estels» (v6.11)

- Ana pidió un título más original, en catalán y más poético. Tras varias rondas de propuestas eligió **«Remor d’estels»** («murmullo de estrellas») con el subtítulo **«el que el cel no oblida»**.
- Cambiado en:
  - la web: pestaña del navegador, descripción y título para redes, logo de la cabecera, título de la portada (con el subtítulo en cursiva, más pequeño), marca del tocadiscos («REMOR») y pie de página;
  - el disco y la cápsula del tiempo (.ics) del capítulo 07;
  - el PDF de entrega (`Remor-destels-entrega-final-Ana-Zhang.pdf`, con la captura de la portada nueva);
  - README y CONTEXT.
- «Echoes of who I was» queda como nombre de trabajo: en el pie de la web (en gris) y en la portada del PDF, para que en clase se reconozca el proyecto. No se cambian el repositorio ni las claves internas (`echoes-…`).
- Comprobado a 1440, 1024 y 390 px: el título cabe en dos líneas en el móvil y el logo cabe en la cabecera. Sin errores.

---

## 2026-12-15 — Entrega final: PDF y CONTEXT al día

- Enunciado de la entrega (compartido por Ana):
  - Presentación a la clase el miércoles 16 (5 minutos) y entrega online.
  - PDF con el enlace final al repositorio y la web operativa.
  - Archivos LOG, CONTEXT, SOUL e INSTRUCTIONS.
  - Respuestas a cuatro preguntas: papel de la IA, cómo se ha trabajado, qué mejoraría de la web y qué mejoraría de la clase.
- `documentacion/entrega/`:
  - `Echoes-entrega-final-Ana-Zhang.pdf` (4 páginas A4): portada con los enlaces a la web, al repositorio y a los cuatro documentos; la web en siete capítulos, con dos capturas; las cuatro respuestas.
  - El HTML del que sale el PDF (`entrega-final.html`) y las capturas (`img/`).
- **Respuestas:** borrador en primera persona escrito a partir del LOG (147 commits, 65 entradas, 40 fichas, v0.5 → v6.10). Las cifras y hechos están comprobados en el repositorio. Las opiniones (sobre todo la pregunta 4, sobre la clase) son propuestas para que Ana las revise y las haga suyas.
- `CONTEXT.md` al día:
  - Material solo de Spotify y estructura v6.10.
  - Requisitos de la entrega del 16.12.
  - Estado y pendientes: test con usuarios, móvil real, revisión de textos y decisión sobre «encara no eres».

---

## 2026-12-14 (20) — Estrellas bien repartidas (v6.10)

- Ana: algunas estrellas estaban demasiado juntas y costaba abrirlas.
- `js/cel/sky.js`, nueva función `place()`. Cada estrella sale de su sitio de siempre dentro de la franja de su año y después se separa de las vecinas hasta dejar una distancia mínima: unos 52–78 px en escritorio (según el ancho) y 34 px en móvil. Nunca sale de la franja de su año ni de la altura del cielo. El resultado es siempre el mismo cielo.
- Distancia mínima medida entre dos estrellas, antes → después:
  - 1440 px: 4 px → 65 px
  - 1280 px: 3,5 px → 58 px
  - móvil: 2 px → 32 px
- Parejas a menos de 30 px, antes → después: 8, 11 y 65 → 0 en los tres tamaños.

---

## 2026-12-14 (19) — Portada: versión de `sky.js` de Ana (v6.9)

- Ana subió su propia versión de `sky.js` y se integra tal cual en `js/cel/sky.js`. Cambios respecto a la anterior:
  - **60 estrellas** en lugar de 180 (las 60 canciones más escuchadas). La leyenda queda así: encara sona 49 · de matinada 8 · ja no sona 2 · nova d’aquest any 1.
  - **Memoria:** las estrellas solo existen en la página mientras el cielo está en pantalla. Al salir se vacían y al volver se encienden otra vez en orden cronológico, como en una carga nueva.
  - **Área de acierto invisible** de 16 px alrededor de cada estrella: es más fácil pasar el cursor por encima.
  - **La constelación se queda** mientras el cursor sigue dentro de su zona (con un margen de 60 px) y no se vuelve a dibujar si pasas a otra estrella del mismo año.
  - El zoom se cierra al momento y ya no hay paralaje de las estrellas con el cursor.
- Se mantiene el «ding» de la v6.3, que ya venía en su archivo.
- `index.html` (etiqueta accesible «60 estrelles») y README actualizados. Los datos siguen guardando 180 canciones porque el retrato (06) usa la lista completa para «la canción que más repito».
- Comprobado en escritorio y móvil: 60 estrellas, tarjeta, zoom, vaciado al salir y nuevo encendido al volver, sin errores.

---

## 2026-12-14 (18) — Cabecera mágica (v6.8)

- Petición de Ana: un «magic header» que desaparezca al hacer scroll hacia abajo.
- `js/base/script.js`: la cabecera se esconde hacia arriba al bajar y vuelve al subir. Para que un temblor del scroll no la haga parpadear, cuenta el desplazamiento acumulado: unos 36 px bajando para esconderse y 24 px subiendo para volver.
- Siempre visible arriba del todo (primeros 90 px) y cuando tiene el foco del teclado. Con el ratón, vuelve también al acercarlo al borde superior de la pantalla.
- La indicación de sonido se esconde con la cabecera. Con «reducir movimiento» aparece y desaparece sin animación.
- Comprobado: baja → escondida; sube → visible; ratón arriba → visible; arriba del todo → visible. Sin errores.

---

## 2026-12-14 (17) — Revisión del catalán y carpetas (v6.7)

- Ana pidió cuidado con los errores de traducción (cita «Quina cançó posaves per ser algú que encara no eres?») y crear carpetas para ordenar bien el repositorio.
- **Revisión de todos los textos visibles** (HTML y los que escribe el JavaScript). Corregido:
  - Quedaba un texto en castellano en el «eco» (07), «Responde a los fragmentos y tu disco irá apareciendo…». No se veía porque el script lo sustituye al cargar, pero salía sin JavaScript y para los lectores de pantalla. Ahora: «Respon els fragments i el teu disc anirà apareixent: a l’etiqueta, l’any en què comença el teu arxiu; als solcs, les teves respostes.»
  - «sóc» → **«soc»** (normativa del 2016): «Qui soc quan no estic connectada» y «CARA B · QUI SOC» del disco del eco.
  - «El teu disc és complet» → «El teu disc **ja està** complet».
  - «l’escolto fins a saber-me’n cada respiració» → «l’escolto **fins que me’n sé** cada respiració».
  - «30 S SENSE SESSIÓ DE SPOTIFY» → «30 S SENSE **INICIAR** SESSIÓ A SPOTIFY».
  - El tocadiscos aún decía «arrossega’l des de la caixa», pero la caja ya no existe. Ahora: «tria’n un de la col·lecció o arrossega’l al plat».
- **«…algú que encara no eres?» no se cambia:** «eres» es el pretérito imperfecto de *ser* en catalán (jo era, tu eres, ell era); equivale al castellano «eras». Se avisa a Ana y se propone una alternativa por si prefiere evitar la confusión con el castellano.
- **Carpetas:**
  - `js/base/` (script, scroll, sound, covers, ascii)
  - `js/cel/` (sky, sky-cosmos, bg-cosmos)
  - `js/capitols/` (visual, data-views, deck, game, portrait, echo)
  - `documentacion/arxiu/` (documento maestro y textos v1.1, de etapas anteriores)
  - Los documentos de la asignatura siguen en la raíz, porque el enunciado los pide en la carpeta del proyecto.
  - README con el árbol nuevo; `depurar_css.py` lee las subcarpetas.
- **Comprobación:** capturas de toda la página idénticas a las de antes; interacciones sin errores.

---

## 2026-12-14 (16) — Web más ligera y repositorio ordenado (v6.6)

- Petición de Ana: reducir el peso de la web en general y organizar el repositorio.
- **Peso de lo que carga la página: 473 KB → 299 KB (−37 %).** Comprimido con gzip, como lo sirve GitHub, son unos 85 KB.
  - `style.css`: 167 KB → 103 KB. La nueva herramienta `herramientas/depurar_css.py` ha quitado 741 reglas y 877 selectores de piezas que ya no existen (Pinterest, Instagram, tema claro, vúmetro, desfile de discos, calendario, peces…) y las animaciones que nadie usaba.
  - `data/echoes-data.js`: 122 KB → 54 KB. El generador ya no escribe los datos de las vistas retiradas (calendario, río de artistas, mapa de calor, daylists, curva horaria) y guarda el JSON compacto. Los datos que sí se usan son idénticos (comprobado campo a campo). El calendario servía también para buscar portadas de los artistas del archivo (02); ahora hay una lista pequeña propia, `artistCovers`, con 3 discos de cada uno de los 10 artistas más escuchados.
  - JavaScript: 164 KB → 122 KB.
    - Fuera `memory.js` (calendario y ruleta, sin sección en la página).
    - De `data-views.js` fuera el río, la tira de años, el mapa de calor, las daylists y el tooltip; quedan solo los días del Wrapped y las canciones olvidadas.
    - De `visual.js` fuera el anillo de portadas y el desfile.
    - De `deck.js` fuera el vúmetro y el disco de la portada antigua.
    - De `script.js` fuera el tema claro y la etiqueta de plataforma.
    - De `sky.js` fuera el skyline.
    - De `game.js` fuera los tableros de Pinterest.
- **Error corregido:** con «reducir movimiento» activado en el sistema, cada movimiento del ratón daba un error de JavaScript (`scroll.js`, variable `req`).
- **Repositorio ordenado:**
  - `css/style.css` y `js/` (un archivo por pieza).
  - `index.html`, `data/`, `herramientas/` y `documentacion/` se quedan como estaban.
  - Los documentos de la asignatura (SOUL, CONTEXT, INSTRUCTIONS, LOG) siguen en la raíz.
  - Fuera `herramientas/generar_figma_svg.py`: ya no funcionaba desde la v4 porque necesitaba Pinterest e Instagram, y queda en el historial.
  - `procesar_datos.py` sin el código de Pinterest e Instagram.
- **Publicación:** el workflow publica solo la web (index, css, js, data). La documentación y las herramientas siguen en el repositorio pero ya no se suben a GitHub Pages.
- README actualizado: estructura de la web y árbol del repositorio.
- **Comprobación:** capturas de toda la página (escritorio y móvil) antes y después: idénticas píxel a píxel. Interacciones (tarjeta y zoom de estrella, juego, tocadiscos y colección, canciones olvidadas, eco, retrato) sin errores. La única diferencia en el juego es qué disco sale primero (es aleatorio).

---

## 2026-12-14 (15) — Colección más clara y menos repeticiones (v6.5)

- Ana: la colección no se veía bien y pidió reducir las cosas repetitivas.
- **Colección:** todos los vinilos tienen ahora la misma inclinación, en una pila ordenada de 2021 a 2026, y cada barra queda justo debajo de su disco. Antes cambiaba el ángulo según la posición y los del medio quedaban de canto, así que no se sabía qué barra iba con qué disco. Discos más anchos, perspectiva más suave, y el hueco del disco que está en el plato es ahora un anillo fino.
- **Repeticiones eliminadas:**
  - El **desfile de discos (04A)** mostraba los mismos 6 discos por año que la colección. Se elimina. Sus datos («LA CANÇÓ DE L’ANY» y las horas de música del año) pasan a la línea de debajo del tocadiscos cuando pones un disco. Se renumera: 04A Un disc per any (tocadiscos + colección) y 04B Cançons que es van quedar enrere.
  - La cabecera de la colección («LA COL·LECCIÓ · TRIA’N UN O ARROSSEGA’L AL PLAT») repetía la del bloque. Fuera.
  - La línea del tocadiscos repetía la canción que ya muestra el reproductor de Spotify y el «BAIXA EL BRAÇ» de la cabecera. Ahora dice solo el año, las horas y la canción del año (con «SONA» cuando suena).
  - La nota de Spotify se acorta: «30 S SENSE SESSIÓ DE SPOTIFY».
  - Antetítulos que repetían la cabecera de su capítulo: «EL MEU ARXIU · SPOTIFY 2021—2026» (02), «EL TEMPS QUE HI VAIG PASSAR» (03), «DE QUI ERA A QUI SÓC» (04), «EL QUE L’ARXIU VEU DE MI» (06, salía dos veces), «UN DIARI DE DADES PERSONALS» (07) y «ECHOES OF WHO I WAS» del final (ya está en el pie).

---

## 2026-12-14 (14) — La colección: vinilos en lugar de portadas planas (v6.4)

- Petición de Ana: «haz que sean vinilos».
- Cada disco de la pila es ahora un **vinilo** en perspectiva: negro, con surcos, un brillo que cruza la superficie y la portada como etiqueta redonda en el centro, con el agujero.
- Al pasar el cursor, el vinilo se inclina hacia ti, **gira** y la etiqueta recupera el color.
- El disco que está en el plato deja un **hueco** en la pila: una elipse discontinua con la barra «AL PLAT».

---

## 2026-12-14 (13) — Sonido, ding de estrellas, controles, tocadiscos ajustado y colección de vinilos (v6.3)

- Petición de Ana: música en toda la web, un «ding» celestial al pasar el cursor por las estrellas, botones en la esquina (subir el volumen, silenciar) con pequeñas indicaciones, el tocadiscos mejor adaptado a la pantalla y, en lugar del vúmetro, una colección de vinilos apilados (referencia de portadas en perspectiva).
- `sound.js` (nuevo): **música ambiente generada en directo** con Web Audio. No es ninguna canción ni archivo, así que no hay problemas de derechos ni de peso.
  - Acordes lentos en Re (Dmaj9 · Bm11 · Gmaj7 · A6sus) con osciladores ligeramente desafinados, notas sueltas de la pentatónica, filtro paso bajo y una reverb larga.
  - Los navegadores no dejan sonar nada hasta el primer clic o tecla, así que se activa entonces.
  - Se calla cuando la pestaña está oculta y **baja hasta callar cuando suena el tocadiscos** (Spotify); vuelve al parar.
- **Ding celestial**: campana de parciales inarmónicos con reverb. La nota depende de la altura de la estrella en el cielo (cuanto más arriba, más aguda) y el panorama, de su posición horizontal. Las estrellas «ja no sona» suenan más flojo.
- **Controles en la esquina** (cabecera, arriba a la derecha):
  - MÚSICA (sí/no, con ecualizador animado), volumen y silencio. Se recuerdan entre visitas.
  - Indicaciones pequeñas: «CLICA ON VULGUIS PER ACTIVAR EL SO ♪», «PASSA EL CURSOR PER LES ESTRELLES ✶» (la primera vez en el cielo) y «LA MÚSICA CALLA MENTRE SONA EL TOCADISCOS».
  - En el móvil se queda el ecualizador y el silencio.
- **Tocadiscos ajustado**: el ancho se limita a la altura de la pantalla (cabe entero sin hacer scroll) y queda centrado con la columna de la derecha.
- **La colección** sustituye al vúmetro: los 6 discos (uno por año) apilados en perspectiva, como la referencia.
  - Los de arriba cuelgan hacia abajo y los de abajo se levantan; los del medio quedan casi de canto.
  - Cada uno tiene una barra clara con el disco, el artista y el año.
  - Al pasar el cursor el disco se abre y recupera el color. Al hacer clic o arrastrarlo, va al plato y en la pila queda marcado como «AL PLAT», con un brillo que sigue la música.
  - La caja de fundas de debajo del tocadiscos se elimina (ahora es la colección).
- Textos del tocadiscos que seguían en castellano, pasados al catalán: «SONA», «DEL DISC», «AQUELL ANY».

---

## 2026-12-14 (12) — Fondo de toda la web: estrellas de píxel y casillas (v6.2)

- Petición de Ana: que haya elementos de fondo por toda la web para que todo conecte (píxeles, estrellas…).
- `bg-cosmos.js` (nuevo): un cielo fijo detrás de todos los capítulos. Usa la misma retícula de 11 px que la galaxia de la portada.
  - **Estrellas de píxel** cuadradas de 1, 2 y 3 px, en tres capas que se mueven a velocidades distintas con el scroll (paralaje): al bajar parece que viajas.
  - **Estrellitas de caracteres** (`· + * ✶ ×`) dentro de casillas tenues, como las de la galaxia.
  - **Nubes de polvo**: manchas de casillas muy suaves que respiran.
  - **Estrella fugaz de píxeles** cada 9–18 segundos.
  - Todas aparecen y se desvanecen a su ritmo, y el cursor las ilumina como una linterna.
- La sección 02 (Archivo) tenía fondo propio. Ahora es transparente para que se vea el cielo.
- En el móvil hay menos estrellas y menos nubes. Con movimiento reducido el cielo queda quieto y solo se desplaza con el scroll.

---

## 2026-12-14 (11) — Galaxia en grises: luz, profundidad y opacidad (v6.1)

- Petición de Ana: probar la galaxia en tonos grises, con iluminaciones diferentes y jugando con la opacidad.
- **Solo grises:** cada cuerpo usa tres tonos de gris, del blanco al gris oscuro.
- **Una luz distinta para cada cuerpo:** la galaxia, el cometa y la estrella brillan desde el centro. Las nebulosas y Saturno están iluminados desde un lado: una mitad clara y la otra en sombra, como un planeta con su terminador. Cada uno recibe la luz desde un ángulo diferente.
- **Profundidad:** los cuerpos más lejanos son más transparentes (las nebulosas) y los más cercanos, más nítidos (la galaxia y la estrella).
- **Opacidad que respira:** cada cuerpo aparece y se desvanece poco a poco, a su propio ritmo. La estrella late más rápido.
- **El cursor es una linterna:** ilumina las casillas que tiene cerca, aunque los cuerpos se sigan apartando.
- El halo de detrás es ahora blanco y más tenue.

---

## 2026-12-14 (10) — Portada: galaxia de letras en lugar de peces (v6.0)

- A Ana no le gustaron los peces. Pidió una galaxia con nebulosas, estrellas y cosas así, con el mismo movimiento que los peces, colores más galácticos y Saturno.
- `sky-koi.js` → `sky-cosmos.js`. Hay 6 cuerpos hechos de caracteres en casillas sobre una retícula fija, uno por año. Cada uno sigue siendo la canción que más escuché ese año:
  - 2021: nebulosa violeta, magenta y cian
  - 2022: galaxia espiral que gira despacio
  - 2023: cometa de hielo
  - 2024: nebulosa azul y turquesa
  - 2025: Saturno, con bandas doradas y anillos que pasan por delante del planeta
  - 2026: estrella blanca azulada que late
- Movimiento heredado de los peces: derivan, no pasan por encima del título, no se amontonan y se apartan del cursor. La nebulosa y el cometa se curvan siguiendo su camino. La galaxia, Saturno y la estrella mantienen la forma. Cada cuerpo tiene su rincón del cielo y vuelve a él con suavidad.
- Signos: la galaxia está hecha de polvo de estrellas (`.·:+*✶`), el anillo de Saturno de rayas (`-─=═`) y el resto usa la rampa y letras del título de la canción. Cada cuerpo tiene un halo suave y los colores se suman, como la luz.
- Ya no se usan los colores de las portadas: la paleta es fija y galáctica.
- En el móvil hay 3 cuerpos (galaxia, Saturno y estrella), más tenues y en la parte de arriba.

---

## 2026-12-14 (9) — Portada: peces de letras entre las estrellas (v5.9)

- Inspiración de Ana: imagen de Pinterest de koi hechos de caracteres en casillas de una retícula. Pidió usarla en la portada (el cielo), sobre el fondo oscuro.
- `sky-koi.js` (nuevo): 6 peces de letras nadan por el cielo, uno por año. Cada uno es la canción que más escuché ese año: 2021 FEVER, 2022 Maps, 2023 Like Crazy, 2024 CHIHIRO, 2025 BAILE INoLVIDABLE, 2026 WILDFLOWER.
- Cómo se dibujan: cada pez se pinta en una retícula fija, con un carácter dentro de cada casilla tintada. En la parte más densa del cuerpo salen letras del título de la canción y en el resto, una rampa de densidad (`.:;+*xXZ%#`). Tienen cabeza, cuerpo que ondula, aletas y cola.
- Color: si Spotify deja leer la portada, el pez toma dos tonos de ella. Si no, usa una paleta de koi apagada (óxido, dorado, gris, crema).
- Comportamiento: nadan despacio y dan vueltas, no pasan por encima del título y se separan entre ellos. **Se apartan del cursor**, como en la referencia. Al acercar el cursor aparece una etiqueta discreta con el año y la canción.
- Bajan de intensidad al pasar por una estrella y desaparecen con el zoom. En el móvil hay solo 3 peces, más tenues. Con movimiento reducido se quedan quietos.

---

## 2026-12-14 (8) — 01: vuelve el anillo, con la luz cálida (v5.8)

- A Ana no le gustó la v5.7 (las canciones como recuerdos flotando). Pidió volver al anillo de la v5.6 y quedarse solo con la luz cálida.
- Se recupera el anillo de canciones olvidadas tal como estaba en la v5.6. Se quitan los recuerdos flotantes, la frase final, el grano y la viñeta.
- Se queda de la v5.7 el brillo detrás de la pregunta: ahora es cálido, más grande y respira despacio.

---

## 2026-12-14 (7) — 01 más nostálgico y poético (v5.7)

- Petición de Ana: probar algo más nostálgico y poético en la pregunta. Mandó un vídeo de inspiración, pero llegó solo el índice de la lista de reproducción (.m3u8), sin el vídeo.
- **Recuerdos en lugar del anillo.** Las 12 canciones que dejé de escuchar flotan alrededor de la pregunta, en Instrument Serif itálica, con una línea pequeña debajo: artista, horas y «l’últim cop, 31 de maig de 2023». Respiran despacio, flotando y cambiando de intensidad.
- **El olvido:** a medida que bajas y la pregunta se enciende, cada canción se desenfoca, sus letras se separan, sube un poco y desaparece, cada una en un momento distinto.
- **Al final** aparece una frase: «Jo les vaig oblidar. *L’arxiu, no.*» (es un hecho: el export de Spotify guarda la fecha de la última escucha).
- **Atmósfera:** luz cálida que respira detrás del texto, viñeta en los bordes y grano de película que tiembla, para que parezca una foto antigua.
- En el móvil se ven 4 recuerdos (2 arriba y 2 abajo) y solo con la fecha.

---

## 2026-12-14 (6) — 01: anillo de canciones olvidadas (v5.6)

- Petición de Ana: poner algún elemento en la sección de la pregunta (textura, iluminación…).
- **Anillo de canciones olvidadas** (canvas, `visual.js`), alrededor de la pregunta. El anillo exterior lleva los nombres de las 12 canciones que dejé de escuchar; el interior, más tenue, el artista y el año de la última escucha. Los dos giran en sentidos opuestos, un poco solos y más con el scroll.
- **El olvido:** a medida que bajas y la pregunta se ilumina palabra a palabra, cada letra de los anillos se convierte en un punto (·), en orden aleatorio, hasta que solo queda un círculo de puntos. Las canciones se olvidan mientras la pregunta aparece.
- **Luz:** un destello recorre el anillo como un faro y un brillo muy suave crece detrás del texto con el scroll.
- Se quitan las portadas sueltas que se desenfocaban (el anillo cuenta lo mismo con menos ruido).
- Corrección: el mapa lateral decía «RECORRIDO»; ahora dice «RECORREGUT».

---

## 2026-12-14 (5) — Estrellas que se encienden y se apagan · discos en ASCII (v5.5)

- Petición de Ana: en la portada, estrellas más pequeñas que se iluminen, con fade in y fade out y tamaños distintos; discos más limpios o futuristas; jugar con ASCII art que se mueva y que, al pasar el cursor, se vea la imagen normal.
- **Estrellas:** tamaño reducido (unos 3–25 px) y variado (factor 0,55–1,45 por canción), con un halo de luz detrás. Cada estrella se apaga casi del todo y se vuelve a encender en ciclos de 3,5–9,5 s, desfasados. Las 10 canciones más escuchadas tienen más luz y un trazo algo más grueso.
- **Discos limpios:** fuera brillos, sombras y degradados. Un anillo fino, el agujero pequeño y el contenido en ASCII. En el desfile (04A), el juego (05), el zoom de cada estrella, los artistas de «Escoltar.» (02) y las portadas que se olvidan en la pregunta (01).
- **ASCII (`ascii.js`):** cada portada se lee en un canvas (22–56 columnas según el tamaño) y se redibuja con «.·:-=+*#%@» dentro del disco. Los caracteres titilan y un anillo de luz recorre el disco del centro hacia fuera (unos 12 fotogramas por segundo, solo los discos visibles). Al pasar el cursor, la portada normal aparece con un fundido. Si la imagen no permite leer sus píxeles (CORS), se queda la portada normal.
- Probado con portadas de prueba (mismo origen) en escritorio y móvil, sin errores. Pendiente comprobar en el navegador de Ana que las portadas de Spotify (i.scdn.co) permiten el ASCII.

---

## 2026-12-14 (4) — Estrellas de líneas que se mueven (v5.4)

- Petición de Ana (referencias: hoja de estrellas de rayos y estrellas de líneas, anillo de puntos): usar estrellas así y que se vayan moviendo.
- Cada estrella del cielo es ahora un dibujo de líneas (SVG, trazo fino que no engorda al escalar). La forma depende de la canción:
  - asterisco lleno (rayos desde el centro): todavía suena (136);
  - rayos con el centro vacío: sonaba de madrugada, ≥ 20 % de escuchas entre las 0 y las 5 (31);
  - rayitas sueltas en círculo: ya no suena, sin escuchas desde junio de 2025 (8);
  - anillo de puntos: nueva este año (5).
  Las canciones con más de 120 reproducciones tienen 12 rayos; el resto, 8.
- Movimiento: cada estrella gira a su ritmo (40–130 s, en un sentido u otro) y respira (crece y se encoge); todo el cielo sigue suavemente al cursor (parallax). Al pasar por encima, la estrella crece y gira más rápido. Se respeta «reducir movimiento».
- Leyenda mínima en el pie del cielo con las cuatro formas y cuántas hay de cada una.
- En móvil las estrellas son más pequeñas y la leyenda va en su propia fila. La tarjeta se separa más de la estrella.

---

## 2026-12-14 (3) — Tamaños para Instrument Serif (v5.2)

- Ana enseña cómo es Instrument Serif (estrecha y alta). En el entorno de pruebas no se puede descargar de Google Fonts; la web la enlaza correctamente y se carga en el navegador.
- Títulos más grandes para una letra estrecha: portada siempre en dos líneas («Echoes» / *of who I was*), paneles horizontales de una palabra sin partir, pregunta del 01, cierre, retrato y juego.
- El disco de «El teu eco» dibuja el año con Instrument Serif (antes, Playfair). Preconnect a fonts.googleapis.com y fonts.gstatic.com.
- Vista previa hecha con una serif estrecha local para comprobar anchos y saltos de línea.

---

## 2026-12-14 (2) — v5: minimalista, en catalán, de noche, con retícula

- Petición de Ana (con dos referencias: web «Constellations and Absence» y un mapa de estrellas bordado): más minimalista, todo en catalán, sin skyline, tipografía más fina y elegante (Instrument Serif, también la cursiva), puntos más sencillos, un * al pasar el cursor, que toda la página conecte y una buena retícula.
- **Idioma:** toda la web en catalán (`lang="ca"`): HTML, metadatos y textos generados por JS (cielo, archivo, desfile, tocadiscos, juego, retrato, «El teu eco», cápsula .ics). Formato de números `ca-ES`.
- **Tipografía:** Instrument Serif (redonda y cursiva, 400) para títulos; Instrument Sans para el texto; DM Mono para las etiquetas. `font-synthesis: none` para que no aparezca negrita falsa; interletraje de serif (-0,012em).
- **Una sola noche:** paleta cálida (#0d0d0c / crema #ebe6da), sin selector de tema. Un fondo con estrellas muy tenues acompaña toda la página, así que el cielo de la portada continúa. Fuera el halo del cursor, los números gigantes de fondo y el brillo de las cursivas. El cierre pasa a ser oscuro.
- **El cielo:** sin skyline ni estrella fugaz. Estrellas como puntos simples color crema. Al pasar el cursor, el punto se convierte en un asterisco de trazo fino (*) y la constelación del año se dibuja con línea fina y nodos huecos, como en el bordado. La tarjeta se reduce a una línea y texto, con un código de catálogo (E23·002); al aparecer, el título se atenúa.
- **Hilo de la página:** las frases de narradora terminan en un asterisco, el mismo signo de la estrella.
- **Retícula:** 12 columnas, margen `--m` (6vw, 20–96 px) y medianil `--g` (1,8vw, 14–28 px), comunes en cabecera, secciones, paneles horizontales, desfile, cielo y pie. Composiciones a columnas: juego y «El teu eco» (1–6 / 8–12), resumen del retrato (1–7 / 9–12), cabeceras de capítulo desde la columna 3. Con **`?grid`** en la URL se superpone la retícula, para documentarla.
- Probado en escritorio (1440) y móvil (390), sin errores de consola ni scroll horizontal. Nota: en el entorno de pruebas no cargan las fuentes de Google; se ha revisado con tipografías de reserva.

---

## 2026-12-14 — v4: solo Spotify y un cielo nocturno como portada

- Decisión de Ana: descartar los datos de Instagram y Pinterest y usar solo Spotify. Portada nueva: paisaje nocturno con skyline y estrellas que se iluminan; al pasar el cursor, un dato; zoom; relacionar el pasado con las estrellas («todo el mundo se pone nostálgico mirando el cielo»).
- **Concepto:** la luz de una estrella tarda años en llegar; cuando la miramos, vemos su pasado. Cada estrella es una de las 180 canciones que más escuché.
- **Portada (`sky.js`):** las estrellas se colocan por año, de 2021 a la izquierda a 2026 a la derecha, con los años sobre el horizonte. El tamaño depende de las horas, y las más antiguas son más pequeñas y azuladas (más lejanas). Al cargar se encienden en orden cronológico («N canciones encendidas»). Al pasar el cursor, la estrella crece, aparece su tarjeta (canción, artista, horas, veces, hora a la que sonaba, «Su luz salió el… Ha tardado X años en llegar hasta aquí») y se dibuja la constelación de su año (de la primera canción a la más cercana, en cadena). Al pulsar, zoom hacia la estrella con su portada girando, sus fechas y un enlace a Spotify. Esc o «Volver al cielo» para salir. Fondo con polvo de estrellas decorativo, estrella fugaz, skyline generado con ventanas que se encienden y apagan, y cabecera transparente sobre el cielo. En móvil, la tarjeta va fija abajo.
- **Datos:** `procesar_datos.py` añade `spotify.stars` (180 canciones: horas, veces, primera y última fecha, año de más escucha, hora habitual, porcentaje de madrugada). Pinterest e Instagram pasan a ser opcionales y ya no se generan; `data/echoes-data.js` solo contiene Spotify.
- **Adaptado a solo Spotify:** el archivo horizontal (02) pasa a ser «Cinco años dentro de mis cascos» · «Escuché.» · «De noche.» (de 5 a 30 de cada 100 canciones, en puntos por año) · «Volví.» (BTS en el top 5 los 6 años, en barras). En el desfile (04), cada año muestra el disco, la canción del año y las horas de música. Fuera los pines y me gusta del contador (03). El juego tiene solo rondas de discos. El retrato pasa a seis rasgos de Spotify («repite una canción hasta gastarla», «deja canciones atrás sin despedirse»…), sin columnas de plataformas. «Empieza tu propio archivo» queda solo con Spotify. Se actualizan los metadatos.
- Eliminado el código de Pinterest, Instagram, Reconstrucción, Ecos y el archivo tipográfico antiguo.
- Probado en escritorio (1440) y móvil (390): encendido, tarjeta, constelación, zoom, Esc, archivo horizontal, desfile, retrato y juego, sin errores de consola.

---

## 2026-12-09 (17) — Información al día (v3.2)

- Petición de Ana: actualizar la información de la web que haga falta.
- Ana ha subido el índice (`start_here.html`) de una descarga nueva de Instagram (diciembre 2021 – diciembre 2026, en HTML). Faltan los archivos de datos, así que aún no se puede incorporar. Queda pendiente.
- **Corrección de precisión:** los 1.257 me gusta y los 364 guardados de Instagram corresponden solo a septiembre de 2025 – septiembre de 2026 (lo que cubre la exportación actual). Ahora se indica el periodo en el panel «Miré.» y en el rasgo «Alguien que mira mucho más de lo que muestra».
- «Empieza tu propio archivo»: añadido «formato JSON» al paso de Instagram, porque la descarga en HTML no sirve para procesar los datos.
- Metadatos para compartir (descripción y Open Graph) actualizados a la web actual.
- **Documentación al día:** README (estado v3.2, tabla con la estructura en siete capítulos, archivos, privacidad, publicación) y CONTEXT (estructura narrativa actual y estado a 2026-12-09, con pendientes y fuentes de datos). Antes describían la versión de noviembre.

---

## 2026-12-09 (16) — Interlineado adaptado a web (v3.1)

- Petición de Ana: cuidar el interlineado para que esté bien adaptado a una web.
- Revisión medida en escritorio (1440) y móvil (390) de todos los textos de varias líneas.
- Escala aplicada: titulares grandes de varias líneas a 1–1,04 (antes entre 0,82 y 0,95; las tildes de «dejé», «también» o «qué» casi tocaban la línea de arriba); palabra única a 0,94; medianos a 1,15–1,32 (rasgos del retrato, «Un retrato posible», tableros, hashtags, verso de la banda, ahora a 1,3 en vez de 1,5); texto corrido a 1,5–1,7 con anchos máximos de 34–58 caracteres; etiquetas pequeñas que pasan a dos líneas en móvil a 1,6.
- El título de la portada se mantiene cerrado (0,72) porque es una palabra por línea, sin tildes.

---

## 2026-12-09 (15) — Una historia: scroll vertical y horizontal (v3.0)

- Petición de Ana: jugar con el scroll horizontal y vertical, contar una historia.
- El recorrido alterna direcciones: portada ↓ · 01 la pregunta se ilumina ↓ · **02 el archivo avanza en horizontal** → (cuatro paneles: «Tres sitios donde dejé rastro.» · «Escuché.» con 8 artistas en vinilos que giran · «Guardé.» con los tableros y sus pines · «Miré.» con publicaciones, me gusta y hashtags) · 03 los minutos ↓ · **04 el desfile de años en horizontal** → · tocadiscos, juego, retrato y «Y tú» ↓.
- **Frases de narradora** entre capítulos, que entran de lado, se enfocan en el centro y se desenfocan al salir, con una línea que se dibuja: «Empecé a buscar donde había dejado rastro.» · «Primero, cuánto tiempo les di.» · «Después, cómo fui cambiando.» · «¿Me reconocerías?» · «Al final, junté las piezas.» · «Ahora te toca a ti.» Sustituyen a los conectores «SIGUE».
- Sustituido el archivo tipográfico de filas por los paneles horizontales. Barra de progreso en el archivo horizontal.

---

## 2026-12-09 (14) — Spotify, Pinterest e Instagram conectados (v2.7)

- Petición de Ana: conectar todo lo de Spotify, Pinterest e Instagram.
- **04A · Un año, tres huellas:** en el desfile, cada año muestra el disco (Spotify) unido por un hilo al tablero más activo de ese año con sus pines en puntos (Pinterest, 1 punto ≈ 25 pines) y a las cuentas que empecé a seguir con un punto por cuenta (Instagram).
- **03A · Solo este año:** junto a los 72.000 minutos se cuentan con el scroll los 460 pines y los 699 me gusta de 2026. Nota de fuentes: minutos del Wrapped; pines e Instagram de las exportaciones (Instagram de enero a septiembre).
- **05 · Juega:** 4 rondas de discos y 2 de tableros de Pinterest («¿En qué año abrí este tablero?»), mezcladas. La respuesta es el año del primer pin del tablero.
- Etiquetas de los bloques mixtos sin la marca de una sola plataforma. En móvil, el desfile centra cada año.

---

## 2026-12-09 (13) — Portada sin el disco grande; los discos pequeños se mueven con el scroll (v2.6)

- Petición de Ana: quitar el disco grande de la portada y que, al hacer scroll, se muevan los discos pequeños.
- Fuera el vinilo grande, el sello «PERSONAL /// DATA DIARY» y el botón «PON UN DISCO». Queda solo el anillo de 18 vinilos pequeños (`.hero-ring`).
- Con el scroll, cada disco gira sobre sí mismo, el anillo rota más deprisa, se abre (el radio crece hasta un 90 %), cambia de inclinación, sube y se desvanece al salir de la portada. Sin scroll gira muy despacio.
- Móvil: el anillo se desplaza al borde derecho para no tapar el título. Arreglo: «Empieza el recorrido» y la nota vertical eran blancos en modo claro.

---

## 2026-12-09 (12) — Sin símbolos ni formas decorativas (v2.5)

- Petición de Ana: quitar los símbolos y las formas.
- Fuera ◉ ▦ ∞ ✳ en toda la web: etiquetas de bloques (ahora «SPOTIFY · 03A…»), etiqueta fija lateral (solo el nombre), conectores entre capítulos, filas del archivo tipográfico, cabeceras de capítulo, retrato (columnas con el nombre de cada plataforma y puntos lisos) y la marca «01—∞» de la portada (ahora «2021—2026»).
- En el archivo tipográfico, los nombres sin portada (tableros, hashtags, daylists) ya no llevan cuadradito; al pasar por encima se muestra solo su dato en texto.
- Fuera las formas decorativas de las tarjetas de preguntas (líneas, anillos, ∞).

---

## 2026-12-09 (11) — Formas redondas, como los discos (v2.4)

- Petición de Ana: cambiar las formas cuadradas por redondas y seguir la forma de los discos.
- Portadas del anillo, de la pregunta y de las filas de nombres convertidas en pequeños vinilos: círculo, surcos, brillo y agujero central. También son circulares las fundas de la caja del tocadiscos y la vista previa al pasar por encima.
- Días de los 72.000 minutos como puntos; botones (tema, juego, tocadiscos, tu eco) como píldoras; tarjetas de preguntas, pasos, vúmetro, panel del tocadiscos y resumen del retrato con esquinas de 36–40 px.
- **Tu eco** se dibuja dentro de un círculo y el PNG descargado es redondo, con las esquinas transparentes. Los textos se centran y el pie se acorta.
- Gráfico decorativo de rejilla sustituido por anillos concéntricos. Tarjetas de preguntas reordenadas: la pregunta abajo y la gráfica arriba.

---

## 2026-12-09 (10) — Mini juego y menos información (v2.3)

- Petición de Ana: demasiada información; crear algún mini juego interactivo.
- **05 · Juega: «¿En qué año lo escuchaba?»** (`game.js`). Una portada entra girando y quien visita elige un año (2021–2026), también con las teclas 1–6. Si acierta, el disco se ilumina en blanco; si falla, pierde el color, tiembla y se marca el año correcto. Son 6 rondas con artistas distintos, puntuación con puntos y una frase final («Me conoces mejor que mi propio archivo», «Quien fui también es una desconocida»…). Se puede jugar otra vez con portadas nuevas.
- Respuestas sacadas de los datos: el año del álbum entre mis más escuchados (`spotify.albums`) o su mes pico (`spotify.wheel`). Si un álbum fue importante en dos años, valen los dos.
- **Fuera por exceso de información:** «La hora» y «Un disco cada día» (03), «Versiones de mí» (04) y todo «Cómo me ven» (05: registro de Instagram, daylists y pregunta del algoritmo). Las etiquetas de daylists y los hashtags siguen en el archivo tipográfico de 02.
- Scripts protegidos para cuando falten esos bloques.

---

## 2026-12-09 (9) — Portadas sin repetir (v2.2)

- Petición de Ana: usar álbumes distintos, que no sea tan repetitivo.
- `visual.js` reparte las 83 portadas distintas del archivo entre los módulos sin repetir ninguna: primero reserva los 6 discos del desfile (uno por año), después una portada propia para cada artista de las filas de nombres, y el resto se reparte entre el anillo (18) y la pregunta (10), con un álbum por artista antes de repetir artista.
- El orden se baraja en cada visita, así que cada vez salen portadas diferentes.
- Comprobado: 43 portadas en pantalla, todas distintas.

---

## 2026-12-09 (8) — Menos texto, el scroll manda (v2.1)

- Petición de Ana: mucho menos texto, jugar con el scroll, que sea interactivo.
- **01 · La pregunta** ahora es una escena fija: la pregunta se ilumina palabra a palabra al bajar, mientras diez portadas se alejan, se desenfocan y pierden color (se olvidan). Fuera el texto largo, las cuatro subpreguntas y la cita.
- **03A · 72.000 minutos:** el contador avanza con el scroll y los días se encienden uno a uno (2021 se llena enseguida; 2026, con todo el recorrido).
- **Texto recortado:** fuera los párrafos de cabecera de cada capítulo, los textos de lectura de gráficos, casi todas las notas, los subíndices «En este capítulo», las frases de Ana en las preguntas de 07 y la nota de la cápsula. Se acortan la portada, la nota de privacidad, el retrato («Los datos dicen qué. Nunca por qué.»), los pasos para pedir datos y el cierre. Unas 700 palabras menos en pantalla.
- Se mantienen las notas de fuente imprescindibles (Wrapped frente a la exportación).

---

## 2026-12-09 (7) — Más resumida y visual: portadas y tipografía en movimiento (v2.0)

- Petición de Ana: mucho más resumida, interactiva, simplificada y visual; jugar con portadas de Spotify, el algoritmo de Instagram y los pines de Pinterest, y con la tipografía; que imágenes y texto se muevan al hacer scroll. Referencias: anillo de imágenes en 3D, carrusel circular de fotos, discos flotantes, índice tipográfico con imágenes en línea.
- **Portada:** anillo de 18 portadas reales que orbita alrededor del disco y gira con el scroll (`visual.js`).
- **02 · El archivo:** las tres tarjetas se sustituyen por un **archivo tipográfico**. Son cuatro filas de nombres reales (artistas con su portada ◉, tableros ▦, hashtags ∞ y etiquetas de daylists ◉) que se deslizan en direcciones opuestas con el scroll y se inclinan con la velocidad. Al pasar por encima aparece la portada o el dato.
- **04 · Lo que cambió:** nuevo **desfile de discos**, uno por año. Las portadas pasan y giran al bajar, con el año gigante detrás, y al pulsar un disco se pone en el tocadiscos (`window.EchoesDeck.load`).
- **Fuera, para resumir:** índice de 01, pines y Instagram por mes, río de voces, vida de cada tablero, hashtags (ahora en el archivo tipográfico) y la banda tipográfica de 02.
- Pinterest e Instagram no exportan imágenes, así que aparecen como tipografía con su símbolo. Si Ana quiere imágenes reales de sus pines, tendría que aportarlas ella.
- Versión anterior por temas: commit fad0a97.

---

## 2026-12-09 (6) — Por temas, no por plataformas (v1.9)

- Petición de Ana: en vez de un capítulo por plataforma, mezclarlas con coherencia para que esté más ordenado y no parezca un popurrí.
- Nueva estructura por temas, con las tres plataformas mezcladas:
  - **03 El ritmo** (cuánto y cuándo): A 72.000 minutos ◉ · B pines mes a mes ▦ · C Instagram mes a mes ∞ · D la hora ◉ · E un disco cada día ◉.
  - **04 Lo que cambió** (2021 → 2026): A un disco por año (tocadiscos) ◉ · B río de voces ◉ · C vida de cada tablero ▦ · D canciones que se quedaron atrás ◉ · E versiones de mí ◉ ▦ ∞.
  - **05 Cómo me ven**: A lo que muestro y lo que registran ∞ · B hashtags ∞ · C cómo me nombra Spotify ◉ · cierre con la pregunta del algoritmo.
  - **06 El retrato**: lo que el archivo ve de mí ◉ ▦ ∞.
- Cada bloque sigue diciendo de dónde viene: etiqueta «◉ SPOTIFY · 03A…», símbolo en el subíndice y etiqueta fija lateral que cambia según el bloque que se está viendo.
- Fuera los rótulos grandes por plataforma (v1.6), que ya no tienen sentido. Las tarjetas de 02 indican en qué capítulos aparece cada plataforma.
- Ids nuevos: `#ritmo`, `#cambio`, `#mirada`, `#retrato` (los de gráficos no cambian, así que los scripts no se tocan).

---

## 2026-12-09 (5) — 72.000 minutos en 2026 (v1.8)

- Dato aportado por Ana: este año ha escuchado música durante 72.000 minutos (Spotify Wrapped 2026). No viene de la exportación.
- Nuevo bloque al inicio de 03 · Spotify: «72.000 minutos», con dos filas de cuadrados, un cuadrado por día: 2021 (8 días, desde el 27.08, inicio del archivo) frente a 2026 (50 días). El texto aclara que 2021 es un año incompleto.
- Nota de fuente: la exportación termina el 22.10.2026 y suma 1.144 h de ese año; Wrapped cuenta unas semanas más. El dato vive en `data-minutes` de `#wrapped` y los cálculos salen de ahí.

---

## 2026-12-09 (4) — El retrato: lo que el archivo ve de mí (v1.7)

- Petición de Ana: quitar apartados que sobran, que todo conecte gráficamente y un apartado que reflexione sobre lo que dicen de ella todos los datos.
- **Fuera:** 03C «Seis años» (repetía «Versiones de mí»), la ruleta (tercer sistema para explorar discos, junto al tocadiscos y el calendario) y «Ecos» (sus hallazgos pasan al retrato). También la frase de cierre de los tableros de Pinterest, que ahora es un rasgo del retrato.
- **06 · El retrato** (antes «Reconstruir»): A «Versiones de mí, año a año» y B **«Lo que el archivo ve de mí»** (`portrait.js`). Son seis rasgos («Alguien que…»); cada uno abre LA PRUEBA (cifras calculadas desde `data/echoes-data.js`, nada escrito a mano) y MI LECTURA (interpretación). Los símbolos ◉ ▦ ∞ marcan qué plataformas confirman cada rasgo y unos hilos los unen. Cierra con «Un retrato posible» y «Lo que el archivo no sabe».
- **Hilo entre capítulos:** al final de cada capítulo, una línea vertical se dibuja y lleva al siguiente con su símbolo («SIGUE · ∞ 05 MIRAR · INSTAGRAM»). Los símbolos aparecen también en las tarjetas de 02 y en «Versiones de mí».
- Pendiente para Ana: revisar las frases de «MI LECTURA», que son un borrador de interpretación y deben sonar a ella.

---

## 2026-12-09 (3) — Cada capítulo dice de qué plataforma viene (v1.6)

- Petición de Ana: que se entienda que 03, 04 y 05 son apartados de plataformas distintas.
- Rótulo grande al inicio de cada capítulo con símbolo propio: ◉ SPOTIFY (disco), ▦ PINTEREST (cuadrícula de tableros), ∞ INSTAGRAM (feed infinito).
- Etiqueta fija en el lateral (abajo en móvil) que indica en qué plataforma estás mientras recorres el capítulo.
- Cada gráfico y el subíndice llevan delante la plataforma («▦ PINTEREST · 04B · …»).
- Menú superior: 03 Spotify · 04 Pinterest · 05 Instagram. El índice muestra una etiqueta con la plataforma.
- Se oculta el número gigante de fondo en estos tres capítulos para que no choque con el rótulo.

---

## 2026-12-09 (2) — Web simplificada y ordenada en 7 capítulos (v1.5)

- Petición de Ana: simplificar y organizar la web con apartados bien clasificados.
- Estructura nueva, sin decimales: 01 La pregunta · 02 El archivo · 03 Escuchar (Spotify) · 04 Guardar (Pinterest) · 05 Mirar (Instagram) · 06 Reconstruir · 07 Y tú · Cierre.
- Cada capítulo tiene un subíndice «En este capítulo» con sus partes (A, B, C…), y cada gráfico lleva la misma etiqueta (03A, 03B, 04A…).
- Índice nuevo al final de 01 con los capítulos y una línea de qué hay en cada uno. El menú superior y el mapa lateral muestran los mismos 7 capítulos.
- Reconstrucción, Ruleta y Ecos pasan a ser las partes A, B y C de un único capítulo (06).
- Fuera: el interludio «remember?», la banda tipográfica «Lo que escuché, lo que guardé…» y la sección «Who am I now?» (repetía la idea del cierre y de 07). Se mantiene una sola banda tipográfica antes de 07.
- Títulos de sección en español (antes mezclaban inglés y español).
- Probado en escritorio (1440 y 1024, claro y oscuro) y móvil: sin enlaces rotos, sin scroll horizontal y sin errores de consola.

---

## 2026-12-09 — Y tú: la web pasa el turno al visitante (v1.4)

- Petición de Ana: que quien visita reflexione sobre su propio pasado, añadir algo innovador, quitar lo repetitivo y hacerlo más interactivo y visual.
- **04 / Reflection · Y tú:** las tres tarjetas de fragmentos (que repetían por tercera vez Spotify, Pinterest e Instagram) ahora preguntan. Cada una mantiene la frase de Ana y añade una pregunta para el visitante con un campo de texto: lo que escribe pasa de desenfocado a nítido, como un recuerdo que vuelve. Encima, «Mi archivo empieza en 2021. ¿Y el tuyo?» con un selector de años.
- **Tu eco (`echo.js`):** con el año y las respuestas se dibuja en vivo el disco del visitante (canvas): año en la etiqueta, respuestas grabadas en los surcos y un reflejo blanco que crece con cada respuesta. Se descarga como PNG.
- **Cápsula del tiempo:** «Recuérdamelo dentro de un año» descarga un evento de calendario (.ics) con las respuestas, para releerlas dentro de un año.
- **Empieza tu propio archivo:** tres pasos para pedir los datos a Spotify, Instagram y Pinterest.
- Privacidad: las respuestas solo se guardan en el navegador del visitante (localStorage) y se pueden borrar. No se envía nada a ningún servidor.
- Menos repetición: se quita la banda tipográfica «Ningún archivo recuerda entero» y la frase «N de 5 siguen sonando…» de Reconstrucción (ya la cuenta Ecos).
- Arreglo: en móvil, el disco gigante de la portada provocaba scroll horizontal; ahora se recorta (`overflow-x: clip`).
- Probado en escritorio (claro y oscuro) y móvil, sin errores de consola.

---

## 2026-12-03 — Frames SVG para Figma (boceto limpio)

- Petición de Ana: un diseño por páginas de escritorio para Figma, en SVG, más limpio, como un boceto.
- `herramientas/generar_figma_svg.py` genera 14 frames de 1440 × 1024 (el tamaño del Figma del proyecto), uno por pantalla y en el orden de la web, más una lámina con todos.
- Texto editable (Manrope, Playfair Display, DM Mono), capas con nombre, retícula de 12 columnas como capa oculta y marcadores de imagen con aspa. Los gráficos usan los datos reales de `data/echoes-data.js`.
- Uso: `python3 herramientas/generar_figma_svg.py . CARPETA_SALIDA`.

---

## 2026-12-02 (3) — Revisión general: orden y detalles (v1.3)

### Petición de la autora
«Cambia detalles que veas que se podrían mejorar, de la web entera. Organízalo mejor, como tú veas.»

### Revisión realizada
Capturas de la página completa en escritorio (oscuro) y móvil (claro), sección por sección.

### Cambios
- **Numeración coherente:** cada capítulo abre con su número y sus partes cuelgan de él. Ruleta 03.2 → 03.1; Ecos «03» → 03.2; «Who am I now?» «04» → 04.1. Antes había dos 03 y dos 04.
- **Números gigantes duplicados:** el número de fondo ya no aparece en las secciones que ya tienen su propio número grande (Pregunta 01, 04.1).
- **Orden de Spotify, de lo general a lo particular:** sala de escucha → río de cinco años (02.1A) → años (02.1B), con «El número uno» al lado porque habla de los números uno de cada año → un mes (02.1C, calendario) → horas (02.1D) → canciones que se quedaron atrás → daylists, que enlazan con el algoritmo de Instagram.
- **Mapa del recorrido:** índice lateral fino (pantallas desde 1280 px) con todas las secciones; marca dónde estás, las anteriores y permite saltar. Los títulos se despliegan al pasar el cursor. Aparece al dejar la portada y se oculta en el cierre.
- **Corrección:** las cursivas de los titulares se veían oscuras en secciones oscuras en modo oscuro. El color se medía mientras el tema todavía estaba en transición; ahora se vuelve a medir cuando termina.
- **Detalles:** icono de pestaña (un vinilo), etiquetas para compartir el enlace (título y descripción), `preconnect` a Spotify para que el reproductor cargue antes, y `id` en la sección 04.1 para el índice.

### Pruebas
- Escritorio (claro y oscuro) y móvil, sin errores.

---

## 2026-12-02 (2) — Sala de escucha: tocadiscos vintage (v1.2) y publicación de la v1.1

### Petición de la autora
Aprueba la v1.1. Pide un tocadiscos «más chulo, vintage, innovador», que encaje con la web, cambiándolo de sitio si hace falta. «Ejecuta todo».

### Decisiones
- El tocadiscos se traslada a una **Sala de escucha** al principio de la sección de Spotify (02.1): así la música acompaña mientras se recorren los gráficos y el tocadiscos tiene espacio.
- En la portada, su lugar lo ocupa un **disco gigante** que asoma por la derecha, gira despacio (más rápido cuando suena música), tiene un reflejo de luz que sigue al cursor y lleva el sello «PERSONAL /// DATA DIARY» como pegatina. Al pulsarlo se baja a la sala.
- Materiales en gris (aluminio cepillado, goma, cromo, vinilo) para no romper la paleta. La luz es blanca.
- Nombre del aparato inventado («ECHOES · MODEL 33») para no imitar ninguna marca real.

### Tocadiscos (`deck.js` reescrito, `covers.js` nuevo, estilos v1.2)
- Vista cenital: plinto de aluminio cepillado, plato con anillo de puntos de estroboscopio, alfombrilla de goma, eje, brazo en S con contrapeso, reposabrazos, palanca de elevación, botón START/STOP, deslizador de pitch y botón del crujido.
- **Estroboscopio:** al sonar, una lámpara blanca ilumina el borde del plato; a 33⅓ exactas los puntos parecen quietos y, si se mueve el pitch, derivan en proporción, como en un tocadiscos real. Doble clic en el pitch lo devuelve a 0.
- **Vúmetro** analógico con aguja con inercia y piloto PEAK; se ilumina mientras suena. La aguja es una animación, no mide la música: el audio de Spotify no se puede analizar desde la página.
- **Caja de fundas:** seis fundas con la portada del disco de cada año (en gris; color al pasar el cursor) de las que asoma el vinilo. Se arrastra el disco al plato (aparece un disco fantasma bajo el cursor) o se pulsa. La funda vacía indica «EN EL PLATO». El disco del plato se puede sacar arrastrándolo fuera cuando está parado.
- La etiqueta del disco es su portada, en gris parado y a color mientras suena.
- Se mantienen el reproductor de Spotify (con precarga, espera a `ready` y aviso si el navegador bloquea el sonido) y el crujido. El reproductor se precarga cuando la sala se acerca a la pantalla.
- `covers.js` centraliza la carga de portadas para el tocadiscos, el calendario y la ruleta.

### Pruebas
- Con Spotify y portadas simulados: arrastrar una funda al plato, bajar el brazo (suena 2024 «CHIHIRO»), parar con START/STOP, sin errores. Escritorio en claro y oscuro, y móvil.
- Corregido: la etiqueta del disco de la portada salía ovalada (`padding` en % calculado sobre el ancho del disco); textos de la portada que quedaban sobre el vinilo negro (ahora con `mix-blend-mode: difference`).

---

## 2026-12-02 — Más poética y elegante (v1.1, rama `poetica`, pendiente de aprobación)

### Petición de la autora
Una web «más poética y elegante». Elige: textos y tono, movimiento más suave y detalles de acabado. Prefiere revisarlo primero en una rama.

### Trabajo realizado
- **Textos:** se reescriben los textos de las secciones de datos, los gráficos, el calendario, la ruleta y Ecos con un tono ligeramente poético (lista completa en `documentacion/textos-v1.1.md`). Se añaden tres versos cortos entre capítulos. No cambia ningún dato y no se tocan los textos originales de Ana.
- **Movimiento:** apariciones más lentas (1,6 s con curva suave), desenfoque de los titulares a la mitad (6 px), halo del barrido más discreto, bandas tipográficas más lentas y menos inclinadas, contadores más pausados, transiciones de 0,45–1 s en gráficos y tarjetas. El brillo por velocidad baja a la mitad y se quita en modo claro.
- **Acabado:** grano fino de película sobre toda la página; tipografía con suavizado, titulares equilibrados (`text-wrap: balance`) y párrafos sin viudas (`pretty`); líneas de gráficos y tarjetas más finas; botones con más aire y subrayados que se deslizan; selección de texto en los colores del tema; etiquetas «FIG.» sustituidas por títulos con numeración discreta.
- En modo claro, el brillo del barrido se mezcla con el color del texto para que las letras no desaparezcan al pasar.

### Estado
- Aprobado por Ana el 2026-12-02 («lo veo bien») y publicado junto con la v1.2.

---

## 2026-11-30 (12) — Texto del cierre visible y brillo blanco (v1.0.1)

### Petición de la autora
- En el cierre («Not who I was. Not yet who I will be.») las cursivas casi no se veían, ni en modo claro ni en oscuro.
- El brillo debe ser blanco, no amarillo.

### Causa y cambios
- El barrido de luz pintaba la cursiva con `--ink`, el color del texto del tema. En secciones que invierten el color (el cierre es oscuro en modo claro y claro en modo oscuro) eso daba texto oscuro sobre fondo oscuro. Ahora `scroll.js` lee el color real de cada titular y lo usa en el barrido (`--sw-ink`); se recalcula al cambiar de tema.
- Todos los brillos pasan de cálidos a blancos: barrido de las cursivas, halo, números de sección, luz del calendario, haz y ganador de la ruleta, barrido de la ficha y brillo por velocidad del scroll.

---

## 2026-11-30 (11) — Scroll con luz y tipografía (v1.0)

### Petición de la autora
Un scroll más visual e interactivo, jugando otra vez con la luz y con la tipografía.

### Trabajo realizado (`scroll.js` nuevo, estilos al final de `style.css`)
1. **Titulares que se enfocan:** cada titular se divide en palabras; al entrar en pantalla, cada palabra pasa de desenfocada y tenue a nítida, una detrás de otra, como un recuerdo que vuelve. Los botones con nota y los contadores se tratan como una sola pieza. En reposo el texto queda al 100 % y sin filtro, para no interferir con las notas.
2. **Barrido de luz:** la parte en cursiva de cada titular recibe un destello cálido que la cruza una vez con el scroll, con un halo que crece y se apaga.
3. **Bandas tipográficas** entre capítulos (antes de Spotify, de Reconstrucción y de Reflexión): «ESCUCHAR · GUARDAR · MIRAR», «RECONSTRUIR · CONECTAR · RECORDAR», «OLVIDAR · VOLVER · SER», en letras huecas que se desplazan con el scroll y se inclinan con la velocidad. Las letras solo se rellenan bajo el foco del cursor; en móvil, el foco recorre la banda solo con el scroll. Debajo, una línea en Playfair cursiva se mueve en sentido contrario.
4. **Números de sección gigantes** (02, 02.1, 03…) en contorno, al fondo de cada sección, con parallax hacia abajo; se encienden solo donde está el cursor.
5. **Brillo por velocidad:** al hacer scroll rápido aparece un brillo suave arriba y abajo de la pantalla, que desaparece al parar.
- Todo se desactiva con «reducir movimiento».

### Problemas y soluciones
- El foco de las bandas y de los números no aparecía: los fondos `background-attachment: fixed` dejan de funcionar dentro de elementos con `transform`. Se calcula la posición de la luz en coordenadas del propio elemento desde JavaScript.
- El número de sección invadía la sección anterior por el parallax: ahora solo se desplaza hacia abajo.

### Pruebas
- Escritorio (claro y oscuro) y móvil, sin errores. Notas de las palabras en cursiva comprobadas dentro de titulares con barrido.

---

## 2026-11-30 (10) — Ruleta: solo el año en el centro (v0.9.1)

- Ana confirma que las portadas reales cargan en la ruleta.
- Petición: quitar «ECHOES», «OF WHO I WAS» y su nombre del centro de la ruleta, y dejar solo el año. El centro muestra ahora el rango de años del archivo (2021—2026), calculado a partir de los datos.

---

## 2026-11-30 (9) — Calendario de discos y Ruleta de la memoria (v0.9)

### Petición de la autora
Más piezas interactivas: un calendario del mes más reciente con el álbum más escuchado de cada día (referencia: calendario de objetos), y una ruleta con portadas que gire y, al parar al azar, cuente datos curiosos del álbum ganador (referencia: disco de View-Master). Jugar con la luz.

### Trabajo realizado
- `herramientas/procesar_datos.py`:
  - `spotify.calendar`: para los últimos 6 meses con datos, el álbum más escuchado de cada día, con su canción más escuchada y los minutos del álbum y del día.
  - `spotify.wheel`: los 12 álbumes más escuchados (uno por artista), con horas, reproducciones, canciones distintas, primera y última escucha, racha de días seguidos, mes de más escucha, hora y día de la semana habituales, % de madrugada y % de saltos.
- `memory.js` (nuevo):
  - **Calendario** (Fig. 02.1D, dentro de Spotify): empieza en octubre de 2026 y se puede ir hacia atrás hasta mayo. Portadas ligeramente giradas, en gris y en penumbra; una luz cálida sigue al cursor y devuelve el color y el brillo a lo que ilumina. Al pulsar un día se ve el disco, el artista, la canción y los minutos, con enlace a Spotify. En pantallas táctiles las portadas se ven iluminadas por defecto. Arriba, un resumen calculado: cuántos discos distintos ganaron algún día y cuál ganó más días.
  - **Ruleta de la memoria** (sección 03.2): disco de doce ventanas al estilo de un View-Master. Se gira con el botón (velocidad y sentido al azar) o arrastrándolo con impulso; frena con fricción y encaja en una ventana. Un haz de luz cae desde el puntero: la ventana que está debajo se ilumina y recupera el color mientras gira. La ganadora brilla y aparece su ficha con un barrido de luz: un dato curioso elegido al azar en grande, cuatro cifras y cuatro datos más.
- Portadas: se piden a Spotify (oEmbed) desde el navegador de quien visita y se guardan en su `localStorage`; no se suben al repositorio. Si Spotify no responde, cada disco se dibuja como una etiqueta monocroma con sus iniciales.

### Pruebas
- Con respuestas de Spotify simuladas (el entorno no llega a Spotify): las portadas cargan, la luz ilumina solo la zona del cursor, la selección de día funciona, la ruleta gira con el botón y arrastrándola y siempre encaja en un ganador. Escritorio (claro y oscuro) y móvil, sin errores.
- Corregido durante la prueba: imágenes con `loading="lazy"` que no cargaban al no estar aún en el DOM; radio de la ruleta (las ventanas se solapaban); etiqueta central demasiado grande en móvil.
- Pendiente: que Ana confirme que las portadas reales cargan en su navegador.

---

## 2026-11-30 (8) — Fragmentos legibles al abrirlos (v0.8.5)

### Problema
Al pulsar un fragmento del archivo, el panel blanco con el texto subía por debajo del título (el título tenía `z-index` 2), así que las letras del título tapaban la frase y no se podía leer.

### Cambios
- El panel con el texto queda por encima de todo (`z-index` 3).
- Al abrir, el título sube a la parte de arriba de la tarjeta, justo debajo de «FRAGMENT 00X», con una pequeña animación. El gráfico decorativo se apaga para que no compita.
- En móvil, el título abierto baja a 40 px para que no toque el panel.
- Recursos con `?v=0.8.5`.

---

## 2026-11-30 (7) — Notas de las palabras en cursiva legibles y sin caché (v0.8.4)

### Petición de la autora
- Los nombres de la leyenda del río seguían saliendo desenfocados en su navegador.
- Las notas que aparecen al pasar por las palabras en cursiva deben ser legibles: al lado si allí no hay texto, y si no, arriba como siempre, pero al 100 % de opacidad.

### Causas y cambios
- El desenfoque ya no existía en el código: el navegador servía una versión anterior desde la caché. `index.html` añade `?v=0.8.4` a CSS y JS para forzar la descarga de la versión nueva (actualizar el número en cada versión).
- La nota se veía semitransparente porque el `:after` hereda la `opacity:.62` del hover de la palabra. Ahora el hover mantiene el brillo pero con opacidad 1.
- `script.js`: `placeNote()` mide la palabra y prueba, por orden, derecha, izquierda, arriba y abajo. Elige la primera posición que cabe en pantalla y no toca ninguna línea de texto ni elementos visuales (tocadiscos, gráficos, tarjetas). Si ninguna está libre, va arriba (o abajo si arriba no cabe).

### Pruebas
- Las 10 palabras con nota, en escritorio: 6 van al lado y 4 arriba porque no hay hueco libre. Sin errores.

---

## 2026-11-30 (6) — Fuera «kawaii» y menos silencio (v0.8.3)

### Petición de la autora
- Quitar la palabra «kawaii».
- «No hace falta que silencies tanto» BTS y Jungkook: no quiere que sea demasiado.

### Cambios
- `herramientas/procesar_datos.py`: `PALABRAS_FUERA` quita «kawaii» de los nombres de las daylists y de la nube de palabras.
- Los nombres de artistas vuelven a verse con normalidad en todos los gráficos (sin desenfoque).
- La nube de hashtags vuelve a incluir #jungkook y #bts. Solo se quitan las variantes repetidas del mismo nombre (#jeonjungkook, #jk, en coreano, etc.).
- Se mantiene «El número uno» y «Lo que sigue ahí», y los discos del tocadiscos no cambian.

---

## 2026-11-30 (5) — Opacidad, hashtags y mapa de calor (v0.8.2)

### Petición de la autora
1. Subir al 100 % la opacidad de los textos con transparencia y del texto del recuadro que aparece al hacer hover (tooltip).
2. En los hashtags, que la segunda fila tenga todas las etiquetas igual de grandes.
3. Mapa de calor «A qué hora escucho» más grande y separado de la tarjeta del «5», para que no parezcan la misma cosa.

### Cambios (`style.css`, `data-views.js`)
- Todos los textos que usaban `opacity` < 1 pasan a 1: tooltip, etiquetas del algoritmo (también sin desenfoque), textos de Ecos y de las daylists, nota del tocadiscos, años vacíos de la caja de discos, tableros numerados (sin desenfoque) y elementos atenuados de Reconstrucción. Donde hacía falta jerarquía, se usa el color gris sólido (`--muted`).
- Se mantienen a propósito los desenfoques que se revelan con hover (canciones olvidadas, nombres silenciados), porque son una interacción y no una transparencia.
- Hashtags: los seis primeros comparten el tamaño grande y quedan centrados verticalmente.
- El mapa de calor ocupa todo el ancho y las celdas pueden crecer hasta 64 px de alto. La tarjeta «El número uno» pasa a un bloque propio, alineado a la derecha y con 14vh de separación.

---

## 2026-11-30 (4) — Corrección: el tocadiscos no sonaba (v0.8.1)

### Problema
Ana prueba la v0.8 y no suena nada.

### Causas probables (documentadas en el foro de Spotify for Developers)
- `play()` justo después de `loadUri()` falla si la canción aún no ha cargado («no list was loaded»).
- Si se espera a que cargue, el `play()` ya no está dentro del gesto del usuario y el navegador puede bloquearlo como reproducción automática.
- Además, el reproductor solo se cargaba al acercar el cursor, así que el primer gesto llegaba antes de que estuviera listo.

### Cambios
- Precarga del reproductor al acercarse al tocadiscos o, como tarde, 1,5 s después de cargar la página.
- Se espera al evento `ready` de cada canción antes de reproducir; un disco nuevo usa `play()` y la reanudación usa `resume()`.
- Si a los 2,5 s el navegador no ha dejado sonar, la web lo dice («Pulsa ▶ en el reproductor») y resalta el reproductor; a partir de ese clic el brazo y el reproductor se sincronizan.
- El audio del crujido se desbloquea en el primer `pointerdown` sobre el tocadiscos.
- Modo diagnóstico: añadir `?debug` a la URL muestra en la consola qué hace el reproductor.

### Pruebas
- Con una API de Spotify simulada (el entorno de trabajo no llega a Spotify): reproducir, parar, cambiar de disco y caso de bloqueo por el navegador. Sin errores.
- Confirmado por Ana (2026-11-30, 10:48): la música suena en su navegador.

---

## 2026-11-30 (3) — Música real en el tocadiscos (v0.8)

### Petición de la autora
Que el tocadiscos suene con música real.

### Trabajo realizado
- `herramientas/procesar_datos.py`: cada disco guarda el `spotify_track_uri` de su canción más escuchada (dato de la propia exportación).
- `deck.js`: reproductor oficial de Spotify (Embed iFrame API). Al poner un disco se carga su canción; bajar el brazo la reproduce y subirlo la pausa. Si se pausa o se reproduce desde el propio reproductor, el brazo se mueve para seguirlo.
- El script de Spotify solo se carga cuando alguien se acerca al tocadiscos (cursor, foco o toque), para no cargar cookies de Spotify a quien no lo usa.
- El crujido baja de volumen a los 2,5 s para quedar de fondo bajo la música.
- Reproductor en gris; recupera el color mientras suena o al pasar el cursor.
- Ajuste de maquetación: el tocadiscos queda alineado arriba y la portada tiene una altura mínima de 820 px para que el reproductor y la caja de discos quepan sin tapar «Empieza el recorrido».

### Limitaciones
- Sin sesión de Spotify en el navegador suenan fragmentos de 30 s; con sesión, la canción completa.
- Algunos navegadores (sobre todo Safari) pueden pedir pulsar play en el reproductor la primera vez.
- No se ha podido probar la reproducción desde el entorno de trabajo (sin acceso a Spotify); el resto del tocadiscos sí. Si Spotify no carga, la web sigue funcionando con el crujido.

### Pendiente
- Ana prueba la reproducción en su navegador y en el móvil.

---

## 2026-11-30 (2) — Se revierten los números en monoespaciada (v0.7.1)

- Ana ha visto los números de los gráficos en DM Mono y no le acaba de convencer.
- Se elimina `monoize` de `data-views.js` y las reglas `.num` / `.count` de `style.css`. Las cifras vuelven a Manrope y Playfair, como en la v0.6. Los ejes y etiquetas pequeñas de los gráficos siguen en DM Mono, como antes.
- El tocadiscos no cambia.

---

## 2026-11-30 — Tocadiscos en la portada y números en monoespaciada (v0.7)

### Petición de la autora
1. En los gráficos, los números (solo los números) en tipografía monoespaciada.
2. Sustituir el círculo decorativo de la portada por un tocadiscos: discos que se arrastran al plato y un brazo que hace play/stop, con álbumes escuchados a lo largo de los años.

### Trabajo realizado
- `data-views.js`: función `monoize` que envuelve solo las secuencias de dígitos en `.num` (DM Mono) dentro de gráficos, cifras, tooltips, reconstrucción y ecos; un `MutationObserver` lo aplica también a lo que se redibuja.
- `herramientas/procesar_datos.py`: nuevo `spotify.albums` (los dos álbumes más escuchados por año, sin artistas silenciados).
- `deck.js` (nuevo) y marcado en `index.html`: tocadiscos con plato, brazo y caja de seis discos (uno por año: ENHYPEN 2021, Arctic Monkeys 2022, TXT 2023, Billie Eilish 2024, ROSALÍA 2025, Tate McRae 2026).
  - Los discos se arrastran al plato (o se pulsan / Intro). Sacarlo del plato lo devuelve a la caja.
  - El brazo se arrastra sobre el disco para reproducir y fuera para parar; también responde a clic, Intro y espacio.
  - El plato gira a 33⅓ rpm con inercia al arrancar y frenar; menos movimiento si el sistema pide reducirlo.
  - Sonido: crujido de vinilo sintetizado (Web Audio) con botón ON/OFF que se recuerda. No hay música: la exportación no contiene audio y no se usan portadas por derechos de imagen; cada etiqueta es un patrón monocromo con año y título.
  - El sello «PERSONAL /// DATA DIARY» pasa a ser una pegatina del tocadiscos y gira mientras suena.
- Se elimina el círculo `.hero:after`.

### Pruebas
- Chrome sin interfaz a 1440 px (claro y oscuro) y 390 px: arrastrar disco al plato, bajar brazo (estado `is-playing`), clic en el brazo para parar. Sin errores de JavaScript.
- Corregido: etiqueta del disco sin título (padding en % calculado sobre el ancho del disco), años cortados en la caja, nota vertical que se solapaba con la caja.

### Pendiente
- Probar el arrastre en móvil real (táctil) y con lector de pantalla.
- Decidir si se quiere audio real (por ejemplo, un fragmento embebido de Spotify) en lugar del crujido.

---

## 2026-11-27 (3) — Silenciar nombres y reducir el peso de un grupo (v0.6.1)

### Petición de la autora
Que «Jungkook», «jk» y su nombre en coreano tengan menos presencia y que, si hace falta, BTS no destaque tanto.

### Cambios
- Hashtags: `herramientas/procesar_datos.py` define `SILENCIADOS`; esas etiquetas ya no se exportan a `data/echoes-data.js` ni aparecen en la nube de hashtags.
- Gráficos de Spotify: el nombre sigue en los datos para no falsear los rankings, pero se muestra desenfocado (clase `.silenced`), sin etiqueta en el río y como «nombre silenciado» en tooltips y lectores de pantalla.
- «La constante» (que destacaba a BTS) pasa a ser «El número uno»: cuántos artistas distintos han sido el más escuchado del año (5 en 6 años).
- «Ecos» deja de girar en torno a un grupo: ahora es «Lo que sigue ahí» (artistas de 2021 que siguen sonando, el tablero INSPO desde 2021, guardados con etiquetas de diseño).
- La frase de la primera canción ya no nombra al artista.
- Se eliminan del archivo de datos los recuentos `echoHours`, `echoSaved` y `echoSearches`.

### Pendiente
- BTS sigue apareciendo donde los datos lo requieren (ranking anual, río, leyenda). Si Ana quiere bajarlo más, opción: desenfocarlo igual que el otro nombre.

---

## 2026-11-27 (2) — Estructura del documento maestro y gráficos interactivos (v0.6)

### Trabajo realizado
- Ana compartió el documento maestro de contexto; se guarda en `documentacion/documento-maestro.md`.
- La web se reorganiza en los cuatro momentos del documento: 01 Introduction / The question, 02 The digital footprints / The archive, 03 Reconstruction / Connecting the pieces, 04 Reflection / Who am I now? La navegación refleja esa estructura.
- Pregunta de investigación actualizada con la formulación del documento y cuatro subpreguntas.
- Títulos de plataforma del documento: *The soundtrack of who I was*, *The things I once imagined*, *The person the algorithm sees*.
- Gráficos interactivos nuevos (SVG propio, sin librerías):
  - Spotify: río de artistas por mes (horas o % del mes, leyenda que aísla artistas, tooltip con el desglose); mapa de calor hora × año; cada artista del top anual indica si «sigue» sonando en 2026 o está «en silencio»; nube de palabras de las *daylists* que filtra los nombres.
  - Pinterest: pines por mes con el pico anotado; vida de cada tablero (una fila por tablero y un punto por mes).
  - Instagram: múltiplos pequeños de «me gusta», guardados e historias por mes, cada fila con su escala (sin doble eje).
  - Reconstrucción: selector de año que cruza las tres plataformas (lo que escuchaba, guardaba y seguía) y atenúa lo que ya no está.
- Frase final del documento añadida al cierre.

### Decisiones
- Se mantiene el criterio de privacidad de la v0.5 (sin mensajes, búsquedas, ubicaciones, fotos ni categorías publicitarias).
- Monocromo: la identidad de cada serie se marca con tono, etiqueta y leyenda, nunca solo con el color.

### Datos a revisar
- El documento maestro cita 2.858 pines, 35 tableros y 195 búsquedas. La exportación que se ha procesado contiene 2.830 pines únicos (2.823 con fecha), 34 tableros y 191 búsquedas. La web usa las cifras de la exportación; conviene confirmar si el documento se basó en otra descarga.

### Pruebas
- Chrome sin interfaz a 1440 px (claro y oscuro) y 390 px: sin errores de JavaScript; comprobados hover del río, modo %, filtro de *daylists* y selector de años.
- Pendiente: revisión manual de Ana, lector de pantalla, prueba con una persona externa.

### Archivos
- Creados: `documentacion/documento-maestro.md`.
- Modificados: `index.html`, `style.css`, `data-views.js`, `herramientas/procesar_datos.py`, `data/echoes-data.js`, `LOG.md`, `CONTEXT.md`, `documentacion/fichas-de-scroll.md`.

---

## 2026-11-27 — Datos reales de Spotify, Pinterest e Instagram (v0.5)

### Trabajo realizado
- Ana compartió sus exportaciones de Spotify (historial ampliado y registro técnico), Pinterest e Instagram.
- Se creó `herramientas/procesar_datos.py`: lee las exportaciones y genera `data/echoes-data.js` solo con datos agregados. El proceso se puede repetir con exportaciones nuevas.
- Se añadieron cuatro secciones: 02.1 Spotify, 02.2 Pinterest, 02.3 Instagram y 03 Ecos. Las tarjetas de «Los rastros» enlazan a cada sección. Archivo pasa a ser 04 y Reflexión 05.
- Nuevo `data-views.js` para dibujar los datos; los estilos nuevos están al final de `style.css` y mantienen la paleta y las tipografías.
- Se añadió `.gitignore` para que las exportaciones en bruto no se publiquen nunca (GitHub Pages despliega la raíz).

### Datos principales (confirmados por el script)
- Spotify: 3.177 horas y 72.956 reproducciones (27.08.2021–22.10.2026). Artista principal por año: ENHYPEN (2021), BTS (2022, 2023), Billie Eilish (2024), Bad Bunny (2025), Daniel Caesar (2026). Escucha entre las 00:00 y las 05:00: del 5 % al 30 %. 191 nombres de *daylist* (28.04.2026–24.10.2026).
- Pinterest: 2.823 pines con fecha; tableros con números entre 2021 y 2023, tableros con nombre desde 2024.
- Instagram: 3 publicaciones, 156 historias y 364 guardados frente a 1.257 «me gusta» registrados y 2.561 anunciantes con listas que coinciden con el perfil.

### Decisiones
- Se publican solo cifras agregadas, nombres de artistas, canciones, tableros y hashtags.
- Se excluyen mensajes, contactos, usuarios de terceros, IP, ubicaciones, búsquedas de Pinterest, fotos y categorías publicitarias personales (por ejemplo, estado sentimental o nivel de estudios) hasta que Ana decida.
- El trabajo está en la rama `datos-reales`; no se fusiona en `main` (ni se despliega) sin la aprobación de Ana.

### Pruebas
- Renderizado en Chrome sin interfaz a 1440 px (claro y oscuro) y 390 px, sin errores de JavaScript. Se corrigieron cuatro problemas visuales (ver ficha del scroll 03).
- Pendiente: revisión manual de Ana, teclado y lector de pantalla, y prueba con una persona externa.

### Archivos
- Creados: `herramientas/procesar_datos.py`, `data/echoes-data.js`, `data-views.js`, `.gitignore`.
- Modificados: `index.html`, `style.css`, `LOG.md`, `CONTEXT.md`, `README.md`, `documentacion/fichas-de-scroll.md`.

### Próximos pasos
1. Ana revisa textos y datos y decide si incluir fotos, búsquedas de Pinterest o las categorías publicitarias.
2. Definir qué se rediseña del resto de la web.
3. Fusionar en `main` y comprobar la URL publicada.

---

## 2026-11-25 — Luz de cursor y desenfoque como metáfora del olvido

### Trabajo realizado
- Se añadió una luz radial suave que sigue el puntero en dispositivos con cursor preciso, como si iluminara partes de un archivo al recorrer la página.
- Se incorporó un desenfoque selectivo en algunos elementos gráficos de las composiciones de Spotify, Pinterest, Instagram y el archivo.
- En escritorio, los fragmentos desenfocados recuperan nitidez al acercar el cursor a su composición; en dispositivos táctiles se mantiene un desenfoque más ligero.
- Se respetan las preferencias de movimiento reducido y se desactiva la luz en pantallas pequeñas para evitar una capa visual innecesaria.
- Se conservaron estructura, colores monocromáticos y familias tipográficas existentes.

### Decisiones
- La luz no sustituye ni cambia el cursor del sistema: funciona como una iluminación ambiental amplia y discreta.
- El desenfoque afecta solo a detalles gráficos, nunca al texto principal, para representar recuerdos incompletos sin perjudicar la lectura.
- La nitidez al acercarse sugiere el acto de recuperar un fragmento de memoria.
- El efecto es una propuesta visual implementada; su intensidad y comportamiento deben revisarse en navegador y con la autora.

### Archivos modificados
- `index.html`: capa de luz y selección de elementos gráficos desenfocados.
- `style.css`: halo radial, estados de desenfoque y adaptaciones responsive/accesibles.
- `script.js`: seguimiento del puntero mediante requestAnimationFrame.
- `LOG.md`: registro de esta iteración.
- `CONTEXT.md`: actualización del estado técnico.

### Pendientes
- Revisar la intensidad del halo en los modos claro y oscuro.
- Comprobar que el desenfoque se entiende como recurso narrativo y no como un fallo de renderizado.
- Probar escritorio, móvil, teclado y movimiento reducido; estas pruebas aún no se han realizado.
- Confirmar el despliegue de GitHub Pages y revisar la experiencia visual real.

---

## 2026-11-25 — Microinteracciones tipográficas

### Trabajo realizado
- Se añadieron palabras interactivas en la portada, la pregunta de investigación, la introducción de los rastros, la reflexión y el cierre.
- Al pasar el cursor o enfocar una palabra aparece una pequeña nota contextual; al pulsarla, la nota queda abierta para lectura y uso táctil.
- Se añadió una respuesta magnética muy sutil al movimiento del cursor sobre el gran titular de portada.
- Se conservaron las familias tipográficas existentes (Manrope, Playfair Display y DM Mono), sus roles y la dirección monocromática.
- Se mantuvo la estructura narrativa y el sistema de scroll de la iteración anterior.

### Decisiones
- La interacción se integra en palabras y fragmentos de texto, sin convertir el diseño en una interfaz de botones convencional.
- Las notas amplían el sentido de términos como «ECHOES», «remember», «rastros», «nos define» y «reinterpretarnos».
- Las microinteracciones deben reforzar la idea de que la memoria y la identidad se reinterpretan; no se añaden efectos que dificulten la lectura.
- Las palabras interactivas usan elementos accesibles por teclado y también se pueden activar mediante toque.

### Archivos modificados
- `index.html`: palabras y frases interactivas con notas contextuales.
- `style.css`: estados hover/focus/activo y pequeñas transiciones, sin cambiar tipografías.
- `script.js`: apertura/cierre de notas y respuesta magnética del titular.

### Pendientes
- Revisar manualmente el comportamiento en escritorio y móvil, especialmente el posicionamiento de las notas contextuales en pantallas pequeñas.
- Comprobar navegación con teclado, lector de pantalla y preferencias de movimiento reducido.
- Revisar el despliegue de GitHub Pages y recoger capturas para las fichas de scroll.
- Ajustar los textos de las notas si la autora quiere otro tono o contenido.

---

## 2026-11-25 — Rediseño editorial e interacciones de la web

### Trabajo realizado
- Se sustituyó la primera composición de la web por una versión más larga, visual y tipográfica, con una dirección monocromática en blanco, negro y grises.
- Se amplió el recorrido con secciones de pregunta, fragmento tipográfico, rastros digitales, archivo interactivo, reflexión y cierre.
- Se diseñaron composiciones abstractas en CSS para Spotify, Pinterest e Instagram: disco/ondas, collage de tarjetas y feed algorítmico. No se han utilizado imágenes personales ni datos de plataformas sin verificar.
- Se incorporó un control de modo claro/oscuro que guarda la preferencia localmente.
- Se añadieron apariciones progresivas al entrar en viewport, progreso de lectura, navegación activa y tarjetas de fragmentos desplegables.
- Se mantuvieron HTML, CSS y JavaScript separados, sin dependencias JavaScript adicionales.

### Decisiones
- La tipografía, la escala, el contraste, la retícula y el ritmo vertical pasan a ser los recursos principales de identidad visual.
- Las imágenes abstractas funcionan como material gráfico provisional; se podrán sustituir o complementar con capturas y materiales reales cuando se verifiquen y se decida qué puede publicarse.
- Se conserva el criterio de no inventar métricas personales ni presentar las plataformas como una biografía completa.
- Esta iteración es una propuesta implementada en código, no una validación final ni una traducción contrastada con los frames de Figma.

### Archivos modificados
- `index.html`: nueva estructura narrativa y elementos interactivos.
- `style.css`: sistema visual monocromático, composiciones gráficas y adaptación responsive.
- `script.js`: tema claro/oscuro, progreso, revelado de elementos, navegación activa y tarjetas interactivas.

### Pendientes
- Abrir la web publicada y revisar visualmente el resultado en escritorio y móvil.
- Comprobar el modo claro/oscuro, las tarjetas, la navegación y el comportamiento con teclado.
- Contrastar esta dirección con el Figma y ajustar la composición según los frames reales.
- Decidir qué capturas o imágenes personales se pueden incorporar con contexto y privacidad.
- Actualizar las fichas de scroll con capturas y pruebas reales; la validación externa sigue pendiente.

---

## 2026-11-25 — Consolidación de la documentación

### Trabajo realizado
- Se integraron en `SOUL.md` los contenidos complementarios de `personalidad.md` y `criterio.md`: tono, forma de colaboración, prioridades, rigor de investigación y criterios técnicos.
- Se integró en `CONTEXT.md` la información estable de `memoria.md`, evitando mantener dos documentos de contexto.
- Se consolidó el historial de sesiones en `LOG.md`; este pasa a ser el único registro cronológico.
- Se actualizó `INSTRUCTIONS.md` para que el inicio y cierre de cada sesión utilicen exclusivamente los cuatro documentos canónicos.
- Se actualizaron `README.md` y `documentacion/proceso.md` para eliminar referencias a los archivos secundarios.
- Se revisaron las fichas para retirar un bloque de decisión y verificación duplicado.

### Decisiones
- Los únicos documentos generales de continuidad son `SOUL.md`, `CONTEXT.md`, `INSTRUCTIONS.md` y `LOG.md`.
- La metodología y las fichas siguen separadas porque cumplen una función distinta y necesaria para la entrega.
- Se retiran los archivos secundarios duplicados y el antiguo Skill de continuidad, cuyo procedimiento queda incorporado en `INSTRUCTIONS.md`.

### Pendientes
- Revisar visualmente la web publicada.
- Contrastar el prototipo con Figma y completar las evidencias de las fichas.
- Preparar el PDF final con los enlaces de entrega.

---

# LOG — Registro único de sesiones

Este es el único historial cronológico del repositorio. Añadir las sesiones nuevas al principio y conservar las entradas anteriores.

## 2026-11-25 — Primer prototipo web y activación del despliegue

### Trabajo realizado
- Se sustituyó la plantilla HTML de ejemplo por una primera versión narrativa responsive de ECHOES OF WHO I WAS.
- Se desarrollaron introducción, pregunta de investigación, sección de rastros digitales y cierre provisional.
- Se añadieron navegación por anclas, indicador de progreso de lectura, estilos responsive, foco visible y respeto por prefers-reduced-motion.
- Se actualizó el workflow para desplegar automáticamente en cada push a main y conservar la ejecución manual.
- La API del repositorio informa has_pages: true. La ejecución `Deploy static site to GitHub Pages` (45506876303) terminó con `success`; el job de deploy también figura completado correctamente.

### Decisiones
- La web v0.1 es un prototipo de contenido y recorrido, no una traducción fiel del Figma todavía no revisado.
- No se incluyen datos personales concretos de Spotify, Pinterest o Instagram hasta verificarlos.
- El despliegue de GitHub Actions está completado correctamente. Falta abrir la URL pública en un navegador normal para confirmar visualmente la carga desde el dispositivo de la autora.

### Pendientes
- Verificar el resultado final de GitHub Actions y la carga de GitHub Pages.
- Contrastar composición, tipografía, ritmo y contenido con el archivo Figma real.
- Añadir capturas y pruebas de comprensión a las fichas 01 y 02.
- Generar el PDF final con enlace a la web y al repositorio.

---


## 2026-11-25 — Adaptación al enunciado actualizado

### Requisitos incorporados
- Se incorpora el checklist exacto: SOUL.md, CONTEXT.md, INSTRUCTIONS.md, LOG.md; mínimo dos fichas de scroll con decisión y verificación; web publicada en GitHub Pages; PDF final con enlace a web y repositorio.
- Se crean los cuatro documentos con los nombres solicitados, manteniendo los archivos en minúsculas como documentos de continuidad existentes.
- Se actualizan las fichas y el proceso para explicitar quién decide (Ana Zhang), qué apoyo crítico ofrece ChatGPT y quién verifica el resultado. La prueba con público externo queda pendiente hasta realizarse.
- Se identifican los scrolls 01 y 02 como trabajados a nivel conceptual. No se declaran prototipados, implementados ni validados visualmente porque todavía no hay evidencia Figma accesible en el repositorio.

### Estado y bloqueos
- La web sigue siendo una plantilla HTML/CSS/JS de ejemplo; no se ha sustituido por un diseño inventado.
- GitHub Pages: workflow completado correctamente; comprobación visual manual de la URL todavía pendiente.
- Falta exportar/compartir el diseño de Figma para registrar composición, decisiones visuales y pruebas reales.
- Falta generar el PDF final una vez que exista una URL publicada y verificada.

### Próximos pasos
1. Activar GitHub Pages en Settings → Pages → GitHub Actions.
2. Ejecutar el workflow y verificar la URL.
3. Contrastar las dos fichas con los frames reales de Figma y añadir capturas.
4. Implementar la versión web correspondiente a los scrolls trabajados.
5. Generar el PDF de entrega con los enlaces.

---


Este archivo mantiene el historial cronológico del trabajo. Añadir las entradas nuevas al principio, sin borrar ni reescribir entradas anteriores salvo corrección solicitada.

## 2026-11-24 — Preparación de GitHub Pages

### Trabajo realizado
- Se añadió el workflow `.github/workflows/pages.yml`.
- Se verificó que el push activó GitHub Actions.
- Se revisó la ejecución 1 del workflow **Deploy static site to GitHub Pages**.
- El job `build` falló en el paso **Configure GitHub Pages**; el job de despliegue quedó omitido.
- Se confirmó en los metadatos del repositorio que Pages todavía no estaba habilitado (`has_pages: false`).

### Decisiones
- Dejar el workflow en modo manual (`workflow_dispatch`) para evitar nuevas ejecuciones fallidas antes de activar Pages.
- Activar GitHub Pages desde Settings → Pages → Build and deployment → GitHub Actions.
- Después, ejecutar manualmente el workflow y comprobar la URL publicada.

### Estado
- **Workflow creado y verificado en GitHub Actions.**
- **Publicación no completada.** No se debe compartir una URL como si la web estuviera publicada hasta que el despliegue termine correctamente.

---

## 2026-11-24 — Documentación del proceso y fichas de scroll

### Objetivo
Adaptar el repositorio al enunciado de la entrega: compartir el proceso de construcción de la web, documentar el loop de cada scroll, mantenerlo en GitHub y preparar la publicación en GitHub Pages.

### Trabajo realizado
- Se ha recuperado el contexto de las conversaciones sobre el proyecto de identidad digital.
- Se ha concretado la memoria del proyecto alrededor de *ECHOES OF WHO I WAS*.
- Se ha definido una estructura provisional de siete scrolls, basada en la organización explorada en las conversaciones.
- Se ha preparado una metodología de iteración repetible y una ficha para cada scroll.
- Se ha preparado un workflow de GitHub Actions para desplegar la carpeta raíz en GitHub Pages.
- Se ha revisado el estado del repositorio y se ha comprobado que GitHub Pages todavía no estaba habilitado (`has_pages: false`).

### Decisiones confirmadas
- Mantener este repositorio como repositorio principal del proyecto web.
- Documentar el proceso aunque la web todavía no esté terminada.
- Separar decisiones confirmadas, hipótesis, propuestas y pruebas pendientes.
- No sustituir el HTML/CSS/JS de ejemplo por una web inventada ni presentar el placeholder como resultado final.

### Propuestas e hipótesis
- La secuencia Introduction / Research question / Digital traces / References / Narrative / Findings / Project concept se utiliza como mapa provisional de scrolls.
- El loop de cada scroll se registra como objetivo → contenido → diseño/interacción → prueba → observación → iteración.
- La publicación se realizará desde la rama `main` y la carpeta raíz, una vez configurado GitHub Pages con GitHub Actions.

### Archivos creados o modificados
- Actualizado `README.md`.
- Actualizado `memoria.md`.
- Actualizado `instruction.md`.
- Actualizado `log.md`.
- Creado `contexto.md`.
- Creados `documentacion/proceso.md` y `documentacion/fichas-de-scroll.md`.
- Creado `.github/workflows/pages.yml`.

### Pendientes y bloqueos
- Completar y validar el brief en `contexto.md` con el enunciado íntegro y cualquier feedback docente.
- Completar las fichas con capturas reales, enlaces a frames de Figma, decisiones visuales y pruebas de cada scroll.
- Revisar los datos personales de Spotify, Pinterest e Instagram antes de hacerlos públicos.
- Desarrollar la web real: el HTML actual sigue siendo una plantilla mínima.
- Activar GitHub Pages desde Settings → Pages → Build and deployment → GitHub Actions y verificar el primer deployment.

### Próximos pasos
1. Revisar las fichas y corregir la secuencia de scrolls según el diseño real en Figma.
2. Documentar la primera iteración visual de cada scroll con evidencia.
3. Implementar progresivamente los scrolls en HTML/CSS/JS.
4. Activar GitHub Pages y comprobar la URL publicada.
5. Registrar cada iteración y prueba en este log.

## 2026-11-04 — Configuración inicial de continuidad

### Trabajo realizado
- Se ha revisado la estructura inicial del repositorio.
- Se ha confirmado que la raíz contiene `README.md`, `index.html`, `script.js` y `style.css`.
- Se han preparado los documentos de continuidad y el Skill `project-continuity`.

### Decisiones
- Mantener la documentación de continuidad en la raíz del repositorio.
- Guardar el Skill en `project-continuity/SKILL.md` y su plantilla de registro en `project-continuity/templates/log-template.md`.
- No modificar el código existente durante esta configuración.

### Pendiente de confirmar
- El brief completo y el objetivo concreto de la web.
- Los requisitos, contenidos, público y dirección visual.
- Si hay instrucciones de la asignatura o feedback docente que deban convertirse en criterios del proyecto.

### Próximos pasos
1. Compartir el enunciado o brief de Proyecto Personal.
2. Revisar el contenido actual de `index.html`, `style.css` y `script.js` cuando se vaya a trabajar sobre la web.
3. Completar `memoria.md` con las decisiones confirmadas del proyecto.
