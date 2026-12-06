# ALTIN TOP segment scripts (B02 ... B15S + endings). Coordinates are set-local metres (see epworld.ts SETS).
# Naming: b02a = episode B02 after K1 = A; b02a1 = outcome of K2 = A in that branch; s1..s9 = endings.

def define(seg, B, C, cam):
    # ------------------------------------------------------------------ shared casts
    KIDS_GOAL = lambda e="laugh": [C("KID1", -1.6, -8.2, e=e, wave=0.8), C("KID2", 0.8, -8.6, e=e, wave=0.6), C("TEO", -0.2, -6.6, e="shock")]
    BENCH = [C("LEON", 9.2, 3.9, m="sit", e="smile", face=-1), C("BRUNO", 9.2, 5.0, m="sit", e="stern", face=-1)]
    def park_trio(ae="nervous", me="pained", le="stern", be="stern", m_at=(1.3, -6.0)):
        return [C("A10", -0.6, -6.2, e=ae), C("M10", m_at[0], m_at[1], e=me, face=-1), C("LEON", 0.6, -4.4, e=le, face=-1), C("BRUNO", -1.9, -4.6, e=be, face=1)]

    # ================================================================== B02 (after K1)
    # A: Anton shoots himself
    seg("b02a", ep="B02", sub="A", k="K2", decider="A10", beats=[
        B("park", cam("wide", pos=[-4, 6, 6], look=[0, 0.5, -9], pos2=[-2.5, 3.5, 2.5]), [C("A10", -0.7, -6.4, e="stern"), C("KEEP", 0, -9.3, e="nervous"), C("M10", 2.4, -5.6, e="shock", wave=0.8), C("TEO", 0.4, -4.2, e="shock")],
          ["B02-Na"], mn=5.2, mood="tension", ball={"from": [-0.7, 0.11, -6.75], "to": [1.1, 1.15, -10.3], "a": 3.2, "b": 3.9, "arc": 0.5}, sfx=[("kick", 3.2), ("net", 3.9), ("boom", 3.9, -16)]),
        B("park", cam("group", "A10", "KID1", "KID2", d=3.4, side=1), [C("A10", -0.4, -7.6, e="laugh", wave=0.9), *KIDS_GOAL(), C("M10", 3.5, -5.4, m="sit", e="pained")],
          ["B02-01a"], mn=3.2, mood="triumph", flash=0.6, sfx=[("cheer", 0.1, 3.0)]),
        B("park", cam("two", "LEON", "BRUNO", side=-1, d=2.6), BENCH, ["B02-02a"], mood="warm"),
        B("park", cam("group", "A10", "M10", "BRUNO", d=4.2), [C("A10", -0.6, -6.2, e="shock"), C("M10", 1.3, -6.0, e="neutral", face=-1), C("LEON", 6.0, -1.5, to=[0.6, -4.4], e="smile", face=-1), C("BRUNO", 5.2, -0.8, to=[-1.9, -4.6], e="smile")],
          ["B02-03a"], mn=3.4, mood="warm"),
        B("park", cam("single", "M10", side=-1, d=1.6), park_trio(ae="shock", me="stern"), ["B02-04a"], mood="tension"),
        B("park", cam("ots", "M10", "LEON", side=1), park_trio(ae="nervous", me="pained", le="stern"), ["B02-05a"], mood="tension"),
        B("park", cam("single", "M10", side=-1, d=1.5), park_trio(ae="nervous", me="pained"), ["B02-06a"], mood="sorrow"),
        B("park", cam("low", "A10", side=1, d=2.2), park_trio(ae="nervous", me="pained"), [], mn=1.6, mood="decision"),
    ])
    seg("b02a1", beats=[
        B("park", cam("two", "A10", "M10", side=1), park_trio(ae="stern", me="shock"), ["B02-07a1"], mood="warm"),
        B("park", cam("two", "BRUNO", "LEON", side=-1, d=2.6), park_trio(be="smile", le="neutral"), ["B02-08a1"], mood="triumph", hold=1.2),
        B("park", cam("group", "A10", "M10", d=3.2, push=0.12), [C("A10", -0.4, -6.2, e="laugh", wave=0.8), C("M10", 0.6, -6.1, e="laugh", wave=0.8, face=-1), C("LEON", 0.9, -4.2, e="smile", face=-1), C("BRUNO", -1.9, -4.6, e="smile")], [], mn=2.4, mood="warm"),
    ])
    seg("b02a2", beats=[
        B("park", cam("single", "A10", side=1, d=1.6), park_trio(ae="stern", me="shock"), ["B02-07a2"], mood="tension"),
        B("park", cam("single", "M10", side=-1, d=1.6), park_trio(ae="stern", me="pained"), ["B02-08a2"], mood="sorrow"),
        B("park", cam("wide", pos=[3, 4.5, 3], look=[2, 0.8, -8]), [C("A10", -0.6, -6.2, e="stern"), C("M10", 1.3, -6.0, to=[6, -14], e="pained", face=1), C("LEON", 0.6, -4.4, e="smile", face=-1), C("BRUNO", -1.9, -4.6)], [], mn=3.4, mood="sorrow"),
    ])
    seg("b02a3", beats=[
        B("park", cam("low", "A10", side=1, d=2.0), park_trio(), [], mn=2.0, mood="tension"),
        B("park", cam("two", "BRUNO", "M10", side=-1), park_trio(be="smile", me="shock"), ["B02-08a3"], mood="warm", hold=1.2),
    ])
    # B: Anton passes, Michael scores
    seg("b02b", ep="B02", sub="B", k="K3", decider="A10", beats=[
        B("park", cam("wide", pos=[-4, 6, 6], look=[1, 0.5, -9], pos2=[-2.5, 3.5, 2.5]), [C("A10", -0.7, -6.4, e="smile"), C("M10", 2.4, -6.6, e="stern", face=-1), C("KEEP", -0.3, -9.2, e="shock"), C("TEO", 0.4, -4.2, e="shock")],
          ["B02-Nb"], mn=4.6, mood="warm", ball={"from": [-0.7, 0.11, -6.75], "to": [2.3, 0.11, -6.9], "a": 2.0, "b": 2.5}, sfx=[("kick", 2.0), ("kick", 2.9), ("net", 3.4), ("boom", 3.4, -18)]),
        B("park", cam("group", "M10", "KID1", "KID2", d=3.4, side=-1), [C("M10", 1.4, -7.8, e="laugh", wave=0.9), C("A10", -0.2, -7.4, e="laugh", wave=0.9), C("KID1", 2.4, -8.6, e="laugh", wave=0.7), C("KID2", -1.4, -8.4, e="laugh", wave=0.7)],
          ["B02-01b"], mn=3.2, mood="triumph", flash=0.6, sfx=[("cheer", 0.1, 3.0)]),
        B("park", cam("two", "LEON", "M10", side=1, d=2.8), [C("M10", 1.3, -6.0, e="smile", face=-1), C("A10", -0.6, -6.2, e="smile"), C("LEON", 0.6, -4.4, e="smile", face=-1), C("BRUNO", -1.9, -4.6, e="smile")], ["B02-02b"], mood="warm"),
        B("park", cam("single", "M10", side=-1, d=1.6), [C("M10", 1.3, -6.0, face=-1), C("A10", -0.6, -6.2, e="shock"), C("LEON", 0.6, -4.4, e="neutral", face=-1), C("BRUNO", -1.9, -4.6, e="neutral")], ["B02-03b"], mood="warm"),
        B("park", cam("low", "A10", side=1, d=2.2), [C("M10", 1.3, -6.0, e="smile", face=-1), C("A10", -0.6, -6.2, e="relief_open"), C("LEON", 0.6, -4.4, e="smile", face=-1), C("BRUNO", -1.9, -4.6, e="smile")], [], mn=1.6, mood="decision"),
    ])
    seg("b02b1", beats=[
        B("park", cam("two", "A10", "M10", side=1, d=2.2), [C("A10", -0.2, -6.2, e="pained"), C("M10", 0.8, -6.0, e="smile", face=-1)], ["B02-04b1", "B02-05b1"], mood="warm", hold=1.4),
    ])
    seg("b02b2", beats=[
        B("park", cam("two", "A10", "M10", side=1, d=2.2), [C("A10", -0.2, -6.2, e="stern"), C("M10", 0.8, -6.0, face=-1)], ["B02-04b2", "B02-05b2"], mood="sorrow", hold=1.4),
    ])
    # C: Anton holds the ball, Teo steals it
    seg("b02c", ep="B02", sub="C", k="K4", decider="A10", beats=[
        B("park", cam("wide", pos=[-4, 6, 6], look=[0, 0.5, -7], pos2=[-2.5, 3.5, 2.5]), [C("A10", -0.7, -6.4, e="nervous"), C("TEO", 0.4, -5.0, to=[-0.6, -6.0], e="laugh", run=True), C("M10", 2.4, -6.6, e="shock", wave=0.8, face=-1), C("KEEP", 0, -9.3, e="smile")],
          ["B02-Nc"], mn=4.4, mood="sorrow", ball={"from": [-0.7, 0.11, -6.75], "to": [1.5, 0.11, 2.0], "a": 2.8, "b": 4.2}, sfx=[("kick", 2.8), ("whistle", 4.0, 2)]),
        B("park", cam("single", "M10", side=-1, d=1.6), [C("M10", 1.3, -6.0, face=-1), C("A10", -0.6, -6.2, e="pained")], ["B02-01c"], mood="tension"),
        B("park", cam("wide", pos=[12, 3, 9], look=[9, 1, 3]), [C("LEON", 9.2, 3.9, to=[14, -4], e="neutral"), C("BRUNO", 9.2, 5.0, to=[15, -3], e="neutral")], ["B02-02c"], mood="sorrow"),
        B("park", cam("low", "A10", side=1, d=2.0), [C("M10", 1.3, -6.0, e="pained", face=-1), C("A10", -0.6, -6.2, e="pained")], [], mn=1.6, mood="decision"),
    ])
    seg("b02c1", beats=[B("park", cam("two", "A10", "M10", side=1, d=2.2), [C("A10", -0.2, -6.2, e="pained"), C("M10", 0.8, -6.0, face=-1)], ["B02-03c1", "B02-04c1"], mood="warm", hold=1.4)])
    seg("b02c2", beats=[B("park", cam("two", "A10", "M10", side=1, d=2.2), [C("A10", -0.2, -6.2), C("M10", 0.8, -6.0, e="pained", face=-1)], ["B02-03c2"], mood="sorrow", hold=1.6)])

    # ================================================================== B03 Atlas's Gate (age 15)
    STERN_SQUAD = [C("STERN", 0, 26, e="stern"), C("A15", -1.2, 29.0, face=1), C("M15", 0.2, 29.2, face=-1), C("KIDT", 1.4, 29.0), C("KIDT2", -2.4, 29.4), C("ATL", 2.6, 29.6)]
    seg("b03", ep="B03", k="K5", decider="A15", beats=[
        B("academy", cam("move", pos=[0, 3.2, 46], look=[0, 4.5, 36], pos2=[0, 2.4, 33], look2=[0, 1.6, 27]), STERN_SQUAD, ["B03-N1"], mn=6.0, rain=1, mood="nostalgia"),
        B("academy", cam("low", "STERN", side=1, d=2.6), STERN_SQUAD, ["B03-01", "B03-02"], rain=1, mood="tension"),
        B("dorm", cam("two", "A15", "M15", side=1, d=2.0), [C("A15", -2.6, -2.4, m="sit", y=0.6, face=1), C("M15", -1.4, -2.0, m="sit", y=0.45, face=-1, e="nervous")], ["B03-03"], mood="tension"),
        B("academyn", cam("wide", pos=[0, 9, -38], look=[0, 0, 0], pos2=[0, 7, -30]), [], [], mn=2.6, mood="nostalgia"),
        B("dorm", cam("single", "A15", side=1, d=1.6), [C("A15", -2.6, -2.4, m="sit", y=0.6, e="stern"), C("M15", 2.2, -2.6, m="sit", y=0.45, e="neutral")], [], mn=1.4, mood="decision"),
    ])
    seg("b03a", beats=[
        B("dorm", cam("two", "A15", "M15", side=1, d=2.2), [C("A15", -0.6, -1.8, e="laugh"), C("M15", 0.6, -2.2, m="sit", y=0.45, e="shock", face=-1)], ["B03-04a"], mood="warm"),
        B("academyn", cam("track", "A15", side=1), [C("A15", 0, 8, to=[0, -4], run=True, e="laugh"), C("M15", 2.0, 6, to=[2.2, -6], run=True, e="laugh", face=-1)], [], mn=4.0, mood="triumph",
          ball={"from": [0.6, 0.11, 7], "to": [1.6, 0.11, -5], "a": 0, "b": 3.4}, sfx=[("kick", 0.4), ("kick", 1.4), ("kick", 2.4), ("kick", 3.3)]),
    ])
    seg("b03b", beats=[
        B("academyn", cam("track", "A15", side=1), [C("A15", 0, 8, to=[0, -4], run=True, e="stern")], [], mn=3.4, mood="tension",
          ball={"from": [0.4, 0.11, 7.6], "to": [0.3, 0.11, -4.5], "a": 0, "b": 3.0}, sfx=[("kick", 0.4), ("kick", 1.4), ("kick", 2.4)]),
        B("academyn", cam("wide", pos=[3, 6.2, -38], look=[0, 6, -44]), [C("STERN", 0, -43.8, y=4.4, e="stern")], ["B03-04b"], mood="tension", hold=1.2),
    ])
    seg("b03c", beats=[
        B("office", cam("ots", "A15", "STERN", side=1), [C("A15", 0.3, 0.2, e="stern"), C("STERN", -0.3, -2.4, e="neutral")], ["B03-04c"], mood="tension"),
        B("office", cam("single", "STERN", side=-1, d=1.8), [C("A15", 0.3, 0.2, e="stern"), C("STERN", -0.3, -2.4, e="smile")], ["B03-05c"], mood="tension", hold=1.2),
    ])
    seg("b03k", ep="B03", sub="Kibir", k="K6", decider="A15", beats=[
        B("academy", cam("move", pos=[0, 3.2, 46], look=[0, 4.5, 36], pos2=[0, 2.4, 33], look2=[0, 1.6, 27]), [C("STERN", 0, 26, e="stern"), C("A15", -1.2, 29.0), C("KIDT", 1.4, 29.0), C("KIDT2", -2.4, 29.4)], ["B03-N1"], mn=6.0, rain=1, mood="nostalgia"),
        B("academy", cam("low", "STERN", side=1, d=2.6), [C("STERN", 0, 26, e="stern"), C("A15", -1.2, 29.0), C("KIDT", 1.4, 29.0), C("KIDT2", -2.4, 29.4)], ["B03-01", "B03-02"], rain=1, mood="tension"),
        B("dorm", cam("single", "A15", side=1, d=1.5), [C("A15", -2.6, -2.4, m="sit", y=0.6, e="neutral")], ["B03-K1"], mood="nostalgia", mn=3.0),
    ])
    seg("b03k_a", beats=[B("dorm", cam("single", "A15", side=1, d=1.5), [C("A15", -2.6, -2.4, m="sit", y=0.6, e="smile")], ["B03-K2a"], mood="warm", hold=1.4)])
    seg("b03k_b", beats=[B("dorm", cam("single", "A15", side=1, d=1.8, push=0.1), [C("A15", -2.6, -2.4, m="sit", y=0.6, e="stern")], [], mn=3.2, mood="sorrow")])
    seg("b03k_c", beats=[B("dorm", cam("single", "A15", side=1, d=1.5), [C("A15", -2.6, -2.4, m="sit", y=0.6, e="stern")], ["B03-K2c"], mood="sorrow", hold=1.4)])

    # ================================================================== B04 The Broken Ankle
    LOCK = lambda me="pained", ae="shock": [C("M15", -0.6, -2.6, m="sit", y=0.0, e=me, face=1), C("A15", 0.7, -1.6, e=ae, face=-1)]
    seg("b04", ep="B04", k="K7", decider="A15", beats=[
        B("locker", cam("wide"), LOCK(), ["B04-N1"], mn=5.0, mood="sorrow"),
        B("locker", cam("single", "M15", side=1, d=1.4), LOCK(me="nervous"), ["B04-01"], mood="tension"),
        B("corridor", cam("wide", pos=[0.4, 1.7, 7], look=[0, 1.4, -6]), [C("STERN", 0, -5.5, e="stern")], ["B04-02"], mood="tension"),
        B("locker", cam("two", "M15", "A15", side=1, d=2.0), LOCK(me="nervous", ae="nervous"), [], mn=1.4, mood="decision"),
    ])
    seg("b04a", beats=[B("locker", cam("two", "M15", "A15", side=1, d=2.0), LOCK(me="smile", ae="neutral"), ["B04-03a"], mood="warm", hold=1.4)])
    seg("b04b", beats=[
        B("corridor", cam("two", "M15", "A15", side=-1, d=2.2), [C("M15", 1.2, -1.0, e="shock", face=1), C("A15", 0.2, 0.4, e="nervous")], ["B04-03b"], mood="sorrow", hold=1.4),
    ])
    seg("b04c", beats=[
        B("corridor", cam("two", "A15", "M15", side=1, d=2.2), [C("A15", -0.4, 1.0, e="stern"), C("M15", 0.5, 1.2, e="nervous", face=-1)], ["B04-03c"], mood="warm"),
        B("office", cam("single", "STERN", side=-1, d=1.9), [C("STERN", -0.3, -2.4, e="stern"), C("A15", 0.2, 0.4), C("M15", 1.0, 0.5, face=-1)], ["B04-04c"], mood="warm", hold=1.2),
    ])
    seg("b04k", ep="B04", sub="Kibir", k="K8", decider="A15", beats=[
        B("car", cam("wide"), [C("A15", 0.4, -0.4, m="sit", y=0.1, e="neutral", face=-1), C("KOMSU", 1.4, -1.6, m="sit", y=0.1, face=-1)], ["B04-N1"], mn=5.0, mood="sorrow"),
        B("car", cam("single", "KOMSU", side=1, d=1.2), [C("A15", 0.4, -0.4, m="sit", y=0.1, face=-1), C("KOMSU", 1.4, -1.6, m="sit", y=0.1, face=-1)], ["B04-K1"], mood="sorrow"),
        B("parkg", cam("wide", pos=[-4, 2.2, 9], look=[0.5, 0.8, 2]), [C("M15", 0.5, 2.0, e="pained", wave=0.2)], [], mn=2.6, mood="nostalgia", ball={"from": [0.8, 0.11, 2.2], "to": [0.8, 0.7, 2.2], "a": 0, "b": 1.3, "arc": 0.2}),
        B("car", cam("single", "A15", side=1, d=1.1), [C("A15", 0.4, -0.4, m="sit", y=0.1, e="nervous", face=-1)], [], mn=1.2, mood="decision"),
    ])
    seg("b04k_a", beats=[B("parkg", cam("two", "M15", "A15", side=1, d=2.2), [C("M15", 0.5, 2.0, e="smile"), C("A15", -0.6, 2.4, e="smile", face=1)], ["B04-K2", "B04-K3"], mood="warm", hold=1.4)])
    seg("b04k_b", beats=[B("parkg", cam("wide", pos=[-4, 2.2, 9], look=[0.5, 0.8, 2]), [C("M15", 0.5, 2.0, e="neutral", wave=0.9)], [], mn=3.2, mood="sorrow")])
    seg("b04k_c", beats=[B("car", cam("single", "A15", side=1, d=1.2, push=0.1), [C("A15", 0.4, -0.4, m="sit", y=0.1, e="stern", face=-1)], [], mn=3.0, mood="sorrow")])

    # ================================================================== B05 One Signature (adults)
    OFF = lambda ae="neutral", se="stern": [C("AS", 0.2, 0.3, e=ae), C("STERN", -0.3, -2.4, e=se)]
    seg("b05", ep="B05", k="K9", decider="AS", beats=[
        B("office", cam("wide"), OFF(), ["B05-N1"], mn=5.0, mood="tension"),
        B("office", cam("single", "STERN", side=-1, d=1.9), OFF(), ["B05-01"], mood="tension"),
        B("office", cam("move", pos=[0.4, 1.4, -0.4], look=[-0.05, 0.8, -1.3], pos2=[0.25, 1.15, -0.8]), OFF(), [], mn=2.0, mood="decision", dof=12),
    ])
    seg("b05a", beats=[
        B("office", cam("single", "AS", side=1, d=1.6), OFF(ae="stern"), ["B05-02a"], mood="tension"),
        B("office", cam("two", "BASKAN", "AS", side=-1, d=2.8), [*OFF(se="shock"), C("BASKAN", -3.6, 1.0, e="smile", face=1)], ["B05-03a"], mood="triumph", hold=1.2),
    ])
    seg("b05b", beats=[
        B("office", cam("single", "AS", side=1, d=1.6), OFF(ae="nervous"), ["B05-02b"], mood="sorrow"),
        B("corridor", cam("single", "MD", side=-1, d=1.7), [C("MD", 0.3, -1, e="pained")], ["B05-03b"], mood="sorrow", hold=1.2),
    ])
    seg("b05c", beats=[B("office", cam("group", "AS", "STERN", d=2.8), OFF(ae="laugh", se="smile"), ["B05-02c"], mood="triumph", confetti=0.6, hold=1.4)])
    seg("b05k", ep="B05", sub="Kibir", k="K10", decider="AS", beats=[
        B("stadium", cam("wide", pos=[2, 2.6, 58], look=[0, 2.0, 47]), [C("GUV", -0.6, 50, e="stern"), C("MC", 0.8, 51.2, e="nervous", face=-1)], ["B05-N1"], mn=5.0, mood="sorrow"),
        B("stadium", cam("two", "GUV", "MC", side=1, d=2.4), [C("GUV", -0.6, 50, e="stern"), C("MC", 0.8, 51.2, e="nervous", face=-1)], ["B05-K1", "B05-K2"], mood="sorrow"),
        B("stadium", cam("single", "AS", side=1, d=1.6), [C("AS", -4, 52, e="neutral", face=1), C("MC", 0.8, 51.2, e="pained", face=-1)], [], mn=1.4, mood="decision"),
    ])
    seg("b05k_a", beats=[B("stadium", cam("two", "AS", "MC", side=1, d=2.4), [C("AS", -0.4, 51.6, e="smile"), C("MC", 0.8, 51.2, e="laugh", face=-1)], [], mn=3.0, mood="warm")])
    seg("b05k_b", beats=[B("stadium", cam("single", "MC", side=-1, d=1.6), [C("MC", 0.8, 51.2, e="pained", face=-1), C("GUV", -0.6, 50, e="neutral")], [], mn=3.0, mood="sorrow")])
    seg("b05k_c", beats=[B("stadium", cam("wide", pos=[2, 2.6, 58], look=[0, 2.0, 47]), [C("MC", 0.8, 51.2, e="pained", face=-1), C("AS", -4, 52, to=[-9, 55], e="stern")], [], mn=3.0, mood="sorrow")])

    # ================================================================== B06 First Goal (stadium night, free kick)
    FK = lambda ae="stern", me="neutral": [C("A24", -1.0, -14.5, e=ae), C("M24", 0.6, -14.2, e=me, face=-1), C("RUI", 2.2, -14.8, e="neutral", face=-1),
                                           C("OPP", -1.2, -24.0, e="stern"), C("OPP", -0.4, -24.1, e="stern"), C("OPP", 0.4, -24.0, e="stern"), C("OPPK", 0.2, -33.4, e="nervous")]
    seg("b06", ep="B06", k="K11", decider="A24", beats=[
        B("stadium", cam("wide", pos=[0, 26, 52], look=[0, 0, -10], pos2=[0, 14, 6], look2=[0, 0, -18]), FK(), ["B06-N1"], mn=5.6, mood="tension", sfx=[("chant", 0.5)]),
        B("stadium", cam("low", "A24", side=1, d=2.6), FK(), ["B06-01"], mood="tension", ball={"from": [-0.6, 0.11, -15.4], "to": [-0.6, 0.11, -15.4], "a": 0, "b": 1}),
        B("stadium", cam("two", "M24", "A24", side=-1, d=2.4), FK(me="smile"), ["B06-02"], mood="tension", ball={"from": [-0.6, 0.11, -15.4], "to": [-0.6, 0.11, -15.4], "a": 0, "b": 1}),
        B("stadium", cam("single", "A24", side=1, d=1.6), FK(), [], mn=1.4, mood="decision", ball={"from": [-0.6, 0.11, -15.4], "to": [-0.6, 0.11, -15.4], "a": 0, "b": 1}),
    ])
    GOAL = lambda shooter: B("stadium", cam("wide", pos=[-6, 3.5, -12], look=[0, 1.6, -32]), FK(), [], mn=3.0, mood="triumph",
                             ball={"from": [-0.6, 0.11, -15.4], "to": [2.6, 2.2, -34.3], "a": 0.4, "b": 1.5, "arc": 1.2}, sfx=[("kick", 0.4), ("net", 1.5), ("roar", 1.5, 4.0)])
    seg("b06a", beats=[GOAL("A24"), B("stadium", cam("group", "A24", "RUI", d=3.4), [C("A24", -1.0, -28, e="laugh", wave=0.9), C("RUI", 0.6, -27.4, e="laugh", face=-1), C("ATL", -2.2, -27.0, e="laugh")], ["B06-03a"], confetti=0.3, mood="triumph", hold=1.2)])
    seg("b06b", beats=[B("stadium", cam("wide", pos=[-6, 3.5, -12], look=[0, 1.6, -32]), FK(), [], mn=3.0, mood="triumph",
                         ball={"from": [-0.6, 0.11, -15.4], "to": [-2.2, 1.6, -34.3], "a": 0.4, "b": 1.6, "arc": 0.8}, sfx=[("kick", 0.4), ("kick", 0.8), ("net", 1.6), ("roar", 1.6, 4.0)]),
                       B("stadium", cam("two", "A24", "M24", side=1, d=2.6), [C("A24", -0.6, -28, e="laugh", wave=0.9), C("M24", 0.6, -28.2, e="laugh", wave=0.9, face=-1)], ["B06-03b"], confetti=0.3, mood="triumph", hold=1.2)])
    seg("b06c", beats=[B("stadium", cam("wide", pos=[-6, 3.5, -12], look=[0, 1.6, -32]), FK(), [], mn=2.6, mood="tension",
                         ball={"from": [-0.6, 0.11, -15.4], "to": [3.66, 1.4, -34.0], "a": 0.4, "b": 1.4, "arc": 0.9}, sfx=[("kick", 0.4), ("post", 1.4), ("groan", 1.5)]),
                       B("stadium", cam("two", "RUI", "A24", side=-1, d=2.4), [C("RUI", 0.4, -16, e="smile", face=-1), C("A24", -0.6, -16.2, e="pained")], ["B06-03c"], mood="warm", hold=1.2)])

    # ================================================================== B07 The Agent (rooftop restaurant)
    REST = lambda de="smile", ae="neutral": [C("DUVAL", -0.8, -1.3, m="sit", y=0.05, e=de, face=1), C("AS", 0.8, -1.3, m="sit", y=0.05, e=ae, face=-1)]
    seg("b07", ep="B07", k="K12", decider="AS", beats=[
        B("office", cam("single", "STERN", side=-1, d=1.9), [C("STERN", -0.3, -2.4, e="neutral"), C("AS", 0.3, 0.3, e="neutral")], ["B07-N1", "B07-01"], mood="tension"),
        B("restaurant", cam("two", "DUVAL", "AS", side=1, d=2.4), REST(), ["B07-02"], mood="tension"),
        B("restaurant", cam("single", "AS", side=-1, d=1.4), REST(ae="nervous"), [], mn=1.4, mood="decision"),
    ])
    seg("b07a", beats=[B("restaurant", cam("single", "DUVAL", side=1, d=1.4), REST(de="stern"), ["B07-03a"], mood="tension", hold=1.4)])
    seg("b07b", beats=[B("restaurant", cam("two", "DUVAL", "AS", side=1, d=2.2), REST(de="laugh", ae="smile"), [], mn=3.0, mood="triumph", sfx=[("glass", 1.0)])])
    seg("b07c", beats=[B("restaurant", cam("single", "AS", side=-1, d=1.4), REST(ae="stern"), ["B07-03c"], mood="tension"),
                       B("restaurant", cam("single", "DUVAL", side=1, d=1.4), REST(de="laugh"), ["B07-04c"], mood="warm", hold=1.2)])

    # ================================================================== B08 Night Lights (TV studio)
    STU = lambda ae="smile": [C("MARA", -1.1, -1.25, m="sit", y=0.1, e="smile", face=1), C("AS", 1.1, -1.25, m="sit", y=0.1, e=ae, face=-1)]
    seg("b08", ep="B08", k="K13", decider="AS", beats=[
        B("studio", cam("wide"), STU(), ["B08-N1"], mn=4.6, mood="nostalgia"),
        B("studio", cam("single", "MARA", side=1, d=1.5), STU(), ["B08-01"], mood="nostalgia"),
        B("studio", cam("single", "AS", side=-1, d=1.4), STU(ae="nervous"), [], mn=1.4, mood="decision"),
    ])
    seg("b08a", beats=[B("studio", cam("single", "AS", side=-1, d=1.4), STU(ae="pained"), ["B08-02a"], mood="warm"), B("hospital", cam("wide"), [C("M24", 1.4, -2.4, m="sit", y=0.4, e="smile")], [], mn=2.4, mood="warm")])
    seg("b08a2", beats=[B("studio", cam("single", "AS", side=-1, d=1.4), STU(ae="smile"), ["B08-02a2"], mood="warm", hold=1.4)])
    seg("b08b", beats=[B("studio", cam("single", "AS", side=-1, d=1.4), STU(ae="stern"), ["B08-02b"], mood="tension"),
                       B("kitchen", cam("single", "MC", side=1, d=1.8), [C("MC", 1.0, -2.6, e="pained")], [], mn=2.6, mood="sorrow", sfx=[("glass", 0.8)])])
    seg("b08c", beats=[B("studio", cam("two", "MARA", "AS", side=1, d=2.6), [C("MARA", -1.1, -1.25, m="sit", y=0.1, e="shock", face=1), C("AS", 1.1, -1.25, to=[3.5, 1.5], e="stern")], ["B08-02c"], mood="tension", hold=1.6)])

    # ================================================================== B09 The Fall
    seg("b09", ep="B09", k="K14", decider="AS", beats=[
        B("hospital", cam("wide"), [C("M24", 1.4, -2.4, m="sit", y=0.4, e="pained")], ["B09-N1"], mn=5.0, mood="sorrow"),
        B("office", cam("two", "YON", "AS", side=1, d=2.6), [C("YON", -0.5, -2.2, e="stern"), C("BASKAN", -1.6, -2.6, e="neutral"), C("AS", 0.8, 0.6, e="shock", face=-1)], ["B09-01"], mood="tension"),
        B("office", cam("single", "AS", side=-1, d=1.5), [C("YON", -0.5, -2.2, e="stern"), C("AS", 0.8, 0.6, e="nervous", face=-1)], [], mn=1.4, mood="decision"),
    ])
    seg("b09k", ep="B09", sub="Kibir", k="K14", decider="AS", beats=[
        B("alley", cam("wide", pos=[2, 2.2, 9], look=[0, 1.4, 0]), [C("MC", 0.4, 0.5, e="pained")], ["B09-N1"], mn=5.0, rain=1, mood="sorrow"),
        B("alley", cam("two", "MC", "AS", side=1, d=2.4), [C("MC", 0.4, 0.5, e="pained", face=1), C("AS", 1.4, 0.8, e="neutral", face=-1)], ["B09-K1"], rain=1, mood="sorrow"),
        B("alley", cam("single", "AS", side=-1, d=1.5), [C("MC", 0.4, 0.5, e="pained", face=1), C("AS", 1.4, 0.8, e="nervous", face=-1)], [], mn=1.4, rain=1, mood="decision"),
    ])
    seg("b09a", beats=[B("office", cam("single", "AS", side=-1, d=1.5), [C("YON", -0.5, -2.2, e="shock"), C("AS", 0.8, 0.6, e="stern", face=-1)], ["B09-02a"], mood="warm"),
                       B("hospital", cam("two", "AS", "M24", side=1, d=2.2), [C("M24", 1.4, -2.4, m="sit", y=0.4, e="smile"), C("AS", 0.4, -1.2, e="smile")], ["B09-03a"], mood="warm", hold=1.2)])
    seg("b09b", beats=[B("office", cam("move", pos=[0.4, 1.4, -0.4], look=[-0.05, 0.8, -1.3], pos2=[0.25, 1.15, -0.8]), [C("AS", 0.8, 0.6, e="neutral")], [], mn=3.0, mood="sorrow", dof=12)])
    seg("b09c", beats=[B("alley", cam("single", "AS", side=-1, d=1.5), [C("MC", 0.4, 0.5, e="pained", face=1), C("AS", 1.4, 0.8, e="stern", face=-1)], ["B09-K2c"], rain=1, mood="sorrow"),
                       B("alley", cam("wide", pos=[2, 2.2, 9], look=[0, 1.4, 0]), [C("MC", 0.4, 0.5, e="pained"), C("AS", 1.4, 0.8, to=[2.5, 9], e="stern")], [], mn=2.6, rain=1, mood="sorrow")])

    # ================================================================== B10 Semi-Final (penalty)
    PEN = lambda me="pained", ae="stern", k="M24": [C("A24", -0.8, -21.5, e=ae), C(k, 0.6, -21.8, e=me, face=-1), C("RUI", 2.0, -21.0, e="neutral", face=-1), C("OPPK", 0, -33.6, e="nervous"), C("REF", -3.0, -24, e="stern")]
    seg("b10", ep="B10", k="K15", decider="A24", beats=[
        B("stadium", cam("track", "A24", side=1), [C("A24", 0, -12, to=[0, -24.5], run=True, e="stern"), C("OPP", 1.6, -16, to=[0.4, -24.0], run=True, e="stern")], ["B10-N1", "B10-01"], mood="tension", sfx=[("whistle", 4.2, 1), ("roar", 4.2, 3.0)]),
        B("stadium", cam("single", "M24", side=-1, d=1.6), PEN(), ["B10-02"], mood="tension", ball={"from": [0, 0.11, -23.0], "to": [0, 0.11, -23.0], "a": 0, "b": 1}),
        B("stadium", cam("single", "A24", side=1, d=1.6), PEN(), [], mn=1.4, mood="decision", ball={"from": [0, 0.11, -23.0], "to": [0, 0.11, -23.0], "a": 0, "b": 1}),
    ])
    seg("b10k", ep="B10", sub="Kibir", k="K15", decider="A24", beats=[
        B("stadium", cam("track", "A24", side=1), [C("A24", 0, -12, to=[0, -24.5], run=True, e="stern"), C("OPP", 1.6, -16, to=[0.4, -24.0], run=True, e="stern")], ["B10-N1", "B10-01"], mood="tension", sfx=[("whistle", 4.2, 1), ("roar", 4.2, 3.0)]),
        B("stadium", cam("single", "DANI", side=-1, d=1.6), PEN(me="nervous", k="DANI"), ["B10-02k"], mood="tension", ball={"from": [0, 0.11, -23.0], "to": [0, 0.11, -23.0], "a": 0, "b": 1}),
        B("stadium", cam("single", "A24", side=1, d=1.6), PEN(k="DANI"), [], mn=1.4, mood="decision", ball={"from": [0, 0.11, -23.0], "to": [0, 0.11, -23.0], "a": 0, "b": 1}),
    ])
    PK = lambda taker, scored=True: B("stadium", cam("wide", pos=[3, 2.4, -16], look=[0, 1.2, -33]), [C(taker, 0, -21.6, e="stern"), C("OPPK", 0, -33.6, to=[2.4, -33.6] if scored else [-1.4, -33.6], e="nervous")], [], mn=3.4, mood="triumph" if scored else "sorrow",
                                      ball={"from": [0, 0.11, -23.0], "to": [-1.8, 0.8, -34.2] if scored else [0.4, 2.9, -35.5], "a": 1.0, "b": 1.6, "arc": 0.3}, sfx=[("kick", 1.0), ("net", 1.6) if scored else ("groan", 1.7), ("roar", 1.6, 3.0)])
    seg("b10a", beats=[B("stadium", cam("two", "A24", "M24", side=1, d=2.0), PEN(me="nervous", ae="smile"), ["B10-03a"], mood="warm"), PK("M24"),
                       B("stadium", cam("two", "M24", "A24", side=-1, d=2.4), [C("M24", 0.3, -28, e="laugh", wave=0.9), C("A24", -0.6, -28.2, e="laugh", wave=0.9)], [], mn=2.4, confetti=0.2, mood="triumph")])
    seg("b10b", beats=[PK("A24"), B("stadium", cam("single", "M24", side=-1, d=1.8), [C("M24", 0.6, -21.8, e="pained", face=-1)], [], mn=2.4, mood="sorrow")])
    seg("b10c", beats=[PK("RUI", scored=False), B("stadium", cam("two", "RUI", "A24", side=1, d=2.4), [C("RUI", 0.4, -22, e="pained"), C("A24", -0.8, -21.5, e="pained")], [], mn=2.4, mood="sorrow")])

    # ================================================================== B11 The Locker Room
    LR = lambda ae="neutral", de="smile": [C("DUVAL", 1.4, -1.6, e=de, face=-1), C("A24", 0.4, -1.4, e=ae, face=1)]
    seg("b11", ep="B11", k="K16", decider="A24", beats=[
        B("corridor", cam("wide", pos=[0.4, 1.7, 7], look=[0, 1.3, -4]), LR(), ["B11-N1"], mn=4.6, mood="tension"),
        B("corridor", cam("ots", "A24", "DUVAL", side=1), LR(), ["B11-01"], mood="tension"),
        B("locker", cam("wide", pos=[3.6, 1.8, 3.4], look=[-1.5, 1.2, -2.8]), [C("M24", -2.6, -2.8, m="sit", e="nervous"), C("ATL", -1.2, -3.0, m="sit"), C("ATL2", 0.6, -3.0, m="sit"), C("A24", 2.2, -1.6, e="nervous", face=-1)], [], mn=2.4, mood="decision"),
    ])
    seg("b11o", ep="B11", sub="Stern", k="K16", decider="A24", beats=[
        B("corridor", cam("wide", pos=[0.4, 1.7, 7], look=[0, 1.3, -4]), LR(), ["B11-N1"], mn=4.6, mood="tension"),
        B("corridor", cam("ots", "A24", "DUVAL", side=1), LR(), ["B11-01"], mood="tension"),
        B("locker", cam("single", "STERN", side=1, d=1.9), [C("STERN", 0, -1.8, e="stern"), C("M24", -2.6, -2.8, m="sit", e="shock"), C("A24", 2.2, -1.6, e="nervous", face=-1)], ["B11-02"], mood="tension"),
        B("locker", cam("single", "M24", side=-1, d=1.6), [C("M24", -2.6, -2.8, m="sit", e="pained"), C("A24", 2.2, -1.6, e="nervous", face=-1)], [], mn=1.4, mood="decision"),
    ])
    LK2 = lambda ae, me="neutral": [C("A24", 0.4, -1.4, e=ae, face=-1), C("M24", -0.8, -1.6, e=me, face=1)]
    seg("b11a", beats=[B("locker", cam("single", "A24", side=1, d=1.5), LK2("neutral"), ["B11-03a"], mood="tension", hold=1.4)])
    seg("b11b", beats=[B("locker", cam("single", "A24", side=1, d=1.5), LK2("stern", "pained"), ["B11-03b"], mood="tension", hold=1.4)])
    seg("b11c", beats=[B("locker", cam("two", "A24", "M24", side=1, d=2.0), LK2("smile", "shock"), ["B11-03c", "B11-04c"], mood="warm", hold=1.4)])

    # ================================================================== B12 Final: last attack (mirrors B01's attack camera, scaled)
    ATT = lambda: [C("M24", 1.6, 6, to=[1.0, -16], run=True, e="stern"), C("A24", -3.4, 4, to=[-2.4, -18], run=True, e="stern"), C("OPP", 0.6, -8, to=[1.4, -17], run=True, e="stern"), C("OPPK", 0, -33.2, e="nervous")]
    seg("b12", ep="B12", k="K17", decider="A24", beats=[
        B("stadium", cam("wide", pos=[0, 30, 56], look=[0, 0, -4], pos2=[0, 16, 18], look2=[0, 0, -14]), ATT(), ["B12-N1"], mn=6.4, mood="tension", sfx=[("chant", 0.3)]),
        B("stadium", cam("track", "M24", side=1, d=3.2), ATT(), ["B12-01"], mood="tension", ball={"from": [1.2, 0.11, 5.4], "to": [0.7, 0.11, -16.4], "a": 0, "b": 4.0}, sfx=[("kick", 0.6), ("kick", 1.8), ("kick", 3.0)]),
        B("stadium", cam("single", "A24", side=1, d=1.6), [C("A24", -2.4, -18, e="stern"), C("M24", 1.0, -16, e="stern"), C("OPPK", 0, -33.2, e="nervous")], [], mn=1.6, mood="decision", sfx=[("slowmo", 0.0)]),
    ])
    seg("b12a", beats=[
        B("stadium", cam("single", "A24", side=1, d=1.6), [C("A24", -2.4, -18, e="laugh"), C("M24", 1.0, -16, e="stern")], ["B12-02a"], mood="tension"),
        B("stadium", cam("wide", pos=[-8, 3.5, -14], look=[0, 1.3, -33]), [C("A24", -2.4, -18, to=[-1.6, -27], run=True, e="stern"), C("M24", 1.0, -16, e="stern"), C("OPPK", 0, -33.2, to=[1.8, -33.2], e="shock")], ["B12-03a"], mood="triumph",
          ball={"from": [1.0, 0.11, -16.4], "to": [-1.4, 1.0, -34.3], "a": 0.5, "b": 2.6, "arc": 0.4}, sfx=[("kick", 0.5), ("kick", 1.9), ("net", 2.6), ("roar", 2.6, 4.0)]),
        B("stadium", cam("group", "A24", "M24", d=3.2), [C("A24", -0.4, -27, e="laugh", wave=0.9), C("M24", 0.7, -27.2, e="laugh", wave=0.9, face=-1), C("RUI", 1.8, -26.4, e="laugh"), C("ATL", -1.6, -26.6, e="laugh")], [], mn=2.6, confetti=1, mood="triumph"),
    ])
    seg("b12b", beats=[
        B("stadium", cam("wide", pos=[-8, 3.5, -14], look=[0, 1.3, -33]), [C("A24", -2.4, -18, to=[-1.6, -24], run=True, e="stern"), C("M24", 1.0, -16, to=[0.6, -21], run=True, e="stern"), C("OPPK", 0, -33.2, to=[-1.8, -33.2], e="shock")], ["B12-03b"], mood="triumph",
          ball={"from": [1.0, 0.11, -16.4], "to": [2.4, 1.6, -34.3], "a": 1.6, "b": 2.4, "arc": 0.5}, sfx=[("kick", 1.6), ("net", 2.4), ("roar", 2.4, 4.0)]),
        B("stadium", cam("single", "A24", side=1, d=1.8), [C("A24", -1.6, -24, e="pained"), C("M24", 0.6, -26, e="laugh", wave=0.9, face=-1)], [], mn=2.6, confetti=0.6, mood="sorrow"),
    ])
    seg("b12kk", ep="B12", sub="Michael", k="K18", decider="A24", beats=[
        B("stadium", cam("wide", pos=[0, 30, 56], look=[0, 0, -4], pos2=[0, 16, 18], look2=[0, 0, -14]), ATT(), ["B12-N1"], mn=6.4, mood="tension", sfx=[("chant", 0.3)]),
        B("stadium", cam("two", "M24", "A24", side=1, d=3.2), [C("M24", 1.0, -16, m="sit", e="pained"), C("A24", -1.0, -17.2, e="shock"), C("OPP", 2.4, -17.4, e="stern")], ["B12-KK1"], mood="tension", sfx=[("whistle", 0.2, 1)]),
        B("stadium", cam("single", "A24", side=1, d=1.6), [C("M24", 1.0, -16, m="sit", e="pained"), C("A24", -1.0, -17.2, e="nervous")], [], mn=1.4, mood="decision", ball={"from": [-0.7, 0.11, -17.6], "to": [-0.7, 0.11, -17.6], "a": 0, "b": 1}),
    ])
    seg("b12kk_a", beats=[B("stadium", cam("wide", pos=[-6, 3.2, -10], look=[-1, 1, -18]), [C("M24", 1.0, -16, m="sit", e="pained"), C("A24", -1.0, -17.2, e="stern")], ["B12-KK2a"], mood="warm",
                            ball={"from": [-0.7, 0.11, -17.6], "to": [-22, 2.0, -16], "a": 0.3, "b": 1.6, "arc": 1.0}, sfx=[("kick", 0.3), ("applause", 1.6, 4.0)])])
    seg("b12kk_b", beats=[B("stadium", cam("track", "A24", side=-1), [C("A24", -1.0, -17.2, to=[-0.6, -27], run=True, e="stern"), C("M24", 1.0, -16, m="sit", e="pained")], [], mn=3.0, mood="tension",
                            ball={"from": [-0.7, 0.11, -17.6], "to": [-0.4, 0.11, -27.4], "a": 0, "b": 2.6}, sfx=[("kick", 0.4), ("kick", 1.4), ("groan", 2.4)])])
    seg("b12k", ep="B12", sub="Kibir", k="K19", decider="A24", beats=[
        B("stadium", cam("wide", pos=[0, 30, 56], look=[0, 0, -4], pos2=[0, 16, 18], look2=[0, 0, -14]), [C("A24", -1.0, 4, to=[-0.6, -18], run=True, e="stern"), C("DANI", 3.0, 4, to=[2.6, -19], run=True, e="laugh"), C("OPPK", 0, -33.2, e="nervous")], ["B12-N1"], mn=6.4, mood="tension"),
        B("stadium", cam("single", "DANI", side=-1, d=1.8), [C("DANI", 2.6, -19, e="laugh", wave=0.9), C("A24", -0.6, -18, e="stern")], ["B12-K1"], mood="tension"),
        B("stadium", cam("single", "A24", side=1, d=1.6), [C("A24", -0.6, -18, e="nervous"), C("DANI", 2.6, -19, e="shock")], [], mn=1.4, mood="decision", ball={"from": [-0.3, 0.11, -18.4], "to": [-0.3, 0.11, -18.4], "a": 0, "b": 1}),
    ])
    seg("b12k_a", beats=[B("stadium", cam("wide", pos=[-8, 3.5, -14], look=[0, 1.3, -33]), [C("A24", -0.6, -18, e="stern"), C("OPPK", 0, -33.2, to=[2.2, -33.2], e="shock")], [], mn=3.4, mood="triumph",
                           ball={"from": [-0.3, 0.11, -18.4], "to": [2.8, 1.8, -34.3], "a": 0.4, "b": 1.4, "arc": 0.6}, sfx=[("kick", 0.4), ("net", 1.4), ("roar", 1.4, 4.0)])])
    seg("b12k_b", beats=[B("stadium", cam("wide", pos=[-8, 3.5, -14], look=[0, 1.3, -33]), [C("A24", -0.6, -18, e="smile"), C("DANI", 2.6, -19, e="laugh"), C("OPPK", 0, -33.2, to=[-2.0, -33.2], e="shock")], [], mn=3.0, mood="triumph",
                           ball={"from": [-0.3, 0.11, -18.4], "to": [2.6, 0.11, -19.2], "a": 0.3, "b": 0.9}, sfx=[("kick", 0.3), ("kick", 1.3), ("net", 2.0), ("roar", 2.0, 4.0)]),
                         B("stadium", cam("two", "DANI", "A24", side=-1, d=2.4), [C("DANI", 0.5, -26, e="shock"), C("A24", -0.6, -26.2, e="smile")], ["B12-K2b", "B12-K3b"], confetti=0.6, mood="warm", hold=1.2)])

    # ================================================================== B13 Trophy Night
    TROPHY = lambda ae="laugh", me="laugh": [C("A24", -0.5, -2, e=ae, face=1), C("M24", 0.6, -2.1, e=me, face=-1), C("RUI", 1.8, -1.6, e="laugh"), C("ATL", -1.8, -1.6, e="laugh"), C("DANI", 2.8, -1.2, e="laugh")]
    seg("b13", ep="B13", k="K20a", decider="A24", beats=[
        B("stadium", cam("wide", pos=[0, 5, 10], look=[0, 1.4, -2]), TROPHY(), ["B13-N1"], mn=5.0, confetti=1, mood="triumph", sfx=[("roar", 0.0, 5.0)]),
        B("stadium", cam("two", "A24", "M24", side=1, d=2.2), TROPHY(ae="pained", me="smile"), ["B13-01", "B13-02"], confetti=1, mood="warm"),
        B("stadium", cam("single", "A24", side=1, d=1.6), TROPHY(ae="smile"), [], mn=1.4, confetti=1, mood="decision"),
    ])
    seg("b13p", ep="B13", sub="Pas", k="K20a", decider="A24", beats=[
        B("stadium", cam("wide", pos=[0, 5, 10], look=[0, 1.4, -2]), TROPHY(), ["B13-N1"], mn=5.0, confetti=1, mood="triumph", sfx=[("roar", 0.0, 5.0)]),
        B("stadium", cam("two", "A24", "M24", side=1, d=2.2), TROPHY(ae="pained", me="smile"), ["B13-01", "B13-02p"], confetti=1, mood="warm"),
        B("stadium", cam("single", "A24", side=1, d=1.6), TROPHY(ae="smile"), [], mn=1.4, confetti=1, mood="decision"),
    ])
    seg("b13h", ep="B13", sub="Hesaplaşma", k="K20b", decider="A24", beats=[
        B("stadium", cam("wide", pos=[0, 5, 10], look=[0, 1.4, -2]), TROPHY(), ["B13-N1"], mn=5.0, confetti=0.5, mood="tension", sfx=[("roar", 0.0, 4.0)]),
        B("stadium", cam("two", "A24", "M24", side=1, d=2.0), [C("A24", -0.5, -2, e="stern", face=1), C("M24", 0.6, -2.1, e="stern", face=-1)], ["B13-03", "B13-04"], mood="tension"),
        B("park", cam("two", "LEON", "BRUNO", side=-1, d=2.6), BENCH + [C("A10", 7.6, 4.4, e="nervous"), C("M10", 7.8, 3.2, e="pained", face=1)], [], mn=2.6, mem=True, light="memory", mood="sorrow"),
        B("stadium", cam("single", "A24", side=1, d=1.5), [C("A24", -0.5, -2, e="pained", face=1), C("M24", 0.6, -2.1, e="stern", face=-1)], [], mn=1.4, mood="decision"),
    ])
    seg("b13h_a", beats=[B("stadium", cam("two", "A24", "M24", side=1, d=2.0), [C("A24", -0.5, -2, face=1), C("M24", 0.6, -2.1, e="pained", face=-1)], ["B13-05a"], mood="sorrow", hold=1.4)])
    seg("b13h_b", beats=[B("stadium", cam("two", "A24", "M24", side=1, d=2.0), [C("A24", -0.5, -2, face=1), C("M24", 0.6, -2.1, e="stern", face=-1)], ["B13-05b"], mood="tension", hold=1.4)])
    seg("b13h_c", beats=[B("stadium", cam("wide", pos=[0, 3, 8], look=[0, 1.2, -2]), [C("A24", -0.5, -2, to=[-6, 6], e="stern"), C("M24", 0.6, -2.1, e="pained", face=-1)], [], mn=3.4, mood="sorrow")])
    seg("b13k", ep="B13", sub="Kibir", k="K20c", decider="AS", beats=[
        B("dorm", cam("single", "AS", side=1, d=1.6), [C("AS", -2.6, -2.4, m="sit", y=0.6, e="neutral")], ["B13-N1"], mn=5.0, mood="sorrow", light="dorm"),
        B("dorm", cam("single", "AS", side=1, d=1.2, push=0.12), [C("AS", -2.6, -2.4, m="sit", y=0.6, e="pained")], [], mn=1.4, mood="decision"),
    ])
    seg("b13k_a", beats=[B("dorm", cam("single", "AS", side=1, d=1.4), [C("AS", -2.6, -2.4, m="sit", y=0.6, e="smile")], [], mn=3.0, mood="warm", sfx=[("ring", 0.4)])])
    seg("b13k_b", beats=[B("dorm", cam("wide"), [C("AS", -2.6, -2.4, to=[3, 2], e="stern")], [], mn=3.0, mood="sorrow")])

    # ================================================================== B14 The Golden Orb (B01's gala keys)
    GALA = lambda ae="pained", orb=1: [C("AG", 0.4, -16.2, y=1.2, e=ae, orb=orb, tears=0.5), C("SUN", 2.3, -16.4, y=1.2, e="smile", face=-1)]
    seg("b14", ep="B14", k="K21", decider="AG", beats=[
        B("gala", cam("wide", pos=[3.4, 11.6, 3.5], look=[0.2, 0.6, -9.5], pos2=[2.4, 6.4, 3.0]), GALA(ae="relief"), ["B14-N1"], mn=4.8, mood="nostalgia", crowd="up", sfx=[("applause", 0.0, 4.5)]),
        B("gala", cam("single", "AG", side=1, d=1.6), GALA(), [], mn=1.6, mood="decision"),
    ])
    seg("b14a", beats=[B("gala", cam("single", "AG", side=1, d=1.6), GALA(ae="pained"), ["B14-01a"], mood="warm"),
                       B("gala", cam("wide", pos=[3.4, 6, 3.5], look=[0, 1, -12]), [C("MG", -1.6, -8.6, to=[0, -13], e="pained")] + GALA(ae="laugh"), [], mn=3.6, crowd="up", mood="triumph", sfx=[("applause", 0.2, 3.4)])])
    seg("b14b", beats=[B("gala", cam("single", "AG", side=1, d=1.6), GALA(ae="smile"), ["B14-01b"], mood="warm"),
                       B("gala", cam("single", "MG", side=-1, d=1.7), [C("MG", -1.6, -8.6, m="sit", e="pained", tears=0.6)], [], mn=2.6, mood="warm", sfx=[("applause", 0.2, 2.6)])])
    seg("b14c", beats=[B("gala", cam("single", "AG", side=1, d=1.6), GALA(ae="stern"), ["B14-01c"], mood="sorrow"), B("gala", cam("wide"), GALA(ae="stern"), [], mn=2.6, mood="sorrow", sfx=[("applause", 0.2, 2.2)])])

    # ================================================================== B15 Do You Remember Me? (alley, rain)
    ALLEY = lambda ae="neutral", me="pained": [C("AG", 0.6, 1.0, e=ae, face=-1, orb=0.5), C("M30", -2.2, -0.4, e=me, face=1)]
    seg("b15", ep="B15", k="K22", decider="AG", beats=[
        B("alley", cam("wide", pos=[1, 3.6, 12], look=[0, 1.2, -4]), [C("AG", 0.6, 9, to=[0.6, 1.0], e="neutral", orb=0.5), C("M30", -2.6, -0.8, m="sit", e="pained")], ["B15-N1"], mn=5.0, rain=1, mood="tension"),
        B("alley", cam("single", "M30", side=-1, d=1.6), ALLEY(ae="shock"), ["B15-01"], rain=1, mood="tension"),
        B("park", cam("two", "A10", "M10", side=1, d=2.2), park_trio(ae="stern", me="shock"), ["B15-02"], mem=True, light="memory", mood="sorrow"),
        B("alley", cam("single", "AG", side=1, d=1.5), ALLEY(ae="nervous"), [], mn=1.4, rain=1, mood="decision"),
    ])
    seg("b15a", k="K23", decider="AG", beats=[B("alley", cam("two", "AG", "M30", side=1, d=2.2), ALLEY(ae="pained", me="stern"), [], mn=2.6, rain=1, mood="tension")])
    seg("b15b", beats=[B("alley", cam("single", "M30", side=-1, d=1.6), ALLEY(ae="neutral", me="stern"), ["B15-03b"], rain=1, mood="tension", hold=1.4)])
    seg("b15c", beats=[B("alley", cam("wide", pos=[1, 3.6, 12], look=[0, 1.2, -4]), [C("AG", 0.6, 1.0, to=[0.6, -12], e="stern", orb=0.5), C("M30", -2.2, -0.4, e="pained")], [], mn=4.0, rain=1, mood="sorrow")])
    seg("b15a_a", beats=[B("alley", cam("single", "AG", side=1, d=1.5), ALLEY(ae="pained"), ["B15-04a"], rain=1, mood="sorrow")])
    seg("b15a_b", beats=[B("alley", cam("single", "AG", side=1, d=1.5), ALLEY(ae="stern"), ["B15-04b"], rain=1, mood="tension")])

    # ================================================================== B15S The Shop Window (snow)
    seg("b15s", ep="B15S", k="K24", decider="A30", beats=[
        B("shop", cam("wide"), [C("A30", 0.2, 0.6, e="pained")], ["B15S-N1", "B15S-01"], snow=1, mood="sorrow"),
        B("shop", cam("single", "A30", side=1, d=1.5), [C("A30", 0.2, 0.6, e="pained")], ["B15S-02", "B15S-03"], snow=1, mood="sorrow"),
        B("shop", cam("two", "MC", "A30", side=-1, d=2.4), [C("A30", 0.2, 0.6, e="shock"), C("MC", 2.6, 2.6, to=[1.2, 1.0], e="smile", face=-1)], ["B15S-04"], snow=1, mood="warm"),
        B("parks", cam("wide", pos=[3, 2.2, 9], look=[0, 0.8, 0]), [C("A30", 2.4, 3.8, e="smile"), C("KID1", -0.6, -0.4, to=[0.2, -2.6], run=True, e="laugh"), C("KID3", 1.2, -1.4, e="laugh", wave=0.9), C("KID2", -1.4, -3.2, e="laugh")], ["B15S-05"], snow=0.5, mood="nostalgia",
          ball={"from": [-0.4, 0.11, -0.8], "to": [0.4, 0.11, -3.0], "a": 0, "b": 2.4}),
        B("parks", cam("single", "A30", side=1, d=1.6), [C("A30", 2.4, 3.8, e="nervous")], [], mn=1.4, snow=0.5, mood="decision"),
    ])

    # ================================================================== the endings (S1 ... S9)
    END = lambda n: ("SON %d" % n, "ENDING %d" % n)
    seg("s1", end=END(1), beats=[   # Kardeş: Michael on stage, the reverse eye into the park
        B("gala", cam("two", "AG", "MG", side=1, d=2.4), [C("AG", 0.4, -16.2, y=1.2, e="laugh", orb=1), C("MG", -0.8, -16.0, y=1.2, e="pained", tears=0.6, face=1)], ["B14-S3"], crowd="up", mood="warm", sfx=[("applause", 0.0, 3.0)]),
        B("park", cam("wide", pos=[-6, 16, 18], look=[-3, 0, -2], pos2=[-2, 8, 12]), [C("A10", -0.6, -6.2, e="laugh", wave=0.8), C("M10", 1.3, -6.0, e="laugh", wave=0.8, face=-1), C("KID1", 2.6, -3, e="laugh"), C("TEO", -2.2, -2, e="laugh")], ["END-good"], mn=5.0, flash=1, mood="nostalgia"),
    ])
    seg("s2", end=END(2), beats=[
        B("gala", cam("wide", pos=[3.4, 6, 3.5], look=[0, 1, -12]), GALA(ae="stern"), [], mn=2.6, mood="sorrow"),
        B("kitchen", cam("single", "MC", side=1, d=1.8), [C("MC", 1.0, -2.6, e="pained")], ["END-dark"], mn=4.4, mood="sorrow"),
    ])
    seg("s3", end=END(3), beats=[
        B("gala", cam("two", "AG", "MG", side=1, d=2.4), [C("AG", 0.4, -16.2, y=1.2, e="smile", orb=1), C("MG", -1.6, -8.6, e="smile", tears=0.4)], ["B14-S3"], crowd="up", mood="warm", sfx=[("applause", 0.0, 3.0)]),
        B("gala", cam("wide"), GALA(ae="laugh"), ["END-good"], mn=4.4, crowd="up", mood="nostalgia"),
    ])
    seg("s4", end=END(4), beats=[   # the stab is never shown: the orb rolls into a puddle, sound only
        B("alley", cam("two", "AG", "M30", side=1, d=2.0), ALLEY(ae="stern", me="stern"), ["B15-05x"], rain=1, mood="tension"),
        B("alley", cam("move", pos=[1.2, 0.18, 2.4], look=[-0.6, 0.1, -1.6], pos2=[0.6, 0.12, 0.6], look2=[-1.2, 0.05, -2.6]), [], [], mn=3.4, rain=1, mood="sorrow",
          ball={"from": [0.6, 0.2, 1.0], "to": [-1.0, 0.18, -2.4], "a": 0, "b": 3.0}, sfx=[("stab", 0.0), ("orbroll", 0.2, 3.0), ("siren", 1.0, 4.0)]),
        B("black", cam("wide"), [], ["END-dark"], mn=4.0, mood="sorrow"),
    ])
    seg("s5", end=END(5), beats=[
        B("alley", cam("two", "AG", "M30", side=1, d=2.0), ALLEY(ae="pained", me="pained"), ["B15-05a"], rain=1, mood="warm"),
        B("alley", cam("wide", pos=[1, 3.6, 12], look=[0, 1.2, -4]), [C("AG", -0.4, 0.2, e="pained", orb=0.5), C("M30", -1.4, 0.0, e="smile", face=1)], ["END-good"], mn=4.4, rain=0.5, mood="nostalgia"),
    ])
    seg("s6", end=END(6), beats=[
        B("stadium", cam("two", "M24", "A24", side=-1, d=2.2), [C("A24", -0.5, -2, e="pained", face=1), C("M24", 0.6, -2.1, e="smile", face=-1)], ["B13-KK"], confetti=1, mood="warm"),
        B("stadium", cam("wide", pos=[0, 5, 10], look=[0, 1.4, -2]), TROPHY(), ["END-good"], mn=4.4, confetti=1, mood="nostalgia"),
    ])
    seg("s7", end=END(7), beats=[
        B("alley", cam("wide", pos=[1, 3.6, 12], look=[0, 1.2, -4]), [C("AG", 0.6, 1.0, to=[0.6, -14], e="stern", orb=0.5), C("M30", -2.6, -0.8, m="sit", e="pained")], [], mn=3.4, rain=1, mood="sorrow"),
        B("alley", cam("single", "M30", side=-1, d=1.6), [C("M30", -2.6, -0.8, m="sit", e="pained")], ["END-dark"], mn=4.4, rain=1, mood="sorrow"),
    ])
    seg("s8", end=END(8), beats=[
        B("parks", cam("single", "A30", side=1, d=1.6), [C("A30", 2.4, 3.8, e="pained")], [], mn=2.6, snow=0.5, mood="sorrow"),
        B("shop", cam("wide", pos=[2.5, 2.4, 9], look=[0, 1.2, -2]), [C("A30", 0.2, 0.6, to=[-6, 4], e="pained")], ["END-dark"], mn=4.6, snow=1, mood="sorrow"),
    ])
    seg("s9", end=END(9), beats=[
        B("parks", cam("single", "A30", side=1, d=1.6), [C("A30", 2.4, 3.8, e="laugh", wave=0.9)], ["B15S-06a"], snow=0.5, mood="warm"),
        B("parks", cam("wide", pos=[3, 2.2, 9], look=[0, 0.8, 0]), [C("A30", 2.4, 3.8, e="laugh"), C("KID1", 0.2, -2.6, e="laugh"), C("KID3", 1.2, -1.4, e="laugh", wave=0.9), C("KID2", -1.4, -3.2, to=[-0.4, -5], run=True, e="laugh")], ["END-good"], mn=4.6, snow=0.4, mood="nostalgia",
          ball={"from": [1.2, 0.11, -1.6], "to": [-0.4, 0.11, -5.0], "a": 0.2, "b": 1.2}, sfx=[("kick", 0.2), ("cheer", 1.2, 2.0)]),
    ])
