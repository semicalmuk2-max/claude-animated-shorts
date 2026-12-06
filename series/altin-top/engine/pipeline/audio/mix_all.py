import os, sys, json
from multiprocessing import Pool
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
def job(a):
    import mix_ep
    s, l = a
    if os.path.exists(os.path.join(mix_ep.OUT, f"{s}_{l}.wav")): return
    try: mix_ep.mix(s, l)
    except Exception as e: print("FAIL", s, l, e, flush=True)
if __name__ == "__main__":
    import re
    idx = open("C:/Users/semih/Documents/cartoon-shorts/src/videos/altintop/eps/index.ts", encoding="utf-8").read()
    segs = json.loads(re.search(r"SEG_NAMES = (\[.*?\]);", idx).group(1))
    with Pool(4) as p: p.map(job, [(s, l) for s in segs for l in ("tr", "en")], chunksize=1)
    print("ALL MIXED")
