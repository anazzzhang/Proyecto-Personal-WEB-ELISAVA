"""Genera frames SVG (1440 x 1024) de ECHOES OF WHO I WAS para Figma, en versión limpia de boceto.
Texto editable (<text>), capas con nombre (id), datos reales de data/echoes-data.js.
Uso: python3 figma_svg.py RUTA_REPO CARPETA_SALIDA"""
import json, sys, os, math, html

REPO, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
raw = open(os.path.join(REPO, 'data/echoes-data.js'), encoding='utf8').read()
D = json.loads(raw[raw.index('=') + 1:].rstrip().rstrip(';'))
SP, PT, IG = D['spotify'], D['pinterest'], D['instagram']

W, H = 1440, 1024
BG, INK, MUTED, LINE, SOFT, PAPER = '#F4F4F1', '#111111', '#8A8A85', '#D6D6D0', '#E8E8E3', '#ECECE7'
DBG, DINK, DLINE = '#141414', '#F1F1ED', '#3A3A38'
M = 116                     # margen lateral (8vw)
SANS, SERIF, MONO = 'Manrope', 'Playfair Display', 'DM Mono'
nf = lambda n: f"{n:,}".replace(',', '.')
e = lambda s: html.escape(str(s), quote=True)


class F:
    """Un frame."""
    def __init__(self, name, dark=False):
        self.name, self.dark, self.parts = name, dark, []
        self.bg, self.ink = (DBG, DINK) if dark else (BG, INK)
        self.line = DLINE if dark else LINE

    def add(self, s): self.parts.append(s); return self
    def g(self, gid, inner): return self.add(f'<g id="{e(gid)}">{inner}</g>')

    def svg(self):
        grid = ''.join(f'<rect x="{M + i * (W - 2 * M + 24) / 12:.1f}" y="0" width="{(W - 2 * M + 24) / 12 - 24:.1f}" height="{H}" fill="#FF3B30" fill-opacity="0.05"/>' for i in range(12))
        return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">'
                f'<title>{e(self.name)}</title>'
                f'<rect id="Fondo" width="{W}" height="{H}" fill="{self.bg}"/>'
                f'<g id="Retícula 12 col (oculta)" visibility="hidden">{grid}</g>'
                + ''.join(self.parts) + '</svg>')


def T(x, y, s, size=14, fam=SANS, w=400, fill=INK, ls=0, it=False, anchor='start', op=1, tid=None):
    a = f' id="{e(tid)}"' if tid else ''
    st = ' font-style="italic"' if it else ''
    o = f' fill-opacity="{op}"' if op != 1 else ''
    return (f'<text{a} x="{x:.1f}" y="{y:.1f}" font-family="{fam}" font-size="{size}" font-weight="{w}"{st} '
            f'letter-spacing="{ls}" fill="{fill}"{o} text-anchor="{anchor}">{e(s)}</text>')


def P(x, y, s, width, size=15, lh=1.7, fam=SANS, fill=MUTED, w=400, it=False, tid=None, cw=0.52):
    """Párrafo con saltos de línea aproximados por ancho."""
    words, lines, cur = s.split(), [], ''
    maxc = max(8, int(width / (size * cw)))
    for wd in words:
        if len(cur) + len(wd) + 1 > maxc and cur: lines.append(cur); cur = wd
        else: cur = (cur + ' ' + wd).strip()
    if cur: lines.append(cur)
    st = ' font-style="italic"' if it else ''
    a = f' id="{e(tid)}"' if tid else ''
    sp = ''.join(f'<tspan x="{x:.1f}" dy="{0 if i == 0 else size * lh:.1f}">{e(l)}</tspan>' for i, l in enumerate(lines))
    return f'<text{a} x="{x:.1f}" y="{y:.1f}" font-family="{fam}" font-size="{size}" font-weight="{w}"{st} fill="{fill}">{sp}</text>', len(lines) * size * lh


def R(x, y, w, h, fill='none', stroke=None, sw=1, rx=0, op=1, rid=None, dash=None):
    a = f' id="{e(rid)}"' if rid else ''
    s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ''
    d = f' stroke-dasharray="{dash}"' if dash else ''
    o = f' fill-opacity="{op}"' if op != 1 else ''
    return f'<rect{a} x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{fill}"{o}{s}{d}/>'


def Ln(x1, y1, x2, y2, stroke=LINE, sw=1, dash=None):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{stroke}" stroke-width="{sw}"{d}/>'


def Ci(cx, cy, r, fill='none', stroke=None, sw=1, op=1, cid=None):
    a = f' id="{e(cid)}"' if cid else ''
    s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ''
    o = f' fill-opacity="{op}"' if op != 1 else ''
    return f'<circle{a} cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{fill}"{o}{s}/>'


def IMG(x, y, w, h, label='IMG', stroke=LINE, ink=MUTED, rid='Imagen (placeholder)'):
    """Marcador de imagen de boceto: caja con aspa y etiqueta."""
    return (f'<g id="{e(rid)}">' + R(x, y, w, h, '#FFFFFF' if ink == MUTED else 'none', stroke) +
            Ln(x, y, x + w, y + h, stroke) + Ln(x + w, y, x, y + h, stroke) +
            (T(x + 6, y + h - 6, label, 7, MONO, fill=ink, ls=1) if w > 40 else '') + '</g>')


def header(f, active):
    ink, line = f.ink, f.line
    nav = ['01 / Pregunta', '02 / Archivo', '03 / Reconstrucción', '04 / Reflexión']
    x0 = 470
    items = ''.join(T(x0 + i * 135, 44, n, 11, MONO, 500 if n.startswith(active) else 400, ink, 0.5,
                      op=1 if n.startswith(active) else .45) for i, n in enumerate(nav))
    f.g('Cabecera', T(M - 34, 46, 'ECHOES', 17, SANS, 800, ink, -1.2) + T(M + 40, 36, '®', 8, SANS, 600, ink)
        + items + T(1150, 44, 'ELISAVA · 2026', 10, MONO, fill=ink, ls=1.5, op=.55)
        + R(1262, 24, 112, 34, 'none', line) + T(1318, 45, 'MODO OSCURO', 9, MONO, 500, ink, 1, anchor='middle')
        + Ln(0, 72, W, 72, line))


def section_top(f, y, left, right):
    f.g('Section top', T(M, y, left, 9, MONO, fill=f.ink, ls=1.6, op=.6) + T(W - M, y, right, 9, MONO, fill=f.ink, ls=1.6, op=.6, anchor='end')
        + Ln(M, y + 14, W - M, y + 14, f.line))


def ghost(f, s, x=W - 70, y=300):
    f.g('Número de fondo', f'<text x="{x}" y="{y}" font-family="{SANS}" font-size="230" font-weight="800" letter-spacing="-18" fill="none" stroke="{f.line}" stroke-width="1" text-anchor="end">{e(s)}</text>')


def heading(f, x, y, kicker, l1, l2, size=96, gid='Titular'):
    f.g(gid, T(x, y, kicker, 9, MONO, fill=f.ink, ls=1.6, op=.6)
        + T(x - 4, y + size * .95, l1, size, SANS, 800, f.ink, -size * .075)
        + T(x, y + size * 1.9, l2, size * .92, SERIF, 500, f.ink, -size * .04, it=True))


def label(f, x, y, s, right=None, w=W - 2 * M):
    f.add(T(x, y, s, 9, MONO, fill=f.ink, ls=1.6, op=.6) + (T(x + w, y, right, 9, MONO, fill=f.ink, ls=1.6, op=.4, anchor='end') if right else '') + Ln(x, y + 12, x + w, y + 12, f.ink, .6))


frames = []

# ------------------------------------------------------------------ 01 Portada
f = F('01 — Portada'); header(f, '')
f.g('Kicker', T(M, 128, 'UN AUTORRETRATO DIGITAL', 10, MONO, ls=1.8, op=.6) + T(M + 14, 146, '¿QUÉ QUEDA DE NOSOTROS EN INTERNET?', 10, MONO, ls=1.8, op=.6)
    + T(820, 128, '41°23\' N — 02°10\' E', 10, MONO, ls=1.8, op=.6, anchor='end'))
f.g('Título', T(M + 10, 330, 'ECHOES', 210, SANS, 800, INK, -16) + T(M + 10, 470, 'of who', 150, SERIF, 500, INK, -6, it=True)
    + T(M + 10, 640, 'I was', 190, SANS, 800, INK, -14) + T(M + 540, 520, '01—∞', 11, MONO, 500) + T(M + 545, 560, '*', 80, SANS, 800))
cx, cy, r = 1290, 500, 330
rec = Ci(cx, cy, r, '#111111') + ''.join(Ci(cx, cy, rr, 'none', '#2A2A2A', .6) for rr in range(int(r * .38), int(r * .97), 9))
rec += Ci(cx, cy, r * .33, '#E6E6E2') + T(cx - 60, cy - 18, '33⅓', 38, SERIF, 500, INK, -1, it=True, anchor='middle') + T(cx - 60, cy + 28, 'SIDE A · 2021—2026', 7, MONO, fill=INK, ls=2, anchor='middle') + Ci(cx, cy, 5, BG)
f.g('Disco gigante', rec)
f.g('Sello', Ci(1015, 250, 50, BG, INK) + T(1015, 232, 'PERSONAL', 7, MONO, 500, ls=1.5, anchor='middle') + T(1015, 258, '///', 18, SANS, 800, anchor='middle') + T(1015, 276, 'DATA DIARY', 7, MONO, 500, ls=1.5, anchor='middle'))
f.g('Botón disco', R(905, 790, 150, 36, BG, INK) + T(980, 813, 'PON UN DISCO ↓', 9, MONO, 500, ls=1.8, anchor='middle'))
p, _ = P(M, 900, 'Un viaje por mis rastros digitales para descubrir quién fui, entender quién soy y reconocer en qué me he convertido.', 330, 15, 1.6, fill=INK)
f.g('Pie de portada', p + T(560, 960, 'EMPIEZA EL RECORRIDO ↓', 10, MONO, 500, ls=1.8) + T(W - M, 960, 'FIG. 001 — A STUDY OF THE SELF', 9, MONO, ls=1.6, op=.5, anchor='end'))
frames.append(f)

# ------------------------------------------------------------------ 02 Pregunta
f = F('02 — 01 La pregunta'); header(f, '01'); section_top(f, 120, '01 / LA PREGUNTA', 'OBSERVAR PARA RECORDAR')
f.g('Índice', T(M - 6, 330, '01', 170, SANS, 300, INK, -10) + T(M, 380, 'UNA INVESTIGACIÓN PERSONAL', 9, MONO, ls=1.6, op=.6)
    + Ci(M + 90, 520, 70, 'none', LINE) + Ci(M + 90, 520, 45, 'none', LINE) + T(M + 90, 540, '?', 54, SERIF, 500, it=True, anchor='middle'))
f.g('Pregunta', T(520, 260, '¿Y si las plataformas', 64, SANS, 800, INK, -4.5) + T(520, 330, 'recordaran versiones de mí', 64, SANS, 800, INK, -4.5)
    + T(520, 402, 'que yo ya he olvidado?', 62, SERIF, 500, INK, -2, it=True))
p, h1 = P(520, 470, 'Cada búsqueda, canción guardada o imagen que nos detiene deja un pequeño rastro. Con el tiempo, esos fragmentos forman un archivo involuntario: una memoria digital que conserva intereses, obsesiones y etapas que quizá ya no reconocemos como propias.', 380, 14)
p2, _ = P(940, 470, '¿Cómo pueden nuestros rastros digitales ayudarnos a reconstruir versiones anteriores de nuestra identidad y comprender cómo hemos evolucionado con el tiempo?', 380, 14, fill=INK)
qs = ['¿Cuánto de nuestro antiguo yo hemos olvidado?', '¿Hasta qué punto nuestras plataformas funcionan como archivos de nuestra memoria?', '¿Somos conscientes de cuánto influye el entorno digital en quiénes somos?', '¿Qué ocurre cuando descubrimos una versión de nosotros que ya no reconocemos del todo?']
ql = ''.join(Ln(940, 640 + i * 52, W - M, 640 + i * 52) + T(940, 668 + i * 52, f'Q.0{i + 1}', 9, MONO, op=.5) + T(990, 668 + i * 52, q[:58] + ('…' if len(q) > 58 else ''), 13) for i, q in enumerate(qs))
f.g('Textos', p + p2 + ql)
f.g('Nota', T(520, 900, 'MEMORY IS NOT A FIXED PLACE. IT IS ALWAYS IN THE MAKING. — NOTE 001', 9, MONO, ls=1.6, op=.5))
frames.append(f)

# ------------------------------------------------------------------ 03 Archivo (tres ventanas)
f = F('03 — 02 El archivo'); header(f, '02'); section_top(f, 120, '02 / THE DIGITAL FOOTPRINTS', 'THE ARCHIVE'); ghost(f, '02')
heading(f, M + 120, 200, 'MI ARCHIVO DIGITAL', 'Tres ventanas.', 'Fragmentos de mí.', 84)
p, _ = P(780, 390, 'Plataformas distintas guardan partes distintas. Ninguna cuenta la historia completa, pero juntas dibujan un retrato parcial.', 360, 14)
f.add(p)
cards = [('01 — SOUND MEMORY', 'Spotify', 'THE SOUNDTRACK OF WHO I WAS', 'Lo que escuchaba y sentía.'),
         ('02 — VISUAL MEMORY', 'Pinterest', 'THE THINGS I ONCE IMAGINED', 'Lo que me inspiraba e imaginaba.'),
         ('03 — ALGORITHMIC MEMORY', 'Instagram', 'THE PERSON THE ALGORITHM SEES', 'Lo que consumía y lo que el algoritmo interpretaba de mí.')]
cw = (W - 2 * M - 40) / 3
for i, (k, n, sub, d) in enumerate(cards):
    x = M + i * (cw + 20)
    inner = R(x, 470, cw, 440, 'none', INK, .8) + T(x + 20, 498, k, 9, MONO, 500, ls=1.4) + IMG(x + 20, 520, cw - 40, 220, 'ARTE DE PLATAFORMA', rid=f'Arte {n}')
    inner += T(x + 20, 800, n, 40, SANS, 800, INK, -2.5) + T(x + 20, 822, sub, 8, MONO, fill=MUTED, ls=1.4)
    pp, _ = P(x + 20, 850, d, cw - 40, 13, 1.5, fill=INK); inner += pp
    inner += Ln(x + 20, 885, x + cw - 20, 885) + T(x + cw - 20, 902, 'VER MIS DATOS ↓', 9, MONO, 500, ls=1.4, anchor='end')
    f.g(f'Tarjeta {n}', inner)
frames.append(f)

# ------------------------------------------------------------------ 04 Spotify · sala de escucha
f = F('04 — 02.1 Spotify · Sala de escucha'); header(f, '02'); section_top(f, 120, '02.1 / THE SOUNDTRACK OF WHO I WAS', 'SPOTIFY · 2021—2026'); ghost(f, '02.1')
heading(f, M + 120, 190, 'LO QUE ESCUCHABA Y SENTÍA', f"{nf(SP['totalHours'])} horas", 'de mí sonando.', 80)
label(f, M, 440, '02.1 · SALA DE ESCUCHA', 'SACA UN DISCO DE LA CAJA · BAJA EL BRAZO')
px, py, pw = M, 470, 560; ph = pw / 1.42
tt = R(px, py, pw, ph, '#D3D3CF', '#9E9E99', 1, 14) + T(px + 26, py + 34, 'ECHOES', 13, SANS, 800, INK, -.6) + T(px + 26, py + 48, 'MODEL 33 · DIRECT DRIVE', 6.5, MONO, fill='#555', ls=1.4)
pcx, pcy, pr = px + pw * .363, py + ph * .5, ph * .43
tt += Ci(pcx, pcy, pr, '#A8A8A4', '#7E7E7A') + ''.join(Ci(pcx, pcy, pr * .97, 'none', '#333', 2.2).replace('/>', f' stroke-dasharray="1.5 3"/>') for _ in [0])
tt += Ci(pcx, pcy, pr * .93, '#111') + ''.join(Ci(pcx, pcy, rr, 'none', '#262626', .6) for rr in range(int(pr * .4), int(pr * .9), 6))
tt += Ci(pcx, pcy, pr * .3, '#E6E6E2') + T(pcx, pcy + 5, '2026', 11, MONO, 500, anchor='middle') + Ci(pcx, pcy, 3, '#888')
ax, ay = px + pw * 112 / 142, py + ph * 18 / 100
ang = math.radians(31); L = ph * .7
tipx, tipy = ax - L * math.sin(ang), ay + L * math.cos(ang)
tt += Ci(ax, ay, 14, '#BDBDB8', '#888') + f'<path d="M{ax:.1f} {ay:.1f} L{tipx + 8:.1f} {tipy - 30:.1f} Q{tipx + 2:.1f} {tipy - 10:.1f} {tipx:.1f} {tipy:.1f}" fill="none" stroke="#F2F2EE" stroke-width="3" stroke-linecap="round"/>'
tt += R(tipx - 6, tipy - 4, 12, 16, '#1A1A1A', rx=2) + R(ax - 6, ay - 26, 12, 14, '#2A2A2A', rx=2) + Ci(ax, ay, 5, '#DDD', '#555')
tt += R(px + 60, py + ph - 52, 62, 40, '#1A1A1A', rx=4) + T(px + 91, py + ph - 34, 'START', 6.5, MONO, 600, '#CCC', 1, anchor='middle') + T(px + 91, py + ph - 22, 'STOP', 6.5, MONO, 600, '#FFF', 1, anchor='middle')
tt += R(px + pw - 44, py + ph * .38, 8, ph * .48, '#9E9E99', rx=4) + R(px + pw - 50, py + ph * .58, 20, 10, '#1A1A1A', rx=2) + T(px + pw - 40, py + ph * .36, 'PITCH', 6.5, MONO, fill='#444', ls=1.2, anchor='middle')
tt += R(px + 24, py + ph - 40, 22, 14, '#FFFFFF', '#AAA', rx=3)
f.g('Tocadiscos', tt)
vx = px + pw + 50; vw = W - M - vx
vcx, vcy, vr = vx + vw / 2, py + 150, 110
vu = R(vx, py, vw, 180, '#E9E8E3', '#BBB', 1, 10) + f'<path d="M{vcx - vr:.1f} {vcy:.1f} A{vr} {vr} 0 0 1 {vcx + vr:.1f} {vcy:.1f}" fill="none" stroke="#222" stroke-width="1.4"/>'
vu += ''.join(Ln(vcx + vr * math.sin(math.radians(a_)), vcy - vr * math.cos(math.radians(a_)), vcx + (vr - 10) * math.sin(math.radians(a_)), vcy - (vr - 10) * math.cos(math.radians(a_)), '#222', 2 if a_ > 35 else 1.2) for a_ in range(-60, 61, 12))
vu += Ln(vcx, vcy + 14, vcx + 45, vcy - 85, '#111', 1.6) + Ci(vcx, vcy + 14, 5, '#111') + T(vcx, vcy - 22, 'VU', 13, MONO, 700, '#222', 3, anchor='middle') + R(vx + vw - 60, py + 16, 40, 14, 'none', '#AAA', rx=2) + T(vx + vw - 40, py + 26, 'PEAK', 7, MONO, fill='#666', ls=1, anchor='middle')
f.g('Vúmetro', vu)
r26 = [a for a in SP['albums'] if a['year'] == 2026][0]
f.g('Ahora suena', T(vx, py + 220, f"SUENA · 2026  «{r26['track']}» — {r26['artist']}", 9, MONO, 500, ls=.8) + T(vx, py + 238, f"DEL ÁLBUM «{r26['album']}»", 9, MONO, fill=MUTED, ls=.8))
f.g('Reproductor Spotify', R(vx, py + 262, vw, 80, '#FFFFFF', LINE, 1, 12) + IMG(vx + 10, py + 272, 60, 60, '', rid='Portada') + T(vx + 84, py + 298, 'Reproductor de Spotify (embed)', 12, SANS, 600) + T(vx + 84, py + 318, '30 s sin sesión · completas con sesión', 10, SANS, fill=MUTED))
seen, recs = set(), []
for a in SP['albums']:
    if a['year'] not in seen: seen.add(a['year']); recs.append(a)
sw = (W - 2 * M - 5 * 24) / 6
cr = ''
for i, a in enumerate(recs):
    x = M + i * (sw + 24); y = 880
    cr += f'<g id="Funda {a["year"]}">' + Ci(x + sw / 2, y - 6, sw * .42, '#111') + IMG(x, y, sw, 80 if False else 0.0001, '') + '</g>'
    cr += IMG(x, y - sw * .25, sw, sw * .5, 'PORTADA', rid=f'Portada {a["year"]}') if False else ''
# fundas en una fila: el vinilo asoma por encima de cada portada
cr = ''
for i, a in enumerate(recs):
    x = M + i * (sw + 24); y = 896
    cr += f'<g id="Funda {a["year"]}">' + Ci(x + sw / 2, y + 22, sw * .3, '#111') + IMG(x, y - 6, sw, 98, 'PORTADA') + T(x, y + 108, str(a['year']), 9, MONO, 500, ls=1) + T(x + sw, y + 108, a['artist'][:16], 9, MONO, fill=MUTED, ls=1, anchor='end') + '</g>'
f.g('Caja de fundas', cr)
frames.append(f)

# ------------------------------------------------------------------ 05 Spotify · río y años
f = F('05 — 02.1 Spotify · Río y años'); header(f, '02')
label(f, M, 120, '02.1A · UN RÍO DE VOCES', 'ACERCA EL CURSOR · PULSA UN NOMBRE PARA DEJARLO SOLO')
river = [s for s in SP['river'] if s['name'] != 'Otros']
TONES = [.92, .34, .74, .2, .58, .44, .84, .27]
lg = ''.join(R(M + i * 150, 148, 12, 12, INK, op=TONES[i], rx=2) + T(M + i * 150 + 20, 159, s['name'][:15], 12, SANS, 600) for i, s in enumerate(river))
f.g('Leyenda', lg)
cx0, cy0, cw_, ch_ = M + 40, 190, W - 2 * M - 40, 300
months = SP['months']; n = len(months)
stack = []
for j in range(n):
    acc, col = 0, []
    for s in river: col.append((acc, acc + s['hours'][j])); acc += s['hours'][j]
    stack.append(col)
mx = max(c[-1][1] for c in stack)
X = lambda j: cx0 + j / (n - 1) * cw_
Y = lambda v: cy0 + ch_ - v / mx * ch_
rv = ''.join(Ln(cx0, Y(v), cx0 + cw_, Y(v), LINE, .6) + T(cx0 - 8, Y(v) + 3, f'{v} h', 8, MONO, fill=MUTED, anchor='end') for v in range(0, int(mx) + 1, 20))
rv += ''.join(T(X(j) + 3, cy0 + ch_ + 16, m[:4], 8, MONO, fill=MUTED) + Ln(X(j), cy0, X(j), cy0 + ch_, LINE, .6, '2 4') for j, m in enumerate(months) if m.endswith('-01'))
for i, s in enumerate(river):
    d = f'M{X(0):.1f},{Y(stack[0][i][1]):.1f}' + ''.join(f'L{X(j):.1f},{Y(stack[j][i][1]):.1f}' for j in range(1, n)) + ''.join(f'L{X(j):.1f},{Y(stack[j][i][0]):.1f}' for j in range(n - 1, -1, -1)) + 'Z'
    rv += f'<path id="{e(s["name"])}" d="{d}" fill="{INK}" fill-opacity="{TONES[i]}" stroke="{BG}" stroke-width="1"/>'
f.g('Gráfico río', rv)
label(f, M, 560, '02.1B · SEIS AÑOS, SEIS VERSIONES DE MÍ · PULSA UN AÑO')
yrs = SP['years']; mh = max(y['hours'] for y in yrs); bw = (W - 2 * M - 5 * 12) / 6
yb = ''
for i, y in enumerate(yrs):
    x = M + i * (bw + 12); h = y['hours'] / mh * 190
    yb += f'<g id="Año {y["year"]}">' + R(x, 790 - h, bw, h, INK if i == 0 else SOFT, None if i == 0 else LINE) + T(x + 8, 790 - h + 16, f"{nf(y['hours'])} h", 8, MONO, fill=BG if i == 0 else MUTED) + T(x, 812, y['topArtists'][0]['name'], 15, SANS, 600, INK, -.5) + T(x, 832, str(y['year']), 9, MONO, fill=INK if i == 0 else MUTED, ls=1) + '</g>'
f.g('Tira de años', yb + Ln(M, 790, W - M, 790, INK, .8))
y0 = yrs[0]
det = T(M, 930, str(y0['year']), 88, SERIF, 500, INK, -4, it=True) + T(M + 250, 900, f"«{y0['topTrack']['name']}»", 22, SANS, 600, INK, -.6) + T(M + 250, 920, f"{y0['topTrack']['artist'].upper()} · CANCIÓN MÁS ESCUCHADA", 8, MONO, fill=MUTED, ls=1.2)
det += ''.join(T(M + 620, 880 + k * 24, f"0{k + 1}  {a['name']}", 13, SANS, 600) + T(W - M - 300, 880 + k * 24, f"{round(a['hours'])} h", 9, MONO, fill=MUTED, anchor='end') for k, a in enumerate(y0['topArtists'][:5]))
f.g('Detalle del año', det)
f.g('El número uno', R(W - M - 260, 850, 260, 140, 'none', LINE) + T(W - M - 240, 875, 'EL NÚMERO UNO', 8, MONO, ls=1.4, op=.6) + T(W - M - 240, 950, str(len({y['topArtists'][0]['name'] for y in yrs})), 64, SANS, 800, INK, -3) + T(W - M - 190, 945, 'números uno distintos', 11, SANS, fill=MUTED) + T(W - M - 190, 960, 'en seis años', 11, SANS, fill=MUTED))
frames.append(f)

# ------------------------------------------------------------------ 06 Spotify · calendario y horas
f = F('06 — 02.1 Spotify · Un mes y las horas'); header(f, '02')
label(f, M, 120, '02.1C · UN MES, UN DISCO CADA DÍA', 'LLEVA LA LUZ POR LOS DÍAS · PULSA UNO', 560)
cal_m = sorted(SP['calendar'])[-1]; days = SP['calendar'][cal_m]
import datetime
yy, mm = map(int, cal_m.split('-')); first = datetime.date(yy, mm, 1); off = first.weekday()
ndays = (datetime.date(yy + (mm == 12), mm % 12 + 1, 1) - first).days
MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
cal = R(M, 150, 560, 800, PAPER, LINE) + T(M + 30, 190, f'‹  {yy}  ›', 18, SANS, 500) + T(M + 28, 262, MES[mm - 1].capitalize(), 64, SANS, 700, INK, -4.5)
wins = {}
for d in days.values(): wins[d['album']] = wins.get(d['album'], 0) + 1
top = max(wins.items(), key=lambda kv: kv[1])
pp, _ = P(M + 30, 296, f"{len(wins)} discos se turnaron los días de este mes. El que más se quedó: «{top[0]}», {top[1]} días.", 500, 12, 1.5); cal += pp
cs = 500 / 7
cal += ''.join(T(M + 30 + k * cs + cs / 2, 360, d, 12, SANS, 600, anchor='middle') for k, d in enumerate('LMXJVSD'))
for d in range(1, ndays + 1):
    k = off + d - 1; cx_ = M + 30 + (k % 7) * cs; cy_ = 380 + (k // 7) * 92
    cal += T(cx_ + cs / 2, cy_ + 10, str(d), 11, SANS, 600, anchor='middle')
    has = f'{d:02d}' in days
    cal += IMG(cx_ + 9, cy_ + 18, cs - 18, cs - 18, '', rid=f'Día {d}') if has else R(cx_ + 9, cy_ + 18, cs - 18, cs - 18, 'none', LINE, 1, 0, dash='3 3')
f.g('Calendario', cal)
hx = M + 620; hw = W - M - hx
label(f, hx, 120, '02.1D · LA HORA DE MI MÚSICA', '% DE LAS ESCUCHAS DE CADA AÑO', hw)
hm = SP['hourMatrix']; mxs = max(max(r['share']) for r in hm); c_ = (hw - 40) / 24
heat = R(hx + 40 - 3, 176, c_ * 5 + 6, len(hm) * 34 + 6, 'none', INK, 1, 0, '3 3') + T(hx + 40, 170, '00—05 H', 8, MONO, 500)
for ri, r_ in enumerate(hm):
    heat += T(hx + 32, 200 + ri * 34, str(r_['year']), 8, MONO, fill=MUTED, anchor='end')
    heat += ''.join(R(hx + 40 + h * c_ + 1, 180 + ri * 34 + 1, c_ - 2, 32, INK, op=round(.04 + .96 * v / mxs, 3), rx=2) for h, v in enumerate(r_['share']))
heat += ''.join(T(hx + 40 + h * c_ + c_ / 2, 400, f'{h:02d}h', 8, MONO, fill=MUTED, anchor='middle') for h in (0, 6, 12, 18, 23))
f.g('Mapa de calor', heat)
pp, _ = P(hx, 440, f"Poco a poco, la música se fue a la noche. En {yrs[0]['year']}, {round(yrs[0]['nightShare'] * 100)} de cada 100 canciones sonaban de madrugada. En {yrs[-1]['year']}, ya eran {round(yrs[-1]['nightShare'] * 100)}.", hw, 14)
f.add(pp)
label(f, hx, 540, 'CANCIONES QUE SE QUEDARON ATRÁS', 'ÚLTIMA VEZ QUE SONARON', hw)
fg = ''
for k, t in enumerate(SP['forgotten'][:6]):
    y = 585 + k * 44
    fg += T(hx, y, f'0{k + 1}', 9, MONO, fill=MUTED) + T(hx + 40, y, t['name'][:34], 22, SERIF, 500, INK, -.6, it=True, op=.35) + T(W - M, y, '.'.join(t['last'].split('-')[::-1]), 9, MONO, fill=MUTED, anchor='end') + Ln(hx, y + 14, W - M, y + 14)
f.g('Canciones olvidadas (desenfocadas)', fg)
dpp, _ = P(hx + 24, 920, (SP['daylists'][0] if SP['daylists'] else ''), hw - 48, 24, 1.15, SERIF, DINK, 500, True)
dl = R(hx, 860, hw, 140, DBG) + T(hx + 24, 886, 'ASÍ ME NOMBRA EL ALGORITMO · DAYLISTS', 8, MONO, fill=DINK, ls=1.4, op=.7) + dpp + R(hx + 24, 966, 150, 22, 'none', DINK) + T(hx + 99, 981, 'OTRA VERSIÓN DE MÍ ↻', 8, MONO, fill=DINK, ls=1.2, anchor='middle')
f.g('Daylists', dl)
frames.append(f)

# ------------------------------------------------------------------ 07 Pinterest
f = F('07 — 02.2 Pinterest'); header(f, '02'); section_top(f, 120, '02.2 / THE THINGS I ONCE IMAGINED', 'PINTEREST'); ghost(f, '02.2')
heading(f, M + 120, 190, 'LO QUE ME INSPIRABA E IMAGINABA', f"{nf(PT['totalPins'])} imágenes", 'que quise conservar.', 76)
pp, _ = P(780, 400, 'Mi exportación no guarda las imágenes, solo su rastro: un tablero, una fecha, el gesto de guardar. Lo que queda no es lo que vi, sino la forma de mi mirada.', 400, 13)
f.add(pp)
label(f, M, 470, '02.2A · LO QUE GUARDÉ, MES A MES', 'ACERCA EL CURSOR A UN MES')
pm = PT['perMonth']; keys = sorted(pm)
def mrange(a, b):
    y, m = map(int, a.split('-')); out = []
    while (y, m) <= tuple(map(int, b.split('-'))): out.append(f'{y}-{m:02d}'); m += 1; y += m > 12; m = (m - 1) % 12 + 1
    return out
allm = mrange(keys[0], keys[-1]); vmax = max(pm.values()); bw_ = (W - 2 * M - 40) / len(allm)
bars = ''.join(R(M + 40 + j * bw_ + 1, 640 - pm.get(k, 0) / vmax * 140, max(1, bw_ - 2), pm.get(k, 0) / vmax * 140, INK, rx=1) for j, k in enumerate(allm) if pm.get(k))
bars += ''.join(T(M + 40 + j * bw_, 656, k[:4], 8, MONO, fill=MUTED) for j, k in enumerate(allm) if k.endswith('-01')) + Ln(M + 40, 640, W - M, 640, INK, .6)
pk = max(pm, key=pm.get); bars += T(M + 40 + allm.index(pk) * bw_ - 6, 492, f'{pk} · {pm[pk]} PINES', 8, MONO, 500, anchor='end')
f.g('Pines por mes', bars)
label(f, M, 690, '02.2B · LA VIDA DE CADA TABLERO')
bd = ''; boards = PT['boards'][:14]; cmax = max(max(b['months'].values()) for b in boards)
for i, b in enumerate(boards):
    y = 720 + i * 19
    bd += T(M + 140, y + 4, b['name'][:18], 10, MONO if b['numbered'] else SANS, 400 if b['numbered'] else 600, MUTED if b['numbered'] else INK, anchor='end')
    for k, c in b['months'].items():
        if k in allm:
            x = M + 160 + (allm.index(k) + .5) / len(allm) * (W - 2 * M - 160)
            bd += Ci(x, y, max(2, math.sqrt(c / cmax) * 9), 'none' if b['numbered'] else INK, INK if b['numbered'] else None, .8)
f.g('Vida de los tableros (primeros 14)', bd)
frames.append(f)

# ------------------------------------------------------------------ 08 Instagram
f = F('08 — 02.3 Instagram'); header(f, '02'); section_top(f, 120, '02.3 / THE PERSON THE ALGORITHM SEES', 'INSTAGRAM'); ghost(f, '02.3')
heading(f, M + 120, 190, 'LO QUE CONSUMÍA Y LO QUE EL ALGORITMO INTERPRETABA DE MÍ', 'Publico poco.', 'Miro mucho.', 76)
ld = Ln(M, 440, W - M, 440, INK, .8) + Ln(560, 440, 560, 700, INK, .8) + T(M, 466, 'LO QUE YO MUESTRO', 8, MONO, ls=1.4, op=.6) + T(590, 466, 'LO QUE INSTAGRAM REGISTRA', 8, MONO, ls=1.4, op=.6)
me = [(IG['posts'], 'PUBLICACIONES EN MI PERFIL'), (IG['stories'], 'HISTORIAS (2025—2026)'), (IG['saved'], 'PUBLICACIONES GUARDADAS')]
them = [(IG['postsViewed'], 'PUBLICACIONES QUE VI · DOS SEMANAS'), (IG['videosWatched'], 'VÍDEOS QUE VI'), (IG['liked'], 'ME GUSTA REGISTRADOS'), (IG['advertisers'], 'ANUNCIANTES CON MI PERFIL')]
for k, (v, l) in enumerate(me):
    y = 520 + k * 60; ld += T(M, y, l, 8, MONO, fill=MUTED, ls=1) + T(520, y + 6, nf(v), 44, SANS, 700, INK, -3, anchor='end') + Ln(M, y + 20, 520, y + 20)
for k, (v, l) in enumerate(them):
    y = 520 + k * 48; ld += T(590, y, l, 8, MONO, fill=MUTED, ls=1) + T(W - M, y + 6, nf(v), 40, SERIF, 500, INK, -1.5, it=True, anchor='end') + Ln(590, y + 16, W - M, y + 16)
f.g('Libro de cuentas', ld)
label(f, M, 740, '02.3A · LO QUE MUESTRO, LO QUE MIRO', 'CADA FILA TIENE SU PROPIA ESCALA')
mo = IG['monthly']; allk = sorted(set(mo['liked']) | set(mo['saved']) | set(mo['stories']))
allk = mrange(allk[0], allk[-1]); bw2 = (W - 2 * M - 150) / len(allk); sm = ''
for si, (k, lab, kind) in enumerate([('liked', 'ME GUSTA', 'consumo'), ('saved', 'GUARDADOS', 'consumo'), ('stories', 'HISTORIAS', 'muestro')]):
    top_ = 770 + si * 80; base = top_ + 64; vals = [mo[k].get(m, 0) for m in allk]; vm = max(vals)
    sm += T(M, top_ + 14, lab, 12, SANS, 700) + T(M, top_ + 30, f'{kind.upper()} · MÁX {vm}', 8, MONO, fill=MUTED) + Ln(M + 150, base, W - M, base, INK, .6)
    sm += ''.join(R(M + 150 + j * bw2 + 2, base - v / vm * 60, bw2 - 4, v / vm * 60, 'none' if kind == 'muestro' else INK, INK if kind == 'muestro' else None, 1, 2) for j, v in enumerate(vals) if v)
f.g('Múltiplos pequeños', sm)
frames.append(f)

# ------------------------------------------------------------------ 09 Reconstrucción
f = F('09 — 03 Reconstrucción'); header(f, '03')
f.g('Verso', T(W / 2, 140, 'Ningún archivo recuerda entero.', 22, SERIF, 400, INK, -.2, it=True, anchor='middle') + T(W / 2, 172, 'Por eso hay que unir las piezas.', 22, SERIF, 400, INK, -.2, it=True, anchor='middle'))
section_top(f, 230, '03 / RECONSTRUCTION', 'CONNECTING THE PIECES'); ghost(f, '03', y=420)
heading(f, M + 120, 290, 'VERSIONES DE MÍ', 'Elige un año.', 'Conoce a quien era.', 76)
sl = Ln(M, 560, W - M, 560, INK, 1) + Ci(M + 4, 560, 9, INK) + ''.join(T(M + k * (W - 2 * M) / 5, 600, str(y['year']), 30, SERIF, 500, INK if k == 0 else MUTED, -1, it=True, anchor='start' if k == 0 else ('end' if k == 5 else 'middle')) for k, y in enumerate(yrs))
f.g('Línea del tiempo', sl)
cw3 = (W - 2 * M - 28) / 3; y0r = yrs[0]
cards = [('ESCUCHABA', 'SPOTIFY', y0r['topArtists'][0]['name'], [a['name'] for a in y0r['topArtists']]),
         ('GUARDABA', 'PINTEREST', f"{[p['pins'] for p in PT['perYear'] if p['year'] == y0r['year']][0]} pines", [b['name'] for b in PT['boards'] if b['first'].startswith(str(y0r['year']))][:5]),
         ('SEGUÍA', 'INSTAGRAM', f"{[x['n'] for x in IG['followingPerYear'] if x['year'] == y0r['year']][0] if any(x['year'] == y0r['year'] for x in IG['followingPerYear']) else 0} cuentas", [])]
for i, (k, p_, big, lst) in enumerate(cards):
    x = M + i * (cw3 + 14); c = R(x, 640, cw3, 340, BG, INK, .8) + T(x + 22, 666, k, 8, MONO, 500, ls=1.4) + T(x + cw3 - 22, 666, p_, 8, MONO, fill=MUTED, ls=1.4, anchor='end') + T(x + 22, 720, big, 40, SANS, 800, INK, -2.5)
    c += ''.join(Ln(x + 22, 748 + j * 32, x + cw3 - 22, 748 + j * 32) + T(x + 22, 770 + j * 32, n_, 13, SANS, 600) for j, n_ in enumerate(lst))
    if not lst: c += R(x + 22, 745, cw3 - 44, 10, 'none', INK) + R(x + 22, 745, (cw3 - 44) * .7, 10, INK)
    f.g(f'Tarjeta {k.lower()}', c)
frames.append(f)

# ------------------------------------------------------------------ 10 Ruleta (oscuro)
f = F('10 — 03.1 Ruleta de la memoria', dark=True); header(f, '03'); section_top(f, 120, '03.1 / LA RULETA DE LA MEMORIA', 'SPIN TO REMEMBER'); ghost(f, '03.1')
heading(f, M + 120, 190, 'DOCE DISCOS, UNA VUELTA', 'Gira la rueda.', 'Recupera un disco.', 70)
wcx, wcy, wr = 420, 720, 250
wh = f'<path d="M{wcx - 60} {wcy - wr - 120} L{wcx + 60} {wcy - wr - 120} L{wcx + 40} {wcy - wr + 40} L{wcx - 40} {wcy - wr + 40} Z" fill="#FFFFFF" fill-opacity="0.05"/>'
wh += f'<path d="M{wcx - 12} {wcy - wr - 22} L{wcx + 12} {wcy - wr - 22} L{wcx} {wcy - wr - 2} Z" fill="{DINK}"/>' + Ci(wcx, wcy, wr, '#EFECE2')
for i, a in enumerate(D['spotify']['wheel']):
    ang = math.radians(i * 30); sx, sy = wcx + math.sin(ang) * wr * .74, wcy - math.cos(ang) * wr * .74; s_ = wr * .29
    wh += f'<g id="Ventana {i + 1} · {e(a["album"][:24])}" transform="rotate({i * 30} {sx:.1f} {sy:.1f})">' + R(sx - s_ / 2, sy - s_ / 2, s_, s_, '#2A2A2A' if i else '#FFFFFF', rx=16) + (Ln(sx - s_ / 2, sy - s_ / 2, sx + s_ / 2, sy + s_ / 2, '#555', .8) + Ln(sx + s_ / 2, sy - s_ / 2, sx - s_ / 2, sy + s_ / 2, '#555', .8) if i else '') + '</g>'
    lx, ly = wcx + math.sin(ang) * wr * .5, wcy - math.cos(ang) * wr * .5
    wh += T(lx, ly + 4, str(i + 1), 11, SANS, 600, '#222', anchor='middle')
wh += Ci(wcx, wcy, 36, '#141414') + T(wcx, wcy + 4, 'GIRAR', 9, MONO, 700, '#F2F0EA', 2, anchor='middle') + T(wcx, wcy + 70, '2021—2026', 9, MONO, 500, '#2B2B2B', 3, anchor='middle')
f.g('Ruleta', wh)
a = D['spotify']['wheel'][0]
cd = R(760, 500, W - M - 760, 450, 'none', DLINE) + T(788, 530, 'GANA · Nº 01', 8, MONO, fill=DINK, ls=1.6) + IMG(788, 556, 90, 90, '', DLINE, DINK, 'Portada ganadora') + T(898, 594, f"«{a['album'][:28]}»", 24, SANS, 700, DINK, -1) + T(898, 616, a['artist'], 13, SANS, fill=DINK, op=.8)
pp, hh = P(788, 690, f"Durante {a['streak']} días seguidos, no dejó de sonar.", W - M - 820, 26, 1.25, SERIF, DINK, 500, True)
cd += pp
st = [('HORAS', str(round(a['hours'], 1)).replace('.', ',')), ('REPRODUCCIONES', nf(a['plays'])), ('CANCIONES', str(a['tracks'])), ('DÍAS', str(a['days']))]
cd += Ln(788, 780, W - M - 28, 780, DLINE) + ''.join(T(788 + k * 120, 800, l, 7, MONO, fill=DINK, ls=1.2, op=.7) + T(788 + k * 120, 832, v, 26, SANS, 700, DINK, -1) for k, (l, v) in enumerate(st))
cd += R(788, 880, 140, 34, 'none', DINK) + T(858, 902, 'OTRA VUELTA ↻', 8, MONO, fill=DINK, ls=1.4, anchor='middle') + T(950, 902, 'ESCUCHAR EN SPOTIFY ↗', 8, MONO, fill=DINK, ls=1.4)
f.g('Ficha del ganador', cd)
frames.append(f)

# ------------------------------------------------------------------ 11 Ecos
f = F('11 — 03.2 Ecos'); header(f, '03'); section_top(f, 120, '03.2 / ECOS', 'WHAT STAYS'); ghost(f, '03.2')
heading(f, M + 120, 190, 'HALLAZGO 001', 'Lo que sigue', 'ahí.', 96)
pp, _ = P(780, 470, 'Las plataformas no se hablan entre sí y, aun así, en las tres hay algo que no se ha ido. Casi todo cambia; algunos rastros resisten.', 400, 14)
f.add(pp)
stay0 = sum(1 for x in yrs[0]['topArtists'] if x['nowHours'] >= 5)
longest = sorted([b for b in PT['boards'] if not b['numbered'] and b['last'].startswith(str(yrs[-1]['year']))], key=lambda b: b['first'])[0]
ec = [('SPOTIFY', f'{stay0} de 5', f"artistas de mi top de {yrs[0]['year']} siguen sonando en {yrs[-1]['year']}. Los demás se quedaron en aquella versión de mí."),
      ('PINTEREST', longest['name'], f"es el único tablero con nombre que me acompaña desde {longest['first'][:4]}: {nf(longest['pins'])} imágenes guardadas."),
      ('INSTAGRAM', str(IG['designSaved']), f"de mis {IG['saved']} guardados llevan etiquetas de diseño, tipografía o ilustración. Lo que estudio también es lo que guardo.")]
for i, (p_, big, t) in enumerate(ec):
    x = M + i * (cw3 + 14); c = R(x, 600, cw3, 340, 'none', LINE) + T(x + 22, 628, p_, 8, MONO, ls=1.4) + T(x + cw3 - 22, 628, f'0{i + 1}', 8, MONO, fill=MUTED, anchor='end') + T(x + 20, 780, big, 76, SANS, 800, INK, -5)
    pp, _ = P(x + 22, 860, t, cw3 - 44, 12.5, 1.6, fill=INK); f.g(f'Eco {p_.lower()}', c + pp)
frames.append(f)

# ------------------------------------------------------------------ 12 Reflexión
f = F('12 — 04 Reflexión'); header(f, '04')
f.g('Verso', T(W / 2, 140, 'Olvidar también es una forma', 22, SERIF, 400, INK, -.2, it=True, anchor='middle') + T(W / 2, 172, 'de seguir siendo.', 22, SERIF, 400, INK, -.2, it=True, anchor='middle'))
section_top(f, 230, '04 / REFLECTION', 'FRAGMENTS, NOT FACTS'); ghost(f, '04', y=420)
heading(f, M + 120, 290, 'A PERSONAL DATA DIARY', 'No todo lo que queda', 'nos define.', 76)
pp, _ = P(M + 120, 520, 'Un archivo digital no es una biografía exacta. Es una colección de señales: algunas dicen mucho, otras se quedan en silencio.', 420, 13)
f.add(pp)
fr = [('FRAGMENT 001', 'LO QUE', 'ESCUCHO'), ('FRAGMENT 002', 'LO QUE', 'GUARDO'), ('FRAGMENT 003', 'LO QUE ME', 'MUESTRAN')]
for i, (k, a1, a2) in enumerate(fr):
    x = M + i * (cw3 + 14); c = R(x, 600, cw3, 360, 'none', INK, .8) + T(x + 20, 626, k, 9, MONO, 500, ls=1.2) + T(x + cw3 - 20, 630, '+', 18, SANS, 400, anchor='end') + IMG(x + 60, 660, cw3 - 120, 140, 'GRÁFICO DECORATIVO')
    c += T(x + 18, 880, a1, 50, SANS, 800, INK, -3.5) + T(x + 18, 930, a2, 50, SANS, 800, INK, -3.5)
    f.g(f'Fragmento {i + 1}', c)
f.add(T(W - M, 990, '↗ PULSA CADA FRAGMENTO PARA DESCUBRIR LO QUE ESCONDE', 8, MONO, ls=1.4, op=.6, anchor='end'))
frames.append(f)

# ------------------------------------------------------------------ 13 Who am I now
f = F('13 — 04.1 Who am I now'); header(f, '04'); section_top(f, 120, '04.1 / WHO AM I NOW?', 'THE SELF IS IN PROGRESS')
f.g('Número', T(M - 6, 380, '04.1', 170, SERIF, 400, MUTED, -8))
f.g('Titular', T(560, 250, 'UNA IDENTIDAD EN MOVIMIENTO', 9, MONO, ls=1.6, op=.6) + T(556, 340, 'Somos más', 92, SANS, 800, INK, -7) + T(556, 430, 'que nuestros', 92, SANS, 800, INK, -7) + T(560, 520, 'datos.', 90, SERIF, 500, INK, -3, it=True))
pp, _ = P(560, 600, 'Las plataformas conservan rastros, pero no pueden guardar todos los matices de una experiencia. Entre lo que recuerdan y lo que olvidamos existe un espacio: ahí aparece la posibilidad de reinterpretarnos.', 520, 17, 1.7, SERIF, INK)
f.add(pp + Ln(560, 790, W - M, 790) + T(560, 812, 'DATA ≠ IDENTITY', 9, MONO, ls=1.6, op=.6) + T(W - M, 812, 'MEMORY ≠ HISTORY', 9, MONO, ls=1.6, op=.6, anchor='end'))
frames.append(f)

# ------------------------------------------------------------------ 14 Cierre
f = F('14 — Cierre'); header(f, '04')
f.g('Arco', Ci(1180, 520, 470, 'none', SOFT, 60))
f.g('Encabezado', T(M, 120, 'END OF THIS CHAPTER', 9, MONO, ls=1.6, op=.6) + T(W - M, 120, 'TO BE CONTINUED ↗', 9, MONO, ls=1.6, op=.6, anchor='end') + T(M, 160, 'ECHOES OF WHO I WAS', 9, MONO, ls=1.6, op=.6))
f.g('Titular', T(M - 8, 300, 'Not who', 150, SANS, 800, INK, -12) + T(M - 4, 440, 'I', 150, SANS, 800, INK) + T(M + 70, 440, 'was.', 140, SERIF, 500, INK, -5, it=True)
    + T(M - 8, 580, 'Not yet who', 150, SANS, 800, INK, -12) + T(M - 4, 720, 'I', 150, SANS, 800, INK) + T(M + 70, 720, 'will be.', 140, SERIF, 500, INK, -5, it=True))
pp, _ = P(800, 800, 'No somos un archivo cerrado. Somos una historia que cambia cada vez que la recordamos.', 360, 18, 1.5, SERIF, MUTED)
pp2, _ = P(800, 880, 'Somewhere in our digital past, a version of ourselves is still waiting to be found.', 360, 18, 1.5, SERIF, MUTED, it=True)
f.add(pp + pp2)
f.g('Pie', T(M, 920, 'VOLVER AL PRINCIPIO ↑', 9, MONO, 500, ls=1.6) + Ln(0, 980, W, 980, INK, .8) + T(70, 1004, 'ANA ZHANG', 8, MONO, ls=1.6, op=.6) + T(W / 2, 1004, 'ECHOES OF WHO I WAS · A DIGITAL SELF-PORTRAIT', 8, MONO, ls=1.6, op=.6, anchor='middle') + T(W - 70, 1004, 'ELISAVA · 2026', 8, MONO, ls=1.6, op=.6, anchor='end'))
frames.append(f)

# ------------------------------------------------------------------ escribir
for f in frames:
    fn = f.name.split(' — ')[0] + ' ' + f.name.split(' — ')[1].replace('/', '-').replace('·', '-').replace('  ', ' ')
    fn = fn.replace(' ', '_').replace('__', '_')
    open(os.path.join(OUT, f'{fn}.svg'), 'w', encoding='utf8').write(f.svg())
# lámina con todos los frames (para revisar de un vistazo)
cols, sc, gap = 4, .25, 40
rows = math.ceil(len(frames) / cols)
sheet = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{cols * (W * sc + gap) + gap:.0f}" height="{rows * (H * sc + gap + 24) + gap:.0f}"><rect width="100%" height="100%" fill="#DADAD5"/>']
for i, f in enumerate(frames):
    x, y = gap + (i % cols) * (W * sc + gap), gap + (i // cols) * (H * sc + gap + 24)
    inner = f.svg().split('>', 1)[1].rsplit('</svg>', 1)[0]
    sheet.append(f'<text x="{x}" y="{y + 14}" font-family="{MONO}" font-size="11" fill="#333">{e(f.name)}</text><svg x="{x}" y="{y + 22}" width="{W * sc}" height="{H * sc}" viewBox="0 0 {W} {H}">{inner}</svg>')
sheet.append('</svg>')
open(os.path.join(OUT, '00_lamina_todos_los_frames.svg'), 'w', encoding='utf8').write(''.join(sheet))
print('OK', len(frames), 'frames en', OUT)
