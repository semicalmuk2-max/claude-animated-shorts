# ALTIN TOP v2 voice generation (ElevenLabs eleven_v4 with timestamps) -> Zombi/altin-top/ses_v2/{tr,en}/<id>.mp3 + .words.json
# usage: python el_v2.py [budget_chars] [--only id1,id2] [--force]
import sys, os, json, base64, re, threading
from concurrent.futures import ThreadPoolExecutor
sys.stdout.reconfigure(encoding="utf-8")
sys.path.insert(0, r"C:\Users\semih\AppData\Local\Temp\claude\s\434002717484\scratchpad")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from el_common import call, dur   # reads the key from Zombi/.env.elevenlabs (never printed)
from lines_v2 import L, VOICES
S = r"C:\Users\semih\Documents\Zombi\altin-top\ses_v2"
BUDGET = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else 40000
FORCE = "--force" in sys.argv
ONLY = None
if "--only" in sys.argv: ONLY = set(sys.argv[sys.argv.index("--only") + 1].split(","))
for lg in ("tr", "en"): os.makedirs(os.path.join(S, lg), exist_ok=True)
with open(os.path.join(S, "_lines.tsv"), "w", encoding="utf-8") as fh:
    for id_, sp, tr, en in L: fh.write(f"{id_}\t{sp}\t{tr}\t{en}\n")
strip = lambda t: re.sub(r"\s+", " ", re.sub(r"\[[^\]]*\]", "", t)).strip()

def words_from(al):
    ch = al["characters"]; st = al["character_start_times_seconds"]; en = al["character_end_times_seconds"]
    out = []; cur = ""; cs = ce = None; depth = 0
    def flush():
        nonlocal cur, cs, ce
        w = cur.strip(".,!?…:;\"'«»—-")
        if w: out.append({"word": w, "start": round(cs, 3), "end": round(ce, 3)})
        cur = ""; cs = ce = None
    for c, s, e in zip(ch, st, en):
        if c == "[": flush(); depth += 1; continue
        if c == "]": depth = max(0, depth - 1); continue
        if depth: continue
        if c.isspace(): flush(); continue
        if cs is None: cs = s
        cur += c; ce = e
    flush(); return out

jobs = []
for id_, sp, tr, en in L:
    if ONLY and id_ not in ONLY: continue
    for lg, t in (("tr", tr), ("en", en)):
        p = os.path.join(S, lg, id_ + ".mp3")
        if os.path.exists(p) and os.path.exists(p[:-4] + ".words.json") and not FORCE: continue
        jobs.append((id_, sp, lg, t))
print("jobs", len(jobs), "chars", sum(len(j[3]) for j in jobs), flush=True)
lock = threading.Lock(); state = {"chars": 0}

def gen(job):
    id_, sp, lg, text = job
    vid = VOICES[sp]; p = os.path.join(S, lg, id_ + ".mp3")
    clean = strip(text); limit = max(3.5, len(clean) / 6.0 + 3.0); t = text; r = None
    for attempt in range(3):
        with lock:
            if state["chars"] + len(t) > BUDGET: print("BUDGET STOP", id_, lg, flush=True); return
            state["chars"] += len(t)
        try:
            r = call(f"/v1/text-to-speech/{vid}/with-timestamps?output_format=mp3_44100_128",
                     {"text": t, "model_id": "eleven_v4", "language_code": lg,
                      "voice_settings": {"stability": 0.0, "similarity_boost": 0.8, "style": 0.0, "use_speaker_boost": True}})
        except RuntimeError as e:
            print(id_, lg, "ERR", str(e)[:200], flush=True); r = None; continue
        open(p, "wb").write(base64.b64decode(r["audio_base64"])); d = dur(p)
        w = words_from(r["alignment"])
        if d <= limit and w: break
        print(id_, lg, f"retry {attempt + 1}: {d:.1f}s > {limit:.1f}s", flush=True)
        if attempt == 1: t = clean
    if r is None: return
    json.dump(words_from(r["alignment"]), open(p[:-4] + ".words.json", "w", encoding="utf-8"), ensure_ascii=False)
    print("ok", id_, lg, round(dur(p), 2), flush=True)

with ThreadPoolExecutor(4) as ex: list(ex.map(gen, jobs))
print("used chars", state["chars"])
