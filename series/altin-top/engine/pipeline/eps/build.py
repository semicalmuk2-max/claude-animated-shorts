# ALTIN TOP episode builder: compact scripts for every segment (episode variants, decision outcomes, endings) ->
# per-language spec JSON for EpShort.tsx (shots, cast, cameras, lines with word timing, decision cards) + audio cue
# JSON for mix_ep.py. Beat lengths come from each language's own voice durations.
import json, os, re, sys, io
sys.stdout.reconfigure(encoding="utf-8")
SES = "C:/Users/semih/Documents/Zombi/altin-top/ses"
OUT = "C:/Users/semih/Documents/cartoon-shorts/src/videos/altintop/eps"
CUES = "C:/Users/semih/altintop/eps/cues"
os.makedirs(OUT, exist_ok=True); os.makedirs(CUES, exist_ok=True)
FPS = 30
ROWS = {}
for ln in io.open(SES + "/_lines.tsv", encoding="utf-8"):
    p = ln.rstrip("\n").split("\t")
    if len(p) >= 4: ROWS[p[0]] = p
clean = lambda s: re.sub(r"\s+", " ", re.sub(r"\[[^\]]*\]", "", s)).strip()
tags = lambda s: " ".join(re.findall(r"\[([^\]]*)\]", s)).lower()

def words(id_, lang):
    p = f"{SES}/{lang}/{id_}.words.json"
    if not os.path.exists(p): p = f"{SES}/{lang}/{id_}_v1.words.json"
    return json.load(io.open(p, encoding="utf-8"))

def expr_of(t):
    t = t.lower()
    for keys, e in ((("terrified", "panicked", "scared", "afraid", "frantic", "alarmed", "whisper"), "nervous"), (("shocked", "stunned", "gasping"), "shock"),
                    (("sobbing", "tearful", "crying", "broken", "hurt", "voice breaking", "pained", "in pain", "exhausted", "regret", "hoarse"), "pained"),
                    (("furious", "angry", "cold", "bitter", "smug", "arrogant", "barking", "outraged", "defensive", "dismissive", "condescending", "blaming", "gruff", "dangerously"), "stern"),
                    (("ecstatic", "triumphant", "joyful", "cheering", "laugh", "excited", "screaming"), "laugh"), (("warm", "grateful", "fond", "proud", "playful", "teasing", "kind", "gentle", "relieved", "hopeful", "smiling", "moved", "cheerful", "impressed", "amused"), "smile")):
        if any(k in t for k in keys): return e
    return "neutral"

SPK2CAST = {"A10": ["A10", "A15"], "M10": ["M10", "M15"], "A24": ["A24", "AS", "AG"], "A30": ["A30"], "M24": ["M24", "MD", "MG", "MC"], "M30": ["M30"]}
def speaker_cast(sp, cast_keys):
    for k in SPK2CAST.get(sp, [sp]):
        if k in cast_keys: return k
    return None

# ---------------- DSL ----------------
def C(k, x, z, e=None, m=None, face=0, to=None, run=False, y=None, wave=None, tears=None, orb=None, talk=None, hide=None):
    pose = {}
    if e: pose["expr"] = e
    if m: pose["mode"] = m
    if face: pose["facing"] = face
    if wave is not None: pose["wave"] = wave
    if tears: pose["tears"] = tears
    if orb: pose["orb"] = orb
    c = {"k": k, "at": [x, z], "pose": pose}
    if to: c["to"] = to
    if run: c["run"] = True
    if y is not None: c["y"] = y
    if talk: c["talk"] = talk
    if hide: c["hide"] = hide
    return c
def cam(t, *who, **kw): return {"t": t, "who": list(who), **kw}
def B(set, cm, cast, lines=(), mn=2.6, hold=0.7, gap=0.35, sfx=(), mood=None, **kw):
    return {"set": set, "cam": cm, "cast": cast, "lines": list(lines), "min": mn, "hold": hold, "gap": gap, "sfx": list(sfx), "mood": mood, "kw": kw}
K = {   # decision texts (question, options) TR / EN
 "K1": (("Ne yapacaksın?", "Şutu kendin çek", "Michael'a pas ver", "Topa bas, geri dön"), ("What do you do?", "Take the shot yourself", "Pass to Michael", "Hold the ball, turn back")),
 "K2": (("Ne diyeceksin?", "Michael'a destek ol", "\"Beni kıskanma\"", "Sessiz kal"), ("What do you say?", "Stand up for Michael", "\"Don't be jealous\"", "Stay silent")),
 "K3": (("Michael'a ne diyeceksin?", "\"Sana borçluyum\"", "\"Zaten beni de alacaklardı\""), ("What do you tell Michael?", "\"I owe you one\"", "\"They'd have taken me anyway\"")),
 "K4": (("Kaybın ardından?", "Özür dile", "\"Senin yüzünden kaybettik\""), ("After the loss?", "Apologise", "\"We lost because of you\"")),
 "K5": (("Sahanın ışıkları yanıyor", "Michael'ı uyandır", "Tek başına çalış", "Stern'in odasına git"), ("The pitch lights are on", "Wake Michael", "Train alone", "Go to Stern's office")),
 "K6": (("Cevap verecek misin?", "\"Ben de parkı özledim\"", "Görmezden gel", "\"Artık farklı dünyalardayız\""), ("Will you reply?", "\"I miss the park too\"", "Ignore it", "\"We live in different worlds now\"")),
 "K7": (("Michael'ın sırrı", "Sakla", "Stern'e söyle", "Birlikte gidin"), ("Michael's secret", "Keep it", "Tell Stern", "Go together")),
 "K8": (("Arabayı durduracak mısın?", "Arabadan in", "El salla", "Geç git"), ("Stop the car?", "Get out", "Wave", "Drive past")),
 "K9": (("Kalemi alacak mısın?", "\"Michael olmadan imzalamam\"", "İmzala, söz ver", "İmzala ve kutla"), ("Take the pen?", "\"Not without Michael\"", "Sign and promise", "Sign and celebrate")),
 "K10": (("Kapıdaki Michael", "İçeri al", "Forma gönder", "Arabana bin"), ("Michael at the gate", "Let him in", "Send a shirt", "Get in the car")),
 "K11": (("Serbest vuruşu kim kullanacak?", "Kendin", "Park numarası", "Rui"), ("Who takes the free kick?", "You", "The park trick", "Rui")),
 "K12": (("Imperia teklifi", "Atlas'ta kal", "Tek başına git", "\"Michael da gelirse\""), ("The Imperia offer", "Stay at Atlas", "Go alone", "\"Only with Michael\"")),
 "K13": (("Hikâyeyi nasıl anlatacaksın?", "Michael'ı anlat", "\"Tek başıma\"", "Röportajı kes"), ("How do you tell it?", "Tell them about Michael", "\"All on my own\"", "End the interview")),
 "K14": (("Ne yapacaksın?", "Yanında ol", "Para gönder", "Reddet"), ("What do you do?", "Be there for him", "Send money", "Turn him down")),
 "K15": (("Penaltıyı kim kullanacak?", "Ona ver", "Kendin at", "Rui'ye bırak"), ("Who takes the penalty?", "Give it to him", "Take it yourself", "Leave it to Rui")),
 "K16": (("Duval'dan sonra", "\"Takım kazansın\"", "\"O gol benim\"", "Michael'a gerçeği anlat"), ("After Duval", "\"As long as we win\"", "\"That goal is mine\"", "Tell Michael the truth")),
 "K17": (("Son hücum", "\"Michael, pas!\"", "Sessizce koş"), ("Last attack", "\"Michael, pass!\"", "Run in silence")),
 "K18": (("Michael yerde", "Topu taça at", "Devam et"), ("Michael is down", "Kick it out", "Play on")),
 "K19": (("Dani boşta", "Şutu çek", "Dani'ye pas"), ("Dani is open", "Shoot", "Pass to Dani")),
 "K20a": (("Kupayı ilk kim kaldıracak?", "Michael", "Beraber", "Sen"), ("Who lifts the cup first?", "Michael", "Together", "You")),
 "K20b": (("Ne cevap vereceksin?", "Özür dile", "\"On yaşındaydım!\"", "Uzaklaş"), ("What do you say?", "Apologise", "\"I was ten!\"", "Walk away")),
 "K20c": (("Telefon", "Michael'ı ara", "Partiye dön"), ("The phone", "Call Michael", "Back to the party")),
 "K21": (("Konuşman", "Michael'ı sahneye çağır", "Adını an", "Kendi yolculuğun"), ("Your speech", "Call Michael up", "Say his name", "Your own story")),
 "K22": (("Ne yapacaksın?", "Dur ve konuş", "Para uzat", "Yürümeye devam et"), ("What do you do?", "Stop and talk", "Offer money", "Keep walking")),
 "K23": (("Michael'a ne diyeceksin?", "Özür dile", "\"Ben çalıştım, sen vazgeçtin\""), ("What do you tell him?", "Apologise", "\"I worked, you gave up\"")),
 "K24": (("Bağıracak mısın?", "\"Pas ver!\"", "Sus"), ("Will you shout?", "\"Pass it!\"", "Stay quiet")),
}
TITLES = {"B02": ("Banktaki Adamlar", "The Men on the Bench"), "B03": ("Atlas'ın Kapısı", "Atlas's Gate"), "B04": ("Kırık Bilek", "The Broken Ankle"),
          "B05": ("Tek İmza", "One Signature"), "B06": ("İlk Gol", "First Goal"), "B07": ("Menajer", "The Agent"), "B08": ("Gecenin Işıkları", "Night Lights"),
          "B09": ("Düşüş", "The Fall"), "B10": ("Yarı Final", "Semi-Final"), "B11": ("Soyunma Odası", "The Locker Room"), "B12": ("Final: Son Hücum", "Final: Last Attack"),
          "B13": ("Kupa Gecesi", "Trophy Night"), "B14": ("Altın Küre", "The Golden Orb"), "B15": ("Beni Hatırladın mı?", "Do You Remember Me?"), "B15S": ("Vitrin", "The Shop Window")}

SEGS = []
def seg(name, beats, k=None, ep=None, decider=None, narr=None, end=None, sub=None):
    SEGS.append({"name": name, "beats": beats, "k": k, "ep": ep, "decider": decider, "narr": narr, "end": end, "sub": sub})

from script import define   # noqa: E402  (the episode scripts)
define(seg, B, C, cam)

# ---------------- build ----------------
def build(sg, lang):
    t = 0.25; shots, lines, talk, cues = [], [], {}, {"beats": [], "voices": [], "sfx": [], "cards": None, "end": None}
    title = None
    if sg["ep"]:
        tt = TITLES[sg["ep"]]; title = {"text": tt[0] if lang == "tr" else tt[1], "sub": sg.get("sub")}
    for bi, b in enumerate(sg["beats"]):
        t0 = t
        keys = [c["k"] for c in b["cast"]]
        # place lines
        lt = t0 + 0.35
        for lid in b["lines"]:
            ids = [lid + "_v1", lid + "_v2"] if ROWS[lid][1] == "CROWD" else [lid]
            sp = ROWS[lid][1]; txt = ROWS[lid][2 if lang == "tr" else 3]
            W = words(ids[0], lang)
            first, last = W[0]["start"], W[-1]["end"]
            segs, segText = [], []
            sents = [s.strip() for s in re.findall(r"[^.!?…]+[.!?…]*", clean(txt)) if s.strip()]
            k_ = 0
            for s_ in sents:
                n = len(re.findall(r"[\wÇĞİÖŞÜçğıöşü'’-]+", s_))
                if k_ < len(W): segs.append(round(lt + W[k_]["start"], 3)); segText.append(s_)
                k_ += max(1, n)
            lines.append({"id": lid, "who": sp, "first": round(lt + first, 3), "end": round(lt + last, 3), "segs": segs, "segText": segText})
            if sp not in ("CROWD", "NARR"):
                talk.setdefault(sp, []).extend([[round(lt + w["start"], 3), round(lt + w["end"], 3)] for w in W])
            for i_ in ids: cues["voices"].append({"id": i_, "t": round(lt, 3), "sp": sp, "set": b["set"], "mem": bool(b["kw"].get("mem"))})
            # speaker expression from the line's tags
            ck = speaker_cast(sp, keys)
            if ck:
                for c in b["cast"]:
                    if c["k"] == ck and "expr" not in c["pose"]: c["pose"]["expr"] = expr_of(tags(ROWS[lid][2]))
                    if c["k"] == ck and sp != c["k"]: c["talk"] = sp
            lt += last + b["gap"]
        dur = max(b["min"], (lt - t0) + b["hold"] - b["gap"])
        a, bb = int(round(t0 * FPS)), int(round((t0 + dur) * FPS))
        sh = {"a": a, "b": bb, "set": b["set"], "cam": b["cam"], "cast": b["cast"], **b["kw"]}
        if "ball" in sh:   # ball timing in beat seconds -> frames relative to shot start
            sh["ball"] = {**sh["ball"], "a": int(sh["ball"].get("a", 0) * FPS), "b": int(sh["ball"].get("b", 1) * FPS)}
        shots.append(sh)
        cues["beats"].append({"a": round(t0, 3), "b": round(t0 + dur, 3), "set": b["set"], "light": b["kw"].get("light"), "mood": b["mood"], "rain": b["kw"].get("rain"), "mem": bool(b["kw"].get("mem"))})
        for s in b["sfx"]: cues["sfx"].append([s[0], round(t0 + s[1], 3)] + list(s[2:]))
        t = t0 + dur
    # decision
    ui = cards = None
    if sg["k"]:
        q = K[sg["k"]][0 if lang == "tr" else 1]
        ui = {"q": q[0], "a": q[1], "b": q[2], "cta": "KARARINI YORUMLARA YAZ" if lang == "tr" else "COMMENT YOUR CHOICE"}
        if len(q) > 3: ui["c"] = q[3]
        last = shots[-1]
        f0 = int(round(t * FPS))
        A = f0 + 20; Bc = A + 23; Cc = Bc + 23 if "c" in ui else None; FR = (Cc or Bc) + 27; HIT = FR + 22; end = HIT + 140
        # the decision shot: a slow push on the decider
        dk = sg["decider"] or last["cast"][0]["k"]
        dc = []
        for c0 in last["cast"]:
            c = dict(c0, pose=dict(c0["pose"]))
            if "to" in c: c["at"] = c.pop("to")
            c.pop("run", None)
            if c["pose"].get("mode") in ("march", "stroll"): c["pose"].pop("mode")
            dc.append(c)
        for c in dc:
            if c["k"] == dk: c["pose"]["expr"] = c["pose"].get("expr", "nervous") if c["pose"].get("expr") in ("nervous", "pained", "stern", "shock") else "nervous"
        shots.append({"a": f0, "b": end, "set": last["set"], "cam": {"t": "single", "who": [dk], "d": 1.5, "push": 0.18, "side": -1}, "cast": dc, **{k: v for k, v in last.items() if k in ("light", "rain", "snow", "crowd")}})
        cards = {"A": A, "B": Bc, "FREEZE": FR, "HIT": HIT}
        if Cc: cards["C"] = Cc
        cues["cards"] = {"A": A / FPS, "B": Bc / FPS, "C": (Cc / FPS) if Cc else None, "HIT": HIT / FPS, "slow": f0 / FPS}
        cues["beats"].append({"a": f0 / FPS, "b": end / FPS, "set": last["set"], "light": last.get("light"), "mood": "decision", "rain": last.get("rain"), "mem": False})
        t = end / FPS
    endText = None
    if sg["end"]:
        endText = {"text": sg["end"][0 if lang == "tr" else 1], "a": int(round((t - 2.2) * FPS))}
    frames = int(round(t * FPS)) + (8 if not sg["k"] else 0)
    if title: title.update({"a": 6, "b": min(frames - 10, int(4.6 * FPS))})
    spec = {"seg": sg["name"], "lang": lang, "frames": frames, "shots": shots, "talk": talk, "lines": lines, "ui": ui, "cards": cards, "title": title, "endText": endText}
    cues["frames"] = frames
    json.dump(spec, io.open(f"{OUT}/{sg['name']}_{lang}.json", "w", encoding="utf-8"), ensure_ascii=False)
    json.dump(cues, io.open(f"{CUES}/{sg['name']}_{lang}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    return frames

only = sys.argv[1:] or None
total = 0
for sg in SEGS:
    if only and not any(sg["name"].startswith(o) for o in only): continue
    for lang in ("tr", "en"):
        fr = build(sg, lang); total += fr
    print(sg["name"], fr, "frames", round(fr / 30, 1), "s")
# index for the composition registry (every segment that has a spec on disk)
names = sorted({f[:-8] for f in os.listdir(OUT) if f.endswith("_tr.json")})
order = [s["name"] for s in SEGS]
names.sort(key=lambda n: order.index(n) if n in order else 999)
with io.open(f"{OUT}/index.ts", "w", encoding="utf-8") as fh:
    fh.write("// generated by ~/altintop/eps/build.py\n")
    for i, n in enumerate(names):
        fh.write(f'import s{i}tr from "./{n}_tr.json";\nimport s{i}en from "./{n}_en.json";\n')
    fh.write("export const SEG_NAMES = " + json.dumps(names) + ";\n")
    fh.write("export const SPECS: Record<string, { frames: number }> = {\n" + "".join(f'  "{n}_tr": s{i}tr, "{n}_en": s{i}en,\n' for i, n in enumerate(names)) + "};\n")
print("segments", len(names), "total s (both langs)", round(total / 30))
