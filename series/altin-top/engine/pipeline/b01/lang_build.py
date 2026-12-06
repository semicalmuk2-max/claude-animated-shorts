# ALTIN TOP B01: per-language timeline JSON (voice placements at fixed master frames, subtitles, talk intervals).
import json, re, sys, io, os
SES = r"C:/Users/semih/Documents/Zombi/altin-top/ses"
OUT = r"C:/Users/semih/Documents/cartoon-shorts/src/videos/altintop/lang"
PRE = 270
PLACE = {"B01-N1": 15, "B01-01": PRE + 30, "B01-02": PRE + 140, "B01-04": PRE + 770, "B01-05": PRE + 1250, "B01-N2": PRE + 1392}   # composition frame of each clip start
WHO = {"SUN": "Sunucu", "TEO": "Teo", "M10": "Michael", "NARR": "Anlatici"}
STORY = PRE + 1850
UI = {
  "tr": {"a": "Şutu kendin çek", "b": "Michael'a pas ver", "c": "Topa bas, geri dön", "cta": "KARARINI YORUMLARA YAZ"},
  "en": {"a": "Take the shot yourself", "b": "Pass to Michael", "c": "Hold the ball, turn back", "cta": "COMMENT YOUR CHOICE"},
}
rows = {}
for ln in io.open(os.path.join(SES, "_lines.tsv"), encoding="utf-8"):
    p = ln.rstrip("\n").split("\t")
    if len(p) >= 4: rows[p[0]] = p
clean = lambda s: re.sub(r"\s+", " ", re.sub(r"\[[^\]]*\]", "", s)).strip()
for lang, col in (("tr", 2), ("en", 3)):
    lines, talk = [], {}
    for cid, f0 in PLACE.items():
        r = rows[cid]; who = WHO[r[1]]; text = clean(r[col])
        words = json.load(io.open(os.path.join(SES, lang, cid + ".words.json"), encoding="utf-8"))
        t0 = f0 / 30
        W = [[round(t0 + w["start"], 3), round(t0 + w["end"], 3), w["word"]] for w in words]
        sents = [s.strip() for s in re.findall(r"[^.!?…]+[.!?…]*", text) if s.strip()]
        segs, segText, k = [], [], 0
        for s in sents:
            n = len(re.findall(r"[\wÇĞİÖŞÜçğıöşü'’-]+", s))
            if k < len(W): segs.append(W[k][0]); segText.append(s)
            k += max(1, n)
        lines.append({"id": cid, "who": who, "clipStart": t0, "first": W[0][0], "end": W[-1][1], "segs": segs, "segText": segText, "words": W})
        talk.setdefault(who, []).extend([[a, b] for a, b, _ in W])
    d = {"lang": lang, "frames": STORY, "seconds": STORY / 30, "anchors": [[0, 0], [1, 1]], "talk": talk, "ui": UI[lang], "lines": lines}
    json.dump(d, io.open(os.path.join(OUT, lang + ".json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for L in lines: print(lang, L["id"], L["who"], L["segs"], L["segText"], L["end"])
