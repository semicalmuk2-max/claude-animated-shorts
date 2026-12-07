# Write only the WebVTT subtitle files for the given subtitle languages, from the existing cue timings.
# No video, no audio: render_v2 mp4s stay as they are.
# usage: python subs_only.py zh,hi,ar,bn
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import assemble2 as A  # noqa: E402

langs = sys.argv[1].split(",")
for sl in langs:
    assert sl in A.SUBL, f"lines_{sl}.json missing"
n_files = 0
jobs = [(n["id"], n["segs"]) for n in A.N] + [(c, [c]) for c in A.CLIPS]
for id_, segs in jobs:
    for audio in ("tr", "en"):
        if not os.path.exists(f"{A.OUT}/{A.fname(id_, audio)}.mp4"): print("skip (no video)", id_, audio); continue
        parts, off = [], 0.0
        for s in segs:
            c = A.cue(s, audio); parts.append((off, c)); off += c["frames"] / A.FPS
        for sl in langs:
            A.write_vtt(f"{A.OUT}/{A.fname(id_, audio)}.{sl}.vtt", A.subs_for(parts, audio, sl)); n_files += 1
print("wrote", n_files, "vtt files for", langs)
