# ALTIN TOP v2 segment builder: compact beat scripts (script2.py) -> per-language spec JSON for EpShort2.tsx (shots, cast,
# cameras, place cards, name cards, inserts) + cue JSON (beats, voices, sfx, subtitle sentences) for mix2.py / assemble2.py.
# Beat lengths come from each language's own voice durations (ses_v2/<lang>/<id>.words.json).
import json, os, re, sys, io
sys.stdout.reconfigure(encoding="utf-8")
HERE = os.path.dirname(os.path.abspath(__file__))
SES = "C:/Users/semih/Documents/Zombi/altin-top/ses_v2"
OUT = "C:/Users/semih/Documents/cartoon-shorts/src/videos/altintop/eps2"
CUES = os.path.join(HERE, "cues")
os.makedirs(OUT, exist_ok=True); os.makedirs(CUES, exist_ok=True)
FPS = 30
sys.path.insert(0, HERE)
from lines_v2 import L as LINES   # noqa: E402
ROWS = {r[0]: r for r in LINES}
clean = lambda s: re.sub(r"\s+", " ", re.sub(r"\[[^\]]*\]", "", s)).strip()
tags = lambda s: " ".join(re.findall(r"\[([^\]]*)\]", s)).lower()

def words(id_, lang):
    return json.load(io.open(f"{SES}/{lang}/{id_}.words.json", encoding="utf-8"))

def expr_of(t):
    t = t.lower()
    for keys, e in ((("terrified", "panicked", "scared", "afraid", "frantic", "alarmed", "startled", "whisper", "nervous", "shaken", "worried"), "nervous"), (("shocked", "stunned", "gasping", "surprised"), "shock"),
                    (("sobbing", "tearful", "crying", "broken", "hurt", "voice breaking", "pained", "in pain", "exhausted", "regret", "hoarse", "ashamed", "trembling", "bitter", "disappointed", "guilty", "pleading", "desperate"), "pained"),
                    (("furious", "angry", "cold", "smug", "arrogant", "barking", "outraged", "defensive", "dismissive", "condescending", "blaming", "gruff", "dangerously", "commanding", "hard", "firm", "fierce", "intense", "yelling", "businesslike", "taunting"), "stern"),
                    (("ecstatic", "triumphant", "joyful", "cheering", "laugh", "excited", "screaming"), "laugh"), (("warm", "grateful", "fond", "proud", "playful", "teasing", "kind", "gentle", "relieved", "hopeful", "smiling", "moved", "cheerful", "impressed", "amused", "happy", "sincere", "bright", "confident", "smooth"), "smile")):
        if any(k in t for k in keys): return e
    return "neutral"

# which cast key talks for a speaker (first one present in the beat)
SPK2CAST = {"A10": ["A10", "A15"], "M10": ["M10", "M15"], "A24": ["A24", "A19", "AI", "AS", "AG", "ACOAT", "A15"], "M24": ["M24", "M15", "M17", "MW", "MK", "MF", "MKIT", "MCO", "MG", "MC"], "M30": ["M30"],
            "HALE": ["BASKAN"], "WEBER": ["YON"], "OSCAR": ["GUV"], "OFF": ["OFFI"], "ROOM": ["DANI"], "KID": ["KID1", "KEEP"], "BENCH": ["IMP"], "SPK": [], "NARR": []}
def speaker_cast(sp, keys):
    for k in SPK2CAST.get(sp, [sp]):
        if k in keys: return k
    return None

# ---------------- DSL ----------------
def C(k, x, z, e=None, m=None, face=0, to=None, run=False, y=None, wave=None, tears=None, orb=None, talk=None, hide=None, **pose_kw):
    pose = {}
    if e: pose["expr"] = e
    if m: pose["mode"] = m
    if face: pose["facing"] = face
    if wave is not None: pose["wave"] = wave
    if tears: pose["tears"] = tears
    if orb: pose["orb"] = orb
    pose.update(pose_kw)   # knife, crate, crutch, phone, medal, umbrella, headTilt, look ...
    c = {"k": k, "at": [x, z], "pose": pose}
    if to: c["to"] = to
    if run: c["run"] = True
    if y is not None: c["y"] = y
    if talk: c["talk"] = talk
    if hide: c["hide"] = hide
    return c
def cam(t, *who, **kw): return {"t": t, "who": list(who), **kw}
def B(set, cm, cast, lines=(), mn=2.6, hold=0.7, gap=0.35, sfx=(), mood=None, card=None, names=(), ins=(), lead=0.35, **kw):
    return {"set": set, "cam": cm, "cast": cast, "lines": list(lines), "min": mn, "hold": hold, "gap": gap, "sfx": list(sfx), "mood": mood,
            "card": card, "names": list(names), "ins": list(ins), "lead": lead, "kw": kw}
def I(kind, a=0.0, b=None, **kw): return {"kind": kind, "a": a, "b": b, **kw}

SEGS = []
def seg(name, beats, end=None, mem=False, fade_out=0, fade_in=10, q=None):
    SEGS.append({"name": name, "beats": beats, "end": end, "mem": mem, "fade_out": fade_out, "fade_in": fade_in, "q": q})

EXT = []
def ext(name, idx, beats): EXT.append((name, idx, beats))   # extra staging beats inserted before beat idx ("end" = append)
seg.ext = ext
from script2 import define, CARDS, NAMES, ENDS   # noqa: E402
define(seg, B, C, cam, I)
for name, idx, beats in sorted(EXT, key=lambda e: -1e9 if e[1] == "end" else -e[1]):
    sg = next(x for x in SEGS if x["name"] == name)
    if idx == "end": sg["beats"].extend(beats)
    else: sg["beats"][idx:idx] = beats

def pick(v, lang):
    if isinstance(v, tuple) and len(v) == 2 and all(isinstance(x, str) for x in v): return v[0 if lang == "tr" else 1]
    if isinstance(v, list): return [pick(x, lang) for x in v]
    if isinstance(v, dict): return {k: pick(x, lang) for k, x in v.items()}
    return v

def sentences(txt):
    return [s.strip() for s in re.findall(r"[^.!?…]+[.!?…]*['\"’]?", clean(txt)) if s.strip()]

# ---------------- pacing (v2.1): establishing shots, reaction holds, room for consequences
PACE = dict(gap=0.55, hold=1.7, hold_choice=2.4, hold_name=0.6, quiet_mult=1.35, est=3.0)
def paced(sg):
    out, prev = [], None
    q = sg["q"]; n = len(sg["beats"]); opening = "_o" in sg["name"]
    for i, b in enumerate(sg["beats"]):
        b = dict(b, kw=dict(b["kw"]), names=list(b["names"]))
        mem = b["kw"].get("mem") or sg["mem"]
        if not mem and b["set"] != "black" and (b["card"] or (prev is not None and b["set"] != prev)):
            if b["lines"] or b["names"]:
                kw = {k: v for k, v in b["kw"].items() if k not in ("tvvoice", "phonevoice")}
                ecam = {"gala": {"t": "wide", "who": [], "pos": [3.4, 6.4, 3.5], "look": [-1.2, 1.0, -9]}, "stage": {"t": "wide", "who": [], "pos": [2.5, 3.5, -6], "look": [0, 1.8, -15]}}.get(b["set"], {"t": "wide", "who": []})
                est = dict(b, cam=ecam, lines=[], names=[], ins=[], sfx=[], hold=0.0, min=PACE["est"], kw=kw)
                if est["cam"] and b["cam"].get("t") in ("wide", "move") and "pos" in b["cam"]: est["cam"] = dict(b["cam"])
                out.append(est); b["card"] = None
            else:
                b["min"] = max(b["min"], PACE["est"])
        if mem or b["set"] == "black":
            pass
        elif b["lines"]:
            last = (i == n - 1)
            b["gap"] = max(b["gap"], PACE["gap"])
            h = PACE["hold"]
            if opening and not out_has_lines(out): h = PACE["hold_choice"]
            if b["names"]: h += PACE["hold_name"]
            if q and i == max(j for j, x in enumerate(sg["beats"]) if x["lines"]): h = 0.6
            b["hold"] = h if h == 0.6 else max(b["hold"], h)
        elif q and i > max([j for j, x in enumerate(sg["beats"]) if x["lines"]] or [-1]):
            b["min"] = min(b["min"], 1.1)   # after the spoken question: a short look, then the 3 s freeze
        else:
            b["min"] = b["min"] * PACE["quiet_mult"]
        out.append(b); prev = b["set"]
    return out
def out_has_lines(out): return any(x["lines"] for x in out)

def build(sg, lang):
    sg = dict(sg, beats=paced(sg))
    t = 0.0; shots, talk = [], {}
    cards, names, ins = [], [], []
    cues = {"seg": sg["name"], "beats": [], "voices": [], "sfx": [], "subs": [], "mem": sg["mem"]}
    for bi, b in enumerate(sg["beats"]):
        t0 = t
        keys = [c["k"] for c in b["cast"]]
        lt = t0 + b["lead"]
        for lid in b["lines"]:
            sp = ROWS[lid][1]; txt = ROWS[lid][2 if lang == "tr" else 3]
            W = words(lid, lang)
            first, last = W[0]["start"], W[-1]["end"]
            # subtitle sentences with their own word timings
            k_ = 0
            for s_ in sentences(txt):
                n = len(re.findall(r"[\wÇĞİÖŞÜçğıöşü'’-]+", s_))
                if k_ < len(W):
                    a = lt + W[k_]["start"]; e = lt + W[min(len(W) - 1, k_ + max(1, n) - 1)]["end"]
                    cues["subs"].append({"a": round(a, 3), "b": round(e, 3), "text": s_, "who": sp})
                k_ += max(1, n)
            if sp not in ("NARR", "SPK", "SUN"):
                talk.setdefault(sp, []).extend([[round(lt + w["start"], 3), round(lt + w["end"], 3)] for w in W])
            cues["voices"].append({"id": lid, "t": round(lt, 3), "sp": sp, "set": b["set"], "mem": bool(b["kw"].get("mem")), "tv": bool(b["kw"].get("tvvoice")), "phone": lid in (b["kw"].get("phonevoice") or [])})
            ck = speaker_cast(sp, keys)
            if ck:
                for c in b["cast"]:
                    if c["k"] == ck and "expr" not in c["pose"]: c["pose"]["expr"] = expr_of(tags(ROWS[lid][2]))
                    if c["k"] == ck and sp != c["k"]: c["talk"] = sp
            lt += last + b["gap"]
        dur = max(b["min"], (lt - t0) + b["hold"] - b["gap"])
        a, bb = int(round(t0 * FPS)), int(round((t0 + dur) * FPS))
        kw = {k: v for k, v in b["kw"].items() if k not in ("tvvoice", "phonevoice")}
        sh = {"a": a, "b": bb, "set": b["set"], "cam": b["cam"], "cast": b["cast"], **pick(kw, lang)}
        if "ball" in sh: sh["ball"] = {**sh["ball"], "a": int(sh["ball"].get("a", 0) * FPS), "b": int(sh["ball"].get("b", 1) * FPS)}
        shots.append(sh)
        if b["card"]:
            ct = CARDS[b["card"]][0 if lang == "tr" else 1]
            cards.append({"text": ct, "a": a + 4, "b": min(bb, a + 4 + int(3.6 * FPS)) if dur > 3.0 else bb})
        for i_, nk in enumerate(b["names"]):
            nm = NAMES[nk]; ns_ = a + 10 + i_ * 20
            names.append({"name": nm[0], "role": nm[1] if lang == "tr" else nm[2], "a": ns_, "b": min(bb + 30, ns_ + int(3.2 * FPS))})
        for d in b["ins"]:
            d2 = pick(dict(d), lang); ia = a + int(round((d2["a"] or 0) * FPS)); ib = d2["b"]
            ib = bb if ib is None else (bb + int(round(ib * FPS)) if ib < 0 else a + int(round(ib * FPS)))
            d2["a"], d2["b"] = ia, ib; ins.append(d2)
        cues["beats"].append({"a": round(t0, 3), "b": round(t0 + dur, 3), "set": b["set"], "light": b["kw"].get("light"), "mood": b["mood"], "rain": b["kw"].get("rain"), "mem": bool(b["kw"].get("mem"))})
        for s in b["sfx"]: cues["sfx"].append([s[0], round(t0 + s[1], 3)] + list(s[2:]))
        t = t0 + dur
    frames = int(round(t * FPS))
    endText = None
    if sg["end"]:
        e = ENDS[sg["end"]]; endText = {"text": e[0 if lang == "tr" else 1], "a": frames - int(3.4 * FPS)}
    # the spoken question = the last subtitle of the segment (if it is a question node)
    if sg["q"]: cues["q_end"] = round(max(s["b"] for s in cues["subs"]), 3)
    spec = {"seg": sg["name"], "lang": lang, "frames": frames, "shots": shots, "talk": talk, "cards": cards, "names": names, "ins": ins, "endText": endText,
            "fadeIn": sg["fade_in"], "fadeOut": sg["fade_out"]}
    cues["frames"] = frames
    json.dump(spec, io.open(f"{OUT}/{sg['name']}_{lang}.json", "w", encoding="utf-8"), ensure_ascii=False)
    json.dump(cues, io.open(f"{CUES}/{sg['name']}_{lang}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    return frames

if __name__ == "__main__":
    only = sys.argv[1:] or None
    tot = 0
    for sg in SEGS:
        if only and sg["name"] not in only: continue
        fr = {l: build(sg, l) for l in ("tr", "en")}; tot += sum(fr.values())
        print(f"{sg['name']:14s} tr {fr['tr'] / 30:6.1f}s  en {fr['en'] / 30:6.1f}s")
    names = [s["name"] for s in SEGS if os.path.exists(f"{OUT}/{s['name']}_tr.json")]
    with io.open(f"{OUT}/index.ts", "w", encoding="utf-8") as fh:
        fh.write("// generated by ~/altintop/v2/build2.py\n")
        for i, n in enumerate(names): fh.write(f'import s{i}tr from "./{n}_tr.json";\nimport s{i}en from "./{n}_en.json";\n')
        fh.write("export const SEG_NAMES2 = " + json.dumps(names) + ";\n")
        fh.write("export const SPECS2: Record<string, { frames: number }> = {\n" + "".join(f'  "{n}_tr": s{i}tr, "{n}_en": s{i}en,\n' for i, n in enumerate(names)) + "};\n")
    print("segments", len(names), "built s (both langs)", round(tot / 30))
