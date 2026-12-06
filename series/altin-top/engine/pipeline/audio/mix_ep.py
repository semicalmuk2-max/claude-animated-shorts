# mix one ALTIN TOP engine segment from eps/cues/<seg>_<lang>.json -> mixes/<seg>_<lang>.wav
# usage: python mix_ep.py seg lang   (or: python mix_ep.py all)
import json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
import atlib
from atlib import *   # noqa

HERE = os.path.dirname(os.path.abspath(__file__))
CUES = os.path.join(HERE, "..", "eps", "cues")
OUT = os.path.join(HERE, "..", "mixes")
CACHE = os.path.join(HERE, "bedcache")
os.makedirs(OUT, exist_ok=True); os.makedirs(CACHE, exist_ok=True)

BED_OF = {"park": "park", "parkg": "park", "parks": "night", "academy": "park", "academyn": "night", "stadium": "stadium",
          "gala": "gala", "stage": "gala", "alley": "street", "shop": "street", "black": None}
SPACE_OF = {"park": "park", "parkg": "park", "parks": "park", "academy": "park", "academyn": "park", "stadium": "stadium",
            "gala": "hall", "stage": "hall", "alley": "street", "shop": "street", "office": "office", "studio": "office"}
BED_LUFS = {"park": -33, "night": -38, "stadium": -27, "gala": -33, "street": -36, "room": -42, "rain": -32}
LOOP = 40.0


def bed_loop(kind):
    p = os.path.join(CACHE, kind + ".npy")
    if os.path.exists(p): return np.load(p)
    m = atlib.Mix(LOOP + 2, "tr", seed=11)
    m.bed(kind, [(0, 1), (LOOP + 2, 1)], -20)
    y = m.BED
    n, x = ns(LOOP), ns(2)
    out = y[:, :n].copy()
    fade = np.linspace(0, 1, x)
    out[:, :x] = out[:, :x] * fade + y[:, n:n + x] * (1 - fade)   # seamless loop
    np.save(p, out); return out


def cached_bed(m, kind, pts, lufs):
    L = bed_loop(kind)
    k = int(np.ceil(m.N / L.shape[1])) + 1
    y = np.tile(L, (1, k))[:, :m.N] * dbg(lufs + 20)
    m.BED += y * m.env(pts)[None, :]


def mix(seg, lang):
    cue = json.load(open(os.path.join(CUES, f"{seg}_{lang}.json"), encoding="utf-8"))
    story = cue["frames"] / 30
    m = atlib.Mix(story + END_CARD, lang, seed=sum(map(ord, seg)))
    beats = cue["beats"]
    # beds: one envelope per kind, 0.4 s crossfades at beat boundaries
    kinds = {}
    for b in beats:
        ks = []
        k = BED_OF.get(b["set"], "room")
        if b.get("mem"): k = "park" if k else None
        if k: ks.append(k)
        if b.get("rain") or b["set"] == "alley": ks.append("rain")
        for kk in ks: kinds.setdefault(kk, []).append((b["a"], b["b"]))
    for kk, spans in kinds.items():
        pts = [(0, 0)]
        for a, b in spans:
            pts += [(max(0, a - 0.2), 0), (a + 0.2, 1), (b - 0.2, 1), (b + 0.2, 0)]
        pts = sorted(pts); pts.append((m.dur, 0))
        cached_bed(m, kk, pts, BED_LUFS[kk])
    # music: merge same-mood runs
    runs = []
    for b in beats:
        mood = b.get("mood") or "warm"
        if runs and runs[-1][0] == mood and abs(runs[-1][2] - b["a"]) < 0.1: runs[-1][2] = b["b"]
        else: runs.append([mood, b["a"], b["b"]])
    for mood, a, b in runs:
        m.music(mood, a, min(b + 0.8, story), gain=-25 if mood != "triumph" else -22, att=0.8, rel=1.2)
    # voices
    for v in cue["voices"]:
        sp = "narr" if v["sp"] == "NARR" else ("memory" if v.get("mem") else SPACE_OF.get(v["set"], "room"))
        g = -5 if v["sp"] == "CROWD" else 0
        pn = -0.35 if v["id"].endswith("_v1") else (0.35 if v["id"].endswith("_v2") else 0)
        try: m.voice(v["id"], v["t"], sp, gain=g, p=pn)
        except Exception as e: print("voice fail", v["id"], e)
    # sfx
    for s in cue["sfx"]:
        k, t = s[0], s[1]; a = s[2] if len(s) > 2 else None
        if k == "kick": m.kick(t)
        elif k == "net": m.net(t)
        elif k == "boom": m.boom(t, a if a is not None else -14)
        elif k == "whistle": m.whistle(t, int(a or 1))
        elif k == "cheer": m.applause_wave(t, a or 3, -18, people=25, kids=True)
        elif k in ("roar", "chant"): m.applause_wave(t, a or 4, -15 if k == "roar" else -20, people=120)
        elif k == "applause": m.applause_wave(t, a or 3, -18, people=80, cheer=False)
        elif k == "groan": m.whoosh(t, 1.2, -20, 150, 900)
        elif k == "post": m.kick(t, -10); m.boom(t, -22, 1.0)
        elif k == "slowmo": m.slowmo_drop(t)
        elif k == "glass": m.kick(t, -26, 0.3)
        elif k == "ring": m.whistle(t, 1, -30)
        elif k == "stab": m.boom(t, -16, 1.5); m.heartbeat(t + 0.2, t + 3.0, 60, -22)
        elif k == "orbroll": m.dribble(t, t + (a or 2.5), 0.3, -28)
        elif k == "siren": m.whoosh(t, a or 3, -30, 600, 1200)
    c = cue.get("cards") or {}
    if c:
        ts = [c[x] for x in "ABC" if c.get(x) is not None]
        if "slow" in c: m.slowmo_drop(c["slow"], -20)
        m.cards(ts, c["HIT"])
    out = os.path.join(OUT, f"{seg}_{lang}.wav")
    m.finish(story, out)
    return out


if __name__ == "__main__":
    if sys.argv[1] == "all":
        segs = sys.argv[2:]
        for s in segs:
            for l in ("tr", "en"): mix(s, l)
    else:
        mix(sys.argv[1], sys.argv[2])
