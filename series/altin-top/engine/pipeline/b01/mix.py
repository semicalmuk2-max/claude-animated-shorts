# ALTIN TOP B01 mix. Times are composition seconds (PRE = 9 s narrator opening before master frame 0).
import sys, os
sys.path.insert(0, "C:/Users/semih/altintop/audio")
from atlib import *
LANG = sys.argv[1] if len(sys.argv) > 1 else "tr"
TL, L = timeline(f"C:/Users/semih/Documents/cartoon-shorts/src/videos/altintop/lang/{LANG}.json")
PRE = 270
T = lambda f: (f + PRE) / 30          # master frame -> seconds
STORY_END = TL["frames"] / 30
m = Mix(STORY_END + END_CARD, LANG, seed=101)
# voices
m.voice("B01-N1", L["B01-N1"]["clipStart"], "narr")
m.voice("B01-01", L["B01-01"]["clipStart"], "hall", gain=-1)
m.voice("B01-02", L["B01-02"]["clipStart"], "hall", gain=1)
m.voice("B01-04", L["B01-04"]["clipStart"], "park", p=0.25)
m.voice("B01-05", L["B01-05"]["clipStart"], "park", p=0.35)
m.voice("B01-N2", L["B01-N2"]["clipStart"], "narr")
# beds
g0, g1 = T(0), T(540)
m.bed("gala", [(0, 0.35), (8.5, 0.5), (9.6, 0.15), (13.6, 0.1), (14.4, 0.8), (T(520), 0.6), (g1, 0.25), (T(600), 0.0), (m.dur, 0)], -30)
m.bed("park", [(0, 0), (T(590), 0), (T(690), 1.0), (T(1350), 1.0), (T(1360), 0.18), (T(1700), 0.12), (m.dur, 0.1)], -27)
# gala sfx
m.applause_wave(T(158) - 0.1, 11.5, -16, people=70)
m.steps(T(186), T(400), 2.4, -34, grass=False)
m.whoosh(T(545), 1.2, -22, 200, 2500)              # into the eye
m.whoosh(T(605), 1.6, -20, 150, 6000)              # through the pupil
for k in range(4): m.applause_wave(T(600) + 0.4 * k, 2.5, -40, people=6, cheer=True, kids=True)   # kids laughing leak in
# park sfx: swing squeaks in the wide, the game, the slow-down
for tm in np.arange(T(700), T(985), 1.2): place(m.FX, pan(swing_squeak(m.R, 0.5), -0.6) * dbg(-30) * 3, tm)
m.dribble(T(990), T(1340), 0.45, -24)
m.steps(T(990), T(1345), 3.4, -30)
m.slowmo_drop(T(1350), -15)
m.heartbeat(T(1356), T(1700), 64, -22)
m.cards([T(1610), T(1633), T(1656)], T(1705))
# score: nostalgic under the narrator, triumph on the name, tender with the orb + tears, light in the park,
# tension on the attack, suspended decision bed into the hit
m.music("nostalgia", 0.0, 9.6, 57, -27, att=2.0, rel=1.5)
m.music("triumph", 13.9, 20.0, 57, -22, att=0.2, rel=2.5)
m.music("warm", 21.0, T(600), 57, -25, att=1.5, rel=2.0)
m.music("nostalgia", T(600), T(990), 62, -28, att=1.2, rel=1.5)
m.music("tension", T(990), T(1350), 57, -25, att=1.5, rel=0.6)
m.music("decision", T(1352), T(1705), 57, -24, att=1.5, rel=0.4)
m.finish(STORY_END, os.path.join(os.path.dirname(os.path.abspath(__file__)), f"mix_{LANG}.wav"))
