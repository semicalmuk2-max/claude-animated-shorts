# append a finished file to PROGRESS.md: python progress.py <name>
import os, sys, subprocess, time
R = "C:/Users/semih/Documents/Zombi/altin-top/render"; P = R + "/PROGRESS.md"
n = sys.argv[1]; F = f"{R}/{n}_1080p.mp4"
if not os.path.exists(P):
    open(P, "w", encoding="utf-8").write("# ALTIN TOP — render ilerlemesi\n\n| dosya | süre (sn) | boyut (MB) | bitiş | render süresi (sn) |\n|---|---|---|---|---|\n")
t = ""
for l in open("C:/Users/semih/altintop/render_times.txt"):
    if l.startswith(n + "|"): t = l.strip().split("|")[1]
if os.path.exists(F):
    d, s = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration,size", "-of", "csv=p=0", F], capture_output=True, text=True).stdout.strip().split(",")
    row = f"| {n}_1080p.mp4 | {float(d):.1f} | {int(s)/1048576:.1f} | {time.strftime('%H:%M')} | {t} |\n"
else:
    row = f"| {n} | EKSİK | | {time.strftime('%H:%M')} | |\n"
open(P, "a", encoding="utf-8").write(row)
