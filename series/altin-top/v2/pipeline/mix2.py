# ALTIN TOP v2 node mixer: one continuous mix per node video (segments' cues offset-concatenated), or per memory clip.
# Voices from ses_v2, beds per set, synthesized SFX (v1 library + new foley), score per mood. No TV-off, no sting.
# Memory clips: dialogue + a soft whoosh only (no music, no bed), 0.1 s fade in/out. Master: -14 LUFS, TP <= -1 dBTP.
import os, sys
import numpy as np
sys.path.insert(0, "C:/Users/semih/altintop/audio")
import atlib
from atlib import *   # noqa
atlib.SES = "C:/Users/semih/Documents/Zombi/altin-top/ses_v2"
CACHE = "C:/Users/semih/altintop/audio/bedcache"

BED_OF = {"park": "park", "parkg": "park", "parks": "night", "academy": "park", "academyn": "night", "stadium": "stadium", "gala": "gala", "stage": "gala",
          "alley": "street", "shop": "street", "shopr": "street", "street": "street", "factory": "street", "market": "street", "hotel": "street", "cemetery": "park",
          "bridge": "night", "gate": "stadium", "black": None}
SPACE_OF = {"park": "park", "parkg": "park", "parks": "park", "academy": "park", "academyn": "park", "stadium": "stadium", "gala": "hall", "stage": "hall",
            "alley": "street", "shop": "street", "shopr": "street", "street": "street", "factory": "street", "market": "street", "hotel": "street", "cemetery": "park",
            "bridge": "street", "gate": "street", "office": "office", "studio": "office", "meeting": "office", "press": "hall", "corridor": "room", "locker": "room"}
BED_LUFS = {"park": -34, "night": -38, "stadium": -28, "gala": -33, "street": -37, "room": -43, "rain": -32, "gatecrowd": -33}
LOOP = 40.0


def bed_loop(kind):
    p = os.path.join(CACHE, kind + ".npy")
    if os.path.exists(p): return np.load(p)
    m = atlib.Mix(LOOP + 2, "tr", seed=11)
    m.bed(kind, [(0, 1), (LOOP + 2, 1)], -20)
    y = m.BED; n, x = ns(LOOP), ns(2)
    out = y[:, :n].copy(); fade = np.linspace(0, 1, x)
    out[:, :x] = out[:, :x] * fade + y[:, n:n + x] * (1 - fade)
    np.save(p, out); return out


def cached_bed(m, kind, pts, lufs):
    L = bed_loop(kind); k = int(np.ceil(m.N / L.shape[1])) + 1
    off = int(m.R.integers(0, L.shape[1]))
    y = np.roll(np.tile(L, (1, k)), -off, axis=1)[:, :m.N] * dbg(lufs + 20)
    m.BED += y * m.env(pts)[None, :]


# ------------------------------------------------ new foley (simple, synthesized)
def burst(m, t, d, lo, hi, gain, tau=0.03, p=0.0):
    q = tt(d); y = bp(m.R.standard_normal(len(q)), lo, hi) * np.exp(-q / tau)
    place(m.FX, pan(norm_to(fades(y, 0.001, 0.02), gain), p), t)

def tone(m, t, f, d, gain, p=0.0, tau=None):
    q = tt(d); y = np.sin(TAU * f * q) * (np.exp(-q / tau) if tau else 1)
    place(m.FX, pan(norm_to(fades(y, 0.005, 0.02), gain), p), t)

def sfx(m, k, t, a=None, g=None):
    R = m.R
    if k == "kick": m.kick(t, g if g is not None else (a if isinstance(a, (int, float)) and a < 0 else -16))
    elif k == "net": m.net(t)
    elif k == "whistle": m.whistle(t, int(a or 1))
    elif k == "cheer": m.applause_wave(t, a or 3, -18, people=25, kids=True)
    elif k in ("roar", "chant"): m.applause_wave(t, a or 4, g if g is not None else (-15 if k == "roar" else -21), people=120)
    elif k == "applause": m.applause_wave(t, a or 3, g if g is not None else -18, people=80, cheer=False)
    elif k == "murmur": pass
    elif k == "kidsfar": m.applause_wave(t, a or 4, -30, people=12, kids=True)
    elif k == "slowmo": m.slowmo_drop(t)
    elif k == "heart": m.heartbeat(t, t + (a or 2), 70, -22)
    elif k == "groan": m.whoosh(t, 1.2, -22, 150, 900)
    elif k == "thud": m.boom(t, -18, 0.8); burst(m, t, 0.2, 100, 1200, -20, 0.04)
    elif k == "glass": tone(m, t, 2600, 0.6, -30, 0.3, 0.12); tone(m, t + 0.01, 3900, 0.5, -34, 0.3, 0.08)
    elif k == "door": burst(m, t, 0.25, 150, 1500, -24, 0.05); m.boom(t + 0.18, -28, 0.5)
    elif k == "slam": m.boom(t, -16, 0.6); burst(m, t, 0.15, 200, 3000, -18, 0.02)
    elif k == "pen":
        for i in range(10): burst(m, t + i * 0.06 + R.uniform(0, 0.02), 0.05, 2500, 8000, -36, 0.008)
    elif k == "paper":
        for i in range(8): burst(m, t + i * 0.05, 0.12, 1500, 9000, -32, 0.03, R.uniform(-0.3, 0.3))
    elif k == "buzz":
        for i in range(2): tone(m, t + i * 0.45, 180, 0.3, -28) ; burst(m, t + i * 0.45, 0.3, 120, 400, -32, 0.2)
    elif k == "ringtone":
        for i in range(4): tone(m, t + i * 0.32, 1320 if i % 2 == 0 else 1760, 0.22, -28, 0.0, 0.15)
    elif k == "camera":
        tt0 = t
        while tt0 < t + (a or 2.0): burst(m, tt0, 0.06, 2000, 8000, -30, 0.01, R.uniform(-0.6, 0.6)); tt0 += R.uniform(0.15, 0.5)
    elif k == "steps": m.steps(t, t + (a or 2.5), 2.4, -28, grass=False)
    elif k == "car": m.whoosh(t, a or 3.0, -24, 80, 900)
    elif k == "cardoor": burst(m, t, 0.2, 120, 2000, -22, 0.04); m.boom(t + 0.05, -26, 0.4)
    elif k in ("busin", "busby"):
        d = a or 4.0; q = tt(d); y = lp(R.standard_normal(len(q)), 220) + 0.4 * np.sin(TAU * 48 * q)
        place(m.FX, st(norm_to(fades(y, 0.6, 0.6), -26 if k == "busin" else -22)), t)
    elif k == "brakes": tone(m, t, 2400, 1.0, -30, 0.2, 0.5); burst(m, t, 1.0, 1500, 5000, -30, 0.6)
    elif k == "crash":
        for i in range(6): tone(m, t + i * 0.03, R.uniform(1800, 4200), 0.5, -24, R.uniform(-0.5, 0.5), 0.1)
        burst(m, t, 0.4, 500, 8000, -20, 0.08)
    elif k == "dishes":
        tt0 = t
        while tt0 < t + (a or 3): tone(m, tt0, R.uniform(2000, 3500), 0.3, -36, R.uniform(-0.6, 0.6), 0.06); tt0 += R.uniform(0.3, 0.9)
    elif k == "tvjingle":
        for i, f in enumerate((660, 880, 990, 1320)): tone(m, t + i * 0.14, f, 0.25, -30, 0.0, 0.12)
    elif k == "tapoff": burst(m, t, 0.3, 800, 6000, -32, 0.12)
    elif k == "radio": burst(m, t, 0.4, 1000, 4000, -30, 0.15); tone(m, t + 0.35, 1100, 0.08, -32)
    elif k == "zip": burst(m, t, 0.6, 2500, 8000, -30, 0.4)
    elif k == "hangup": tone(m, t, 425, 0.25, -32); tone(m, t + 0.5, 425, 0.25, -32); tone(m, t + 1.0, 425, 0.25, -32)
    elif k == "typing":
        tt0 = t
        while tt0 < t + (a or 1.0): burst(m, tt0, 0.03, 3000, 9000, -36, 0.005); tt0 += R.uniform(0.08, 0.18)
    elif k == "tvoff": burst(m, t, 0.12, 2000, 9000, -30, 0.03); m.boom(t, -32, 0.3)
    elif k == "knife": tone(m, t, 3400, 0.7, -26, 0.2, 0.25); tone(m, t + 0.02, 5100, 0.5, -30, 0.2, 0.15); burst(m, t, 0.5, 3000, 9000, -30, 0.2)
    elif k == "knifedrop":
        for i, dt in enumerate((0, 0.18, 0.31)): tone(m, t + dt, 2900 - i * 300, 0.35, -24 - i * 4, 0.1, 0.08)
    elif k == "fire":
        d = a or 4; q = tt(d); y = lp(R.standard_normal(len(q)), 1800) * 0.5
        for x in R.uniform(0, d, int(d * 6)): k_ = ns(x); y[k_:k_ + 200] += R.uniform(0.5, 1.5) * np.exp(-np.arange(min(200, len(y) - k_)) / 40)
        place(m.FX, st(norm_to(fades(y, 0.5, 0.5), -32)), t)
    elif k == "boo": m.applause_wave(t, a or 3, -20, people=60, cheer=False); m.whoosh(t, a or 3, -26, 120, 500)
    elif k == "laughs": m.applause_wave(t, a or 2, -30, people=6, kids=True)
    elif k == "crowdout": m.applause_wave(t, a or 4, -30, people=40, cheer=False)
    elif k == "stabseq":   # the alley, heard not seen: steps, a dull thud, a gasp, the orb clangs and rolls, rain, running feet, a siren
        m.steps(t, t + 0.9, 4.0, -24, grass=False)
        m.boom(t + 1.0, -16, 0.9); burst(m, t + 1.0, 0.25, 80, 900, -18, 0.05)
        gq = tt(0.7); gy = bp(R.standard_normal(len(gq)), 500, 2500) * np.exp(-gq / 0.2) * np.sin(np.pi * gq / 0.7)
        place(m.V, st(norm_to(gy, -24)), t + 1.25)
        for i, (dt, f) in enumerate(((2.2, 1650), (2.45, 1480), (2.62, 1720))): tone(m, t + dt, f, 0.9, -18 - i * 3, -0.2, 0.25)
        m.dribble(t + 2.8, t + 4.6, 0.11, -34)
        m.steps(t + 4.4, t + 6.4, 6.0, -26, grass=False)
        q = tt(4.0); f = 760 + 160 * np.sin(TAU * 0.9 * q); y = np.sin(phase(f)) * np.minimum(1, q / 2.0)
        place(m.FX, pan(norm_to(lp(y, 2000), -34), 0.4), t + 5.0)
    else:
        print("  ? sfx", k)


def mix_node(cues, lang, out, story, total, q_hold=0.0, mem=False, end_fade=0.0, seed=7):
    """cues: list of (offset_s, cue dict). story = video seconds before the freeze; total = file seconds."""
    m = atlib.Mix(total, lang, seed=seed)
    beats = [dict(b, a=b["a"] + o, b=b["b"] + o) for o, c in cues for b in c["beats"]]
    if q_hold and beats: beats[-1]["b"] = total
    if not mem:
        kinds = {}
        for b in beats:
            k = BED_OF.get(b["set"], "room"); ks = [k] if k else []
            if b.get("rain") or b["set"] in ("alley", "hotel", "cemetery", "market", "shopr"): ks.append("rain")
            for kk in ks: kinds.setdefault(kk, []).append((b["a"], b["b"]))
        for kk, spans in kinds.items():
            pts = [(0, 0)]
            for a, b in spans: pts += [(max(0, a - 0.2), 0), (a + 0.2, 1), (b - 0.2, 1), (b + 0.2, 0)]
            pts = sorted(pts); pts.append((m.dur, 0))
            cached_bed(m, kk, pts, BED_LUFS[kk])
        runs = []
        for b in beats:
            mood = b.get("mood")
            if b.get("mem"): mood = None
            if runs and runs[-1][0] == mood and abs(runs[-1][2] - b["a"]) < 0.1: runs[-1][2] = b["b"]
            else: runs.append([mood, b["a"], b["b"]])
        for mood, a, b in runs:
            if mood: m.music(mood, a, min(b + 0.8, total), gain=-25 if mood != "triumph" else -22, att=0.8, rel=1.2)
    else:
        m.whoosh(0.0, 0.7, -30, 300, 2500)
    for o, c in cues:
        for v in c["voices"]:
            sp = "narr" if v["sp"] == "NARR" else ("memory" if (v.get("mem") or mem) else ("tv" if v.get("tv") or v["sp"] == "SPK" else SPACE_OF.get(v["set"], "room")))
            if v.get("phone"): sp = "tv"
            try: m.voice(v["id"], v["t"] + o, sp)
            except Exception as e: print("voice fail", v["id"], e)
        if not mem:
            for s in c["sfx"]:
                sfx(m, s[0], s[1] + o, s[2] if len(s) > 2 else None, s[3] if len(s) > 3 else None)
    # master (no TV-off, no sting)
    N = m.N
    D = np.abs(m.V).sum(0)
    from scipy import ndimage, signal
    lev = ndimage.maximum_filter1d(D, ns(0.05)); lev = signal.sosfiltfilt(signal.butter(1, 5, fs=SR, output="sos"), lev)
    dk = 1 - 0.5 * np.clip(lev / (np.percentile(lev[lev > 0], 95) if (lev > 0).any() else 1), 0, 1)
    MIX = m.V + m.FX * dbg(-1) + m.BED * dk + m.MUS * (1 - (1 - dk) * 0.8)
    fi, fo = (0.1, 0.1) if mem else (0.25, max(0.3, end_fade))
    MIX *= curve(N, [(0, 0), (fi, 1), (total - fo, 1), (total, 0)])[None, :]
    MIX = norm_to(MIX, -14.0, "integrated")
    for _ in range(3):
        MIX = atlib.limit(MIX); MIX = norm_to(MIX, -14.0, "integrated")
        if true_peak(MIX) <= -1.0: break
    MIX = atlib.limit(MIX, -1.3)[:, :N]
    write_wav(out, MIX)
    return round(integrated(MIX), 2), round(true_peak(MIX), 2)
