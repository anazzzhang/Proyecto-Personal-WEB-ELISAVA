"""Treu de css/style.css les regles que ja no fa servir cap pàgina ni cap script.

Ús (des de l'arrel del repositori):
    python3 herramientas/depurar_css.py            # escriu css/style.css depurat
    python3 herramientas/depurar_css.py --dry-run  # només diu quant en trauria

Com decideix:
- Junta totes les paraules de index.html i js/**/*.js. Una classe o un id d'un selector «existeix» si hi apareix.
  També accepta els prefixos que el JavaScript munta (p. ex. 'k-' + kind → .k-night).
- Un selector es queda si totes les seves classes i ids existeixen (el que hi ha dins de :not() no compta).
- Les regles del tema clar ([data-theme="light"]) es treuen: la web és sempre fosca des de la v5.
- Els @keyframes es queden només si alguna regla que queda els fa servir.
- Els comentaris i el format de la resta del fitxer es conserven.
"""
import glob, re, sys

CSS = "css/style.css"
corpus = open("index.html", encoding="utf8").read() + "\n".join(open(f, encoding="utf8").read() for f in glob.glob("js/**/*.js", recursive=True))
WORDS = set(re.findall(r"[A-Za-z_][\w-]*", corpus))
PREFIXES = set(re.findall(r"([A-Za-z_][\w-]*-)['\"`]\s*\+", corpus)) | set(re.findall(r"([A-Za-z_][\w-]*-)\$\{", corpus))
# classes posades per CSS o el navegador, o que només existeixen en estats: es conserven
SAFE = {"reveal", "visible", "on", "is-in"}


def used(tok):
    return tok in WORDS or tok in SAFE or any(tok.startswith(p) for p in PREFIXES)


def split_top(s, sep=","):
    out, depth, cur = [], 0, ""
    for ch in s:
        if ch in "([":
            depth += 1
        elif ch in ")]":
            depth -= 1
        if ch == sep and depth == 0:
            out.append(cur); cur = ""
        else:
            cur += ch
    out.append(cur)
    return out


def strip_not(sel):
    out, i = "", 0
    while i < len(sel):
        if sel.startswith(":not(", i):
            depth, j = 0, i + 4
            while j < len(sel):
                if sel[j] == "(": depth += 1
                elif sel[j] == ")":
                    depth -= 1
                    if depth == 0: break
                j += 1
            i = j + 1
            continue
        out += sel[i]; i += 1
    return out


def selector_ok(sel):
    s = re.sub(r"\[[^\]]*\]", lambda m: "" if 'data-theme="light"' not in m.group(0) else "[LIGHT]", sel)
    if "[LIGHT]" in s:
        return False
    s = strip_not(s)
    toks = re.findall(r"[.#]([A-Za-z_][\w-]*)", s)
    return all(used(t) for t in toks)


def skip_ws_comments(t, i, end):
    while i < end:
        if t[i].isspace(): i += 1
        elif t.startswith("/*", i): i = t.index("*/", i) + 2
        else: break
    return i


def match_brace(t, i):
    """t[i] == '{' → índex del '}' que el tanca (salta comentaris i cadenes)."""
    depth = 0
    while i < len(t):
        c = t[i]
        if t.startswith("/*", i): i = t.index("*/", i) + 2; continue
        if c in "\"'":
            j = i + 1
            while t[j] != c: j += 2 if t[j] == "\\" else 1
            i = j + 1; continue
        if c == "{": depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0: return i
        i += 1
    raise ValueError("clau sense tancar")


stats = {"rules": 0, "dropped": 0, "sels_dropped": 0}


def process(t, start, end):
    """Retorna el text de [start, end) amb les regles sobrants fora."""
    out, i = [], start
    while i < end:
        j = skip_ws_comments(t, i, end)
        out.append(t[i:j]); i = j
        if i >= end: break
        if t[i] == "@":
            k = i
            while k < end and t[k] not in "{;": k += 1
            if t[k] == ";":
                out.append(t[i:k + 1]); i = k + 1; continue
            close = match_brace(t, k)
            name = re.match(r"@([\w-]+)", t[i:]).group(1)
            if name in ("media", "supports", "container", "layer"):
                inner = process(t, k + 1, close)
                if inner.strip():
                    out.append(t[i:k + 1] + inner + "}")
                else:
                    stats["dropped"] += 1
            else:
                out.append(t[i:close + 1])
            i = close + 1
            continue
        k = i
        while t[k] != "{": k += 1
        close = match_brace(t, k)
        stats["rules"] += 1
        sels = split_top(t[i:k])
        keep = [s for s in sels if selector_ok(s.strip())]
        stats["sels_dropped"] += len(sels) - len(keep)
        if keep:
            sel_txt = t[i:k] if len(keep) == len(sels) else ",".join(s.strip() for s in keep)
            out.append(sel_txt + t[k:close + 1])
        else:
            stats["dropped"] += 1
        i = close + 1
    return "".join(out)


def drop_unused_keyframes(css):
    body = re.sub(r"@keyframes\s+[\w-]+\s*\{", "@@KF{", css)
    names = re.findall(r"@keyframes\s+([\w-]+)", css)
    res = css
    for n in set(names):
        # es fa servir si apareix en alguna declaració fora del seu propi @keyframes
        others = re.sub(r"@keyframes\s+" + re.escape(n) + r"\s*\{", "", css)
        if not re.search(r"animation[^;{}]*\b" + re.escape(n) + r"\b", others):
            while True:
                m = re.search(r"@keyframes\s+" + re.escape(n) + r"\s*\{", res)
                if not m: break
                close = match_brace(res, res.index("{", m.start()))
                res = res[:m.start()] + res[close + 1:]
                stats["dropped"] += 1
    return res


if __name__ == "__main__":
    src = open(CSS, encoding="utf8").read()
    new = drop_unused_keyframes(process(src, 0, len(src)))
    new = re.sub(r"\n{3,}", "\n\n", new)
    print(f"{len(src):,} → {len(new):,} bytes · regles: {stats['rules']} · fora: {stats['dropped']} · selectors fora: {stats['sels_dropped']}")
    if "--dry-run" not in sys.argv:
        open(CSS, "w", encoding="utf8").write(new)
