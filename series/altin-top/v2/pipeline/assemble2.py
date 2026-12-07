# ALTIN TOP v2 assembly: rendered segment videos (render_v2/_seg/<seg>_<lang>.mp4, video only) -> node videos
# at2_<node>_<lang>.mp4 (segments joined, +3 s frozen last frame on question nodes, one continuous mix), memory clips
# at2_<clip>_<lang>.mp4, WebVTT per video per subtitle language, QC, and render_v2/altintop_v2_manifest.json.
# usage: python assemble2.py [NODE|CLIP ...] [--langs tr,en] [--manifest-only]
import io, json, os, re, subprocess, sys, textwrap
sys.stdout.reconfigure(encoding="utf-8")
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from graph2 import N, CLIPS            # noqa: E402
from lines_v2 import L                 # noqa: E402
OUT = "C:/Users/semih/Documents/Zombi/altin-top/render_v2"
SEG = OUT + "/_seg"; TMP = OUT + "/_tmp"
CUES = os.path.join(HERE, "cues")
os.makedirs(TMP, exist_ok=True)
FPS = 30; Q_HOLD = 3.0
ROWS = {r[0]: r for r in L}
clean = lambda s: re.sub(r"\s+", " ", re.sub(r"\[[^\]]*\]", "", s)).strip()
SUBL = ["tr", "en"]
EXTRA = {}   # extra subtitle languages: lines_<lg>.json {id: text} next to this file
for lg in ("de", "es", "fr", "pt", "zh", "hi", "ar", "bn"):
    p = os.path.join(HERE, f"lines_{lg}.json")
    if os.path.exists(p): EXTRA[lg] = json.load(io.open(p, encoding="utf-8")); SUBL.append(lg)


def cue(seg, lang): return json.load(io.open(f"{CUES}/{seg}_{lang}.json", encoding="utf-8"))
def text_of(id_, lg):
    if lg == "tr": return clean(ROWS[id_][2])
    if lg == "en": return clean(ROWS[id_][3])
    return EXTRA[lg][id_]
# sentence ends: Latin . ! ? …, Arabic ؟, Devanagari danda ।, CJK 。！？ (closing quotes stay with the sentence)
def sentences(t): return [s.strip() for s in re.findall(r"[^.!?…؟।。！？]+[.!?…؟।。！？]*['\"’」»]?", t) if s.strip()]
CJK = re.compile(r"[　-〿一-鿿＀-￯]")
# Chinese names and club/award names: one unit when wrapping (longest first)
ZH_TERMS = sorted(["安东·克里斯顿", "迈克尔·雷耶斯", "卡洛斯·雷耶斯", "埃米尔·斯特恩", "雷克斯·杜瓦尔", "玛拉·林德",
                   "阿特拉斯体育俱乐部", "阿特拉斯", "因佩里亚", "瓦洛里亚", "金宝球奖", "金宝球", "大陆皇冠杯",
                   "迈克尔", "安东", "斯特恩", "特奥", "莱昂", "布鲁诺", "鲁伊", "黑尔", "卡洛斯", "奥斯卡", "……", "——"], key=len, reverse=True)
def last_sentence(id_, lg): return sentences(text_of(id_, lg))[-1]


# ------------------------------------------------ subtitles
def chunks(text, width=38):
    """split a text into cue texts of at most 2 lines x ~38 chars, breaking at sentence then word boundaries"""
    out = []
    for s in sentences(text) or [text]:
        if CJK.search(s):   # no spaces in Chinese: wrap by characters (~16 a line); names never split, prefer breaks after punctuation
            atoms = re.findall("|".join(map(re.escape, ZH_TERMS)) + r"|.", s)
            lines, cur = [], ""
            for a in atoms:
                if cur and len(cur) + len(a) > 16 and a not in "，。！？、；：」…—":
                    cut = max(cur.rfind(p) for p in "，、；：")   # break after the last comma if it leaves a decent line
                    if cut >= 7: lines.append(cur[:cut + 1]); cur = cur[cut + 1:]
                    else: lines.append(cur); cur = ""
                cur += a
            if cur: lines.append(cur)
        else:
            lines = textwrap.wrap(s, width=width, break_long_words=False)
        for i in range(0, len(lines), 2): out.append("\n".join(lines[i:i + 2]))
    return out

def spread(a, b, parts):
    w = [max(1, len(p)) for p in parts]; tot = sum(w); t = a; res = []
    for p, k in zip(parts, w):
        d = (b - a) * k / tot; res.append((t, t + d, p)); t += d
    return res

def vtt_time(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h:02d}:{m:02d}:{s:06.3f}"

def write_vtt(path, cues_):
    cues_ = sorted(cues_)
    for i in range(len(cues_) - 1):   # no overlaps
        if cues_[i][1] > cues_[i + 1][0] - 0.02: cues_[i] = (cues_[i][0], max(cues_[i][0] + 0.3, cues_[i + 1][0] - 0.02), cues_[i][2])
    with io.open(path, "w", encoding="utf-8", newline="\n") as fh:
        fh.write("WEBVTT\n\n")
        for i, (a, b, t) in enumerate(cues_, 1): fh.write(f"{i}\n{vtt_time(a)} --> {vtt_time(b)}\n{t}\n\n")

def subs_for(parts, audio, sublang):
    """parts: [(offset, cue)] -> list of (a, b, text). Same language: sentence timing from the voice's own words.
    Other language: the whole line's span in this audio, the translated line spread over it by length."""
    res = []
    for o, c in parts:
        if sublang == audio:
            for s in c["subs"]:
                cs = chunks(s["text"])
                res += spread(s["a"] + o, s["b"] + o + 0.25, cs)
        else:
            vs = c["voices"]; ss = c["subs"]
            for v in vs:
                a0 = v["t"] + o
                mine = [s for s in ss if s["a"] >= v["t"] - 0.05 and s["who"] == v["sp"]]
                # the line's end: last of its sentences that starts before the next voice
                nxt = min([w["t"] for w in vs if w["t"] > v["t"] + 0.01] or [1e9])
                mine = [s for s in mine if s["a"] < nxt]
                if not mine: continue
                b0 = max(s["b"] for s in mine) + o
                res += spread(a0 + min(s["a"] for s in mine) - v["t"], b0 + 0.25, chunks(text_of(v["id"], sublang)))
    return res


# ------------------------------------------------ media
def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: raise RuntimeError(" ".join(cmd[:6]) + "\n" + r.stderr[-1500:])
    return r.stdout

def probe_dur(p, stream="v"):
    return float(run(["ffprobe", "-v", "error", "-select_streams", f"{stream}:0", "-show_entries", "stream=duration", "-of", "csv=p=0", p]).strip() or 0)

def build_video(segs, lang, out_noaudio, hold):
    lst = f"{TMP}/list_{os.getpid()}.txt"
    with open(lst, "w") as fh:
        for s in segs: fh.write(f"file '{SEG}/{s}_{lang}.mp4'\n")
    vf = ["-vf", f"tpad=stop_mode=clone:stop_duration={hold}"] if hold else []
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, *vf, "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "20",
         "-pix_fmt", "yuv420p", "-r", "30", "-movflags", "+faststart", out_noaudio])
    os.remove(lst)

def mux(v, a, out):
    run(["ffmpeg", "-v", "error", "-y", "-i", v, "-i", a, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out])

def qc(path, total, allow_black=()):
    vd, ad = probe_dur(path, "v"), probe_dur(path, "a")
    bl = run(["ffmpeg", "-v", "info", "-i", path, "-vf", "blackdetect=d=0.5:pix_th=0.06", "-an", "-f", "null", "-"]) if False else \
        subprocess.run(["ffmpeg", "-i", path, "-vf", "blackdetect=d=0.6:pix_th=0.06,freezedetect=n=0.001:d=4", "-an", "-f", "null", "-"], capture_output=True, text=True).stderr
    blacks = [(float(a), float(b)) for a, b in re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", bl)]
    freezes = [float(x) for x in re.findall(r"freeze_duration: ([\d.]+)", bl)]
    return {"v": round(vd, 2), "a": round(ad, 2), "diff": round(abs(vd - ad), 3), "expected": round(total, 2), "blacks": blacks, "freezes": freezes}


def fname(id_, lang): return f"at2_{id_.lower()}_{lang}"

def make(id_, segs, lang, q=False, mem=False, end=False):
    import mix2
    lock = f"{OUT}/{fname(id_, lang)}.lock"
    if os.path.exists(lock): print("busy", id_, lang); return None
    open(lock, "w").close()
    try: return _make(id_, segs, lang, q, mem, end, mix2)
    finally: os.remove(lock)

def _make(id_, segs, lang, q, mem, end, mix2):
    parts, off = [], 0.0
    for s in segs:
        c = cue(s, lang); parts.append((off, c)); off += c["frames"] / FPS
    story = off; hold = Q_HOLD if q else 0.0; total = story + hold
    base = f"{OUT}/{fname(id_, lang)}"
    vtmp = f"{TMP}/{fname(id_, lang)}_v.mp4"; wav = f"{TMP}/{fname(id_, lang)}.wav"
    build_video(segs, lang, vtmp, hold)
    lufs, tp = mix2.mix_node(parts, lang, wav, story, total, q_hold=hold, mem=mem, end_fade=0.8 if end else 0, seed=sum(map(ord, id_ + lang)))
    mux(vtmp, wav, base + ".mp4"); os.remove(vtmp); os.remove(wav)
    for sl in SUBL: write_vtt(f"{base}.{sl}.vtt", subs_for(parts, lang, sl))
    stop = None
    if q:
        o, c = parts[-1]; stop = round(min(story, c["q_end"] + o + 0.3), 3)
    r = qc(base + ".mp4", total)
    r.update(lufs=lufs, tp=tp, stop=stop, story=round(story, 2))
    print(f"{fname(id_, lang):28s} {r['v']:6.1f}s a{r['a']:6.1f} lufs {lufs} tp {tp} stop {stop} black {r['blacks']} freeze {r['freezes']}", flush=True)
    json.dump(r, open(base + ".qc.json", "w"))
    return r


# ------------------------------------------------ manifest
def manifest():
    langs = ["tr", "en"]; nodes = []
    def subs(id_):
        return {al: {sl: f"{fname(id_, al)}.{sl}.vtt" for sl in SUBL} for al in langs}
    def stop(id_):
        out = {}
        for l in langs:
            p = f"{OUT}/{fname(id_, l)}.qc.json"
            if os.path.exists(p):
                q = json.load(open(p)); out[l] = q["stop"] if q["stop"] is not None else q["story"]
        return out
    for n in N:
        d = {"id": n["id"], "kind": n["kind"], "files": {l: fname(n["id"], l) + ".mp4" for l in langs}, "subs": subs(n["id"]), "stop_time": stop(n["id"]), "title": n["title"]}
        if n["kind"] == "end": d["ending"] = n["ending"]
        else:
            if n["q"]: d["question"] = {l: last_sentence(n["q"], l) for l in langs}
            if n["options"]: d["options"] = n["options"]
            if n.get("next"): d["next"] = n["next"]
            if n.get("branch"): d["branch"] = n["branch"]
            if n.get("clips"):
                d["clips"] = [{"id": c.upper(), "files": {l: fname(c, l) + ".mp4" for l in langs}, "subs": subs(c), "stop_time": stop(c), **({"if": f} if f else {})} for c, f in n["clips"]]
                d["clips_first"] = bool(n.get("clips_first"))
        nodes.append(d)
    man = {"series": "ALTIN TOP", "version": 2, "subs": SUBL, "start": "B01", "bond_start": 0, "nodes": nodes}
    json.dump(man, io.open(f"{OUT}/altintop_v2_manifest.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("manifest", len(nodes), "nodes", sum(len(n.get("clips", [])) for n in nodes), "clip refs, subs", SUBL)


def segs_ready(segs, lang): return all(os.path.exists(f"{SEG}/{s}_{lang}.mp4") for s in segs)

if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    langs = ["tr", "en"]
    if "--langs" in sys.argv: langs = sys.argv[sys.argv.index("--langs") + 1].split(","); args = [a for a in args if a != ",".join(langs)]
    if "--manifest-only" not in sys.argv:
        want = set(args) if args else None
        for n in N:
            if want and n["id"] not in want: continue
            for l in langs:
                if not segs_ready(n["segs"], l): print("skip (segments missing)", n["id"], l); continue
                if "--skip-done" in sys.argv and os.path.exists(f"{OUT}/{fname(n['id'], l)}.qc.json"): continue
                make(n["id"], n["segs"], l, q=bool(n.get("q")), end=n["kind"] == "end")
        for c in CLIPS:
            if want and c not in want and c.upper() not in want: continue
            for l in langs:
                if not segs_ready([c], l): print("skip (segment missing)", c, l); continue
                if "--skip-done" in sys.argv and os.path.exists(f"{OUT}/{fname(c, l)}.qc.json"): continue
                make(c, [c], l, mem=True)
    manifest()
