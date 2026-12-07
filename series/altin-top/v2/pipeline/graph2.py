# ALTIN TOP v2 game graph: which rendered segments make each node video, the spoken question, 2 options (exact
# senaryo_v2.md wording), next node, BAĞ delta, flags, auto branches, memory clips. Consumed by assemble2.py.
T = lambda tr, en: {"tr": tr, "en": en}
def O(key, tr, en, nxt, bond=0, set_=(), branch=()):
    return {"key": key, "label": T(tr, en), "next": nxt, "bond": bond, "set": list(set_), "branch": [{"if": c, "next": n} for c, n in branch]}

TITLES = {
 "B01": T("Altın Küre", "The Golden Orb"), "B02": T("Banktaki Adamlar", "The Men on the Bench"), "B03": T("Atlas Akademisi", "Atlas Academy"),
 "B04": T("Saklanan Sakatlık", "The Hidden Injury"), "B05": T("Tek Sözleşme", "One Contract"), "B06": T("İlk Maç", "The First Match"),
 "B07": T("Imperia'nın Teklifi", "Imperia's Offer"), "B08": T("Sakatlık", "The Injury"), "B09": T("Yarı Final Penaltısı", "The Semi-Final Penalty"),
 "B10": T("Final Öncesi", "Before the Final"), "B11": T("Final: Son Hücum", "The Final: Last Attack"), "B12": T("Altın Küre", "The Golden Orb"),
 "B11K": T("Final: Karşı Karşıya", "The Final: Face to Face"), "A1": T("Sesli Mesaj", "The Voice Message"), "A2": T("Fabrika Kapandı", "The Factory Closed"),
 "A3": T("Stadyum Kapısı", "The Stadium Gate"), "A4": T("Canlı Yayın", "Live on TV"), "A5": T("Yardım Gecesi", "The Charity Night"), "A6": T("Ara Sokak", "The Alley"),
}
ENDT = {1: T("Senin Sayende", "Because of You"), 2: T("Boş Koltuk", "The Empty Seat"), 3: T("Geç Gelen Teşekkür", "A Late Thank-You"), 4: T("Bedel", "The Price"),
        5: T("Geç Kalan Özür", "A Late Apology"), 6: T("Taca Giden Top", "The Ball Out of Play"), 7: T("Yalnız Zirve", "Alone at the Top"), 8: T("Şemsiye", "The Umbrella")}

N = []   # node dicts in play order
def ep(id_, segs, title, q=None, options=None, **kw):
    N.append({"id": id_, "kind": "ep", "segs": segs, "title": TITLES[title], "q": q, "options": options or [], **kw})
def end(id_, segs, n):
    N.append({"id": id_, "kind": "end", "segs": segs, "title": ENDT[n], "ending": n})

# question line ids (the spoken question is the last sentence of these lines)
ep("B01", ["b01"], "B01", "b01_q", [O("a", "Şutu kendim çekerim", "I'll take the shot myself", "B02S", 0, ["SUT"]),
                                    O("b", "Michael'a pas veririm", "I'll pass to Michael", "B02P", 2, ["PAS"])])
ep("B02S", ["b02s"], "B02", "b02s_m2", [O("a", "Michael da gelsin, yoksa ben de gelmem", "Michael comes too, or I don't come", "B03_gelsin", 1, ["GELSIN"]),
                                       O("b", "Beni seçtiler, Michael", "They picked me, Michael", "A1", -3, ["SECTILER"])])
ep("B02P", ["b02p"], "B02", "b02p_m2", [O("a", "Söz veriyorum", "I promise", "B03_soz", 1, ["SOZ"]),
                                       O("b", "Söz veremem, orada her şey değişebilir", "I can't promise, everything could change there", "B03_sozyok", 0)])
B03O = [O("a", "Michael'la oynamak istiyorum", "I want to play with Michael", "B04_itiraz", 1),
        O("b", "Yok hocam, siz bilirsiniz", "No, coach. It's your call", "B04_sizbilir", -1, ["SIZBILIR"])]
for v in ("gelsin", "soz", "sozyok"): ep(f"B03_{v}", [f"b03_o_{v}", "b03"], "B03", "b03_s2", B03O)
B04O = [O("a", "Söylemem, sır aramızda", "I won't tell, it stays between us", "B05_sus", 0, ["SAKATLIK"], [("SOZ", "B05_sus_soz")]),
        O("b", "Stern'e söylemem lazım", "I have to tell Stern", "B05_soyle", 1, [], [("SOZ", "B05_soyle_soz")])]
for v in ("itiraz", "sizbilir"): ep(f"B04_{v}", [f"b04_o_{v}", "b04"], "B04", "b04_m2", B04O)
def b05o(soz):
    return [O("a", "Michael olmadan imzalamam", "I won't sign without Michael", "B06", 2),
            O("b", "İmzalıyorum", "I'm signing", "A2_imza_soz" if soz else "A2_imza", -3 if soz else -2, ["IMZA"])]
for v in ("sus", "soyle"):
    ep(f"B05_{v}", [f"b05_o_{v}", "b05", "b05_q"], "B05", "b05_s2", b05o(False))
    ep(f"B05_{v}_soz", [f"b05_o_{v}", "b05", "b05_soz", "b05_q"], "B05", "b05_s2", b05o(True))
ep("B06", ["b06_o", "b06"], "B06", "b06_r1", [O("a", "Kendim vururum", "I'll take it myself", "B07_kendim", 0),
                                             O("b", "Michael'la verkaç yaparız", "Michael and I will do the one-two", "B07_verkac", 1)])
B07O = [O("a", "Atlas'ta kalırım", "I'll stay at Atlas", "B08_kal", 0, [], [("SAKATLIK", "B08_kal_s")]),
        O("b", "Imperia'ya giderim", "I'll go to Imperia", "B08_imp", -1, [], [("SAKATLIK", "B08_imp_s")])]
for v in ("kendim", "verkac"): ep(f"B07_{v}", [f"b07_o_{v}", "b07"], "B07", "b07_d3", B07O)
KALO = [O("a", "Michael'ın yanındayım", "I'm standing by Michael", "B09_yan", 2, ["YANINDA"]), O("b", "Bu benim işim değil", "This isn't my business", "B09_degil", -2, ["DEGIL"])]
IMPO = [O("a", "Michael'ın yanındayım", "I'm standing by Michael", "B11K_yan", 2), O("b", "Bu benim işim değil", "This isn't my business", "B11K_degil", -2)]
ep("B08_kal", ["b08_o_kal", "b08", "b08_doc_n", "b08_w", "b08_end_kal"], "B08", "b08_q", KALO)
ep("B08_kal_s", ["b08_o_kal", "b08", "b08_doc_s", "b08_w", "b08_end_kal"], "B08", "b08_q", KALO)
ep("B08_imp", ["b08_o_imp", "b08", "b08_doc_n", "b08_end_imp"], "B08", "b08_q", IMPO)
ep("B08_imp_s", ["b08_o_imp", "b08", "b08_doc_s", "b08_end_imp"], "B08", "b08_q", IMPO)
B09O = [O("a", "Al, sen at", "Here, you take it", "B10_alsen", 1, ["PENVER"]), O("b", "Hayır, ben atacağım", "No, I'm taking it", "B10_ben", -1, ["PENBEN"])]
for v in ("yan", "degil"): ep(f"B09_{v}", [f"b09_o_{v}", "b09"], "B09", "b09_m1", B09O)
B10O = [O("a", "Kim boştaysa ona ver. Takım kazansın", "Give it to whoever's open. Let the team win", "B11_bos", 2, ["BOSTA"]),
        O("b", "Bana ver. Altın Küre bu golle belli olacak", "Give it to me. This goal decides the Golden Orb", "B11_banaver", -2, ["BANAVER"])]
for v in ("alsen", "ben"): ep(f"B10_{v}", [f"b10_o_{v}", "b10"], "B10", "b10_m1", B10O)
B11BR = [{"if": "BAG>=3 && PAS", "next": "B11P_pas"}, {"if": "BAG>=3", "next": "B11P_sut"}]
ep("B11_bos", ["b11_o_bos", "b11"], "B11", next="B11N", branch=B11BR)
ep("B11_banaver", ["b11_o_bana", "b11"], "B11", next="B11N", branch=B11BR)
CL_P = [("m_p_pas", "PAS"), ("m_p_gelsin", "GELSIN"), ("m_p_yan", "YANINDA"), ("m_p_imza", "!YANINDA"), ("m_p_bos", "BOSTA"), ("m_p_pen", "PENVER && !BOSTA")]
ep("B11P_pas", ["b11p_pas"], "B11", next="B12", clips=CL_P, clips_first=True)
ep("B11P_sut", ["b11p_sut"], "B11", next="B12", clips=CL_P, clips_first=True)
ep("B11N", ["b11n"], "B11", next="B11NQ", clips=[("m_n_sut", "SUT"), ("m_n_stern", "SIZBILIR"), ("m_n_hast", "DEGIL"), ("m_n_pen", "PENBEN"), ("m_n_bana", "BANAVER")])
ep("B11NQ", ["b11n_q"], "B11", "q_ozur", [O("a", "Özür dilerim, haklısın", "I'm sorry, you're right", "B12_ozur", 2, ["OZUR"]),
                                         O("b", "Kupayı kazandık, bunu büyütme", "We won the cup, don't make a big deal of it", "B12_buyutme", -1)])
B12B = ("b", "Sadece kendi hikâyemi anlatırım", "I'll only tell my own story", "S2")
ep("B12", ["b12"], "B12", "b12_q", [O("a", "Michael'ı sahneye çağırırım", "I'll call Michael up to the stage", "S1"), O(*B12B)])
ep("B12_ozur", ["b12_o_ozur", "b12"], "B12", "b12_q", [O("a", "Michael'ı sahneye çağırırım", "I'll call Michael up to the stage", "S3"), O(*B12B)])
ep("B12_buyutme", ["b12_o_buyutme", "b12"], "B12", "b12_q", [O("a", "Michael'ı sahneye çağırırım", "I'll call Michael up to the stage", "S2B"), O(*B12B)])
B11KO = [O("a", "Topu taca at", "Kick the ball out", "S6"), O("b", "Devam et, golü at", "Play on and score", "S7")]
for v in ("yan", "degil"): ep(f"B11K_{v}", [f"b11k_o_{v}", "b11k"], "B11K", "b11k_q", B11KO)
# ---- separate path
ep("A1", ["a1_o", "a1"], "A1", "a1_q", [O("a", "Cevap veririm", "I'll answer", "A2_cevap", 1), O("b", "Görmezden gelirim", "I'll ignore it", "A2_gormez", -1, ["GORMEZ"])])
A2O = [O("a", "Otobüsü durdurur, inerim", "I'll stop the bus and get off", "A3_in", 2), O("b", "Otobüste kalırım", "I'll stay on the bus", "A3_kal", -1, ["OTOBUS"])]
for v in ("cevap", "gormez", "imza", "imza_soz"): ep(f"A2_{v}", [f"a2_o_{v}", "a2"], "A2", "a2_q", A2O)
A3O = [O("a", "Evet, onu içeri alın", "Yes, let him in", "A4_alin", 1), O("b", "Şimdi olmaz, maçım var", "Not now, I have a match", "A4_olmaz", -1, ["SIMDI"])]
for v in ("in", "kal"): ep(f"A3_{v}", [f"a3_o_{v}", "a3"], "A3", "a3_f1", A3O)
A4O = [O("a", "Michael'ın boş olduğunu anlatırım", "I'll say Michael was wide open", "A5_anlat", 2), O("b", "Golü tek başıma attım derim", "I'll say I scored it on my own", "A5_tek", -1, ["TEK"])]
for v in ("alin", "olmaz"): ep(f"A4_{v}", [f"a4_o_{v}", "a4"], "A4", "a4_q", A4O)
A5O = [O("a", "Yardım ederim", "I'll help", "S8", 2), O("b", "Herkese yardım edemem, Michael", "I can't help everyone, Michael", "A6", -2)]
for v in ("anlat", "tek"): ep(f"A5_{v}", [f"a5_o_{v}", "a5"], "A5", "a5_m3", A5O)
ep("A6", ["a6"], "A6", next="A6Q", clips=[("m_a_sectiler", "SECTILER"), ("m_a_imza", "IMZA"), ("m_a_gormez", "GORMEZ"), ("m_a_otobus", "OTOBUS"),
                                          ("m_a_simdi", "SIMDI"), ("m_a_tek", "TEK"), ("m_a_herkese", None)])
ep("A6Q", ["a6_q"], "A6", "q_ozur", [O("a", "Özür dilerim, haksızdım", "I'm sorry, I was wrong", "S4G", 0, [], [("BAG>=-3", "S5")]),
                                    O("b", "Ben çalıştım, sen vazgeçtin", "I worked. You gave up", "S4")])
# ---- endings
end("S1", ["s1"], 1); end("S2", ["s2"], 2); end("S2B", ["s2b"], 2); end("S3", ["s3"], 3)
end("S4", ["s4_o_ben", "s4"], 4); end("S4G", ["s4_o_gec", "s4"], 4); end("S5", ["s5"], 5)
end("S6", ["s6"], 6); end("S7", ["s7"], 7); end("S8", ["s8"], 8)

CLIPS = sorted({c for n in N for c, _ in n.get("clips", [])})
SEGS_USED = sorted({s for n in N for s in n["segs"]} | set(CLIPS))
