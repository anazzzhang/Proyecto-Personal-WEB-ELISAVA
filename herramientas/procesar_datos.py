"""Genera data/echoes-data.js a partir de l'exportació de Spotify.

Ús (des de l'arrel del repositori):
    python3 herramientas/procesar_datos.py \
        --spotify "RUTA/Spotify Extended Streaming History" \
        --spotify-log "RUTA/Spotify Technical Log Information"

Les exportacions en brut NO es pugen al repositori (vegeu .gitignore).
El script només escriu dades agregades: hores, artistes, cançons, discos i etiquetes.
No guarda IPs, missatges, usuaris de tercers ni ubicacions.
v6.6: la web fa servir només Spotify (des de la v4); s'han tret Pinterest, Instagram
i les vistes que ja no surten a la pàgina (calendari, riu d'artistes, mapa de calor, daylists).
El fitxer s'escriu compacte (sense sagnat) perquè pesi menys.
"""
import argparse, collections, datetime, glob, json, os, re
from zoneinfo import ZoneInfo

TZ = ZoneInfo("Europe/Madrid")

# Decisiones de la autora:
# Para los discos del tocadiscos se mantiene la selección ya aprobada.
DISCOS_EXCLUIDOS = re.compile(r"jung ?kook|bts|jimin|^jin$|^v$|suga|agust d|^rm$|j-hope", re.I)
# 2026-11-30: quitar la palabra «kawaii» de los nombres de las daylists.
PALABRAS_FUERA = re.compile(r"\s*\bkawaii\b\s*", re.I)


def local(ts_iso):
    return datetime.datetime.fromisoformat(ts_iso.replace("Z", "+00:00")).astimezone(TZ)


def fix(s):
    """Instagram exporta UTF-8 mal codificado como latin-1."""
    try:
        return s.encode("latin1").decode("utf8")
    except Exception:
        return s


def hours(ms):
    return round(ms / 3.6e6, 1)


# ---------------------------------------------------------------- Spotify
def spotify(path, log_path):
    rows = []
    for f in glob.glob(os.path.join(path, "Streaming_History_Audio_*.json")):
        rows += json.load(open(f, encoding="utf8"))
    rows = [r for r in rows if r.get("master_metadata_track_name")]
    rows.sort(key=lambda r: r["ts"])
    for r in rows:
        r["_t"] = local(r["ts"])
        r["_a"] = r["master_metadata_album_artist_name"]
        r["_k"] = (r["master_metadata_track_name"], r["_a"])

    years = []
    by_year = collections.defaultdict(list)
    for r in rows:
        by_year[r["_t"].year].append(r)
    latest = max(by_year)
    now_art = collections.Counter()
    for r in by_year[latest]:
        now_art[r["_a"]] += r["ms_played"]
    for y, rs in sorted(by_year.items()):
        art = collections.Counter(); trk = collections.Counter()
        for r in rs:
            art[r["_a"]] += r["ms_played"]; trk[r["_k"]] += r["ms_played"]
        night = sum(1 for r in rs if r["_t"].hour < 5)
        years.append({
            "year": y,
            "hours": round(sum(r["ms_played"] for r in rs) / 3.6e6),
            "plays": len(rs),
            "artists": len(art),
            "topArtists": [{"name": a, "hours": hours(v), "nowHours": hours(now_art.get(a, 0))} for a, v in art.most_common(5)],
            "topTrack": {"name": trk.most_common(1)[0][0][0], "artist": trk.most_common(1)[0][0][1]},
            "nightShare": round(night / len(rs), 3),
            "skipShare": round(sum(1 for r in rs if r.get("skipped")) / len(rs), 3),
        })

    # Un disco por año para el tocadiscos de la portada: el álbum más escuchado,
    # sin los artistas silenciados por decisión de la autora.
    albums = []
    for y, rs in sorted(by_year.items()):
        alb = collections.Counter(); meta = {}
        for r in rs:
            name = r.get("master_metadata_album_album_name")
            if not name or DISCOS_EXCLUIDOS.search(r["_a"]):
                continue
            k = (name, r["_a"]); alb[k] += r["ms_played"]
            meta.setdefault(k, collections.Counter())[(r["master_metadata_track_name"], r.get("spotify_track_uri"))] += r["ms_played"]
        for (name, artist), ms in alb.most_common(2):
            (top_track, uri), _ = meta[(name, artist)].most_common(1)[0]
            albums.append({"year": y, "album": name, "artist": artist, "hours": hours(ms), "track": top_track, "uri": uri})

    # ---- Ruleta: los 12 álbumes más escuchados (uno por artista) con datos curiosos.
    alb_rows = collections.defaultdict(list)
    for r in rows:
        alb = r.get("master_metadata_album_album_name")
        if alb:
            alb_rows[(alb, r["_a"])].append(r)
    ranked = sorted(alb_rows.items(), key=lambda kv: -sum(r["ms_played"] for r in kv[1]))
    wheel, per_artist = [], collections.Counter()
    for (alb, art), rs in ranked:
        if per_artist[art] >= 1:
            continue
        per_artist[art] += 1
        ms = sum(r["ms_played"] for r in rs)
        trk = collections.Counter()
        for r in rs:
            trk[(r["master_metadata_track_name"], r.get("spotify_track_uri"))] += r["ms_played"]
        (top_t, top_uri), top_ms = trk.most_common(1)[0]
        dates = sorted({r["_t"].date() for r in rs})
        streak = best = 1
        for a, b in zip(dates, dates[1:]):
            streak = streak + 1 if (b - a).days == 1 else 1
            best = max(best, streak)
        mon = collections.Counter(r["_t"].strftime("%Y-%m") for r in rs for _ in [0])
        mon_ms = collections.Counter()
        for r in rs:
            mon_ms[r["_t"].strftime("%Y-%m")] += r["ms_played"]
        peak_m, peak_ms = mon_ms.most_common(1)[0]
        hour = collections.Counter(r["_t"].hour for r in rs).most_common(1)[0][0]
        wday = collections.Counter(r["_t"].weekday() for r in rs).most_common(1)[0][0]
        skipped = sum(1 for r in rs if r.get("skipped"))
        wheel.append({
            "album": alb, "artist": art, "uri": top_uri, "track": top_t,
            "hours": hours(ms), "plays": len(rs), "tracks": len(trk),
            "trackPlays": sum(1 for r in rs if r["master_metadata_track_name"] == top_t),
            "first": rs[0]["ts"][:10], "last": rs[-1]["ts"][:10],
            "days": len(dates), "streak": best,
            "peakMonth": peak_m, "peakHours": hours(peak_ms),
            "topHour": hour, "topWeekday": wday,
            "night": round(sum(1 for r in rs if r["_t"].hour < 5) / len(rs), 3),
            "skip": round(skipped / len(rs), 3),
        })
        if len(wheel) == 12:
            break

    total = collections.Counter(); first = {}; last = {}
    for r in rows:
        total[r["_a"]] += r["ms_played"]; first.setdefault(r["_a"], r["ts"][:10]); last[r["_a"]] = r["ts"][:10]

    # Canciones muy escuchadas que dejaron de sonar antes de mediados de 2024.
    tr = {}
    for r in rows:
        v = tr.setdefault(r["_k"], [0, r["ts"][:10], r["ts"][:10]])
        v[0] += r["ms_played"]; v[2] = r["ts"][:10]
    forgotten = sorted(
        ([v[0], k, v[1], v[2]] for k, v in tr.items() if v[2] < "2024-06-01"), reverse=True
    )[:12]


    # ---- Estrellas (v4): las 180 canciones más escuchadas. Cada una es una estrella del cielo de la portada.
    st = {}
    for r in rows:
        v = st.setdefault(r["_k"], {"ms": 0, "plays": 0, "first": r["ts"][:10], "last": r["ts"][:10],
                                     "album": r.get("master_metadata_album_album_name"), "uri": r.get("spotify_track_uri"),
                                     "years": collections.Counter(), "hours": collections.Counter(), "night": 0})
        v["ms"] += r["ms_played"]; v["plays"] += 1; v["last"] = r["ts"][:10]
        v["years"][r["_t"].year] += r["ms_played"]; v["hours"][r["_t"].hour] += 1
        if r["_t"].hour < 5: v["night"] += 1
    stars = []
    for (name, artist), v in sorted(st.items(), key=lambda kv: -kv[1]["ms"])[:180]:
        stars.append({"name": name, "artist": artist, "album": v["album"], "uri": v["uri"],
                      "hours": hours(v["ms"]), "plays": v["plays"], "first": v["first"], "last": v["last"],
                      "year": v["years"].most_common(1)[0][0], "topHour": v["hours"].most_common(1)[0][0],
                      "night": round(v["night"] / v["plays"], 3)})

    # Portades per als artistes de l'arxiu (02): fins a 3 discos de cadascun dels 10 més escoltats.
    top10 = [a for a, _ in total.most_common(10)]
    art_alb = collections.defaultdict(collections.Counter); art_trk = collections.defaultdict(collections.Counter)
    for r in rows:
        alb = r.get("master_metadata_album_album_name")
        if alb and r["_a"] in top10:
            art_alb[r["_a"]][alb] += r["ms_played"]
            art_trk[(r["_a"], alb)][r.get("spotify_track_uri")] += r["ms_played"]
    artist_covers = []
    for art in top10:
        for alb, _ in art_alb[art].most_common(3):
            uri, _ = art_trk[(art, alb)].most_common(1)[0]
            if uri:
                artist_covers.append({"album": alb, "artist": art, "uri": uri})

    # Etiquetes de les daylists (el retrat en fa servir algunes, p. ex. «hallyu»).
    daylist_tags = []
    f = os.path.join(log_path, "DaylistGenerated.json") if log_path else None
    if f and os.path.exists(f):
        desc = collections.Counter()
        for x in json.load(open(f, encoding="utf8")):
            for m in re.findall(r">([^<]+)</a>", x["message_playlist_description"]):
                if not PALABRAS_FUERA.search(m):
                    desc[m.strip()] += 1
        daylist_tags = [{"tag": t, "n": n} for t, n in desc.most_common(36)]
    return {
        "range": [rows[0]["ts"][:10], rows[-1]["ts"][:10]],
        "totalHours": round(sum(r["ms_played"] for r in rows) / 3.6e6),
        "years": years,
        "albums": albums,
        "wheel": wheel,
        "allTime": [{"name": a, "hours": hours(v), "first": first[a], "last": last[a]} for a, v in total.most_common(10)],
        "artistCovers": artist_covers,
        "forgotten": [{"name": k[0], "artist": k[1], "hours": hours(ms), "first": a, "last": b} for ms, k, a, b in forgotten],
        "daylistTags": daylist_tags,
        "stars": stars,
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--spotify", required=True)
    ap.add_argument("--spotify-log")
    ap.add_argument("--out", default="data/echoes-data.js")
    a = ap.parse_args()
    data = {
        "generated": datetime.date.today().isoformat(),
        "spotify": spotify(a.spotify, a.spotify_log),
    }
    os.makedirs(os.path.dirname(a.out), exist_ok=True)
    with open(a.out, "w", encoding="utf8") as fh:
        fh.write("/* Generado por herramientas/procesar_datos.py — datos agregados, sin exportaciones en bruto. */\n")
        fh.write("window.ECHOES_DATA = ")
        json.dump(data, fh, ensure_ascii=False, separators=(",", ":"))
        fh.write(";\n")
    print("OK", a.out)


if __name__ == "__main__":
    main()
