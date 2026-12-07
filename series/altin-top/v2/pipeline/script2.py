# ALTIN TOP v2 segment scripts (senaryo_v2.md). Coordinates are set-local metres (epworld.ts SETS + sets2.ts SETS2).
# Naming: <node>_o_<variant> = opening that shows the previous choice; <node> = the node body; m_* = memory clips;
# s* = endings. Nodes (videos the game plays) are assembled from these in graph2.py.
CARDS = {
 "gala": ("Altın Küre Gecesi · Anton 25 yaşında", "Golden Orb Night · Anton, 25"),
 "park": ("15 yıl önce · Mahalle parkı · Anton 10 yaşında", "15 years earlier · The neighbourhood park · Anton, 10"),
 "steps": ("O akşam · Apartmanın önü", "That evening · Outside their building"),
 "b03": ("4 yıl sonra · Atlas Akademisi · Anton ve Michael 14 yaşında", "4 years later · Atlas Academy · Anton and Michael, 14"),
 "b03b": ("O akşam · Stern'in ofisi", "That evening · Stern's office"),
 "next": ("Ertesi gün · Antrenman", "The next day · Training"),
 "b04": ("2 yıl sonra · Turnuvadan bir gün önce · 16 yaş", "2 years later · The day before the tournament · Age 16"),
 "b04b": ("Gece · Akademinin soyunma odası", "Night · The academy locker room"),
 "tour": ("Akademi turnuvası", "The academy tournament"),
 "med": ("Akademinin revir odası", "The academy medical room"),
 "dorm": ("O akşam · Yatakhane", "That evening · The dormitory"),
 "b05": ("1 yıl sonra · Stern'in ofisi · 17 yaş", "1 year later · Stern's office · Age 17"),
 "b06": ("2 yıl sonra · Atlas Stadyumu · Anton ve Michael 19 yaşında · A takımda ilk maçları", "2 years later · Atlas Stadium · Anton and Michael, 19 · Their first first-team match"),
 "paper": ("Ertesi sabah", "The next morning"),
 "b07": ("2 yıl sonra · Bir çatı restoranı · Anton 21 yaşında", "2 years later · A rooftop restaurant · Anton, 21"),
 "morning": ("Ertesi sabah · Atlas antrenman sahası", "The next morning · The Atlas training pitch"),
 "press": ("Imperia basın toplantısı", "Imperia press conference"),
 "locker": ("Aynı anda · Atlas soyunma odası", "At the same moment · The Atlas locker room"),
 "b08": ("2 yıl sonra · Atlas'ın lig maçı · 23 yaş", "2 years later · An Atlas league match · Age 23"),
 "hosp": ("Hastane", "The hospital"),
 "club": ("Atlas Spor Kulübü · Yönetim katı", "Atlas Sports Club · The executive floor"),
 "phonecall": ("Aynı saatte · Imperia'nın kampı", "At the same time · The Imperia training camp"),
 "rehab": ("Sonraki aylar · Rehabilitasyon", "The months that followed · Rehab"),
 "b09": ("1 yıl sonra · Kıta Tacı yarı finali · 24 yaş", "1 year later · Continental Crown semi-final · Age 24"),
 "b10": ("Kıta Tacı finali · Maçtan bir saat önce", "Continental Crown final · One hour before kick-off"),
 "b11": ("Kıta Tacı finali · Dakika 90+3 · Skor 1-1", "Continental Crown final · Minute 90+3 · 1-1"),
 "b12": ("Bir ay sonra · Altın Küre Gecesi · Anton 25 yaşında", "One month later · Golden Orb Night · Anton, 25"),
 "b11k": ("1 yıl sonra · Kıta Tacı finali · Imperia – Atlas · 24 yaş", "1 year later · Continental Crown final · Imperia vs Atlas · Age 24"),
 "a1": ("4 yıl sonra · Mahalle parkı · Michael 14 yaşında, hâlâ mahallede", "4 years later · The neighbourhood park · Michael, 14, still in the neighbourhood"),
 "a1b": ("Aynı akşam · Atlas Akademisi yatakhanesi · Anton 14 yaşında", "The same evening · Atlas Academy dormitory · Anton, 14"),
 "sat": ("Cumartesi · Mahalle parkı", "Saturday · The neighbourhood park"),
 "a2": ("Mahalle · Michael 17 yaşında", "The neighbourhood · Michael, 17"),
 "a2k": ("O akşam · Reyes'lerin mutfağı", "That evening · The Reyes kitchen"),
 "a2b": ("Birkaç gün sonra · Atlas takım otobüsü · Anton 17 yaşında", "A few days later · The Atlas team bus · Anton, 17"),
 "a3": ("2 yıl sonra · Atlas Stadyumu · Anton 19 yaşında, A takımda ilk maçı", "2 years later · Atlas Stadium · Anton, 19, his first first-team match"),
 "tunnel": ("Aynı anda · Soyunma odasının tüneli", "At the same moment · The tunnel by the locker room"),
 "a4": ("2 yıl sonra · Bir lokantanın mutfağı · Michael 21 yaşında", "2 years later · A restaurant kitchen · Michael, 21"),
 "studio": ("Televizyonda · Spor programı", "On TV · A sports show"),
 "a5": ("2 yıl sonra · Michael 23 yaşında", "2 years later · Michael, 23"),
 "a5b": ("Ertesi gün", "The next day"),
 "a5c": ("O gece · Anton Criston Vakfı Yardım Gecesi", "That night · Anton Criston Foundation Charity Night"),
 "m1": ("Ertesi hafta · Michael evden çıkarıldı", "The next week · Michael is evicted"),
 "m2": ("1 ay sonra · Bir barınak", "1 month later · A shelter"),
 "m3": ("6 ay sonra · Köprü altı", "6 months later · Under the bridge"),
 "a6": ("2 yıl sonra · Altın Küre Gecesi · Anton 25 yaşında", "2 years later · Golden Orb Night · Anton, 25"),
 "a6b": ("Törenden sonra · Salonun arka sokağı", "After the ceremony · The alley behind the hall"),
 "s1": ("Ertesi sabah · Mahalle parkı", "The next morning · The neighbourhood park"),
 "s5": ("1 yıl sonra · Mahalle parkı", "1 year later · The neighbourhood park"),
 "s6": ("Ertesi sabah", "The next morning"),
 "s7": ("Bir ay sonra · Altın Küre Gecesi", "One month later · Golden Orb Night"),
 "s7b": ("O gece · Otel odası", "That night · A hotel room"),
 "s7c": ("Aynı saatte · Hastane", "At the same time · The hospital"),
 "s8": ("2 yıl sonra · Altın Küre Gecesi", "2 years later · Golden Orb Night"),
}
NAMES = {
 "ANTON": ("ANTON", "10 yaşında", "Age 10"), "MICHAEL": ("MICHAEL", "Anton'un en yakın arkadaşı", "Anton's best friend"), "TEO": ("TEO", "Karşı takımın kaptanı", "Captain of the other team"),
 "LEON": ("LEON", "Atlas scoutu", "Atlas scout"), "BRUNO": ("BRUNO", "Atlas scoutu", "Atlas scout"),
 "STERN": ("EMIL STERN", "Akademinin baş antrenörü", "Head coach of the academy"), "HALE": ("VICTOR HALE", "Atlas Spor Kulübü başkanı", "President of Atlas Sports Club"),
 "RUI": ("RUI", "Atlas'ın kaptanı", "Atlas captain"), "DUVAL": ("REX DUVAL", "Menajer", "Agent"), "DUVAL2": ("REX DUVAL", "Anton'un menajeri", "Anton's agent"),
 "WEBER": ("PAUL WEBER", "Sportif direktör", "Sporting director"), "DOC": ("DR. ADLER", "Kulüp doktoru", "Club doctor"), "ELENA": ("ELENA", "Anton'un annesi", "Anton's mother"),
 "CARLOS": ("CARLOS REYES", "Michael'ın babası", "Michael's father"), "OSCAR": ("OSCAR", "Stadyum güvenliği", "Stadium security"), "MARA": ("MARA LIND", "Spor programı sunucusu", "Sports show host"),
 "JONAS": ("JONAS", "Kulüp görevlisi", "Club official"), "DANI": ("DANI", "Anton'un oda arkadaşı", "Anton's roommate"),
}
ENDS = {1: ("SON 1/8 · Senin Sayende", "ENDING 1/8 · Because of You"), 2: ("SON 2/8 · Boş Koltuk", "ENDING 2/8 · The Empty Seat"), 3: ("SON 3/8 · Geç Gelen Teşekkür", "ENDING 3/8 · A Late Thank-You"),
        4: ("SON 4/8 · Bedel", "ENDING 4/8 · The Price"), 5: ("SON 5/8 · Geç Kalan Özür", "ENDING 5/8 · A Late Apology"), 6: ("SON 6/8 · Taca Giden Top", "ENDING 6/8 · The Ball Out of Play"),
        7: ("SON 7/8 · Yalnız Zirve", "ENDING 7/8 · Alone at the Top"), 8: ("SON 8/8 · Şemsiye", "ENDING 8/8 · The Umbrella")}


def define(seg, B, C, cam, I):
    # ------------------------------------------------------------------ shared casts / beats
    GALA = lambda ae="pained", orb=1, tears=0.5: [C("AG", 0.4, -16.2, y=1.2, e=ae, orb=orb, tears=tears), C("SUN", 2.3, -16.4, y=1.2, e="smile", face=-1)]
    BENCH = [C("LEON", 9.2, 3.9, m="sit", e="smile", face=-1), C("BRUNO", 9.2, 5.0, m="sit", e="stern", face=-1)]
    def trio(ae="nervous", me="pained", le="smile", be="neutral"):
        return [C("A10", -0.6, -6.2, e=ae), C("M10", 1.3, -6.0, e=me, face=-1), C("LEON", 0.6, -4.4, e=le, face=-1), C("BRUNO", -1.9, -4.6, e=be, face=1)]
    ATTACK = lambda: [C("A10", 0.2, 2.0, to=[-0.6, -6.6], run=True, e="stern"), C("TEO", -0.6, -2.0, to=[0.4, -4.2], run=True, e="stern"), C("M10", 3.6, 1.0, to=[2.4, -6.4], run=True, e="nervous"),
                      C("KEEP", 0, -9.3, e="nervous"), C("KID3", -1.2, -5.0, e="stern")]
    SLOW = lambda: [C("A10", -0.6, -6.6, e="nervous"), C("M10", 2.4, -6.4, e="pained", wave=0.9, face=-1), C("KEEP", 0, -9.3, e="nervous"), C("KID3", -1.2, -7.6, e="stern"), C("TEO", 0.6, -4.0, e="shock")]
    STADW = dict(light="stadium")
    FK = lambda ae="stern", me="neutral", ak="A19", mk="M24": [C(ak, -1.0, -14.5, e=ae), C(mk, 0.6, -14.2, e=me, face=-1), C("RUI", 2.2, -14.8, e="neutral", face=-1),
                                           C("OPP", -1.2, -24.0, e="stern"), C("OPP", -0.4, -24.1, e="stern"), C("OPP", 0.4, -24.0, e="stern"), C("OPPK", 0.2, -33.4, e="nervous")]

    # ================================================================== B01 · Altın Küre -> park -> the last attack
    seg("b01", q=True, beats=[
        B("gala", cam("wide", pos=[0.6, 10.4, 2.0], look=[0, 9.6, -4.6], pos2=[2.6, 5.6, 3.2], look2=[0.2, 1.2, -9.0]), [C("AG", -1.6, -8.6, m="sit", e="nervous")], [], mn=3.2, card="gala", mood="nostalgia", sfx=[("murmur", 0.0)]),
        B("gala", cam("wide", pos=[2.5, 4.5, -6], look=[0, 1.8, -16]), GALA(ae="neutral", orb=0, tears=0)[1:], ["b01_sun"], mood="tension", gap=0.2, hold=0.2),
        B("gala", cam("wide", pos=[3.4, 6.4, 3.5], look=[-1.2, 1.0, -9]), [C("AG", -1.6, -8.6, to=[0, -12.6], e="laugh")], [], mn=3.6, crowd="up", mood="triumph", flash=0.5, sfx=[("applause", 0.0, 7.0)]),
        B("stage", cam("single", "AG", side=1, d=1.5, push=0.12), GALA(ae="pained", orb=0.5, tears=0.7), [], mn=2.4, crowd="up", mood="nostalgia"),
        B("stage", cam("single", "AG", side=1, d=0.9), GALA(ae="pained", orb=0.5, tears=1), [], mn=1.8, eye=1, mood="nostalgia"),
        B("black", cam("wide"), [], ["b01_n1"], mn=3.0, mood="nostalgia", sfx=[("kidsfar", 0.0, 7.0)]),
        B("park", cam("wide", pos=[-6, 22, 22], look=[-3, 0, -2], pos2=[-3, 9, 10], look2=[0, 0, -3]), [C("A10", -0.4, -1.0, e="smile"), C("M10", 2.2, 0.2, e="smile", face=-1), C("TEO", -1.6, -3.0, e="stern"), C("KEEP", 0, -9.3), C("KID3", 1.4, -3.4)] + BENCH,
          [], mn=4.0, card="park", mood="warm"),
        B("park", cam("single", "A10", side=1, d=1.9), [C("A10", -0.4, -1.0, e="smile"), C("M10", 2.2, 0.2, e="smile", face=-1)], ["b01_n2"], names=["ANTON"], mood="warm",
          ball={"from": [-0.25, 0.4, -0.8], "to": [-0.25, 0.4, -0.8], "a": 0, "b": 1}, sfx=[("kick", 0.6, -24), ("kick", 1.3, -24), ("kick", 2.0, -24)]),
        B("park", cam("single", "M10", side=-1, d=1.9), [C("M10", 2.2, 0.2, e="laugh", wave=0.9, face=-1), C("A10", -0.4, -1.0)], ["b01_n3"], names=["MICHAEL"], mood="warm"),
        B("park", cam("single", "TEO", side=1, d=1.9), [C("TEO", -1.6, -3.0, e="stern"), C("KID3", -0.4, -4.2, e="stern")], ["b01_n4"], names=["TEO"], mood="warm"),
        B("park", cam("wide", pos=[7.0, 1.6, -0.2], look=[8.2, 1.0, -1.4]), [], [], mn=2.0, mood="warm"),
        B("park", cam("two", "LEON", "BRUNO", side=-1, d=3.0), BENCH, [], mn=2.0, mood="tension"),
        B("park", cam("two", "KEEP", "KID3", side=1, d=2.0), [C("KEEP", 0, -9.3, e="nervous"), C("KID3", 0.9, -8.6, e="shock", face=-1)], ["b01_k1"], mood="tension"),
        B("park", cam("two", "A10", "M10", side=1, d=2.4), [C("A10", -0.6, -2.2, e="nervous", face=1), C("M10", 0.6, -2.0, e="nervous", face=-1)], ["b01_m1"], mood="tension"),
        B("park", cam("track", "A10", side=1, d=3.4), ATTACK(), ["b01_t1"], mn=4.2, mood="tension", lead=1.2,
          ball={"from": [0.3, 0.11, 1.6], "to": [-0.5, 0.11, -6.4], "a": 0, "b": 3.6}, sfx=[("kick", 0.5, -22), ("kick", 1.5, -22), ("kick", 2.5, -22), ("chant", 0.0, 4.0)]),
        B("park", cam("single", "M10", side=-1, d=1.7), SLOW(), ["b01_m2"], mood="tension"),
        B("park", cam("wide", pos=[11.0, 1.6, 0.5], look=[9.2, 1.1, 4.4]), BENCH, [], mn=1.6, mood="decision", sfx=[("slowmo", 0.0)]),
        B("park", cam("single", "M10", side=-1, d=2.4), SLOW(), [], mn=1.4, mood="decision"),
        B("park", cam("single", "A10", side=1, d=1.6, push=0.15), SLOW(), ["b01_q"], mood="decision", hold=0.5),
    ])

    # ================================================================== B02-Ş (the shot) and B02-P (the pass)
    PK2 = lambda ae, me, le="smile", be="neutral": [C("A10", -0.6, -6.2, e=ae), C("M10", 1.3, -6.0, e=me, face=-1), C("LEON", 0.6, -4.4, e=le, face=-1), C("BRUNO", -1.9, -4.6, e=be, face=1)]
    seg("b02s", q=True, beats=[
        B("park", cam("single", "A10", side=1, d=1.7), SLOW(), ["b02s_a"], mood="tension", hold=0.2),
        B("park", cam("wide", pos=[-4, 3.4, -1], look=[0, 0.8, -9]), [C("A10", -0.7, -6.4, e="stern"), C("KEEP", 0, -9.3, to=[1.0, -9.4], e="shock"), C("M10", 2.4, -6.4, e="shock", face=-1)], [], mn=2.6, mood="triumph",
          ball={"from": [-0.7, 0.11, -6.75], "to": [1.1, 1.15, -10.3], "a": 0.5, "b": 1.2, "arc": 0.5}, sfx=[("kick", 0.5), ("net", 1.2), ("cheer", 1.3, 3.5)]),
        B("park", cam("group", "A10", "KID3", "TEO", d=3.6, side=1), [C("A10", -0.4, -7.6, e="laugh", wave=0.9), C("KID3", 0.8, -8.4, e="laugh", wave=0.8), C("KEEP", -1.6, -8.6, e="pained"), C("TEO", -0.2, -6.6, e="shock")], [], mn=2.8, mood="triumph", flash=0.5),
        B("park", cam("single", "M10", side=-1, d=1.9), [C("M10", 2.4, -6.4, e="pained", m="kneel" if False else None, face=-1)], [], mn=2.4, mood="sorrow"),
        B("park", cam("wide", pos=[-2.0, 1.7, -10.5], look=[4.0, 1.0, -1.5]), [C("LEON", 9.2, 3.9, to=[0.6, -4.4], e="smile"), C("BRUNO", 9.2, 5.0, to=[-1.9, -4.6], e="neutral"), C("A10", -0.6, -6.2, e="laugh"), C("M10", 1.3, -6.0, e="pained", face=-1)], [], mn=3.0, mood="warm"),
        B("park", cam("two", "LEON", "A10", side=-1, d=2.8), PK2("shock", "pained"), ["b02s_l1"], names=["LEON", "BRUNO"], mood="warm"),
        B("park", cam("single", "M10", side=-1, d=1.7), PK2("nervous", "stern"), ["b02s_m1"], mood="tension"),
        B("park", cam("ots", "M10", "BRUNO", side=1), PK2("nervous", "pained", be="neutral"), ["b02s_b1"], mood="tension"),
        B("park", cam("single", "M10", side=-1, d=1.5), PK2("nervous", "pained"), ["b02s_m2"], mood="sorrow"),
        B("park", cam("single", "A10", side=1, d=1.5, push=0.12), PK2("nervous", "pained"), [], mn=1.2, mood="decision"),
    ])
    seg("b02p", q=True, beats=[
        B("park", cam("single", "A10", side=1, d=1.7), SLOW(), ["b02p_a"], mood="warm", hold=0.1),
        B("park", cam("wide", pos=[-4, 3.4, -1], look=[1, 0.8, -9]), [C("A10", -0.7, -6.4, e="smile"), C("M10", 2.4, -6.6, e="stern", face=-1), C("KEEP", -0.3, -9.2, to=[-1.0, -9.3], e="shock")], [], mn=3.0, mood="triumph",
          ball={"from": [-0.7, 0.11, -6.75], "to": [2.2, 0.11, -6.9], "a": 0.3, "b": 0.8}, sfx=[("kick", 0.3), ("kick", 1.2), ("net", 1.8), ("cheer", 1.9, 3.5)]),
        B("park", cam("two", "M10", "A10", side=-1, d=2.2), [C("M10", 0.4, -7.6, e="laugh", wave=0.9), C("A10", -0.5, -7.4, e="laugh", wave=0.9)], ["b02p_m0"], mood="triumph", flash=0.5),
        B("park", cam("wide", pos=[-2.0, 1.7, -10.5], look=[4.0, 1.0, -1.5]), [C("LEON", 9.2, 3.9, to=[0.6, -4.4], e="smile"), C("BRUNO", 9.2, 5.0, to=[-1.9, -4.6], e="smile"), C("A10", -0.6, -6.2, e="laugh"), C("M10", 1.3, -6.0, e="laugh", face=-1)], [], mn=3.0, mood="warm"),
        B("park", cam("two", "LEON", "M10", side=1, d=2.8), PK2("smile", "shock"), ["b02p_l1"], names=["LEON", "BRUNO"], mood="warm"),
        B("park", cam("single", "M10", side=-1, d=1.7), PK2("shock", "smile"), ["b02p_m1"], mood="warm"),
        B("park", cam("two", "BRUNO", "A10", side=-1, d=2.6), PK2("laugh", "smile", be="smile"), ["b02p_b1"], mood="warm"),
        B("street", cam("wide", pos=[1.2, 1.4, 4.2], look=[0, 0.7, -1.4]), [C("A10", -0.4, -1.3, m="sit", y=0.34, e="smile"), C("M10", 0.4, -1.3, m="sit", y=0.34, e="smile")], [], mn=3.4, card="steps", light="golden", mood="nostalgia"),
        B("street", cam("two", "M10", "A10", side=1, d=1.9), [C("A10", -0.4, -1.3, m="sit", y=0.34, e="smile", face=1), C("M10", 0.4, -1.3, m="sit", y=0.34, face=-1)], ["b02p_m2"], light="golden", mood="nostalgia"),
        B("street", cam("single", "A10", side=1, d=1.4, push=0.1), [C("A10", -0.4, -1.3, m="sit", y=0.34, e="nervous", face=1), C("M10", 0.4, -1.3, m="sit", y=0.34, face=-1)], [], mn=1.2, light="golden", mood="decision"),
    ])

    # ================================================================== B03 openings + body (academy, 14)
    seg("b03_o_gelsin", beats=[
        B("park", cam("two", "A10", "LEON", side=1, d=2.6), PK2("stern", "pained"), ["o03g_a"], mood="tension"),
        B("park", cam("two", "LEON", "BRUNO", side=-1, d=2.6), PK2("stern", "shock", le="shock", be="neutral"), [], mn=1.8, mood="tension"),
        B("park", cam("single", "BRUNO", side=-1, d=1.8), PK2("stern", "shock", be="smile"), ["o03g_b"], mood="warm"),
        B("park", cam("two", "M10", "A10", side=-1, d=2.0), [C("A10", -0.2, -6.2, e="laugh", face=1), C("M10", 0.6, -6.0, e="laugh", face=-1, wave=0.7)], ["o03g_m"], mood="warm", hold=1.0),
    ])
    seg("b03_o_soz", beats=[
        B("street", cam("two", "A10", "M10", side=1, d=1.9), [C("A10", -0.4, -1.3, m="sit", y=0.34, e="smile", face=1), C("M10", 0.4, -1.3, m="sit", y=0.34, face=-1)], ["o03s_a"], light="golden", mood="warm"),
        B("street", cam("two", "M10", "A10", side=-1, d=1.9), [C("A10", -0.4, -1.3, m="sit", y=0.34, e="smile", face=1, wave=0.4), C("M10", 0.4, -1.3, m="sit", y=0.34, e="laugh", face=-1, wave=0.4)], ["o03s_m"], light="golden", mood="warm", hold=1.4),
    ])
    seg("b03_o_sozyok", beats=[
        B("street", cam("two", "A10", "M10", side=1, d=1.9), [C("A10", -0.4, -1.3, m="sit", y=0.34, face=1), C("M10", 0.4, -1.3, m="sit", y=0.34, face=-1)], ["o03n_a"], light="golden", mood="sorrow"),
        B("street", cam("single", "M10", side=-1, d=1.6), [C("A10", -0.4, -1.3, m="sit", y=0.34, face=1), C("M10", 0.4, -1.3, m="sit", y=0.34, face=-1)], ["o03n_m"], light="golden", mood="sorrow", lead=1.0, hold=1.2),
    ])
    SQUAD = [C("STERN", 0, 26, e="stern"), C("A15", -1.2, 29.0, face=1), C("M15", 0.2, 29.2, face=-1), C("KIDT", 1.4, 29.0), C("KIDT2", -2.4, 29.4), C("ATL", 2.6, 29.6)]
    OFFC = lambda ae="neutral", se="stern", ak="A15": [C(ak, 0.3, 0.3, e=ae), C("STERN", -0.3, -2.4, e=se)]
    seg("b03", q=True, beats=[
        B("academy", cam("move", pos=[0, 3.2, 46], look=[0, 4.5, 36], pos2=[0, 2.4, 33], look2=[0, 1.6, 27]), SQUAD, [], mn=5.0, rain=1, card="b03", mood="nostalgia"),
        B("academy", cam("low", "STERN", side=1, d=2.8), SQUAD, ["b03_s1"], names=["STERN"], rain=1, mood="tension"),
        B("academy", cam("two", "A15", "M15", side=1, d=2.2), SQUAD, [], mn=2.2, rain=1, mood="tension"),
        B("academy", cam("track", "M15", side=1, d=3.0), [C("M15", 1.6, 10, to=[1.2, -8], run=True, e="stern"), C("A15", -2.0, 8, to=[-1.4, -6], run=True, e="stern"), C("KIDT", 0.4, -4, to=[0.6, -9], run=True, e="stern")], [], mn=4.0, rain=1, mood="tension",
          ball={"from": [1.4, 0.11, 9.6], "to": [-1.2, 0.11, 2], "a": 0.4, "b": 1.6}, sfx=[("kick", 0.4), ("kick", 1.6), ("kick", 2.4)]),
        B("academy", cam("wide", pos=[-6, 3.0, -16], look=[0, 1.2, -30]), [C("M15", 1.0, -20, to=[0.6, -24], run=True, e="stern"), C("KEEP", 0.2, -29.4, to=[-1.6, -29.4], e="shock")], [], mn=2.6, rain=1, mood="triumph",
          ball={"from": [0.8, 0.11, -21], "to": [1.6, 1.2, -30.4], "a": 0.6, "b": 1.3, "arc": 0.3}, sfx=[("kick", 0.6), ("net", 1.3)]),
        B("academy", cam("two", "M15", "A15", side=1, d=2.2), [C("M15", 0.6, -24, e="laugh", wave=0.9), C("A15", -0.6, -23.6, e="laugh", wave=0.8)], ["b03_m1"], rain=1, mood="triumph"),
        B("academy", cam("single", "STERN", side=-1, d=2.2), [C("STERN", -14, -12, e="stern")], [], mn=2.0, rain=1, mood="tension"),
        B("office", cam("wide"), OFFC(), [], mn=3.0, card="b03b", mood="tension"),
        B("office", cam("single", "STERN", side=-1, d=1.9), OFFC(), ["b03_s2"], mood="tension"),
        B("office", cam("single", "A15", side=1, d=1.5, push=0.12), OFFC(ae="nervous"), [], mn=1.2, mood="decision"),
    ])

    # ================================================================== B04 openings + body (16)
    TRAIN2 = [C("M15", 1.6, 10, to=[1.0, -20], run=True, e="laugh"), C("A15", -1.6, 8, to=[-1.2, -18], run=True, e="laugh")]
    seg("b04_o_itiraz", beats=[
        B("office", cam("single", "A15", side=1, d=1.6), OFFC(ae="nervous"), ["o04i_a"], mood="tension"),
        B("office", cam("single", "STERN", side=-1, d=1.9), OFFC(), ["o04i_s"], mood="tension", lead=1.2),
        B("academy", cam("track", "A15", side=1, d=3.2), TRAIN2, [], mn=4.0, card="next", rain=1, mood="triumph",
          ball={"from": [1.4, 0.11, 9.6], "to": [1.0, 0.11, -19], "a": 0, "b": 3.6}, sfx=[("kick", 0.4), ("kick", 1.4), ("kick", 2.4), ("net", 3.6)]),
    ])
    seg("b04_o_sizbilir", beats=[
        B("office", cam("single", "A15", side=1, d=1.6), OFFC(ae="pained"), ["o04b_a"], mood="sorrow"),
        B("academy", cam("wide", pos=[-26, 2.2, 6], look=[-22, 1.0, 0]), [C("M15", -21.5, 0.5, m="sit", e="pained", face=1), C("KIDT", -6, -2, to=[-2, -8], run=True)], [], mn=3.4, card="next", rain=1, mood="sorrow"),
        B("academy", cam("two", "M15", "A15", side=1, d=2.2), [C("M15", -21.5, 0.5, m="sit", e="pained", face=1), C("A15", -20.6, 0.2, e="nervous", face=-1)], ["o04b_m", "o04b_a2"], rain=1, mood="sorrow"),
        B("academy", cam("single", "M15", side=-1, d=1.7), [C("M15", -21.5, 0.5, m="sit", e="pained", face=1), C("A15", -20.6, 0.2, e="nervous", face=-1)], [], mn=2.6, rain=1, mood="sorrow"),
    ])
    LOCK = lambda ae="shock", me="pained": [C("A15", 2.4, -0.8, e=ae, face=-1), C("M15", -0.6, -2.8, m="sit", e=me)]
    seg("b04", q=True, beats=[
        B("academy", cam("wide", pos=[0, 14, 40], look=[0, 0, 0], pos2=[0, 10, 30]), [C("STERN", -14, -12, e="stern"), C("KIDT", -2, 4), C("KIDT2", 3, -6)], ["b04_n1"], mn=5.0, card="b04", mood="tension"),
        B("locker", cam("wide", pos=[3.6, 1.8, 3.4], look=[-0.6, 0.8, -2.8]), LOCK(ae="neutral", me="pained"), [], mn=3.0, card="b04b", light="dorm", mood="tension", sfx=[("door", 0.4)]),
        B("locker", cam("single", "M15", side=-1, d=1.7), LOCK(), ["b04_m1"], light="dorm", mood="tension"),
        B("locker", cam("wide", pos=[-1.2, 0.9, -1.2], look=[-0.5, 0.15, -2.8]), LOCK(), [], mn=2.2, light="dorm", mood="tension"),
        B("locker", cam("two", "M15", "A15", side=-1, d=2.6), [C("A15", 0.6, -2.2, e="nervous", face=-1), C("M15", -0.6, -2.8, m="sit", e="pained")], ["b04_m2"], light="dorm", mood="sorrow"),
        B("locker", cam("single", "A15", side=1, d=1.4, push=0.12), [C("A15", 0.6, -2.2, e="nervous", face=-1), C("M15", -0.6, -2.8, m="sit", e="pained")], [], mn=1.2, light="dorm", mood="decision"),
    ])

    # ================================================================== B05 openings + body (17)
    seg("b05_o_sus", beats=[
        B("locker", cam("single", "A15", side=1, d=1.5), [C("A15", 0.6, -2.2, e="nervous", face=-1), C("M15", -0.6, -2.8, m="sit", e="pained")], ["o05s_a"], light="dorm", mood="tension"),
        B("academy", cam("track", "M15", side=1, d=3.0), [C("M15", 1.0, 10, to=[0.6, -18], run=True, e="stern"), C("KIDT", -1.0, 0, to=[0.2, -16], run=True)], [], mn=3.6, card="tour", light="rainday", mood="tension",
          ball={"from": [1.2, 0.11, 9.6], "to": [0.8, 0.11, -18], "a": 0, "b": 3.4}, sfx=[("kick", 0.4), ("kick", 1.6), ("kick", 2.8), ("chant", 0.0, 3.6)]),
        B("academy", cam("wide", pos=[-6, 3.0, -16], look=[0, 1.2, -30]), [C("M15", 0.8, -21, e="stern"), C("KEEP", 0.2, -29.4, to=[-1.6, -29.4], e="shock")], [], mn=2.4, mood="triumph",
          ball={"from": [0.8, 0.11, -21], "to": [1.6, 1.2, -30.4], "a": 0.5, "b": 1.2, "arc": 0.3}, sfx=[("kick", 0.5), ("net", 1.2), ("roar", 1.2, 2.5)]),
        B("academy", cam("two", "M15", "A15", side=-1, d=2.2), [C("M15", 0.6, -24, e="pained"), C("A15", -0.6, -23.6, e="nervous")], ["o05s_m"], mood="warm", hold=1.2),
    ])
    seg("b05_o_soyle", beats=[
        B("office", cam("ots", "A15", "STERN", side=1), OFFC(ae="nervous", se="neutral"), ["o05t_a"], mood="tension", sfx=[("door", 0.2)]),
        B("hospital", cam("wide", pos=[0.6, 1.9, 3.5], look=[1.0, 1.0, -2.6]), [C("M15", 1.4, -2.4, m="sit", y=0.4, e="stern"), C("DOC", 0.2, -2.0, e="neutral", face=1), C("A15", -1.2, -0.6, e="nervous")], [], mn=2.4, card="med", mood="tension"),
        B("hospital", cam("single", "M15", side=-1, d=1.6), [C("M15", 1.4, -2.4, m="sit", y=0.4), C("A15", -1.2, -0.6, e="nervous")], ["o05t_m1"], mood="tension"),
        B("hospital", cam("single", "DOC", side=1, d=1.7), [C("DOC", 0.2, -2.0, face=1), C("M15", 1.4, -2.4, m="sit", y=0.4, e="shock")], ["o05t_d"], names=["DOC"], mood="sorrow"),
        B("dorm", cam("two", "M15", "A15", side=-1, d=2.0), [C("A15", -2.6, -2.4, m="sit", y=0.6, face=1), C("M15", -1.4, -2.0, m="sit", y=0.45, face=-1)], ["o05t_m2"], card="dorm", mood="warm"),
        B("dorm", cam("single", "STERN", side=-1, d=2.2), [C("STERN", 1.8, 1.8, e="neutral", face=-1), C("A15", -2.6, -2.4, m="sit", y=0.6), C("M15", -1.4, -2.0, m="sit", y=0.45)], ["o05t_s"], mood="warm", hold=1.2),
    ])
    seg("b05", beats=[
        B("office", cam("wide"), OFFC(ak="A15"), [], mn=3.2, card="b05", mood="tension"),
        B("office", cam("single", "STERN", side=-1, d=1.9), OFFC(), ["b05_s1"], mood="tension"),
        B("corridor", cam("single", "M15", side=-1, d=1.9), [C("M15", 1.2, -1.5, m="sit", y=0.0, e="nervous")], [], mn=2.6, mood="tension"),
        B("office", cam("move", pos=[0.4, 1.4, -0.4], look=[-0.05, 0.8, -1.3], pos2=[0.25, 1.15, -0.8]), OFFC(), [], mn=2.0, mood="tension", dof=12),
    ])
    seg("b05_q", q=True, beats=[
        B("office", cam("single", "STERN", side=-1, d=1.8, push=0.1), OFFC(), ["b05_s2"], mood="decision"),
        B("office", cam("single", "A15", side=1, d=1.4, push=0.12), OFFC(ae="nervous"), [], mn=1.0, mood="decision"),
    ])
    seg("b05_soz", beats=[   # the SÖZ flashback inside B05
        B("street", cam("two", "M10", "A10", side=-1, d=1.9), [C("A10", -0.4, -1.3, m="sit", y=0.34, face=1), C("M10", 0.4, -1.3, m="sit", y=0.34, e="smile", face=-1)], ["b05_fm"], mem=True, light="memory", mood="nostalgia", hold=0.2),
        B("street", cam("two", "A10", "M10", side=1, d=1.9), [C("A10", -0.4, -1.3, m="sit", y=0.34, e="smile", face=1), C("M10", 0.4, -1.3, m="sit", y=0.34, face=-1)], ["o03s_a"], mem=True, light="memory", mood="nostalgia", hold=0.4),
    ])

    # ================================================================== B06 opening + body (19)
    seg("b06_o", beats=[
        B("office", cam("single", "A15", side=1, d=1.6), OFFC(ae="stern"), ["o06_a"], mood="tension"),
        B("office", cam("single", "STERN", side=-1, d=1.9), OFFC(ae="stern", se="stern"), ["o06_s1"], mood="tension", sfx=[("slam", 0.3)]),
        B("office", cam("two", "BASKAN", "STERN", side=-1, d=3.0), [*OFFC(se="shock"), C("BASKAN", -3.6, 1.0, to=[-1.6, -0.6], e="neutral", face=1)], ["o06_s2"], names=["HALE"], mood="tension", lead=1.2, sfx=[("door", 0.1)]),
        B("office", cam("single", "BASKAN", side=1, d=1.9), [*OFFC(se="shock"), C("BASKAN", -1.6, -0.6, e="smile", face=1)], ["o06_h"], mood="triumph"),
        B("office", cam("single", "STERN", side=-1, d=1.9), [*OFFC(se="stern"), C("BASKAN", -1.6, -0.6, e="smile", face=1)], ["o06_s3"], mood="warm"),
        B("office", cam("group", "A15", "M15", d=2.6), [C("A15", -0.3, -0.9, e="laugh"), C("M15", 0.6, -0.9, e="laugh", face=-1), C("STERN", -0.3, -2.4, e="neutral"), C("BASKAN", -1.6, -0.6, e="smile")], [], mn=3.0, mood="triumph", sfx=[("pen", 0.6), ("pen", 1.8)]),
    ])
    seg("b06", q=True, beats=[
        B("stadium", cam("wide", pos=[0, 30, 56], look=[0, 0, -4], pos2=[0, 14, 6], look2=[0, 0, -18]), FK(), [], mn=4.6, card="b06", mood="tension", sfx=[("chant", 0.2, 5.0)]),
        B("stadium", cam("single", "RUI", side=-1, d=1.9), FK(), ["b06_n1"], names=["RUI"], mood="tension"),
        B("stadium", cam("wide", pos=[-8, 6, -4], look=[0, 0.8, -18]), FK(), ["b06_n2"], mood="tension", sfx=[("whistle", 0.3, 1)], ball={"from": [-0.6, 0.11, -15.4], "to": [-0.6, 0.11, -15.4], "a": 0, "b": 1}),
        B("stadium", cam("two", "RUI", "A19", side=1, d=2.4), FK(), ["b06_r1"], mood="tension", ball={"from": [-0.6, 0.11, -15.4], "to": [-0.6, 0.11, -15.4], "a": 0, "b": 1}),
        B("stadium", cam("single", "M24", side=-1, d=1.7), FK(me="smile"), [], mn=1.4, mood="decision"),
        B("stadium", cam("single", "A19", side=1, d=1.5, push=0.12), FK(), [], mn=1.2, mood="decision", ball={"from": [-0.6, 0.11, -15.4], "to": [-0.6, 0.11, -15.4], "a": 0, "b": 1}),
    ])

    # ================================================================== B07 openings + body (21)
    NEWS = lambda head, duo: I("news", 0.0, None, mast=("SPOR GÜNDEMİ", "SPORTS DAILY"), date=("Pazartesi", "Monday"), head=head, photo="duo" if duo else "solo")
    seg("b07_o_kendim", beats=[
        B("stadium", cam("single", "A19", side=1, d=1.6), FK(), ["o07k_a"], mood="tension", ball={"from": [-0.6, 0.11, -15.4], "to": [-0.6, 0.11, -15.4], "a": 0, "b": 1}),
        B("stadium", cam("wide", pos=[-6, 3.5, -12], look=[0, 1.6, -32]), FK(), [], mn=3.2, mood="triumph",
          ball={"from": [-0.6, 0.11, -15.4], "to": [2.6, 2.2, -34.3], "a": 0.5, "b": 1.6, "arc": 1.2}, sfx=[("kick", 0.5), ("net", 1.6), ("roar", 1.6, 4.0)]),
        B("stadium", cam("group", "A19", "RUI", d=3.4), [C("A19", -1.0, -28, e="laugh", wave=0.9), C("RUI", 0.6, -27.4, e="laugh", face=-1), C("ATL", -2.2, -27.0, e="laugh")], [], mn=2.6, confetti=0.3, mood="triumph", sfx=[("whistle", 0.6, 3)]),
        B("black", cam("wide"), [], [], mn=4.2, card="paper", ins=[NEWS(("YENİ YILDIZ: ANTON", "NEW STAR: ANTON"), False)], mood="warm", sfx=[("paper", 0.2)]),
        B("locker", cam("single", "M24", side=-1, d=1.8), [C("M24", -2.4, -2.8, m="sit", e="pained")], [], mn=3.0, mood="sorrow", sfx=[("paper", 0.6)]),
    ])
    seg("b07_o_verkac", beats=[
        B("stadium", cam("single", "A19", side=1, d=1.6), FK(me="smile"), ["o07v_a"], mood="tension", ball={"from": [-0.6, 0.11, -15.4], "to": [-0.6, 0.11, -15.4], "a": 0, "b": 1}),
        B("stadium", cam("wide", pos=[-6, 3.5, -12], look=[0, 1.6, -32]), [C("A19", -1.0, -14.5, e="stern"), C("M24", 0.6, -14.2, to=[1.4, -26], run=True, e="stern"), C("OPP", -1.2, -24.0), C("OPP", -0.4, -24.1), C("OPPK", 0.2, -33.4, to=[-1.4, -33.4], e="shock")], [], mn=3.4, mood="triumph",
          ball={"from": [-0.6, 0.11, -15.4], "to": [1.6, 0.11, -25.4], "a": 0.4, "b": 1.6}, sfx=[("kick", 0.4), ("kick", 1.8), ("net", 2.6), ("roar", 2.6, 4.0)]),
        B("stadium", cam("two", "M24", "A19", side=1, d=2.4), [C("M24", 0.6, -28.2, e="laugh", wave=0.9, face=-1), C("A19", -0.6, -28, e="laugh", wave=0.9)], [], mn=2.8, confetti=0.3, mood="triumph", sfx=[("whistle", 0.6, 3)]),
        B("black", cam("wide"), [], [], mn=4.2, card="paper", ins=[NEWS(("PARKTAN GELEN İKİLİ", "THE DUO FROM THE PARK"), True)], mood="warm", sfx=[("paper", 0.2)]),
    ])
    REST = lambda de="smile", ae="neutral": [C("DUVAL", -0.8, -1.3, m="sit", y=0.05, e=de, face=1), C("AS", 0.8, -1.3, m="sit", y=0.05, e=ae, face=-1)]
    seg("b07", q=True, beats=[
        B("restaurant", cam("wide"), REST(), [], mn=3.2, card="b07", mood="tension", sfx=[("glass", 1.0)]),
        B("restaurant", cam("single", "DUVAL", side=1, d=1.6), REST(), ["b07_d1"], names=["DUVAL"], mood="tension"),
        B("restaurant", cam("single", "AS", side=-1, d=1.5), REST(ae="nervous"), ["b07_a1"], mood="tension"),
        B("restaurant", cam("single", "DUVAL", side=1, d=1.6), REST(de="neutral"), ["b07_d2"], mood="tension"),
        B("restaurant", cam("single", "AS", side=-1, d=1.4), REST(ae="pained"), [], mn=4.4, mood="sorrow", sfx=[("buzz", 0.3)],
          ins=[I("phone", 0.5, -0.2, mode="msg", who="Michael", msgs=[{"text": ("Yarın sabah verkaç çalışalım mı?", "One-two practice tomorrow morning?")}])]),
        B("restaurant", cam("two", "DUVAL", "AS", side=1, d=2.2), REST(de="smile", ae="nervous"), ["b07_d3"], mood="decision", sfx=[("paper", 0.2)]),
        B("restaurant", cam("single", "AS", side=-1, d=1.3, push=0.12), REST(ae="nervous"), [], mn=1.0, mood="decision"),
    ])

    # ================================================================== B08 openings + body (23)
    seg("b08_o_kal", beats=[
        B("restaurant", cam("single", "AS", side=-1, d=1.5), REST(ae="stern"), ["o08k_a"], mood="warm"),
        B("restaurant", cam("single", "DUVAL", side=1, d=1.7), [C("DUVAL", -0.8, -1.6, e="stern", face=1), C("AS", 0.8, -1.3, m="sit", y=0.05, face=-1)], ["o08k_d"], mood="tension"),
        B("academy", cam("wide", pos=[-8, 2.6, 10], look=[0, 1.0, 0]), [C("A19", -1.2, 2.0, to=[-0.6, -6], run=True, e="laugh"), C("M24", 2.0, 1.0, to=[1.6, -8], run=True, e="laugh", face=-1)], [], mn=4.0, card="morning", light="golden", mood="warm",
          ball={"from": [-1.0, 0.11, 1.6], "to": [1.4, 0.11, -7.6], "a": 0.2, "b": 3.4}, sfx=[("kick", 0.4), ("kick", 1.4), ("kick", 2.4), ("kick", 3.3)]),
        B("academy", cam("two", "M24", "A19", side=1, d=2.2), [C("M24", 1.6, -8, e="laugh", face=-1), C("A19", 0.6, -7.6, e="smile")], ["o08k_m"], light="golden", mood="warm", hold=1.0),
    ])
    seg("b08_o_imp", beats=[
        B("restaurant", cam("two", "DUVAL", "AS", side=1, d=2.2), REST(de="laugh", ae="neutral"), [], mn=2.8, mood="tension", sfx=[("pen", 0.8), ("glass", 2.0)]),
        B("press", cam("wide"), [C("AI", 0, -2.6, e="smile", wave=0.9), C("DUVAL", -1.4, -2.7, e="smile")], [], mn=3.6, card="press", mood="triumph", ins=[I("flashes", 0.0, None)], sfx=[("camera", 0.2, 3.4)]),
        B("press", cam("single", "AI", side=1, d=2.0), [C("AI", 0, -2.6, e="smile", wave=0.9)], ["o08i_tv"], mood="tension", tvvoice=True, ins=[I("tv", 0.0, None, live=("CANLI", "LIVE"), lower=("ANTON CRISTON IMPERIA'DA", "ANTON CRISTON JOINS IMPERIA"))]),
        B("locker", cam("single", "M24", side=-1, d=1.7), [C("M24", -2.4, -2.8, m="sit", e="pained")], [], mn=3.4, card="locker", mood="sorrow"),
    ])
    MATCH = [C("M24", 0.4, -6, to=[0.2, -10], run=True, e="stern"), C("OPP", 1.6, -10.6, to=[0.4, -10.2], run=True, e="stern"), C("ATL", -3, -4)]
    seg("b08", beats=[
        B("stadium", cam("wide", pos=[0, 26, 52], look=[0, 0, -4], pos2=[0, 16, 18], look2=[0, 0, -8]), MATCH, [], mn=4.0, card="b08", mood="tension", sfx=[("chant", 0.0, 4.0)]),
        B("stadium", cam("track", "M24", side=1, d=3.0), MATCH, [], mn=2.8, mood="tension", ball={"from": [0.5, 0.11, -6.4], "to": [0.3, 0.11, -10], "a": 0, "b": 2.4}, sfx=[("kick", 0.4), ("kick", 1.4), ("thud", 2.4)]),
        B("stadium", cam("single", "M24", side=-1, d=1.8), [C("M24", 0.2, -10.2, m="sit", e="pained", tears=0.4), C("OPP", 1.2, -10.8, e="shock")], ["b08_m1"], mood="sorrow", sfx=[("whistle", 0.1, 2), ("groan", 0.4)]),
        B("stadium", cam("wide", pos=[6, 3.0, -2], look=[0, 0.8, -10]), [C("M24", 0.2, -10.2, m="sit", e="pained"), C("DOC", 1.2, -9.6, e="nervous"), C("ATL", -1.0, -9.6, e="nervous"), C("ATL2", 2.2, -10.8, e="nervous")], [], mn=3.0, mood="sorrow"),
        B("hospital", cam("wide", pos=[0.6, 1.9, 3.5], look=[0.4, 1.2, -2.6]), [C("M24", 1.4, -2.4, m="sit", y=0.4, e="pained"), C("DOC", -0.8, -2.4, e="neutral", face=1)], [], mn=3.0, card="hosp", mood="sorrow"),
    ])
    seg("b08_doc_s", beats=[B("hospital", cam("single", "DOC", side=1, d=1.8), [C("DOC", -0.8, -2.4, e="neutral", face=1), C("M24", 1.4, -2.4, m="sit", y=0.4, e="pained")], ["b08_ds"], names=["DOC"], mood="sorrow"),
                            B("hospital", cam("single", "M24", side=-1, d=1.6), [C("M24", 1.4, -2.4, m="sit", y=0.4, e="pained", tears=0.7)], [], mn=2.2, mood="sorrow")], fade_in=0)
    seg("b08_doc_n", beats=[B("hospital", cam("single", "DOC", side=1, d=1.8), [C("DOC", -0.8, -2.4, e="neutral", face=1), C("M24", 1.4, -2.4, m="sit", y=0.4, e="pained")], ["b08_dn"], names=["DOC"], mood="sorrow"),
                            B("hospital", cam("single", "M24", side=-1, d=1.6), [C("M24", 1.4, -2.4, m="sit", y=0.4, e="pained", tears=0.7)], [], mn=2.2, mood="sorrow")], fade_in=0)
    MEET = lambda we="stern", he="neutral": [C("YON", -0.6, -2.8, e=we, face=1), C("BASKAN", 0.9, -2.8, e=he, face=-1)]
    seg("b08_w", beats=[
        B("meeting", cam("wide"), MEET(), [], mn=2.8, card="club", mood="tension"),
        B("meeting", cam("single", "YON", side=1, d=1.8), MEET(), ["b08_w1"], names=["WEBER"], mood="tension"),
    ])
    seg("b08_end_kal", q=True, beats=[
        B("corridor", cam("single", "AS", side=1, d=1.6), [C("AS", -1.2, 0.6, e="shock", face=-1)], [], mn=3.0, mood="tension"),
        B("corridor", cam("wide", pos=[0.6, 1.7, 5], look=[-1.2, 1.3, 0]), [C("AS", -1.2, 0.6, e="pained", face=-1)], ["b08_q"], mood="decision"),
    ])
    seg("b08_end_imp", q=True, beats=[
        B("dorm", cam("single", "AI", side=1, d=1.6), [C("AI", -2.6, -2.4, m="sit", y=0.6, e="nervous", phone=1)], [], mn=1.8, card="phonecall", mood="tension", sfx=[("ringtone", 0.1)]),
        B("hospital", cam("single", "M24", side=-1, d=1.6), [C("M24", 1.4, -2.4, m="sit", y=0.4, e="pained", phone=1)], ["b08_mp"], mood="sorrow", phonevoice=[]),
        B("dorm", cam("single", "AI", side=1, d=1.4, push=0.1), [C("AI", -2.6, -2.4, m="sit", y=0.6, e="pained", phone=1)], ["b08_q"], mood="decision"),
    ])

    # ================================================================== B09 openings + body (24)
    seg("b09_o_yan", beats=[
        B("meeting", cam("wide", pos=[4.2, 1.8, 3.4], look=[0, 1.2, -1.5]), [*MEET(we="shock"), C("AS", 4.2, 1.8, to=[1.2, -0.4], e="stern", face=-1)], [], mn=2.6, mood="tension", sfx=[("door", 0.1)]),
        B("meeting", cam("single", "AS", side=-1, d=1.7), [*MEET(we="shock"), C("AS", 1.2, -0.4, e="stern", face=-1)], ["o09y_a"], mood="tension"),
        B("meeting", cam("single", "BASKAN", side=-1, d=1.8), [*MEET(we="shock", he="smile"), C("AS", 1.2, -0.4, face=-1)], ["o09y_h"], mood="warm", lead=1.0),
        B("hospital", cam("two", "AS", "M24", side=1, d=2.2), [C("M24", 1.4, -2.4, m="sit", y=0.4, e="shock"), C("AS", 0.4, -1.2, e="smile")], ["o09y_a2", "o09y_m", "o09y_a3"], mood="warm"),
        B("rehab", cam("wide"), [C("M24", -1.0, -1.7, e="pained"), C("AS", -0.2, -0.6, e="smile")], [], mn=3.0, card="rehab", mood="warm"),
        B("rehab", cam("two", "M24", "AS", side=1, d=2.4), [C("M24", -0.4, -1.7, e="smile"), C("AS", 0.4, -1.0, e="laugh", wave=0.6)], [], mn=2.6, mood="warm"),
    ])
    seg("b09_o_degil", beats=[
        B("corridor", cam("wide", pos=[0.6, 1.7, 5], look=[-1.2, 1.3, 0]), [C("AS", -1.2, 0.6, to=[0.8, 7.5], e="stern")], [], mn=3.2, mood="sorrow", sfx=[("steps", 0.2, 3.0)]),
        B("meeting", cam("single", "YON", side=1, d=1.8), MEET(we="neutral"), ["o09d_w"], mood="sorrow"),
        B("rehab", cam("wide"), [C("M24", -1.0, -1.7, e="pained")], [], mn=3.4, card="rehab", mood="sorrow"),
        B("rehab", cam("wide", pos=[3.2, 1.2, 1.2], look=[1.85, 0.6, -1.35]), [C("M24", -1.6, -1.7, e="pained")], [], mn=3.0, mood="sorrow"),
    ])
    PEN = lambda me="pained", ae="stern": [C("A24", -0.8, -21.5, e=ae), C("M24", 0.6, -21.8, e=me, face=-1), C("OPPK", 0, -33.6, e="nervous"), C("REF", -3.0, -24, e="stern")]
    SPOT = {"from": [0, 0.11, -23.0], "to": [0, 0.11, -23.0], "a": 0, "b": 1}
    seg("b09", q=True, beats=[
        B("stadium", cam("wide", pos=[0, 30, 56], look=[0, 0, -4], pos2=[0, 14, 6], look2=[0, 0, -18]), [C("A24", 0, -10, e="stern"), C("M24", 3, -6), C("OPP", 1, -12)], ["b09_n1"], mn=5.0, card="b09", mood="tension", sfx=[("chant", 0.0, 5.0)]),
        B("stadium", cam("track", "A24", side=1), [C("A24", 0, -12, to=[0, -24.5], run=True, e="stern"), C("OPP", 1.6, -16, to=[0.4, -24.0], run=True, e="stern")], ["b09_n2"], mood="tension", sfx=[("thud", 3.6), ("whistle", 3.8, 1), ("roar", 3.9, 3.0)]),
        B("stadium", cam("single", "REF", side=1, d=2.2), [C("REF", -3.0, -24, e="stern", wave=1)], [], mn=1.6, mood="tension"),
        B("stadium", cam("single", "A24", side=1, d=1.5), PEN(), [], mn=1.8, mood="tension", ball=SPOT),
        B("stadium", cam("two", "M24", "A24", side=-1, d=2.2), PEN(), ["b09_m1"], mood="tension", ball=SPOT),
        B("stadium", cam("single", "A24", side=1, d=1.4, push=0.12), PEN(), [], mn=1.2, mood="decision", ball=SPOT),
    ])

    # ================================================================== B10 openings + body
    PK = lambda taker: B("stadium", cam("wide", pos=[3, 2.4, -16], look=[0, 1.2, -33]), [C(taker, 0, -21.6, e="stern"), C("OPPK", 0, -33.6, to=[2.4, -33.6], e="nervous")], [], mn=3.6, mood="triumph",
                         ball={"from": [0, 0.11, -23.0], "to": [-1.8, 0.8, -34.2], "a": 1.0, "b": 1.6, "arc": 0.3}, sfx=[("kick", 1.0), ("net", 1.6), ("roar", 1.6, 3.5)])
    seg("b10_o_alsen", beats=[
        B("stadium", cam("two", "A24", "M24", side=1, d=2.0), PEN(me="nervous", ae="smile"), ["o10a_a"], mood="warm", ball=SPOT),
        B("stadium", cam("two", "A24", "M24", side=1, d=1.4), [C("A24", 0.2, -21.6, e="smile", face=1), C("M24", 0.6, -21.8, e="nervous", face=-1)], ["o10a_a2"], mood="tension"),
        PK("M24"),
        B("stadium", cam("two", "M24", "A24", side=-1, d=2.4), [C("M24", 0.3, -28, e="laugh", wave=0.9), C("A24", -0.6, -28.2, e="laugh", wave=0.9)], ["o10a_m"], confetti=0.2, mood="triumph", hold=1.0),
    ])
    seg("b10_o_ben", beats=[
        B("stadium", cam("single", "A24", side=1, d=1.6), PEN(me="pained"), ["o10b_a"], mood="tension", ball=SPOT),
        PK("A24"),
        B("stadium", cam("group", "A24", "ATL", d=3.2), [C("A24", -0.4, -27, e="laugh", wave=0.9), C("ATL", 0.8, -27.4, e="laugh"), C("ATL2", -1.6, -26.6, e="laugh")], [], mn=2.4, confetti=0.2, mood="triumph"),
        B("stadium", cam("single", "M24", side=-1, d=1.8), [C("M24", 0.6, -21.8, e="pained", face=-1)], [], mn=2.8, mood="sorrow"),
    ])
    LR = lambda ae="neutral", de="smile": [C("DUVAL", 1.4, -1.6, e=de, face=-1), C("A24", 0.4, -1.4, e=ae, face=1)]
    LK2 = lambda ae, me="neutral": [C("A24", 0.6, -1.4, e=ae, face=-1), C("M24", -0.8, -2.6, m="sit", e=me)]
    seg("b10", q=True, beats=[
        B("corridor", cam("wide", pos=[0.4, 1.7, 7], look=[0, 1.3, -4]), LR(), [], mn=3.4, card="b10", mood="tension", sfx=[("chant", 0.0, 3.4, -32)]),
        B("corridor", cam("ots", "A24", "DUVAL", side=1), LR(de="stern"), ["b10_d1"], mood="tension"),
        B("locker", cam("wide", pos=[3.6, 1.8, 3.4], look=[-1.5, 1.0, -2.8]), [C("M24", -0.8, -2.6, m="sit", e="nervous"), C("ATL", -2.4, -3.0, m="sit"), C("ATL2", 1.8, -3.0, m="sit"), C("A24", 2.6, -0.8, e="nervous", face=-1)], [], mn=2.8, mood="tension"),
        B("locker", cam("single", "M24", side=-1, d=1.6), LK2("nervous", "nervous"), ["b10_m1"], mood="tension"),
        B("locker", cam("single", "A24", side=1, d=1.4, push=0.12), LK2("nervous", "nervous"), [], mn=1.2, mood="decision"),
    ])

    # ================================================================== B11 openings + body (final, last attack) + pass / no-pass
    seg("b11_o_bos", beats=[
        B("locker", cam("single", "A24", side=1, d=1.5), LK2("smile", "nervous"), ["o11a_a"], mood="warm"),
        B("locker", cam("single", "M24", side=-1, d=1.6), LK2("smile", "smile"), ["o11a_m"], mood="warm", lead=0.8, hold=1.0),
    ])
    seg("b11_o_bana", beats=[
        B("locker", cam("single", "A24", side=1, d=1.5), LK2("stern", "nervous"), ["o11b_a"], mood="tension"),
        B("locker", cam("single", "M24", side=-1, d=1.6), LK2("stern", "pained"), ["o11b_m"], mood="sorrow", lead=1.0, hold=1.0),
    ])
    ATT = lambda: [C("M24", 1.6, 6, to=[1.0, -16], run=True, e="stern"), C("A24", -3.4, 4, to=[-2.4, -18], run=True, e="stern"), C("OPP", 0.6, -8, to=[1.4, -17], run=True, e="stern"), C("OPPK", 0, -33.2, e="nervous")]
    FIN = lambda ae="stern", me="stern": [C("A24", -2.4, -18, e=ae, wave=0.8), C("M24", 1.0, -16, e=me), C("OPP", 1.6, -17.4, e="stern"), C("OPPK", 0, -33.2, e="nervous")]
    seg("b11", beats=[
        B("stadium", cam("wide", pos=[0, 36, 60], look=[0, 0, -4], pos2=[0, 16, 18], look2=[0, 0, -14]), ATT(), [], mn=5.0, card="b11", mood="tension", sfx=[("chant", 0.0, 5.0)]),
        B("stadium", cam("track", "M24", side=1, d=3.2), ATT(), ["b11_spk"], mood="tension", tvvoice=True, ball={"from": [1.2, 0.11, 5.4], "to": [0.7, 0.11, -16.4], "a": 0, "b": 4.0}, sfx=[("kick", 0.6), ("kick", 1.8), ("kick", 3.0)]),
        B("stadium", cam("single", "A24", side=1, d=1.8), FIN(), ["b11_a1"], mood="tension"),
        B("stadium", cam("single", "M24", side=-1, d=1.4, push=0.2), FIN(), [], mn=2.2, mood="decision", sfx=[("slowmo", 0.0), ("heart", 0.2, 2.2)]),
    ])
    PASS_GOAL = [
        B("stadium", cam("wide", pos=[-8, 3.5, -14], look=[0, 1.3, -33]), [C("A24", -2.4, -18, to=[-1.6, -27], run=True, e="stern"), C("M24", 1.0, -16, e="stern"), C("OPPK", 0, -33.2, to=[1.8, -33.2], e="shock")], [], mn=3.4, mood="triumph",
          ball={"from": [1.0, 0.11, -16.4], "to": [-1.4, 1.0, -34.3], "a": 0.5, "b": 2.6, "arc": 0.4}, sfx=[("kick", 0.5), ("kick", 1.9), ("net", 2.6), ("roar", 2.6, 5.0)]),
        B("stadium", cam("wide", pos=[0, 18, 10], look=[0, 0, -26]), [C("A24", -1.6, -27, e="laugh", wave=0.9), C("M24", 0.4, -22, to=[-0.8, -26.6], run=True, e="laugh")], ["b11_goal"], mood="triumph", tvvoice=True, confetti=0.6, sfx=[("whistle", 1.2, 3)]),
    ]
    HUG = lambda: [C("A24", -0.4, -27, m="sit", e="laugh", tears=0.6), C("M24", 0.5, -27.1, m="sit", e="laugh", tears=0.6, face=-1)]
    seg("b11p_pas", beats=PASS_GOAL + [B("stadium", cam("two", "M24", "A24", side=-1, d=1.9), HUG(), ["b11p_mp"], confetti=1, mood="triumph", hold=1.4)], fade_in=0)
    seg("b11p_sut", beats=PASS_GOAL + [B("stadium", cam("two", "M24", "A24", side=-1, d=1.9), HUG(), ["b11p_ms"], confetti=1, mood="triumph", hold=1.4)], fade_in=0)
    seg("b11n", beats=[
        B("stadium", cam("wide", pos=[-8, 3.5, -14], look=[0, 1.3, -33]), [C("A24", -2.4, -18, to=[-1.6, -24], run=True, e="stern", wave=0.8), C("M24", 1.0, -16, to=[0.6, -21], run=True, e="stern"), C("OPPK", 0, -33.2, to=[-1.8, -33.2], e="shock")], [], mn=3.4, mood="triumph",
          ball={"from": [1.0, 0.11, -16.4], "to": [2.4, 1.6, -34.3], "a": 1.6, "b": 2.4, "arc": 0.5}, sfx=[("kick", 1.6), ("net", 2.4), ("roar", 2.4, 6.0)]),
        B("stadium", cam("wide", pos=[0, 18, 10], look=[0, 0, -26]), [C("M24", 0.6, -21, to=[0.2, -27], run=True, e="laugh", wave=0.9), C("ATL", -2, -24, to=[-0.4, -27.4], run=True, e="laugh"), C("A24", -1.6, -24, e="pained")], ["b11_goal"], mood="triumph", tvvoice=True, confetti=0.6, sfx=[("whistle", 1.2, 3)]),
        B("stadium", cam("single", "A24", side=1, d=1.8), [C("A24", -1.6, -24, e="pained"), C("M24", 0.2, -27, e="laugh", wave=0.9, face=-1)], [], mn=2.4, confetti=0.6, mood="sorrow"),
        B("stadium", cam("two", "A24", "M24", side=1, d=2.0), [C("A24", -0.5, -31, e="stern", face=1), C("M24", 0.6, -31.1, e="neutral", face=-1)], ["b11n_a"], confetti=0.3, mood="tension", sfx=[("roar", 0.0, 6.0, -26)]),
        B("stadium", cam("single", "M24", side=-1, d=1.5), [C("A24", -0.5, -31, e="pained", face=1), C("M24", 0.6, -31.1, e="stern", face=-1)], ["b11n_m"], confetti=0.3, mood="tension", hold=0.6),
    ])
    seg("b11n_q", q=True, beats=[
        B("stadium", cam("single", "M24", side=-1, d=1.5), [C("A24", -0.5, -31, e="pained", face=1), C("M24", 0.6, -31.1, e="pained", face=-1)], [], mn=2.2, confetti=0.2, mood="sorrow"),
        B("stadium", cam("single", "A24", side=1, d=1.4, push=0.12), [C("A24", -0.5, -31, e="pained", face=1), C("M24", 0.6, -31.1, e="pained", face=-1)], ["q_ozur"], mood="decision"),
    ], fade_in=0)

    # ---------------- memory clips (sepia, no music; the player chains them by flag) ----------------
    MEM = dict(mem=True)
    def mclip(name, beats): seg(name, beats, mem=True, fade_in=6, fade_out=6)
    # B11 pass: the good memories in Michael's head (max 3 by slot)
    mclip("m_p_pas", [B("park", cam("single", "A10", side=1, d=1.7), SLOW(), ["b02p_a"], light="memory", hold=0.6, **MEM)])
    mclip("m_p_gelsin", [B("park", cam("two", "A10", "LEON", side=1, d=2.6), PK2("stern", "pained"), ["o03g_a"], light="memory", hold=0.6, **MEM)])
    mclip("m_p_yan", [B("hospital", cam("two", "AS", "M24", side=1, d=2.2), [C("M24", 1.4, -2.4, m="sit", y=0.4, e="shock"), C("AS", 0.4, -1.2, e="smile")], ["o09y_a3"], hold=0.6, **MEM)])
    mclip("m_p_imza", [B("office", cam("single", "A15", side=1, d=1.6), OFFC(ae="stern"), ["o06_a"], hold=0.6, **MEM)])
    mclip("m_p_bos", [B("locker", cam("single", "A24", side=1, d=1.5), LK2("smile", "nervous"), ["o11a_a"], hold=0.6, **MEM)])
    mclip("m_p_pen", [B("stadium", cam("two", "A24", "M24", side=1, d=2.0), PEN(me="nervous", ae="smile"), ["o10a_a"], hold=0.6, ball=SPOT, **MEM)])
    # B11 no pass: Michael counts what Anton did (voice over the old frame + the old line)
    def mn(name, line, beat): mclip(name, [B("black", cam("wide"), [], [line], mn=0.6, hold=0.2, lead=0.15, **MEM), beat])
    mn("m_n_sut", "mn_sut", B("park", cam("single", "A10", side=1, d=1.7), SLOW(), ["b02s_a"], light="memory", hold=0.5, **MEM))
    mn("m_n_stern", "mn_stern", B("office", cam("single", "A15", side=1, d=1.6), OFFC(ae="pained"), ["o04b_a"], hold=0.5, **MEM))
    mn("m_n_hast", "mn_hast", B("corridor", cam("wide", pos=[0.6, 1.7, 5], look=[-1.2, 1.3, 0]), [C("AS", -1.2, 0.6, to=[0.8, 7.5], e="stern")], [], mn=2.6, hold=0.3, **MEM))
    mn("m_n_pen", "mn_pen", B("stadium", cam("single", "A24", side=1, d=1.6), PEN(me="pained"), ["o10b_a"], hold=0.5, ball=SPOT, **MEM))
    mn("m_n_bana", "mn_bana", B("locker", cam("single", "A24", side=1, d=1.5), LK2("stern", "nervous"), ["o11b_a"], hold=0.5, **MEM))
    # A6: Anton's own words coming back in the alley
    mclip("m_a_sectiler", [B("park", cam("single", "A10", side=1, d=1.6), PK2("stern", "pained"), ["oa1_a"], light="memory", hold=0.5, **MEM)])
    mclip("m_a_imza", [B("office", cam("single", "A15", side=1, d=1.6), OFFC(ae="neutral"), ["oa2i_a"], hold=0.5, **MEM)])
    mclip("m_a_gormez", [B("black", cam("wide"), [], [], mn=2.6, ins=[I("phone", 0.0, None, mode="msg", who="Michael", msgs=[{"voice": 9}], seen=12, seenText=("Görüldü", "Seen"), fade=4)], **MEM)])
    mclip("m_a_otobus", [B("bus", cam("single", "A19", side=1, d=1.4), [C("A19", -1.0, 0.4, m="sit", y=0.45, e="neutral", face=1)], [], mn=2.4, **MEM)])
    mclip("m_a_simdi", [B("corridor", cam("ots", "OFFI", "A19", side=1), [C("A19", 0.4, -2.0, e="neutral", face=1), C("OFFI", -0.6, -1.0, face=1)], ["oa4o_a"], hold=0.5, **MEM)])
    mclip("m_a_tek", [B("studio", cam("single", "AS", side=-1, d=1.4), [C("MARA", -1.1, -1.25, m="sit", y=0.1, e="smile", face=1), C("AS", 1.1, -1.25, m="sit", y=0.1, e="smile", face=-1)], ["oa5t_a"], hold=0.4, **MEM)])
    mclip("m_a_herkese", [B("hotel", cam("single", "ACOAT", side=1, d=1.6), [C("ACOAT", 0.4, -1.0, e="stern", face=-1), C("M24", -0.8, -0.6, e="pained")], ["a6_a1"], rain=1, hold=0.5, **MEM)])

    # ================================================================== B12 openings + body (Golden Orb night again)
    seg("b12_o_ozur", beats=[
        B("stadium", cam("single", "A24", side=1, d=1.5), [C("A24", -0.5, -31, e="pained", face=1), C("M24", 0.6, -31.1, e="pained", face=-1)], ["o12o_a"], confetti=0.2, mood="sorrow"),
        B("stadium", cam("two", "M24", "A24", side=-1, d=1.9), [C("A24", -0.3, -31, e="pained", face=1, tears=0.5), C("M24", 0.4, -31.1, e="smile", face=-1, wave=0.5)], [], mn=3.6, confetti=0.2, mood="warm"),
    ])
    seg("b12_o_buyutme", beats=[
        B("stadium", cam("single", "A24", side=1, d=1.5), [C("A24", -0.5, -31, e="stern", face=1), C("M24", 0.6, -31.1, e="pained", face=-1)], ["o12b_a"], confetti=0.2, mood="tension"),
        B("stadium", cam("single", "M24", side=-1, d=1.6), [C("M24", 0.6, -31.1, e="pained", face=-1, medal=1)], [], mn=2.4, confetti=0.2, mood="sorrow"),
        B("stadium", cam("wide", pos=[3, 2.4, -24], look=[0, 1.2, -32]), [C("A24", -0.5, -31, e="stern", face=1), C("M24", 0.6, -31.1, to=[8, -40], e="pained", medal=1)], [], mn=3.6, confetti=0.2, mood="sorrow"),
    ])
    MG3 = lambda e="smile", w=0.2: C("MG", 0.0, -6.0, e=e, wave=w)
    seg("b12", q=True, beats=[
        B("gala", cam("wide", pos=[0.6, 10.4, 2.0], look=[0, 9.6, -4.6], pos2=[2.6, 5.6, 3.2], look2=[0.2, 1.2, -9.0]), [C("AG", -1.6, -8.6, m="sit", e="nervous"), MG3()], [], mn=3.4, card="b12", mood="nostalgia", sfx=[("murmur", 0.0)]),
        B("gala", cam("wide", pos=[2.5, 4.5, -6], look=[0, 1.8, -16]), GALA(ae="neutral", orb=0, tears=0)[1:], ["b01_sun"], mood="tension", gap=0.2, hold=0.2),
        B("gala", cam("wide", pos=[3.4, 6.4, 3.5], look=[-1.2, 1.0, -9]), [C("AG", -1.6, -8.6, to=[0, -12.6], e="laugh"), MG3("laugh", 0.6)], [], mn=3.6, crowd="up", mood="triumph", flash=0.5, sfx=[("applause", 0.0, 7.0)]),
        B("stage", cam("single", "AG", side=1, d=1.6), GALA(ae="smile", orb=1, tears=0.4), [], mn=2.4, crowd="up", mood="warm"),
        B("gala", cam("move", pos=[-4, 3.2, -14], look=[-2, 1.4, -6], pos2=[1.2, 2.4, -10.4], look2=[0, 1.4, -6.0]), [MG3("smile", 0.5)], [], mn=4.0, crowd="up", mood="nostalgia"),
        B("gala", cam("single", "MG", side=-1, d=1.8), [MG3("smile", 0.5)], [], mn=2.0, crowd="up", mood="nostalgia"),
        B("stage", cam("single", "AG", side=1, d=1.4, push=0.12), GALA(ae="nervous", orb=0.5, tears=0.4), ["b12_q"], mood="decision"),
    ])

    # ================================================================== B11K (Imperia path) openings + body
    seg("b11k_o_yan", beats=[
        B("dorm", cam("single", "AI", side=1, d=1.5), [C("AI", -2.6, -2.4, m="sit", y=0.6, e="stern", phone=1)], ["o11ky_a"], mood="warm"),
        B("dorm", cam("single", "AI", side=1, d=1.5), [C("AI", -2.6, -2.4, m="sit", y=0.6, e="stern", phone=1)], ["o11ky_a2"], mood="warm", lead=0.8),
        B("office", cam("single", "BASKAN", side=1, d=1.8), [C("BASKAN", -0.3, -2.4, e="smile", phone=1)], ["o11ky_h"], mood="warm"),
        B("hospital", cam("single", "M24", side=-1, d=1.6), [C("M24", 1.4, -2.4, m="sit", y=0.4, e="smile", tears=0.5)], [], mn=3.0, mood="warm"),
    ])
    seg("b11k_o_degil", beats=[
        B("dorm", cam("single", "AI", side=1, d=1.5), [C("AI", -2.6, -2.4, m="sit", y=0.6, e="neutral", phone=1)], ["o11kd_a"], mood="tension"),
        B("hospital", cam("single", "M24", side=-1, d=1.6), [C("M24", 1.4, -2.4, m="sit", y=0.4, e="pained", phone=0.5)], [], mn=2.8, mood="sorrow", sfx=[("hangup", 0.2)]),
        B("hospital", cam("wide", pos=[0.6, 1.9, 3.5], look=[1.2, 0.9, -2.6]), [C("M24", 1.4, -2.4, m="sit", y=0.4, e="pained")], [], mn=2.6, mood="sorrow"),
    ])
    KK = lambda ae="stern", me="pained": [C("M24", 1.0, -16, m="sit", e=me), C("AI", -1.0, -17.2, e=ae), C("OPPK", 0, -33.2, e="nervous")]
    seg("b11k", q=True, beats=[
        B("stadium", cam("wide", pos=[0, 36, 60], look=[0, 0, -4], pos2=[0, 16, 18], look2=[0, 0, -14]), [C("AI", -1.0, 4, to=[-0.8, -10], run=True, e="stern"), C("M24", 2.0, -8, to=[0.8, -14], run=True, e="stern")], ["b11k_n1"], mn=5.4, card="b11k", mood="tension", sfx=[("chant", 0.0, 6.0)]),
        B("stadium", cam("track", "AI", side=1, d=3.0), [C("AI", -1.0, 4, to=[-1.0, -16], run=True, e="stern"), C("M24", 2.4, -12, to=[1.0, -16], run=True, e="stern")], ["b11k_n2"], mood="tension", ball={"from": [-0.8, 0.11, 3.6], "to": [-0.8, 0.11, -16.4], "a": 0, "b": 4.0}, sfx=[("kick", 0.6), ("kick", 1.8), ("kick", 3.0)]),
        B("stadium", cam("two", "M24", "AI", side=1, d=3.0), KK(ae="shock"), ["b11k_m"], mood="tension", sfx=[("thud", 0.0)]),
        B("stadium", cam("single", "REF", side=1, d=2.4), [C("REF", 3.0, -14, e="neutral")], [], mn=1.6, mood="tension"),
        B("stadium", cam("wide", pos=[-30, 3, -10], look=[-24, 1.4, -14]), [C("IMP", -24, -14, e="laugh", wave=1), C("IMP", -25.4, -13.4, e="stern", wave=1)], ["b11k_v"], mood="tension"),
        B("stadium", cam("single", "AI", side=1, d=1.5, push=0.12), KK(ae="nervous"), ["b11k_q"], mood="decision", ball={"from": [-0.7, 0.11, -17.6], "to": [-0.7, 0.11, -17.6], "a": 0, "b": 1}),
    ])

    # ================================================================== A1 · voice message
    seg("a1_o", beats=[
        B("park", cam("single", "A10", side=1, d=1.6), PK2("stern", "pained"), ["oa1_a"], mood="sorrow"),
        B("park", cam("single", "M10", side=-1, d=1.7), PK2("stern", "pained"), [], mn=2.4, mood="sorrow"),
        B("park", cam("wide", pos=[3, 2.2, -1], look=[2, 0.8, -8]), [C("A10", -0.6, -6.2, e="stern"), C("M10", 1.3, -6.0, to=[8, -14], e="pained"), C("LEON", 0.6, -4.4, face=-1), C("BRUNO", -1.9, -4.6)], [], mn=3.6, mood="sorrow"),
        B("street", cam("wide", pos=[6.5, 1.9, 1.5], look=[0, 1.1, 4.6]), [C("A10", 1.2, 3.6, to=[0.4, 4.4], e="smile"), C("LEON", -1.8, 4.4, e="smile", face=1)], ["oa1_l"], card="steps", light="golden", mood="sorrow", props=["car"], car=[0, 0]),
        B("street", cam("move", pos=[-4.2, 4.3, -3.8], look=[-1, 1.0, 5.4], pos2=[-4.2, 4.2, -3.2], look2=[3, 1.0, 5.4]), [C("M10", -4.3, -2.7, y=3.32, e="pained")], [], mn=4.0, light="golden", mood="sorrow", props=["car"], car=[0, 14], sfx=[("car", 0.4)]),
        B("street", cam("single", "M10", side=1, d=1.6), [C("M10", -4.3, -2.6, y=3.32, e="pained", tears=0.4)], [], mn=2.4, light="golden", mood="sorrow"),
    ])
    seg("a1", q=True, beats=[
        B("parkg", cam("wide", pos=[-6, 6, 12], look=[0, 0.6, -6]), [C("M10", 0.6, -8.4, e="neutral")], [], mn=4.2, card="a1", mood="sorrow", ball={"from": [0.4, 0.11, -8.8], "to": [0.6, 0.6, -10.2], "a": 0, "b": 0.6}, sfx=[("kick", 0.3), ("kick", 1.3), ("kick", 2.3), ("kick", 3.3)]),
        B("parkg", cam("single", "M10", side=-1, d=1.8), [C("M10", 0.6, -8.4, e="smile", phone=0.5)], ["a1_m1"], mood="nostalgia", phonevoice=[]),
        B("dorm", cam("wide"), [C("A10", -2.6, -2.4, m="sit", y=0.6, e="neutral"), C("DANI", 2.6, -2.4, m="sit", y=0.6, e="neutral")], [], mn=3.0, card="a1b", mood="tension"),
        B("dorm", cam("single", "A10", side=1, d=1.4), [C("A10", -2.6, -2.4, m="sit", y=0.6, e="neutral")], [], mn=3.2, mood="tension", sfx=[("buzz", 0.4)],
          ins=[I("phone", 0.4, -0.1, mode="notif", clock="21:47", app=("Mesajlar", "Messages"), who="Michael", text=("Sesli mesaj (0:12)", "Voice message (0:12)"))]),
        B("dorm", cam("two", "DANI", "A10", side=-1, d=3.6), [C("A10", -2.6, -2.4, m="sit", y=0.6, e="neutral", face=1), C("DANI", 2.6, -2.4, m="sit", y=0.6, e="neutral", face=-1)], ["a1_r1", "a1_a1"], names=["DANI"], mood="tension"),
        B("dorm", cam("single", "A10", side=1, d=1.3, push=0.12), [C("A10", -2.6, -2.4, m="sit", y=0.6, e="nervous")], ["a1_q"], mood="decision"),
    ])

    # ================================================================== A2 · the factory closes
    seg("a2_o_cevap", beats=[
        B("dorm", cam("single", "A10", side=1, d=1.4), [C("A10", -2.6, -2.4, m="sit", y=0.6, e="smile", phone=0.5)], ["oa2c_a"], mood="warm"),
        B("park", cam("wide", pos=[-6, 6, 12], look=[0, 0.6, -4]), [C("A10", -0.6, -4, to=[0.2, -7], run=True, e="laugh"), C("M10", 1.6, -6, to=[1.2, -8.6], run=True, e="laugh")], [], mn=3.6, card="sat", mood="warm",
          ball={"from": [-0.4, 0.11, -4.4], "to": [1.2, 0.11, -8.4], "a": 0.4, "b": 2.8}, sfx=[("kick", 0.4), ("kick", 1.4), ("kick", 2.6)]),
        B("park", cam("two", "M10", "A10", side=-1, d=2.0), [C("M10", 1.0, -8.6, e="laugh", face=-1), C("A10", 0.0, -8.4, e="laugh", face=1)], ["oa2c_m"], mood="warm", hold=1.2),
    ])
    seg("a2_o_gormez", beats=[
        B("black", cam("wide"), [], [], mn=3.4, ins=[I("phone", 0.0, None, mode="msg", who="Michael", msgs=[{"voice": 12}], seen=34, seenText=("Görüldü", "Seen"), fade=6)], sfx=[("buzz", 0.2)], mood="sorrow"),
        B("parkg", cam("single", "M10", side=-1, d=1.8), [C("M10", 0.6, -8.4, e="smile")], [], mn=2.6, card="sat", mood="sorrow", ball={"from": [0.35, 0.11, -8.2], "to": [0.35, 0.11, -8.2], "a": 0, "b": 1}),
        B("parks", cam("wide", pos=[-6, 4, 10], look=[0, 0.8, -8]), [C("M10", 0.6, -8.4, m="sit", e="pained")], [], mn=4.0, light="streetnight", mood="sorrow", ball={"from": [0.9, 0.11, -8.3], "to": [0.9, 0.11, -8.3], "a": 0, "b": 1}),
    ])
    seg("a2_o_imza_soz", beats=[
        B("office", cam("single", "A15", side=1, d=1.6), OFFC(ae="pained"), ["oa2i_a"], mood="sorrow", sfx=[("pen", 1.4)]),
        B("office", cam("single", "STERN", side=-1, d=1.9), OFFC(), ["o06_s3"], mood="sorrow", sfx=[("door", 1.2)]),
        B("corridor", cam("wide", pos=[0.4, 1.7, 7], look=[0, 1.3, -4]), [C("M17", 0.2, -6, to=[0.2, 1.0], e="pained"), C("A15", 1.0, 2.6, e="pained", face=-1)], [], mn=3.4, mood="sorrow", sfx=[("steps", 0.2, 3.2)]),
        B("corridor", cam("single", "M17", side=-1, d=1.6), [C("M17", 0.2, 1.0, e="pained"), C("A15", 1.0, 2.6, e="pained", face=-1)], ["oa2i_ms"], mood="sorrow"),
        B("corridor", cam("wide", pos=[0.4, 1.7, -7], look=[0, 1.3, 4]), [C("M17", 0.2, 1.0, to=[0.2, 8.0], e="pained"), C("A15", 1.0, 2.6, e="pained")], [], mn=3.0, mood="sorrow", sfx=[("door", 2.6)]),
    ])
    seg("a2_o_imza", beats=[
        B("office", cam("single", "A15", side=1, d=1.6), OFFC(ae="pained"), ["oa2i_a"], mood="sorrow", sfx=[("pen", 1.4)]),
        B("office", cam("single", "STERN", side=-1, d=1.9), OFFC(), ["o06_s3"], mood="sorrow", sfx=[("door", 1.2)]),
        B("corridor", cam("wide", pos=[0.4, 1.7, 7], look=[0, 1.3, -4]), [C("M17", 0.2, -6, to=[0.2, 1.0], e="pained"), C("A15", 1.0, 2.6, e="pained", face=-1)], [], mn=3.4, mood="sorrow", sfx=[("steps", 0.2, 3.2)]),
        B("corridor", cam("single", "M17", side=-1, d=1.6), [C("M17", 0.2, 1.0, e="stern"), C("A15", 1.0, 2.6, e="pained", face=-1)], ["oa2i_mn"], mood="sorrow"),
        B("corridor", cam("wide", pos=[0.4, 1.7, -7], look=[0, 1.3, 4]), [C("M17", 0.2, 1.0, to=[0.2, 8.0], e="pained"), C("A15", 1.0, 2.6, e="pained")], [], mn=3.0, mood="sorrow", sfx=[("door", 2.6)]),
    ])
    seg("a2", q=True, beats=[
        B("factory", cam("wide", pos=[3, 3.0, 10], look=[0, 3.0, -10], pos2=[1.5, 2.2, 6], look2=[0, 1.8, -6]), [], ["a2_n1"], mn=5.0, card="a2", mood="sorrow"),
        B("factory", cam("wide", pos=[0.6, 1.9, -2.0], look=[0, 1.6, -5.9]), [], [], mn=2.8, mood="sorrow", rain=0.3),
        B("factory", cam("single", "CARLOS", side=1, d=2.2), [C("CARLOS", 0.4, -4.5, to=[1.0, 2.0], e="pained", crate=0)], [], mn=4.0, names=["CARLOS"], mood="sorrow"),
        B("flat", cam("wide"), [C("CARLOS", 0.0, -2.4, m="sit", y=0.0, e="pained"), C("M17", 1.6, -0.8, e="stern", face=-1)], [], mn=2.6, card="a2k", mood="sorrow"),
        B("flat", cam("single", "M17", side=-1, d=1.7), [C("CARLOS", 0.0, -2.4, m="sit", e="pained"), C("M17", 1.6, -0.8, e="stern", face=-1)], ["a2_m1"], mood="sorrow"),
        B("flat", cam("single", "CARLOS", side=1, d=1.7), [C("CARLOS", 0.0, -2.4, m="sit", e="pained", face=1), C("M17", 1.6, -0.8, to=[3.5, -3.2], e="stern")], ["a2_c1"], mood="sorrow", sfx=[("door", 1.6)]),
        B("bus", cam("wide"), [C("A15", -1.0, 0.4, m="sit", y=0.45, e="neutral", face=1), C("KIDT", 1.0, -2.6, m="sit", y=0.45, e="laugh"), C("KIDT2", -1.0, -3.7, m="sit", y=0.45, e="laugh")], [], mn=3.0, card="a2b", mood="tension", sfx=[("busin", 0.0, 3.0)]),
        B("bus", cam("single", "A15", side=1, d=1.4), [C("A15", -1.0, 0.4, m="sit", y=0.45, e="neutral", face=1)], [], mn=2.6, mood="tension", sfx=[("ringtone", 0.2)],
          ins=[I("phone", 0.2, None, mode="call", who=("Annem", "Mom"), sub=("arıyor...", "calling..."))]),
        B("bus", cam("single", "A15", side=1, d=1.4), [C("A15", -1.0, 0.4, m="sit", y=0.45, e="nervous", face=1, phone=1)], [], mn=0.6, mood="tension"),
        B("flat", cam("single", "ELENA", side=-1, d=1.6), [C("ELENA", 0.6, -1.4, e="nervous", phone=1)], ["a2_e1"], names=["ELENA"], mood="sorrow", phonevoice=[]),
        B("market", cam("move", pos=[-8, 2.6, 3.6], look=[-6, 1.2, -2], pos2=[6, 2.6, 3.6], look2=[2, 1.2, -2]), [C("M17", -6, -1.2, to=[2, -1.4], e="pained", crate=1), C("VEND", 4, -2.4, e="stern", face=-1)], [], mn=5.0, rain=1, mood="sorrow", ins=[I("window", 0.0, None)], sfx=[("busin", 0.0, 5.0)]),
        B("bus", cam("group", "KIDT", "KIDT2", d=2.6), [C("KIDT", 1.0, -2.6, m="sit", y=0.45, e="laugh", wave=0.6), C("KIDT2", -1.0, -3.7, m="sit", y=0.45, e="laugh")], [], mn=2.2, mood="tension", sfx=[("laughs", 0.1, 2.0)]),
        B("bus", cam("single", "A15", side=1, d=1.3, push=0.12), [C("A15", -1.0, 0.4, m="sit", y=0.45, e="pained", face=1)], ["a2_q"], mood="decision"),
    ])

    # ================================================================== A3 · the stadium gate (19)
    seg("a3_o_in", beats=[
        B("bus", cam("single", "A15", side=1, d=1.5), [C("A15", -1.0, 0.4, e="stern", face=1)], ["oa3i_a"], mood="tension", sfx=[("brakes", 0.6)]),
        B("market", cam("wide", pos=[6, 2.2, 8], look=[0, 1.2, -1.5]), [C("A15", 4.0, 3.0, to=[0.6, -1.2], run=True, e="stern"), C("M17", -0.4, -1.4, e="pained", crate=1)], [], mn=3.0, rain=1, mood="warm", props=["bus"], bus=[5, 5]),
        B("market", cam("two", "M17", "A15", side=1, d=2.0), [C("M17", -0.4, -1.4, e="shock", crate=1, face=1), C("A15", 0.6, -1.2, e="smile", face=-1)], ["oa3i_m", "oa3i_a2"], rain=1, mood="warm"),
        B("market", cam("wide", pos=[-0.4, 1.4, -3.4], look=[-2.2, 0.8, -6.8]), [C("M17", -2.6, -6.8, m="sit", y=0.0, e="smile", face=1), C("A15", -1.8, -6.7, m="sit", y=0.0, e="smile", face=-1)], [], mn=2.6, rain=1, mood="warm"),
        B("market", cam("two", "A15", "M17", side=-1, d=1.8), [C("M17", -2.6, -6.8, m="sit", e="smile", face=1), C("A15", -1.8, -6.7, m="sit", e="smile", face=-1)], ["oa3i_a3"], rain=1, mood="warm", hold=1.2),
    ])
    seg("a3_o_kal", beats=[
        B("market", cam("wide", pos=[-6, 1.8, 10], look=[0, 1.6, 0]), [C("M17", 0.2, -1.4, e="pained", crate=1), C("A15", -8.5, 4.2, to=[9.5, 4.2], y=0.5, e="neutral", face=1)], [], mn=4.6, rain=1, mood="sorrow", props=["bus"], bus=[-10, 8], sfx=[("busby", 0.4)]),
        B("market", cam("single", "M17", side=-1, d=1.7), [C("M17", 0.2, -1.4, e="pained", crate=1, look=1)], [], mn=2.4, rain=1, mood="sorrow"),
        B("bus", cam("single", "A15", side=1, d=1.3), [C("A15", -1.0, 0.4, m="sit", y=0.45, e="pained", face=0)], [], mn=2.4, mood="sorrow"),
        B("market", cam("wide", pos=[3, 1.6, 6], look=[0, 1.2, -1.4]), [C("M17", 0.2, -1.4, e="pained", crate=1)], [], mn=2.6, rain=1, mood="sorrow"),
    ])
    seg("a3", q=True, beats=[
        B("gate", cam("wide"), [C("FAN", -2.2, 1.0, to=[-1.0, -1.6]), C("FAN2", 2.0, 2.0, to=[0.9, -1.6]), C("FAN", 3.2, 3.0, to=[1.8, -0.8]), C("MW", -0.4, 3.4, to=[0, -0.8], e="smile"), C("GUV", 0.0, -1.4, e="stern")], [], mn=4.4, card="a3", mood="tension", sfx=[("crowdout", 0.0, 4.4)]),
        B("gate", cam("two", "GUV", "MW", side=1, d=2.4), [C("GUV", 0.0, -1.4, e="stern", face=1), C("MW", 0.4, -0.4, e="smile", face=-1)], ["a3_o0", "a3_m1"], names=["OSCAR"], mood="tension"),
        B("gate", cam("single", "GUV", side=1, d=1.8), [C("GUV", 0.0, -1.4, e="neutral", phone=1), C("MW", 0.4, -0.4, e="nervous")], ["a3_o1"], mood="tension", sfx=[("radio", 0.1)]),
        B("corridor", cam("wide", pos=[0.4, 1.7, 7], look=[0, 1.3, -4]), [C("A19", 0.4, -2.0, e="neutral", face=1), C("OFFI", -0.6, 2.0, to=[-0.6, -1.0], e="neutral")], [], mn=3.0, card="tunnel", mood="tension", sfx=[("chant", 0.0, 3.0, -30)]),
        B("corridor", cam("ots", "A19", "OFFI", side=1), [C("A19", 0.4, -2.0, face=1), C("OFFI", -0.6, -1.0, e="neutral", face=1)], ["a3_f1"], names=["JONAS"], mood="tension"),
        B("corridor", cam("single", "A19", side=1, d=1.4, push=0.12), [C("A19", 0.4, -2.0, e="nervous", face=1), C("OFFI", -0.6, -1.0, face=1)], [], mn=1.2, mood="decision"),
    ])

    # ================================================================== A4 · live on TV (21)
    seg("a4_o_alin", beats=[
        B("corridor", cam("single", "A19", side=1, d=1.5), [C("A19", 0.4, -2.0, e="smile", face=1), C("OFFI", -0.6, -1.0, face=1)], ["oa4a_a"], mood="warm"),
        B("stadium", cam("wide", pos=[-30, 9, -38], look=[-24, 6, -48]), [C("MW", -24, -47, y=4.4, e="smile")], [], mn=2.6, mood="warm", sfx=[("chant", 0.0, 2.6)]),
        B("stadium", cam("wide", pos=[-6, 3.5, -12], look=[0, 1.6, -32]), [C("A19", -0.6, -20, to=[0.4, -27], run=True, e="stern"), C("OPPK", 0, -33.4, to=[1.8, -33.4], e="shock")], [], mn=3.0, mood="triumph",
          ball={"from": [-0.4, 0.11, -21], "to": [-1.6, 1.0, -34.3], "a": 1.2, "b": 2.0, "arc": 0.3}, sfx=[("kick", 1.2), ("net", 2.0), ("roar", 2.0, 4.0)]),
        B("stadium", cam("single", "A19", side=1, d=1.8), [C("A19", 0.4, -28, e="laugh", wave=1)], [], mn=1.8, confetti=0.3, mood="triumph"),
        B("stadium", cam("wide", pos=[-30, 9, -38], look=[-24, 6, -48]), [C("MW", -24, -47, y=4.4, e="laugh", wave=1)], [], mn=2.6, mood="triumph"),
    ])
    seg("a4_o_olmaz", beats=[
        B("corridor", cam("single", "A19", side=1, d=1.5), [C("A19", 0.4, -2.0, e="neutral", face=1), C("OFFI", -0.6, -1.0, face=1)], ["oa4o_a"], mood="sorrow"),
        B("gate", cam("two", "GUV", "MW", side=1, d=2.4), [C("GUV", 0.0, -1.4, e="neutral", face=1), C("MW", 0.4, -0.4, e="pained", face=-1)], ["oa4o_o"], mood="sorrow"),
        B("gate", cam("single", "MW", side=-1, d=1.8), [C("MW", 0.4, -0.4, e="pained")], [], mn=3.0, mood="sorrow", sfx=[("roar", 0.8, 3.0, -24)]),
        B("gate", cam("wide", pos=[1.0, 2.2, 6], look=[0, 2.0, -3]), [C("MW", 0.4, -0.4, to=[3.0, 8.0], e="pained")], [], mn=3.0, mood="sorrow"),
    ])
    STU = lambda ae="smile": [C("MARA", -1.1, -1.25, m="sit", y=0.1, e="smile", face=1), C("AS", 1.1, -1.25, m="sit", y=0.1, e=ae, face=-1)]
    seg("a4", q=True, beats=[
        B("kitchen", cam("wide"), [C("MK", -1.0, -2.6, e="pained"), C("CHEF", 2.6, -1.0, e="stern")], [], mn=3.4, card="a4", mood="sorrow", sfx=[("dishes", 0.0, 3.4)]),
        B("kitchen", cam("single", "MK", side=-1, d=1.7), [C("MK", -1.0, -2.6, e="nervous", phone=1)], ["a4_m1"], mood="sorrow", phonevoice=[]),
        B("flat", cam("single", "CARLOS", side=1, d=1.8), [C("CARLOS", 0.0, -2.4, m="sit", e="pained", phone=1)], ["a4_c1"], mood="sorrow", phonevoice=[], light="shelter"),
        B("kitchen", cam("wide", pos=[0.2, 1.5, -1.2], look=[1.5, 1.1, -3.4]), [], [], mn=2.2, mood="tension", sfx=[("tvjingle", 0.2)]),
        B("studio", cam("wide"), STU(), [], mn=2.6, card="studio", mood="tension", ins=[I("tv", 0.0, None)]),
        B("studio", cam("single", "MARA", side=1, d=1.6), STU(), ["a4_ma"], names=["MARA"], mood="tension", tvvoice=True, ins=[I("tv", 0.0, None)]),
        B("kitchen", cam("single", "MK", side=-1, d=1.6), [C("MK", -1.0, -2.6, e="shock", face=1)], [], mn=2.2, mood="tension", sfx=[("tapoff", 0.3)]),
        B("studio", cam("single", "AS", side=-1, d=1.4, push=0.1), STU(ae="nervous"), ["a4_q"], mood="decision", ins=[I("tv", 0.0, None)]),
    ])

    # ================================================================== A5 · the charity night (23)
    seg("a5_o_anlat", beats=[
        B("studio", cam("single", "AS", side=-1, d=1.4), STU(ae="smile"), ["oa5a_a"], mood="warm", tvvoice=True, ins=[I("tv", 0.0, None)]),
        B("kitchen", cam("two", "WAITER", "MK", side=1, d=2.2), [C("MK", -1.0, -2.6, e="smile", face=1), C("WAITER", 0.2, -2.0, e="shock", face=-1)], ["oa5a_w"], mood="warm"),
        B("kitchen", cam("single", "MK", side=-1, d=1.6), [C("MK", -1.0, -2.6, e="smile", tears=0.6, face=1)], [], mn=3.0, mood="warm"),
    ])
    seg("a5_o_tek", beats=[
        B("studio", cam("single", "AS", side=-1, d=1.4), STU(ae="laugh"), ["oa5t_a"], mood="tension", tvvoice=True, ins=[I("tv", 0.0, None)]),
        B("kitchen", cam("single", "MK", side=-1, d=1.6), [C("MK", -1.0, -2.6, e="pained", face=1)], [], mn=1.6, mood="sorrow", sfx=[("crash", 0.5)]),
        B("kitchen", cam("two", "CHEF", "MK", side=1, d=2.4), [C("MK", -1.0, -2.6, e="pained", face=1), C("CHEF", 0.4, -1.6, e="stern", face=-1)], ["oa5t_c"], mood="sorrow", hold=1.2),
    ])
    seg("a5", q=True, beats=[
        B("cemetery", cam("wide", pos=[4, 3.0, 8], look=[0, 0.8, -4], pos2=[2.6, 2.2, 5]), [C("MF", 0.2, -2.6, e="pained", tears=0.6), C("MOURN", -1.4, -2.2, e="pained"), C("MOURN2", 1.6, -2.0, e="pained"), C("ELENA", -2.6, -1.6, e="pained")], ["a5_n1"], mn=5.2, card="a5", rain=1, mood="sorrow"),
        B("cemetery", cam("single", "MF", side=-1, d=1.8), [C("MF", 0.2, -2.6, e="pained", tears=0.8)], [], mn=2.6, rain=1, mood="sorrow"),
        B("black", cam("wide"), [], [], mn=3.6, card="a5b", ins=[I("notice", 0.0, None, ref=("Dosya no. 4471", "File no. 4471"), title=("TAHLİYE İHTARI", "EVICTION NOTICE"), line=("3 aylık kira borcu", "3 months' rent overdue"))], mood="sorrow", sfx=[("paper", 0.3)]),
        B("flat", cam("single", "MF", side=-1, d=1.8), [C("MF", 2.2, -2.0, e="pained")], [], mn=2.8, mood="sorrow", props=["bags", "notice"], sfx=[("zip", 0.6)]),
        B("hotel", cam("wide", pos=[1.5, 2.4, 10], look=[0, 3.0, -4]), [C("PHOTO", -2.6, -0.4, e="neutral", face=1), C("PHOTO2", 2.8, -0.2, e="neutral", face=-1), C("SEC", 1.4, 1.6), C("MF", -2.8, 2.8, e="pained")], [], mn=4.0, card="a5c", rain=1, mood="tension", ins=[I("flashes", 0.0, None)], sfx=[("camera", 0.0, 4.0)]),
        B("hotel", cam("wide", pos=[1.2, 1.8, 6], look=[0, 1.4, -2]), [C("ACOAT", 0, -4.0, to=[0.6, 1.6], e="smile"), C("DUVAL", 1.0, -4.4, to=[1.4, 1.0], e="smile"), C("SEC", 1.4, 1.6, face=-1)], [], mn=3.0, rain=1, mood="tension", ins=[I("flashes", 0.0, None)], sfx=[("camera", 0.0, 3.0)]),
        B("hotel", cam("single", "MF", side=-1, d=1.8), [C("MF", -2.6, 2.4, e="pained", wave=0.8)], ["a5_m1"], rain=1, mood="tension"),
        B("hotel", cam("two", "SEC", "MF", side=1, d=2.4), [C("SEC", -1.9, 2.2, e="stern", face=-1), C("MF", -2.6, 2.4, e="nervous", face=1), C("ACOAT", 0.6, 1.6, e="shock", face=-1)], ["a5_a1"], rain=1, mood="tension"),
        B("hotel", cam("two", "ACOAT", "MF", side=1, d=2.2), [C("ACOAT", -0.6, 1.8, e="neutral", face=-1), C("MF", -1.6, 2.1, e="pained", face=1)], ["a5_m2"], rain=1, mood="sorrow"),
        B("hotel", cam("ots", "ACOAT", "DUVAL", side=1), [C("ACOAT", -0.6, 1.8, e="neutral", face=1), C("DUVAL", 0.2, 1.5, e="stern", face=-1)], ["a5_d1"], names=["DUVAL2"], rain=1, mood="tension"),
        B("hotel", cam("single", "MF", side=-1, d=1.6), [C("MF", -1.6, 2.1, e="pained", tears=0.5, face=1)], ["a5_m3"], rain=1, mood="decision"),
        B("hotel", cam("single", "ACOAT", side=1, d=1.4, push=0.12), [C("ACOAT", -0.6, 1.8, e="nervous", face=-1)], [], mn=1.2, rain=1, mood="decision"),
    ])

    # ================================================================== A6 · the alley (25) — head, memories, tail
    seg("a6", beats=[
        B("hotel", cam("single", "ACOAT", side=1, d=1.6), [C("ACOAT", -0.6, 1.8, e="stern", face=-1), C("MF", -1.6, 2.1, e="pained", face=1)], ["a6_a1"], rain=1, mood="sorrow"),
        B("hotel", cam("wide", pos=[-3, 1.6, 10], look=[2, 1.0, 4]), [C("MF", -1.6, 2.1, e="pained"), C("ACOAT", -0.6, 1.8, to=[3.8, 5.0], e="stern")], [], mn=3.4, rain=1, mood="sorrow", sfx=[("cardoor", 2.6), ("car", 3.0)]),
        B("hotel", cam("single", "MF", side=-1, d=1.8), [C("MF", -1.6, 2.1, e="pained", tears=0.6)], [], mn=2.4, rain=1, mood="sorrow"),
        B("street", cam("wide", pos=[3, 1.8, 6.5], look=[0, 1.2, -1]), [C("MF", 0.0, -1.2, to=[4.0, 2.6], e="pained", crate=0)], [], mn=3.6, card="m1", light="overcast", rain=1, mood="sorrow"),
        B("shelter", cam("wide"), [C("MC", -1.4, -3.2, m="sit", y=0.4, e="pained"), C("MOURN2", 1.4, -0.6, m="sit", y=0.4), C("KOMSU", 4.2, -3.2, m="sit", y=0.4)], [], mn=3.6, card="m2", mood="sorrow"),
        B("bridge", cam("wide"), [C("M30", -0.4, -3.2, m="sit", y=0.05, e="pained")], [], mn=4.0, card="m3", mood="sorrow", sfx=[("fire", 0.0, 4.0)]),
        B("bridge", cam("single", "M30", side=-1, d=1.7), [C("M30", -0.4, -3.2, m="sit", y=0.05, e="pained")], [], mn=2.6, mood="sorrow"),
        B("shopr", cam("wide"), [C("M30", -0.4, 0.6, e="pained", face=0)], [], mn=3.4, card="a6", rain=1, mood="tension"),
        B("gala", cam("wide", pos=[2.5, 4.5, -6], look=[0, 1.8, -16]), GALA(ae="neutral", orb=0, tears=0)[1:], ["b01_sun"], mood="tension", tvvoice=True, ins=[I("tv", 0.0, None)], gap=0.2),
        B("shopr", cam("single", "M30", side=-1, d=1.6), [C("M30", -0.4, 0.6, e="pained", face=0)], [], mn=2.4, rain=1, mood="tension", sfx=[("applause", 0.0, 2.4, -32)]),
        B("alley", cam("wide", pos=[1, 3.6, 12], look=[0, 1.2, -4]), [C("ACOAT", -2.6, -3.0, to=[0.6, 2.0], e="neutral", orb=0.5), C("M30", 2.8, -1.8, m="sit", e="pained")], [], mn=4.4, card="a6b", rain=1, mood="tension", sfx=[("door", 0.2)]),
        B("alley", cam("single", "M30", side=-1, d=1.8), [C("M30", 2.6, -1.4, e="pained"), C("ACOAT", 0.6, 2.0, e="neutral", orb=0.5, face=1)], ["a6_m1"], rain=1, mood="tension"),
        B("alley", cam("single", "ACOAT", side=1, d=1.6), [C("ACOAT", 0.6, 2.0, e="shock", orb=0.5, face=1), C("M30", 2.6, -1.4)], [], mn=1.6, rain=1, mood="tension"),
        B("alley", cam("two", "M30", "ACOAT", side=-1, d=2.4), [C("M30", 2.0, -0.4, e="pained", face=-1), C("ACOAT", 0.6, 2.0, e="shock", orb=0.5, face=1)], ["a6_m2", "a6_a2"], rain=1, mood="tension"),
        B("alley", cam("single", "M30", side=-1, d=1.5), [C("M30", 2.0, -0.4, e="stern", face=-1)], ["a6_m3"], rain=1, mood="tension", hold=0.3),
    ])
    seg("a6_q", q=True, beats=[
        B("alley", cam("single", "M30", side=-1, d=1.6), [C("M30", 2.0, -0.4, e="pained", face=-1), C("ACOAT", 0.6, 2.0, orb=0.5)], ["a6_m4"], rain=1, mood="tension"),
        B("alley", cam("wide", pos=[3.4, 1.0, 1.0], look=[2.2, 0.9, -0.4]), [C("M30", 2.0, -0.4, e="stern", face=-1)], [], mn=2.4, rain=1, mood="tension", sfx=[("heart", 0.0, 2.4)]),
        B("alley", cam("single", "ACOAT", side=1, d=1.4, push=0.12), [C("ACOAT", 0.6, 2.0, e="nervous", orb=0.5, face=1), C("M30", 2.0, -0.4)], ["q_ozur"], rain=1, mood="decision"),
    ], fade_in=0)

    # ================================================================== endings
    STAGE = lambda ae="smile", orb=1, tears=0.3: [C("AG", 0.4, -16.2, y=1.2, e=ae, orb=orb, tears=tears)]
    seg("s1", end=1, beats=[
        B("stage", cam("single", "AG", side=1, d=1.6), STAGE(ae="smile", tears=0.6), ["s1_a"], mood="warm", crowd="up"),
        B("gala", cam("single", "MG", side=-1, d=1.8), [MG3("laugh", 0.3)], [], mn=2.2, crowd="up", mood="triumph", sfx=[("applause", 0.0, 6.0)]),
        B("gala", cam("wide", pos=[3.4, 6.4, 3.5], look=[0, 1.6, -13]), [C("MG", 0.0, -6.0, to=[0.0, -12.6], e="laugh")], [], mn=3.6, crowd="up", mood="triumph"),
        B("stage", cam("two", "AG", "MG", side=1, d=2.6), [C("AG", 0.0, -16.2, y=1.2, e="laugh", orb=1, tears=0.6), C("MG", 0.8, -16.2, y=1.2, e="laugh", orb=1, tears=0.6, face=-1)], [], mn=3.6, crowd="up", mood="triumph", confetti=0.6, flash=0.4),
        B("park", cam("wide", pos=[12, 2.2, 8], look=[6, 0.8, -2]), [C("AS", 9.2, 3.9, m="sit", e="smile", face=-1), C("MC", 9.2, 5.0, m="sit", e="smile", face=-1), C("KID1", 1.0, -4, to=[0.2, -7], run=True, e="laugh"), C("KID2", -1.6, -3, to=[-0.6, -6], run=True, e="laugh")], [], mn=4.0, card="s1", mood="nostalgia"),
        B("park", cam("single", "KID2", side=1, d=2.2), [C("KID2", -0.6, -6, e="laugh", wave=1), C("KID1", 0.2, -7, e="stern")], ["s1_k"], mood="nostalgia", ball={"from": [0.2, 0.11, -7], "to": [-0.5, 0.11, -6.1], "a": 0.6, "b": 1.2}, sfx=[("kick", 0.6)]),
        B("park", cam("two", "AS", "MC", side=-1, d=2.4), [C("AS", 9.2, 3.9, m="sit", e="laugh", face=-1), C("MC", 9.2, 5.0, m="sit", e="laugh", face=-1)], [], mn=5.4, mood="nostalgia"),
    ], fade_out=20)
    seg("s2", end=2, beats=[
        B("stage", cam("single", "AG", side=1, d=1.6), STAGE(ae="smile", tears=0), ["s2_a"], mood="tension", crowd="up"),
        B("gala", cam("single", "MG", side=-1, d=1.8), [MG3("pained", 0)], [], mn=2.4, crowd="up", mood="sorrow"),
        B("gala", cam("wide", pos=[-4, 3.2, -14], look=[0, 1.2, -6]), [C("MG", 0.0, -6.0, to=[0.6, 4.0], e="pained")], [], mn=4.0, crowd="up", mood="sorrow", sfx=[("applause", 0.0, 3.0, -28)]),
        B("stage", cam("single", "AG", side=1, d=2.0, push=-0.2), STAGE(ae="neutral", tears=0), [], mn=3.0, mood="sorrow"),
        B("gala", cam("wide", pos=[1.2, 2.2, -10.4], look=[0, 0.8, -6.0]), [], [], mn=5.6, crowd="up", mood="sorrow"),
    ], fade_out=20)
    seg("s2b", end=2, beats=[
        B("stage", cam("single", "AG", side=1, d=1.6), STAGE(ae="smile", tears=0.2), ["s2b_a"], mood="tension", crowd="up"),
        B("gala", cam("single", "MG", side=-1, d=1.8), [C("MG", 0.0, -6.0, m="sit", e="pained")], [], mn=2.6, crowd="up", mood="sorrow"),
        B("gala", cam("single", "MG", side=-1, d=1.8), [C("MG", 0.0, -6.0, m="sit", e="stern", headTilt=8)], [], mn=2.0, crowd="up", mood="sorrow"),
        B("gala", cam("wide", pos=[-4, 3.2, -14], look=[0, 1.2, -6]), [C("MG", 0.0, -6.0, to=[0.6, 4.0], e="pained")], [], mn=4.0, crowd="up", mood="sorrow"),
        B("stage", cam("single", "AG", side=1, d=2.0, push=-0.2), STAGE(ae="pained", tears=0.4), [], mn=3.0, mood="sorrow"),
        B("gala", cam("wide", pos=[1.2, 2.2, -10.4], look=[0, 0.8, -6.0]), [], [], mn=5.6, crowd="up", mood="sorrow"),
    ], fade_out=20)
    seg("s3", end=3, beats=[
        B("stage", cam("single", "AG", side=1, d=1.6), STAGE(ae="pained", tears=0.5), ["s3_a"], mood="warm", crowd="up"),
        B("gala", cam("single", "MG", side=-1, d=1.8), [MG3("pained", 0)], [], mn=2.6, crowd="up", mood="nostalgia"),
        B("gala", cam("wide", pos=[3.4, 6.4, 3.5], look=[0, 1.6, -13]), [C("MG", 0.0, -6.0, to=[0.0, -12.6], e="smile")], [], mn=3.6, crowd="up", mood="warm", sfx=[("applause", 0.0, 5.0)]),
        B("stage", cam("two", "MG", "AG", side=-1, d=2.4), [C("AG", 0.0, -16.2, y=1.2, e="smile", orb=0.5, tears=0.5), C("MG", 0.8, -16.2, y=1.2, e="smile", face=-1, wave=0.5)], ["s3_m"], crowd="up", mood="warm"),
        B("stage", cam("wide", pos=[2.5, 3.5, -6], look=[0, 1.8, -15]), [C("AG", 0.0, -16.2, y=1.2, to=[-0.6, -13.0], e="smile", orb=0.5), C("MG", 0.8, -16.2, y=1.2, to=[0.4, -13.0], e="smile")], [], mn=5.4, crowd="up", mood="warm"),
    ], fade_out=20)
    # S4: plain ("Ben çalıştım...") and "Çok geç" openings + the shared stabbing (picture goes black, sound tells it)
    seg("s4_o_ben", beats=[B("alley", cam("single", "ACOAT", side=1, d=1.5), [C("ACOAT", 0.6, 2.0, e="stern", orb=0.5, face=1), C("M30", 2.0, -0.4)], ["s4b_a"], rain=1, mood="tension")])
    seg("s4_o_gec", beats=[B("alley", cam("single", "ACOAT", side=1, d=1.5), [C("ACOAT", 0.6, 2.0, e="pained", orb=0.5, face=1), C("M30", 2.0, -0.4)], ["s4g_a"], rain=1, mood="sorrow"),
                           B("alley", cam("single", "M30", side=-1, d=1.5), [C("M30", 2.0, -0.4, e="stern", face=-1)], ["s4g_m"], rain=1, mood="tension", lead=0.8)])
    seg("s4", end=4, fade_in=0, beats=[
        B("alley", cam("single", "M30", side=-1, d=1.5), [C("M30", 2.0, -0.4, e="stern", face=-1), C("ACOAT", 0.6, 2.0)], ["s4_m"], rain=1, mood="tension"),
        B("alley", cam("single", "M30", side=-1, d=1.7), [C("M30", 2.0, -0.4, e="stern", face=-1, knife=1)], [], mn=2.4, rain=1, mood="tension", sfx=[("knife", 0.3)]),
        B("alley", cam("wide", pos=[3.4, 1.4, 1.4], look=[2.0, 1.0, -0.4]), [C("M30", 2.0, -0.4, e="stern", face=-1, knife=1)], [], mn=1.4, rain=1, mood="tension"),
        B("alley", cam("single", "ACOAT", side=1, d=1.6), [C("ACOAT", 0.6, 2.0, to=[0.4, 2.8], e="shock", orb=0.5, face=1)], [], mn=1.4, rain=1, mood="tension"),
        B("black", cam("wide"), [], [], mn=6.8, mood=None, sfx=[("stabseq", 0.2)]),
        B("black", cam("wide"), [], ["s4_n"], mn=3.0, mood="sorrow", lead=0.6, hold=1.0),
        B("black", cam("wide"), [], [], mn=3.6, mood="sorrow"),
    ])
    seg("s5", end=5, beats=[
        B("alley", cam("single", "ACOAT", side=1, d=1.5), [C("ACOAT", 0.6, 2.0, e="pained", orb=0.5, face=1, tears=0.5), C("M30", 2.0, -0.4)], ["s5_a"], rain=1, mood="sorrow"),
        B("alley", cam("single", "M30", side=-1, d=1.6), [C("M30", 2.0, -0.4, e="stern", face=-1)], [], mn=2.6, rain=1, mood="tension"),
        B("alley", cam("single", "M30", side=-1, d=1.7), [C("M30", 2.0, -0.4, e="pained", face=-1, knife=1)], [], mn=3.0, rain=1, mood="tension", sfx=[("knife", 0.2)]),
        B("alley", cam("wide", pos=[3.2, 0.9, 1.2], look=[2.0, 0.4, -0.4]), [C("M30", 2.0, -0.4, e="pained", face=-1)], [], mn=1.6, rain=1, mood="sorrow", sfx=[("knifedrop", 0.2)]),
        B("alley", cam("two", "M30", "ACOAT", side=-1, d=2.2), [C("M30", 1.6, -0.2, m="sit", e="pained", tears=1), C("ACOAT", 0.6, 1.0, e="pained", face=1)], ["s5_m"], rain=1, mood="sorrow"),
        B("alley", cam("two", "ACOAT", "M30", side=1, d=2.0), [C("M30", 1.6, -0.2, m="sit", e="pained", tears=1), C("AS", 1.0, 0.6, e="pained", face=1)], ["s5_a2"], rain=1, mood="warm"),
        B("park", cam("wide", pos=[8, 2.4, -4], look=[4.6, 1.0, -11]), [C("MKIT", 2.4, -9, e="smile", wave=0.8), C("KID1", 1.0, -10, e="laugh"), C("KID2", 3.6, -10.4, e="laugh"), C("AS", 8.0, -12.4, m="sit", e="smile", face=-1)], [], mn=4.0, card="s5", props=["school"], mood="nostalgia"),
        B("park", cam("single", "MKIT", side=-1, d=2.0), [C("MKIT", 2.4, -9, e="laugh", wave=0.8)], ["s5_m2"], props=["school"], mood="nostalgia"),
        B("park", cam("wide", pos=[10, 2.0, -9], look=[6, 1.2, -13]), [C("AS", 8.0, -12.4, m="sit", e="smile", face=-1)], [], mn=5.0, props=["school"], mood="nostalgia"),
    ], fade_out=20)
    seg("s6", end=6, beats=[
        B("stadium", cam("single", "AI", side=1, d=1.6), KK(ae="stern"), [], mn=1.6, mood="tension", ball={"from": [-0.7, 0.11, -17.6], "to": [-0.7, 0.11, -17.6], "a": 0, "b": 1}),
        B("stadium", cam("wide", pos=[-6, 3.2, -10], look=[-1, 1, -18]), KK(ae="stern"), [], mn=3.4, mood="warm", ball={"from": [-0.7, 0.11, -17.6], "to": [-22, 2.0, -16], "a": 0.3, "b": 1.6, "arc": 1.0}, sfx=[("kick", 0.3), ("boo", 1.6, 3.0), ("applause", 1.8, 4.0, -20)]),
        B("stadium", cam("single", "M24", side=-1, d=1.8), [C("M24", 1.0, -16, m="sit", e="smile", wave=0.8), C("DOC", 1.8, -15.4)], [], mn=2.6, mood="warm"),
        B("stadium", cam("wide", pos=[0, 18, 10], look=[0, 0, -26]), [C("ATL", 0, -24, e="laugh", wave=1), C("ATL2", 1.4, -24.6, e="laugh", wave=1)], ["s6_n"], mood="triumph", confetti=0.5, sfx=[("roar", 0.4, 4.0)]),
        B("stadium", cam("two", "M24", "AI", side=-1, d=2.2), [C("M24", 0.6, -31, e="smile", crutch=1, face=-1), C("AI", -0.5, -31, e="smile", face=1)], ["s6_m", "s6_a"], mood="warm"),
        B("stadium", cam("two", "AI", "M24", side=1, d=1.8), [C("M24", 0.3, -31, e="laugh", crutch=1, wave=0.6), C("AI", -0.3, -31, e="laugh", wave=0.6)], [], mn=2.4, mood="warm"),
        B("black", cam("wide"), [], [], mn=6.2, card="s6", ins=[I("news", 0.0, None, mast=("SPOR GÜNDEMİ", "SPORTS DAILY"), date=("Pazartesi", "Monday"), head=("KUPAYI KAYBETTİ, HERKESİ KAZANDI", "HE LOST THE CUP AND WON EVERYONE OVER"), photo="duo")], mood="warm", sfx=[("paper", 0.2)]),
    ])
    seg("s7", end=7, beats=[
        B("stadium", cam("track", "AI", side=-1), [C("AI", -1.0, -17.2, to=[-0.6, -27], run=True, e="stern"), C("M24", 1.0, -16, m="sit", e="pained")], [], mn=3.0, mood="tension",
          ball={"from": [-0.7, 0.11, -17.6], "to": [-0.4, 0.11, -27.4], "a": 0, "b": 2.6}, sfx=[("kick", 0.4), ("kick", 1.4)]),
        B("stadium", cam("wide", pos=[-6, 3.5, -12], look=[0, 1.6, -32]), [C("AI", -0.6, -27, e="stern"), C("OPPK", 0, -33.4, to=[1.8, -33.4], e="shock")], ["s7_g"], mood="triumph", tvvoice=True,
          ball={"from": [-0.4, 0.11, -27.4], "to": [-1.6, 1.0, -34.3], "a": 0.3, "b": 0.9, "arc": 0.2}, sfx=[("kick", 0.3), ("net", 0.9), ("roar", 0.9, 4.0)]),
        B("stadium", cam("wide", pos=[6, 3.0, -8], look=[0.8, 0.8, -16]), [C("M24", 1.0, -16, m="sit", e="pained"), C("DOC", 1.8, -15.4, e="nervous"), C("IMP", -3, -24, e="laugh", wave=1)], [], mn=3.0, confetti=0.4, mood="sorrow"),
        B("gala", cam("wide", pos=[2.5, 4.5, -6], look=[0, 1.8, -16]), GALA(ae="neutral", orb=0, tears=0)[1:], ["s7_sun"], card="s7", mood="tension", gap=0.2),
        B("stage", cam("single", "AG", side=1, d=1.6), STAGE(ae="smile", tears=0), [], mn=2.4, crowd="up", mood="tension", sfx=[("applause", 0.0, 2.4)]),
        B("hotelroom", cam("wide"), [C("AS", 1.4, -2.0, m="sit", y=0.5, e="neutral", phone=0.5)], [], mn=2.8, card="s7b", mood="sorrow"),
        B("black", cam("wide"), [], [], mn=4.6, ins=[I("phone", 0.0, None, mode="msg", who="Michael", msgs=[], typing=("Michael, nasılsın?", "Michael, how are you?"), typeEnd=40, delStart=80, fade=4)], mood="sorrow", sfx=[("typing", 0.4, 1.4)]),
        B("hospital", cam("wide", pos=[0.6, 1.9, 3.5], look=[1.6, 1.4, -2.4]), [C("M24", 1.4, -2.4, m="sit", y=0.4, e="pained")], [], mn=3.2, card="s7c", mood="sorrow", sfx=[("tvoff", 2.6)]),
        B("hospital", cam("single", "M24", side=-1, d=1.6), [C("M24", 1.4, -2.4, m="sit", y=0.4, e="pained")], [], mn=4.6, mood="sorrow", light="dorm"),
    ], fade_out=20)
    seg("s8", end=8, beats=[
        B("hotel", cam("single", "ACOAT", side=1, d=1.6), [C("ACOAT", -0.6, 1.8, e="smile", face=-1), C("MF", -1.6, 2.1, e="shock", face=1)], ["s8_a"], rain=1, mood="warm"),
        B("hotel", cam("single", "DUVAL", side=1, d=1.6), [C("DUVAL", 0.2, 1.5, e="stern", face=-1, headTilt=-10)], [], mn=1.8, rain=1, mood="warm"),
        B("hotel", cam("two", "MF", "ACOAT", side=-1, d=2.0), [C("ACOAT", -0.6, 1.8, e="smile", face=-1, wave=0.5), C("MF", -1.3, 2.0, e="pained", tears=0.8, face=1)], [], mn=2.8, rain=1, mood="warm"),
        B("gala", cam("wide", pos=[2.5, 4.5, -6], look=[0, 1.8, -16]), GALA(ae="neutral", orb=0, tears=0)[1:], ["b01_sun"], card="s8", mood="triumph", gap=0.2),
        B("stage", cam("single", "AG", side=1, d=1.6), STAGE(ae="laugh", tears=0.3), [], mn=2.6, crowd="up", mood="triumph", sfx=[("applause", 0.0, 2.6)]),
        B("alley", cam("wide", pos=[1, 3.0, 12], look=[0, 1.2, -4]), [C("ACOAT", -2.6, -3.0, to=[0.4, 0.6], e="smile", orb=0.5), C("MKIT", 0.8, 0.8, e="smile", umbrella=1, face=-1)], [], mn=4.0, rain=1, mood="warm", sfx=[("door", 0.2)]),
        B("alley", cam("two", "MKIT", "ACOAT", side=-1, d=2.0), [C("ACOAT", 0.0, 0.6, e="laugh", orb=0.5, face=1), C("MKIT", 0.8, 0.8, umbrella=1, face=-1)], ["s8_m"], rain=1, mood="warm"),
        B("alley", cam("wide", pos=[0.4, 2.2, -6], look=[0.4, 1.2, 4]), [C("ACOAT", 0.0, 0.6, to=[0.0, 9.0], e="laugh", orb=0.5), C("MKIT", 0.7, 0.8, to=[0.7, 9.2], umbrella=1, e="laugh")], [], mn=5.6, rain=1, mood="warm"),
    ], fade_out=20)

    # ================================================================== v2.1 staging: entrances, ambience, reactions (no new dialogue)
    X = seg.ext
    # B02-Ş: the kids carry the scorer, the scouts write a name; before the question, the scouts wait and Michael looks down
    X("b02s", 3, [B("park", cam("wide", pos=[-5, 2.4, -3], look=[0, 1.0, -8]), [C("A10", -0.4, -7.6, e="laugh", wave=1), C("KID3", 0.6, -8.0, e="laugh", wave=1), C("TEO", -1.4, -8.2, e="pained"), C("KEEP", 1.6, -9.0, e="pained")], [], mn=3.2, mood="triumph", sfx=[("cheer", 0.0, 3.0)]),
                  B("park", cam("two", "LEON", "BRUNO", side=-1, d=2.6), [C("LEON", 9.2, 3.9, m="sit", e="smile", face=-1, phone=0.4), C("BRUNO", 9.2, 5.0, m="sit", e="neutral", face=-1)], [], mn=3.0, mood="warm", sfx=[("pen", 0.6)])])
    X("b02s", 8, [B("park", cam("two", "LEON", "BRUNO", side=-1, d=3.0), PK2("nervous", "pained", le="neutral"), [], mn=2.6, mood="tension"),
                  B("park", cam("single", "M10", side=-1, d=1.7), PK2("nervous", "pained"), [], mn=2.4, mood="sorrow")])
    # B02-P: the scouts note both names; the walk home at sunset
    X("b02p", 3, [B("park", cam("two", "LEON", "BRUNO", side=-1, d=2.6), [C("LEON", 9.2, 3.9, m="sit", e="smile", face=-1), C("BRUNO", 9.2, 5.0, m="sit", e="smile", face=-1)], [], mn=3.0, mood="warm", sfx=[("pen", 0.6)])])
    X("b02p", 7, [B("street", cam("wide", pos=[6.5, 1.9, 2.5], look=[0, 1.1, -0.5]), [C("A10", 5.0, 3.5, to=[-0.4, -0.6], e="laugh"), C("M10", 5.8, 3.8, to=[0.4, -0.6], e="laugh", wave=0.5)], [], mn=4.2, card="steps", light="golden", mood="nostalgia", sfx=[("steps", 0.2, 3.6)])])
    # B03: Anton & Michael arrive at the academy gate for the first time
    X("b03", 1, [B("academy", cam("wide", pos=[-3, 1.8, 40], look=[0, 1.4, 30]), [C("A15", -0.8, 38, to=[-0.6, 31], e="nervous"), C("M15", 0.6, 38.4, to=[0.4, 31.2], e="smile")], [], mn=3.6, rain=1, mood="nostalgia", sfx=[("steps", 0.2, 3.2)])])
    # B04: training before the tournament: Michael lands badly and hides it
    X("b04", 1, [B("academy", cam("track", "M15", side=1, d=3.0), [C("M15", 1.2, 8, to=[0.8, -4], run=True, e="stern"), C("A15", -1.6, 6, to=[-1.2, -2], run=True, e="stern"), C("KIDT", 0.4, -6, to=[0.8, -3.6], run=True)], [], mn=3.4, card="next", mood="tension", sfx=[("kick", 0.6), ("kick", 1.8), ("thud", 3.0)]),
                 B("academy", cam("single", "M15", side=-1, d=1.8), [C("M15", 0.8, -4, m="sit", e="pained", tears=0.3)], [], mn=2.6, mood="tension", sfx=[("groan", 0.2)]),
                 B("academy", cam("track", "M15", side=1, d=3.2), [C("M15", 0.8, -4, to=[2.6, 2.0], e="stern"), C("STERN", -14, -12, e="stern")], [], mn=3.4, mood="tension")])
    # B05: Anton walks down the corridor and knocks; the contract on the desk
    X("b05", 0, [B("corridor", cam("wide", pos=[0.4, 1.7, 7], look=[0, 1.3, -4]), [C("A15", 0.4, 5.5, to=[0.2, -2.0], e="nervous"), C("M15", 1.2, -1.5, m="sit", y=0.0, e="nervous")], [], mn=4.0, mood="tension", sfx=[("steps", 0.2, 3.2), ("door", 3.6)])])
    X("b05", 3, [B("office", cam("wide", pos=[0.3, 1.6, -0.6], look=[-0.2, 0.85, -1.4]), OFFC(), [], mn=2.6, mood="tension", sfx=[("paper", 0.4)])])
    # B07: Anton steps onto the rooftop, Duval stands to greet him
    X("b07", 0, [B("restaurant", cam("wide"), [C("DUVAL", -0.8, -1.6, e="smile", face=1, wave=0.6), C("AS", 3.0, 2.0, to=[0.8, -1.0], e="neutral")], [], mn=4.0, mood="tension", sfx=[("steps", 0.2, 3.0), ("glass", 2.4)])])
    # B09: Michael comes on as a substitute after his injury
    X("b09", 1, [B("stadium", cam("wide", pos=[16, 2.0, -6], look=[12, 1.2, -8]), [C("M24", 13.2, -8, to=[9.0, -8.4], run=True, e="stern"), C("ATL2", 9.0, -8.6, to=[13.2, -8.0], e="neutral")], [], mn=3.6, mood="tension", sfx=[("applause", 0.0, 3.0, -24)]),
                 B("stadium", cam("single", "A24", side=1, d=1.8), [C("A24", 0, -10, e="smile", wave=0.6)], [], mn=2.0, mood="warm")])
    # B10: final day: the stadium fills, players change, Duval walks in
    X("b10", 0, [B("gate", cam("wide"), [C("FAN", -2.2, 1.0, to=[-1.0, -1.6]), C("FAN2", 2.0, 2.0, to=[0.9, -1.6]), C("FAN", 3.2, 3.0, to=[1.8, -0.8]), C("FAN2", -3.0, 3.6, to=[-1.4, -0.4])], [], mn=3.6, mood="tension", sfx=[("crowdout", 0.0, 3.6)]),
                 B("locker", cam("wide", pos=[3.6, 1.8, 3.4], look=[-1.5, 1.0, -2.8]), [C("M24", -0.8, -2.6, m="sit", e="neutral"), C("ATL", -2.4, -3.0, m="sit"), C("ATL2", 1.8, -3.0, m="sit"), C("A24", 2.6, -0.8, e="neutral", face=-1)], [], mn=3.4, mood="tension")])
    X("b10", 2, [B("locker", cam("single", "M24", side=-1, d=1.8), [C("M24", -0.8, -2.6, m="sit", e="pained", face=1)], [], mn=2.6, mood="tension")])
    # B11: the teams walk out, the clock, the last minutes
    X("b11", 1, [B("stadium", cam("wide", pos=[0, 3, 14], look=[0, 1.4, 0]), [C("A24", -0.8, 6, to=[-0.8, -2], e="stern"), C("M24", 0.8, 6.4, to=[0.8, -1.6], e="stern"), C("ATL", -2.2, 7.0, to=[-2.2, -1.0]), C("ATL2", 2.2, 7.2, to=[2.2, -0.8])], [], mn=4.0, mood="tension", sfx=[("roar", 0.0, 4.0)]),
                 B("stadium", cam("two", "A24", "M24", side=1, d=2.2), [C("A24", -0.4, -2, e="nervous", face=1), C("M24", 0.4, -1.6, e="nervous", face=-1)], [], mn=2.6, mood="tension")])
    # B12: the gala fills; Michael comes in and takes his seat
    X("b12", 1, [B("gala", cam("wide", pos=[-4, 3.2, -2], look=[0, 1.2, -8]), [C("MG", -3.0, 0.0, to=[0.0, -6.0], e="smile"), C("AG", -1.6, -8.6, m="sit", e="smile")], [], mn=4.2, crowd="up", mood="nostalgia", sfx=[("steps", 0.2, 3.6)]),
                 B("gala", cam("two", "AG", "MG", side=1, d=3.2), [C("AG", -1.6, -8.6, m="sit", e="smile", wave=0.6), MG3("smile", 0.6)], [], mn=2.6, crowd="up", mood="warm")])
    # B11K: the walk-out, Anton in Imperia colours facing Atlas
    X("b11k", 1, [B("stadium", cam("two", "AI", "M24", side=1, d=2.6), [C("AI", -0.6, -2, e="stern", face=1), C("M24", 0.6, -2.2, e="stern", face=-1)], [], mn=3.4, mood="tension", sfx=[("whistle", 2.6, 1)])])
    # A1: the park in the evening, Michael alone
    X("a1", 2, [B("parks", cam("wide", pos=[-6, 4, 10], look=[0, 0.8, -8]), [C("M10", 0.6, -8.4, e="neutral", phone=0.5)], [], mn=3.4, light="streetnight", mood="sorrow")])
    # A3: the crowd outside the stadium; Michael checks his pockets; Anton laces up in the tunnel
    X("a3", 1, [B("gate", cam("single", "MW", side=-1, d=1.8), [C("MW", 0.4, -0.4, e="nervous")], [], mn=2.6, mood="tension"),
                B("gate", cam("wide", pos=[1.0, 2.2, 6], look=[0, 2.0, -3]), [C("FAN", -2.2, 3.0, to=[-1.0, -1.6]), C("FAN2", 2.0, 3.0, to=[0.9, -1.6]), C("MW", 0.4, -0.4, e="pained"), C("GUV", 0.0, -1.4)], [], mn=3.0, mood="tension", sfx=[("crowdout", 0.0, 3.0)])])
    X("a3", 3, [B("corridor", cam("single", "A19", side=1, d=1.7), [C("A19", 0.4, -2.0, e="stern", face=1)], [], mn=2.6, mood="tension", sfx=[("chant", 0.0, 2.6, -30)])])
    # endings: let them land
    X("s1", "end", [B("park", cam("wide", pos=[-6, 22, 22], look=[-3, 0, -2], pos2=[-4, 12, 14], look2=[0, 0, -3]), [C("KID1", 1.0, -4, to=[0.2, -7], run=True, e="laugh"), C("KID2", -1.6, -3, to=[-0.6, -6], run=True, e="laugh"), C("AS", 9.2, 3.9, m="sit", e="smile", face=-1), C("MC", 9.2, 5.0, m="sit", e="smile", face=-1)], [], mn=5.0, mood="nostalgia")])
    X("s2", "end", [B("hotelroom", cam("wide"), [C("AS", 1.4, -2.0, m="sit", y=0.5, e="neutral")], [], mn=4.0, card="s7b", mood="sorrow"),
                    B("hotelroom", cam("single", "AS", side=1, d=1.8), [C("AS", 1.4, -2.0, m="sit", y=0.5, e="pained")], [], mn=3.2, mood="sorrow"),
                    B("parks", cam("wide", pos=[-6, 4, 10], look=[0, 0.8, -8]), [C("MC", 0.6, -8.4, e="pained")], [], mn=4.6, light="streetnight", mood="sorrow", ball={"from": [0.35, 0.11, -8.2], "to": [0.6, 0.11, -11], "a": 0.8, "b": 2.2}, sfx=[("kick", 0.8)])])
    X("s2b", "end", [B("hotelroom", cam("wide"), [C("AS", 1.4, -2.0, m="sit", y=0.5, e="neutral")], [], mn=4.0, card="s7b", mood="sorrow"),
                     B("parks", cam("wide", pos=[-6, 4, 10], look=[0, 0.8, -8]), [C("MC", 0.6, -8.4, e="pained", medal=1)], [], mn=4.6, light="streetnight", mood="sorrow")])
    X("s3", "end", [B("park", cam("wide", pos=[-6, 6, 12], look=[0, 0.6, -6]), [C("AS", -0.6, -5, to=[0.2, -7.6], run=True, e="laugh"), C("MC", 1.6, -6, to=[1.2, -8.6], run=True, e="laugh")], [], mn=5.0, card="s1", mood="nostalgia",
                       ball={"from": [-0.4, 0.11, -5.4], "to": [1.2, 0.11, -8.4], "a": 0.4, "b": 2.8}, sfx=[("kick", 0.4), ("kick", 1.4), ("kick", 2.6)]),
                    B("park", cam("two", "MC", "AS", side=-1, d=2.0), [C("MC", 1.0, -8.6, e="laugh", face=-1), C("AS", 0.0, -8.4, e="laugh", face=1)], [], mn=3.6, mood="nostalgia")])
    X("s6", 3, [B("stadium", cam("wide", pos=[0, 3.0, -16], look=[0, 1.2, -33]), [C("ATL", 0, -22, e="stern"), C("OPPK", 0, -33.6, to=[2.4, -33.6], e="nervous")], [], mn=3.4, mood="tension",
                  ball={"from": [0, 0.11, -23.0], "to": [-1.8, 0.8, -34.2], "a": 1.0, "b": 1.6, "arc": 0.3}, sfx=[("kick", 1.0), ("net", 1.6), ("roar", 1.6, 3.0)])])
    X("s6", 5, [B("stadium", cam("group", "ATL", "M24", d=3.4), [C("ATL", -0.6, -27, e="laugh", wave=1), C("ATL2", 0.8, -27.2, e="laugh", wave=1), C("M24", 0.0, -26.6, e="laugh", crutch=1, wave=0.8)], [], mn=3.4, confetti=0.8, mood="triumph", sfx=[("roar", 0.0, 3.4)])])
    X("s5", "end", [B("park", cam("two", "MKIT", "KID1", side=-1, d=2.6), [C("MKIT", 2.4, -9, e="laugh", wave=0.8), C("KID1", 1.0, -10, e="laugh")], [], mn=3.4, props=["school"], mood="nostalgia",
                       ball={"from": [1.2, 0.11, -9.8], "to": [2.2, 0.11, -9.2], "a": 0.6, "b": 1.4}, sfx=[("kick", 0.6)])])
    X("b05", 2, [B("corridor", cam("wide", pos=[-0.6, 1.5, 2.6], look=[1.2, 0.9, -1.5]), [C("M15", 1.2, -1.5, m="sit", y=0.0, e="nervous", look=1)], [], mn=2.8, mood="tension"),
                 B("office", cam("single", "A15", side=1, d=1.6), OFFC(ae="pained"), [], mn=2.6, mood="tension")])
    X("b10", 3, [B("locker", cam("group", "M24", "ATL", d=3.0), [C("M24", -0.8, -2.6, m="sit", e="nervous"), C("ATL", -2.4, -3.0, m="sit", e="stern"), C("ATL2", 1.8, -3.0, m="sit", e="stern")], [], mn=3.0, mood="tension", sfx=[("chant", 0.0, 3.0, -32)])])
    X("b10", 2, [B("corridor", cam("wide", pos=[0.4, 1.7, 7], look=[0, 1.3, -4]), [C("DUVAL", 1.4, -1.6, to=[0.8, 6.0], e="smile"), C("A24", 0.4, -1.4, e="pained", face=1)], [], mn=3.0, mood="tension", sfx=[("steps", 0.2, 2.6)])])
    X("b11k", 0, [B("stadium", cam("wide", pos=[0, 30, 56], look=[0, 0, -4], pos2=[0, 18, 26], look2=[0, 0, -6]), [C("AI", -0.6, -2, e="stern"), C("M24", 0.6, -2.2, e="stern")], [], mn=4.0, mood="tension", sfx=[("chant", 0.0, 4.0)])])
    X("b12", 3, [B("stage", cam("wide", pos=[2.5, 3.5, -6], look=[0, 1.8, -15]), [C("AG", -0.6, -13.0, to=[0.4, -16.2], y=1.2, e="smile")], [], mn=3.0, crowd="up", mood="warm", sfx=[("applause", 0.0, 3.0, -24)])])
    SHOPWALK = lambda e="pained", medal=0: B("shopr", cam("wide"), [C("MC", -3.0, 0.8, to=[2.6, 0.8], e=e, medal=medal)], [], mn=4.6, rain=1, mood="sorrow", sfx=[("steps", 0.2, 4.2)])
    X("s2", 5, [SHOPWALK()])
    X("s2b", 6, [SHOPWALK(medal=1)])
    X("s6", 7, [B("stadium", cam("wide", pos=[3, 2.2, 6], look=[0, 1.0, -2]), [C("M24", 0.4, -2, m="sit", e="smile", crutch=1), C("AI", -0.4, -2.1, m="sit", e="smile")], [], mn=4.4, light="streetnight", mood="warm")])
