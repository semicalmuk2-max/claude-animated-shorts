# delete rendered segment files once every node/clip that uses them is assembled (qc.json exists) in that language
import os
from graph2 import N, CLIPS
OUT = "C:/Users/semih/Documents/Zombi/altin-top/render_v2"
users = {}
for n in N:
    for s in n["segs"]: users.setdefault(s, []).append(n["id"])
for c in CLIPS: users.setdefault(c, []).append(c)
freed = 0
for s, ids in users.items():
    for l in ("tr", "en"):
        p = f"{OUT}/_seg/{s}_{l}.mp4"
        if os.path.exists(p) and all(os.path.exists(f"{OUT}/at2_{i.lower()}_{l}.qc.json") for i in ids):
            freed += os.path.getsize(p); os.remove(p)
print("freed MB", freed // 2**20)
