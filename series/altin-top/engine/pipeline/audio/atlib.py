# ALTIN TOP shared sound library: voices (ElevenLabs mp3 -> 48 kHz), spaces, ambience beds, sports SFX, the score
# (original synthesized cues: warm/nostalgic, tension, triumph, sorrow, decision riser), decision-card swishes + hit,
# the CRT switch-off + end sting, loudness to -14 LUFS with a true-peak limiter. Episode mixes are short scripts on top.
import json, os, subprocess, sys
import numpy as np
from scipy import signal, ndimage
sys.path.insert(0, "C:/Users/semih/Documents/cartoon-shorts/audio")
from dsp import *                       # noqa: F401,F403
from sfx_gen import applause, hurrah, babble, bird_chirps, breeze, whoosh as sg_whoosh, swing_squeak, crickets   # noqa
from instruments import pad, brass, timpani, glock, pluck, snare_roll, cymbal, m2f, vibes   # noqa

SES = "C:/Users/semih/Documents/Zombi/altin-top/ses"
TV_OFF, END_CARD = 14 / 30, 96 / 30


class Mix:
    def __init__(self, dur, lang, seed=7):
        self.dur, self.lang, self.N = dur, lang, ns(dur)
        self.R = rng(seed)
        self.V, self.FX, self.BED, self.MUS = (np.zeros((2, self.N)) for _ in range(4))
        self.irs = {"hall": make_ir(2.2, 9, hf=1.3, pre=0.03), "room": make_ir(0.45, 3, hf=1.5), "park": make_ir(0.6, 5, hf=1.1, pre=0.02),
                    "stadium": make_ir(2.8, 11, hf=1.2, pre=0.05), "street": make_ir(1.1, 13, hf=1.2, pre=0.02), "office": make_ir(0.35, 15, hf=1.6)}

    # ------------------------------------------------ voices
    def load(self, id_):
        p = os.path.join(SES, self.lang, id_ + ".mp3")
        pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
        return np.frombuffer(pcm, dtype=np.float32).astype(float)

    def voice(self, id_, t, space="close", gain=0.0, p=0.0, wet=None):
        """a line at time t (s) in a space: close / hall / park / stadium / street / room / office / narr / tv / memory"""
        x = self.load(id_)
        if space == "narr":   # the narrator: dry, warm, intimate, centred
            y = hp(x, 60); y = peq(y, 140, 2.0, 0.9); y = peq(y, 3500, 1.5, 0.8)
            place(self.V, st(y) * dbg(gain + 1.0), t); return
        if space == "tv":
            y = bp(x, 300, 4000, 2); y = np.tanh(y * 2) / 2
            place(self.V, pan(y, p) * dbg(gain - 3) + convolve_st(np.pad(y, (0, ns(0.5))), self.irs["room"])[:, : len(y)] * 0.2, t); return
        if space == "memory":   # an echo from the past: thinner, long tail, a second ghost repeat
            y = lp(hp(x, 220), 3500)
            y2 = np.pad(y, (0, ns(3)))
            place(self.V, st(y2) * dbg(gain - 2) + convolve_st(y2, self.irs["hall"]) * 0.55, t)
            place(self.V, convolve_st(y2, self.irs["hall"]) * 0.18, t + 0.45); return
        y = hp(x, 80); y = peq(y, 3000, 1.5, 1.0)
        ir = {"close": None, "hall": "hall", "park": "park", "stadium": "stadium", "street": "street", "room": "room", "office": "office"}[space]
        w = {"hall": 0.22, "park": 0.08, "stadium": 0.25, "street": 0.16, "room": 0.12, "office": 0.08}.get(space, 0) if wet is None else wet
        y2 = np.pad(y, (0, ns(1.2)))
        out = pan(y2, p)
        if ir: out = out + convolve_st(y2, self.irs[ir])[:, : len(y2)] * w
        place(self.V, out * dbg(gain), t)

    # ------------------------------------------------ helpers
    def env(self, pts):
        return curve(self.N, sorted(pts))

    def add(self, bus, x, t, gain_db=0.0):
        place(getattr(self, bus), x, t, dbg(gain_db))

    # ------------------------------------------------ beds (whole-length signals shaped by an envelope)
    def bed(self, kind, pts, lufs):
        N, R = self.N, self.R
        if kind == "park":        # distant kids, birds, a breeze, a far road
            y = np.zeros((2, N))
            for k in range(7):
                b = babble(self.dur, R, R.uniform(240, 330), 1.35, rate=5.0, active=0.5)
                y += pan(lp(b, 2600), R.uniform(-0.9, 0.9)) * R.uniform(0.3, 0.8)
            y += pan(bird_chirps(self.dur, R, 0.35), -0.4) * 0.6 + pan(bird_chirps(self.dur, R, 0.25, "sparrow"), 0.5) * 0.4
            y += breeze(self.dur, R, 0.8)
            y += st(lp(colored(N, R, -1.2), 500)) * 0.15
        elif kind == "gala":      # a big hall full of people: murmur, cutlery, room tone
            y = np.zeros((2, N))
            for k in range(12):
                b = babble(self.dur, R, R.uniform(110, 230), 1.0, rate=4.0, active=0.65)
                y += pan(lp(b, 2200), R.uniform(-1, 1)) * R.uniform(0.3, 0.7)
            y = convolve_st(np.mean(y, 0), self.irs["hall"])[:, :N] * 0.6 + y * 0.4
            y += st(lp(colored(N, R, -1.4), 300)) * 0.3
        elif kind == "stadium":   # a stadium roar with chant swells
            y = np.zeros((2, N))
            for k in range(14):
                b = babble(self.dur, R, R.uniform(120, 260), 1.1, rate=3.0, active=0.9)
                y += pan(b, R.uniform(-1, 1)) * R.uniform(0.3, 0.6)
            roar = bp(colored(N, R, -0.6), 250, 2500) * (0.6 + 0.4 * smooth_noise(N, R, 0.3))
            y = convolve_st(np.mean(y, 0) + roar, self.irs["stadium"])[:, :N] * 0.7 + y * 0.3
        elif kind == "rain":
            y = widen(lp(hp(colored(N, R, -0.3), 400), 7000) * (0.8 + 0.2 * smooth_noise(N, R, 0.5)), R, 17, 0.9)
            drops = np.zeros(N)
            for x in R.uniform(0, self.dur, int(self.dur * 40)):
                k = ns(x); n_ = min(ns(0.015), N - k); drops[k:k + n_] += R.uniform(0.2, 1) * np.exp(-np.arange(n_) / (SR * 0.002))
            y = y + pan(hp(drops, 2000), 0.2) * 0.4
        elif kind == "room":
            y = widen(lp(colored(N, R, -1.3), 400, 2) * (0.8 + 0.2 * smooth_noise(N, R, 0.2)), R, 21, 0.9)
        elif kind == "night":     # empty night: crickets, far traffic
            y = pan(crickets(self.dur, R, 3), 0.3) * 0.6 + st(lp(colored(N, R, -1.2), 350)) * 0.4
        elif kind == "street":    # city at night: traffic wash, a far siren now and then
            y = widen(lp(colored(N, R, -1.0), 900) * (0.7 + 0.3 * smooth_noise(N, R, 0.15)), R, 19, 0.8)
        else:
            raise ValueError(kind)
        y = norm_to(y, lufs, "integrated") * self.env(pts)[None, :]
        self.BED += y

    # ------------------------------------------------ SFX
    def applause_wave(self, t, dur, peak_db=-18, people=60, cheer=True, kids=False):
        e = curve(ns(dur), [(0, 0), (0.6, 1), (dur * 0.7, 0.9), (dur, 0)])
        a = applause(dur, self.R, people, e)
        a = a + convolve_st(np.mean(a, 0), self.irs["hall"])[:, : a.shape[1]] * 0.4
        place(self.FX, norm_to(a, peak_db, "momentary"), t)
        if cheer:
            for k in range(10 if not kids else 7):
                h = hurrah(self.R, self.R.uniform(250, 330) if kids else self.R.uniform(120, 220), 1.3 if kids else 1.0, kid=kids)
                place(self.FX, pan(h, self.R.uniform(-0.9, 0.9)) * dbg(peak_db + 14 + self.R.uniform(-6, 0)) * 0.05, t + self.R.uniform(0.1, 1.6))

    def kick(self, t, gain=-16, p=0.0):
        d = 0.35; q = tt(d)
        y = np.sin(TAU * (90 + 150 * np.exp(-q / 0.01)) * q) * np.exp(-q / 0.05) + lp(self.R.standard_normal(len(q)), 3000) * np.exp(-q / 0.012) * 0.7
        place(self.FX, pan(norm_to(fades(y, 0.0005, 0.05), gain), p), t)

    def dribble(self, t0, t1, every=0.42, gain=-26):
        t = t0
        while t < t1:
            self.kick(t, gain + self.R.uniform(-3, 1), self.R.uniform(-0.2, 0.2)); t += every * self.R.uniform(0.85, 1.15)

    def steps(self, t0, t1, rate=3.2, gain=-30, grass=True):
        t = t0
        while t < t1:
            d = 0.12; q = tt(d)
            y = (bp(self.R.standard_normal(len(q)), 400, 4000) if grass else lp(self.R.standard_normal(len(q)), 2500)) * np.exp(-q / 0.02)
            place(self.FX, pan(y, self.R.uniform(-0.3, 0.3)) * dbg(gain) * 3, t); t += 1 / rate * self.R.uniform(0.9, 1.1)

    def net(self, t, gain=-18):
        d = 1.2; q = tt(d)
        y = bp(self.R.standard_normal(len(q)), 600, 6000) * np.exp(-q / 0.25) * (1 + 0.5 * np.sin(TAU * 9 * q))
        place(self.FX, widen(norm_to(fades(y, 0.002, 0.3), gain), self.R, 9, 0.6), t)

    def whistle(self, t, n=1, gain=-16):
        for k in range(n):
            d = 0.5 if k < n - 1 else 0.9; q = tt(d)
            f = 3100 + 60 * np.sin(TAU * 32 * q)
            y = np.sin(phase(f)) * (1 + 0.6 * np.sign(np.sin(TAU * 28 * q))) * 0.5 + bp(self.R.standard_normal(len(q)), 2500, 4000) * 0.2
            place(self.FX, pan(norm_to(fades(y, 0.01, 0.06), gain), 0.2), t + k * 0.55)

    def whoosh(self, t, d=0.6, gain=-22, lo=300, hi=4000):
        q = tt(d); u = q / d; e = np.where(u < 0.6, (u / 0.6) ** 2, np.exp(-(u - 0.6) / 0.4 * 4))
        z = self.R.standard_normal(len(q)); fc = lo + (hi - lo) * e; out = []
        for i in range(0, len(z), 512):
            out.append(bp(z[i:i + 512], max(60, fc[min(i, len(fc) - 1)] * 0.5), fc[min(i, len(fc) - 1)] * 1.6, 1))
        y = fades(lp(np.concatenate(out)[: len(z)] * e, 9000), 0.01, 0.05)
        place(self.FX, widen(norm_to(y, gain), self.R, 7, 0.7), t)

    def boom(self, t, gain=-12, d=3.5):
        q = tt(d)
        sub = np.sin(TAU * (36 + 50 * np.exp(-q / 0.06)) * q) * np.exp(-q / 1.0)
        body = lp(self.R.standard_normal(len(q)), 350) * np.exp(-q / 0.2)
        y = np.tanh(fades(sub * 1.2 + body * 0.5, 0.0005, 0.4) * 1.3)
        place(self.FX, widen(norm_to(y, gain), self.R, 13, 0.6), t)

    def riser(self, t_end, d=1.6, gain=-18):
        q = tt(d); u = q / d
        y = bp(self.R.standard_normal(len(q)), 300, 5000) * u ** 3 + 0.5 * np.sin(phase(80 + 160 * u ** 2)) * u ** 2
        place(self.FX, widen(norm_to(fades(y, 0.05, 0.003), gain), self.R, 7, 0.8), t_end - d)

    def heartbeat(self, t0, t1, bpm=72, gain=-24):
        t = t0
        while t < t1:
            for dt, a in ((0, 1.0), (0.17, 0.6)):
                q = tt(0.35); y = a * np.sin(TAU * (52 + 25 * np.exp(-q / 0.015)) * q) * np.exp(-q / 0.07)
                place(self.FX, st(lp(y, 180)) * dbg(gain) * 4, t + dt)
            t += 60 / bpm

    def slowmo_drop(self, t, gain=-16):
        """time slows: a low tape-stop swoop and a long sub"""
        d = 2.4; q = tt(d)
        y = np.sin(phase(220 * np.exp(-q / 0.5) + 40)) * np.exp(-q / 1.2) + bp(self.R.standard_normal(len(q)), 100, 900) * np.exp(-q / 0.4) * 0.4
        place(self.FX, widen(norm_to(fades(y, 0.005, 0.6), gain), self.R, 11, 0.7), t)

    def cards(self, ts, hit):
        for tm, p in zip(ts, (-0.5, 0.0, 0.5)):
            self.whoosh(tm - 0.2, 0.32, -24, 600, 5000)
            q = tt(0.25); tick = np.sin(TAU * 1900 * q) * np.exp(-q / 0.01) + 0.4 * np.sin(TAU * 3800 * q) * np.exp(-q / 0.006)
            place(self.FX, pan(norm_to(tick, -26), p), tm + 0.08)
        self.riser(hit, 1.4, -17)
        self.boom(hit, -10)

    # ------------------------------------------------ score (original, synthesized)
    def music(self, kind, t0, t1, root=57, gain=-24, att=1.5, rel=2.0):
        """kind: warm (major, glock), nostalgia (maj7, music-box arpeggio), tension (minor pulse + timpani),
        triumph (brass swell), sorrow (minor pad, slow pluck), decision (suspended, rising)"""
        d = t1 - t0; R = self.R
        if d <= 0.2: return
        P = lambda ms: [m2f(m) for m in ms]
        if kind == "warm":
            y = pad(P([root - 12, root + 4, root + 7, root + 11]), d, 0.6, R, att, rel, warm=1100)
            for i, tm in enumerate(np.arange(0.4, d - 0.5, 1.2)):
                g = glock(m2f(root + 12 + [0, 4, 7, 11, 7, 4][i % 6]), 0.35, R, 1.6); place(y, pan(g, 0.3), tm)
        elif kind == "nostalgia":
            y = pad(P([root - 12, root + 2, root + 4, root + 9]), d, 0.55, R, att, rel, warm=900)
            for i, tm in enumerate(np.arange(0.2, d - 0.4, 0.45)):
                g = vibes(m2f(root + 12 + [0, 4, 7, 12, 7, 4, 9, 4][i % 8]), 0.3, R, 1.4); place(y, pan(g, -0.25 + 0.5 * (i % 2)), tm)
        elif kind == "tension":
            y = pad(P([root - 24, root - 12, root + 3, root + 6]), d, 0.6, R, att, rel, warm=600)
            for tm in np.arange(0.0, d - 0.3, 0.5):
                tp_ = timpani(m2f(root - 24), 0.45, R, 0.9); place(y, st(tp_) * 0.7, tm)
        elif kind == "triumph":
            y = pad(P([root - 12, root, root + 4, root + 7]), d, 0.7, R, 0.3, rel, warm=1800)
            for i, (dt, m) in enumerate(((0, 0), (0.5, 4), (1.0, 7), (1.6, 12))):
                if dt < d - 0.5:
                    b = brass(m2f(root + m), min(1.4, d - dt), 0.8, R, "horn"); place(y, st(b) * 0.5, dt)
            place(y, st(cymbal(0.6, R, 2.6)) * 0.5, 0.0)
        elif kind == "sorrow":
            y = pad(P([root - 12, root + 3, root + 7, root + 10]), d, 0.55, R, att, rel, warm=700)
            for i, tm in enumerate(np.arange(0.5, d - 0.6, 1.6)):
                pl = pluck(m2f(root + [7, 3, 10, 5][i % 4]), 0.5, R, 1.8, 0.35); place(y, pan(pl, 0.2), tm)
        elif kind == "decision":
            y = np.zeros((2, ns(d + rel)))
            for k, (m, a0) in enumerate(((root - 12, 0), (root + 5, 0.3), (root + 7, 0.6), (root + 14, 1.2))):
                if a0 < d: place(y, pad([m2f(m)], d - a0, 0.55, R, 0.8, rel, warm=1000), a0)
        else:
            raise ValueError(kind)
        place(self.MUS, norm_to(y, gain, "integrated"), t0)

    # ------------------------------------------------ outro + master
    def finish(self, story_end, out_path, duck=0.5, sting_root=57):
        N, R = self.N, self.R
        D = np.abs(self.V).sum(0)
        lev = ndimage.maximum_filter1d(D, ns(0.05))
        lev = signal.sosfiltfilt(signal.butter(1, 5, fs=SR, output="sos"), lev)
        dk = 1 - duck * np.clip(lev / (np.percentile(lev[lev > 0], 95) if (lev > 0).any() else 1) , 0, 1)
        MIX = self.V + self.FX * dbg(-1) + self.BED * dk + self.MUS * (1 - (1 - dk) * 0.8)
        MIX *= curve(N, [(0, 1), (story_end - TV_OFF, 1), (story_end - 0.05, 0.0), (self.dur, 0)])[None, :]
        OUT = np.zeros((2, N)); t0 = story_end - TV_OFF; d = 1.2; q = tt(d)
        whine = np.sin(phase(15734 * np.exp(-q / 0.25) + 300)) * np.exp(-q / 0.35) * 0.25
        stat = hp(R.standard_normal(len(q)), 1500) * np.exp(-q / 0.12) * 0.6
        thunk = np.sin(TAU * (60 + 80 * np.exp(-q / 0.02)) * q) * np.exp(-q / 0.1)
        place(OUT, widen(norm_to(fades(thunk * 0.8 + stat + whine, 0.001, 0.2), -14), R, 6, 0.4), t0)
        # sting: a short golden brass motif (do-sol-do') over a soft cymbal
        y = np.zeros((2, ns(3.2)))
        for dt, m in ((0, 0), (0.22, 7), (0.44, 12)):
            place(y, st(brass(m2f(sting_root + m), 0.9 if dt < 0.4 else 1.6, 0.7, R, "horn")) * 0.6, dt)
        place(y, st(glock(m2f(sting_root + 24), 0.5, R, 2.2)) * 0.4, 0.44)
        place(y, st(cymbal(0.35, R, 2.4)) * 0.3, 0.44)
        place(OUT, norm_to(y, -17, "integrated"), story_end + 0.15)
        OUT *= curve(N, [(0, 1), (self.dur - 0.35, 1), (self.dur, 0)])[None, :]
        MIX = MIX + OUT
        MIX = norm_to(MIX, -14.0, "integrated")
        for _ in range(3):
            MIX = limit(MIX); MIX = norm_to(MIX, -14.0, "integrated")
            if true_peak(MIX) <= -1.0: break
        MIX = limit(MIX, -1.3)[:, :N]
        write_wav(out_path, MIX)
        print(os.path.basename(out_path), "dur", round(MIX.shape[1] / SR, 2), "LUFS", round(integrated(MIX), 2), "TP", round(true_peak(MIX), 2))


def limit(x, ceil_db=-1.5, look=0.004, rel=0.08):
    c = dbg(ceil_db)
    up = np.abs(signal.resample_poly(x, 4, 1, axis=-1)).max(axis=0)
    a = np.maximum(np.abs(x).max(axis=0), up[: 4 * x.shape[1]].reshape(-1, 4).max(axis=1))
    g = np.minimum(1, c / np.maximum(a, 1e-9))
    g = ndimage.minimum_filter1d(g, ns(look) * 2 + 1)
    gs = g.copy(); k = np.exp(-1 / (rel * SR))
    for i in range(1, len(gs)): gs[i] = min(g[i], k * gs[i - 1] + (1 - k) * g[i])
    gs = np.convolve(gs, np.ones(ns(look)) / ns(look), mode="same")
    return x * np.minimum(gs, g + 1e-9)


def timeline(path):
    tl = json.load(open(path, encoding="utf-8"))
    return tl, {l["id"]: l for l in tl["lines"]}
