# ALTIN TOP v2: every spoken line (id, speaker, TR, EN). Text in [brackets] is a delivery tag for ElevenLabs v4 and
# is stripped from subtitles. Source of truth for the words: Zombi/altin-top/senaryo_v2.md (approved 2026-12-07).
# Speakers map to voices in VOICES. Lines are reused across openings/memory clips by id.
L = []
def l(id_, sp, tr, en): L.append((id_, sp, tr, en))

# ---------------------------------------------------------------- B01
l("b01_sun", "SUN", "[grand, building] Yılın en iyi futbolcusu ödülü, Altın Küre... [triumphant, shouting] Atlas Spor Kulübü'nden Anton Criston'a gidiyor!",
  "[grand, building] The award for the best player of the year, the Golden Orb... [triumphant, shouting] goes to Anton Criston of Atlas Sports Club!")
l("b01_n1", "NARR", "[hushed] Herkes onun adını bu gece öğrendi. [warm, nostalgic] Ama hikâye on beş yıl önce, mahalledeki küçük bir parkta başladı.",
  "[hushed] Everyone learned his name tonight. [warm, nostalgic] But the story began fifteen years earlier, in a small neighbourhood park.")
l("b01_n2", "NARR", "[warm] Bu Anton. On yaşında.", "[warm] This is Anton. He's ten years old.")
l("b01_n3", "NARR", "[warm] Bu da Michael. Anton'un en yakın arkadaşı. Aynı apartmanda büyüdüler.", "[warm] And this is Michael. Anton's best friend. They grew up in the same building.")
l("b01_n4", "NARR", "[amused] Karşı takımın kaptanı Teo. Bugün kaybetmeye hiç niyeti yok.", "[amused] Teo, captain of the other team. He has no intention of losing today.")
l("b01_k1", "KID", "[breathless, excited whisper] Banktaki adamlar Atlas'tan geliyormuş! Futbolcu seçiyorlarmış!", "[breathless, excited whisper] The men on the bench are from Atlas! They're picking players!")
l("b01_m1", "M10", "[nervous, eager] Anton, bugün çok iyi oynamamız lazım.", "[nervous, eager] Anton, we have to play really well today.")
l("b01_t1", "TEO", "[taunting, shouting] Geçemezsin!", "[taunting, shouting] You're not getting past me!")
l("b01_m2", "M10", "[desperate, screaming] Anton! Boşum! Pas ver!", "[desperate, screaming] Anton! I'm open! Pass it!")
l("b01_q", "NARR", "[tense, slow] Şutu kendin mi çekeceksin, yoksa Michael'a pas mı vereceksin?", "[tense, slow] Will you take the shot yourself, or pass to Michael?")
# ---------------------------------------------------------------- B02-Ş
l("b02s_a", "A10", "[fierce, shouting] Bu benim!", "[fierce, shouting] This one's mine!")
l("b02s_l1", "LEON", "[warm, impressed] Ben Leon, bu da Bruno. Atlas Spor Kulübü'nün altyapı scoutlarıyız. [smiling] Evlat, o şut harikaydı. Seni cumartesi deneme antrenmanına çağırıyoruz.",
  "[warm, impressed] I'm Leon, and this is Bruno. We're youth scouts for Atlas Sports Club. [smiling] Son, that shot was brilliant. We're inviting you to a trial on Saturday.")
l("b02s_m1", "M10", "[hurt, stepping forward] Ya ben? Bütün maç o pasları ben verdim!", "[hurt, stepping forward] What about me? I made those passes all game!")
l("b02s_b1", "BRUNO", "[gentle but firm] Seni de gördük evlat. Ama bu mahalleden bugün sadece bir çocuk alabiliyoruz. Golü atan çocuğu.",
  "[gentle but firm] We saw you too, son. But we can only take one kid from this neighbourhood today. The one who scored.")
l("b02s_m2", "M10", "[voice trembling, hurt] Anton... Ben bomboştum. Onlara ne diyeceksin?", "[voice trembling, hurt] Anton... I was wide open. What are you going to tell them?")
# ---------------------------------------------------------------- B02-P
l("b02p_a", "A10", "[shouting] Michael, al!", "[shouting] Michael, take it!")
l("b02p_m0", "M10", "[ecstatic, screaming] Gördün mü? Gördün mü!", "[ecstatic, screaming] Did you see that? Did you see that!")
l("b02p_l1", "LEON", "[warm, impressed] Ben Leon, bu da Bruno. Atlas Spor Kulübü'nün altyapı scoutlarıyız. O bitiriciliği beğendik. Seni cumartesi deneme antrenmanına çağırıyoruz.",
  "[warm, impressed] I'm Leon, and this is Bruno. We're youth scouts for Atlas Sports Club. We liked that finish. We're inviting you to a trial on Saturday.")
l("b02p_m1", "M10", "[without hesitation] Pası Anton verdi. O olmasa gol yoktu. Onu da çağırın.", "[without hesitation] Anton made the pass. Without him there's no goal. Invite him too.")
l("b02p_b1", "BRUNO", "[smiling] Tamam, ikiniz de gelin. [serious] Ama orada herkes kendisi için oynar, bunu bilin.", "[smiling] All right, both of you come. [serious] But over there, everyone plays for himself. Remember that.")
l("b02p_m2", "M10", "[hopeful, soft] Atlas'ta da hep beraber oynayacağız, değil mi? Ne olursa olsun. Söz veriyor musun?", "[hopeful, soft] We'll always play together at Atlas too, right? No matter what. Do you promise?")
# ---------------------------------------------------------------- B03
l("o03g_a", "A10", "[firm, brave] Michael gelmezse ben de gelmem.", "[firm, brave] If Michael doesn't come, I'm not coming either.")
l("o03g_b", "BRUNO", "[sighs, smiling] Peki. İkiniz de cumartesi gelin.", "[sighs, smiling] Fine. Both of you, come on Saturday.")
l("o03g_m", "M10", "[moved] Bunu hiç unutmayacağım.", "[moved] I'll never forget this.")
l("o03s_a", "A10", "[warm, sincere] Söz veriyorum.", "[warm, sincere] I promise.")
l("o03s_m", "M10", "[smiling] Söz.", "[smiling] Promise.")
l("o03n_a", "A10", "[hesitant] Söz veremem. Orada her şey değişebilir.", "[hesitant] I can't promise. Everything could change over there.")
l("o03n_m", "M10", "[quiet, disappointed] Peki. Haklısın galiba.", "[quiet, disappointed] Okay. Maybe you're right.")
l("b03_s1", "STERN", "[cold, commanding] Ben Emil Stern. Bu akademinin baş antrenörüyüm. Üç yıl sonra bu takımdan sadece bir kişiye profesyonel sözleşme vereceğim. Sadece bir kişiye. [hard] Yanınızdaki çocuk arkadaşınız değil, rakibinizdir.",
  "[cold, commanding] I'm Emil Stern. I'm the head coach of this academy. In three years, I'll give a professional contract to only one player in this squad. Only one. [hard] The boy next to you isn't your friend. He's your rival.")
l("b03_m1", "M10", "[excited, laughing] Parktaki verkaç! Burada da işe yarıyor!", "[excited, laughing] Our one-two from the park! It works here too!")
l("b03_s2", "STERN", "[calm, cold] Anton, bu takımın en iyisi sensin. Ama Michael seni yavaşlatıyor. Yarından itibaren seni başka bir oyuncuyla eşleştireceğim, Michael yedeklere geçecek. Bir itirazın var mı?",
  "[calm, cold] Anton, you're the best in this squad. But Michael slows you down. From tomorrow I'm pairing you with another player, and Michael goes to the reserves. Any objection?")
# ---------------------------------------------------------------- B04
l("o04i_a", "A10", "[nervous but firm] Hocam, Michael'la oynamak istiyorum. Birlikte daha iyiyiz.", "[nervous but firm] Coach, I want to play with Michael. We're better together.")
l("o04i_s", "STERN", "[cold, slow] Peki. Ama ikiniz de batarsanız, ikiniz de gidersiniz.", "[cold, slow] Fine. But if you both sink, you both go.")
l("o04b_a", "A10", "[quiet, avoiding] Yok hocam, siz bilirsiniz.", "[quiet, avoiding] No, coach. It's your call.")
l("o04b_m", "M10", "[hurt, quiet] Neden ayrıldık?", "[hurt, quiet] Why did they split us up?")
l("o04b_a2", "A10", "[guilty, quiet] Stern öyle istedi. Ben bir şey diyemedim.", "[guilty, quiet] Stern wanted it. I couldn't say anything.")
l("b04_n1", "NARR", "Akademi turnuvası, sözleşme için son sınavdı. Stern her maçı izleyecekti.", "The academy tournament was the last test for the contract. Stern would watch every match.")
l("b04_m1", "M24", "[startled, whispering] Anton! Kapıyı kapat.", "[startled, whispering] Anton! Close the door.")
l("b04_m2", "M24", "[scared, pleading] Antrenmanda burktum. Stern görürse beni turnuvadan çıkarır. Turnuvada oynamazsam sözleşme şansım biter. [desperate] Lütfen kimseye söyleme. Kimseye söylemeyeceksin, değil mi?",
  "[scared, pleading] I twisted it in training. If Stern sees it, he'll pull me from the tournament. If I don't play, my shot at the contract is gone. [desperate] Please don't tell anyone. You won't tell anyone, right?")
# ---------------------------------------------------------------- B05
l("o05s_a", "A24", "[quiet] Söylemem. Sır aramızda.", "[quiet] I won't. It stays between us.")
l("o05s_m", "M24", "[in pain, smiling] Gördün mü? Bir şey olmadı.", "[in pain, smiling] See? Nothing happened.")
l("o05t_a", "A24", "[firm, worried] Hocam, Michael'ın bileği sakat.", "[firm, worried] Coach, Michael's ankle is injured.")
l("o05t_m1", "M24", "[furious, shouting] Neden söyledin?!", "[furious, shouting] Why did you tell him?!")
l("o05t_d", "DOC", "[serious] Bir maç daha oynasaydı bu bilek kırılırdı.", "[serious] One more match and this ankle would have broken.")
l("o05t_m2", "M24", "[quiet, grateful] Haklıydın. Sağ ol.", "[quiet, grateful] You were right. Thanks.")
l("o05t_s", "STERN", "[gruff] Michael, iyileşince seni ayrıca deneyeceğim.", "[gruff] Michael, once you've healed, I'll give you a separate trial.")
l("b05_s1", "STERN", "[formal, cold] Anton, profesyonel sözleşme senin. Michael'ın akademi sözleşmesi yenilenmeyecek. Ona ben söylerim.",
  "[formal, cold] Anton, the professional contract is yours. Michael's academy contract won't be renewed. I'll tell him myself.")
l("b05_fm", "M10", "[hopeful, soft] Söz veriyor musun?", "[hopeful, soft] Do you promise?")
l("b05_s2", "STERN", "[holding out the pen] İmzalıyor musun?", "[holding out the pen] Are you signing?")
# ---------------------------------------------------------------- B06
l("o06_a", "A24", "[firm] Michael olmadan imzalamam.", "[firm] I won't sign without Michael.")
l("o06_s1", "STERN", "[angry, slamming the desk] Bu kulübün kurallarını sen mi koyacaksın?", "[angry, slamming the desk] Are you going to make the rules of this club now?")
l("o06_s2", "STERN", "[surprised] Başkanım.", "[surprised] Mr. President.")
l("o06_h", "HALE", "[calm authority] Turnuvada bu ikisinin verkaçını ben de izledim, Emil. İkisini de imzalatın.", "[calm authority] I watched these two's one-two at the tournament too, Emil. Sign them both.")
l("o06_s3", "STERN", "[calling out] Michael, içeri gel.", "[calling out] Michael, come in.")
l("b06_n1", "NARR", "Atlas ile Valoria karşı karşıya. Atlas'ın kaptanı Rui. Bu onun son sezonu.", "Atlas against Valoria. Atlas's captain is Rui. This is his last season.")
l("b06_n2", "NARR", "[tense] Skor bir bir. Doksan artı iki. Ceza sahasının hemen dışında, Atlas'a serbest vuruş.", "[tense] One-all. Ninety plus two. A free kick to Atlas, just outside the box.")
l("b06_r1", "RUI", "[gruff, warm] Anton, bu senin. Ya kendin vurursun ya da akademide Michael'la yaptığınız verkaçı denersiniz. Kendin mi vuracaksın, verkaç mı?",
  "[gruff, warm] Anton, this one's yours. Either you hit it yourself, or you try that one-two you and Michael did at the academy. Will you take it yourself, or the one-two?")
# ---------------------------------------------------------------- B07
l("o07k_a", "A24", "[confident] Kendim vururum.", "[confident] I'll take it myself.")
l("o07v_a", "A24", "[smiling] Michael'la verkaç yaparız.", "[smiling] Michael and I will do the one-two.")
l("b07_d1", "DUVAL", "[smooth, confident] Ben Rex Duval. Bundan sonra senin menajerinim. Imperia'yı bilirsin, Avrupa'nın en zengin kulübü. Seni istiyorlar. Atlas'ın sana ödediğinin beş katını teklif ediyorlar.",
  "[smooth, confident] I'm Rex Duval. From now on, I'm your agent. You know Imperia, the richest club in Europe. They want you. They're offering five times what Atlas pays you.")
l("b07_a1", "A24", "[cautious] Michael ne olacak?", "[cautious] What about Michael?")
l("b07_d2", "DUVAL", "[dismissive] Imperia sadece seni istiyor. Michael'ın adı hiç geçmedi.", "[dismissive] Imperia only wants you. Michael's name never came up.")
l("b07_d3", "DUVAL", "[smooth, pressing] Imperia'ya imza atıyor musun?", "[smooth, pressing] Are you signing with Imperia?")
# ---------------------------------------------------------------- B08
l("o08k_a", "A24", "[decided] Atlas'ta kalıyorum.", "[decided] I'm staying at Atlas.")
l("o08k_d", "DUVAL", "[annoyed, standing up] Bu fırsat bir daha gelmez.", "[annoyed, standing up] This chance won't come again.")
l("o08k_m", "M24", "[happy, warm] Kalmana sevindim.", "[happy, warm] I'm glad you stayed.")
l("o08i_tv", "SPK", "[news anchor] Anton Criston resmen Imperia'da.", "[news anchor] Anton Criston is officially an Imperia player.")
l("b08_m1", "M24", "[screaming in pain] Ah! Bileğim!", "[screaming in pain] Argh! My ankle!")
l("b08_ds", "DOC", "[grave] Bu bilekte yıllar önceden kalma bir çatlak var. Üstüne oynamışsın. Bu sefer kırıldı. En az bir yıl sahalardan uzaksın.",
  "[grave] There's an old crack in this ankle, from years ago. You played on it. This time it broke. You're out for at least a year.")
l("b08_dn", "DOC", "[grave] Bilekte ciddi bir kırık var. En az bir yıl sahalardan uzaksın.", "[grave] It's a serious fracture. You're out for at least a year.")
l("b08_w1", "WEBER", "[cold, businesslike] Bir yıl oynayamayacak bir oyuncuya maaş ödeyemeyiz. Michael'ın sözleşmesini feshedelim.",
  "[cold, businesslike] We can't pay a player who can't play for a year. Let's terminate Michael's contract.")
l("b08_mp", "M24", "[shaken, on the phone] Kulüp sözleşmemi feshetmek istiyor. Ne yapacağımı bilmiyorum.", "[shaken, on the phone] The club wants to terminate my contract. I don't know what to do.")
l("b08_q", "NARR", "[quiet, serious] Michael'ın yanında olacak mısın?", "[quiet, serious] Will you stand by Michael?")
# ---------------------------------------------------------------- B09
l("o09y_a", "A24", "[firm, entering] Michael'ın maaşının yarısını benim maaşımdan kesin. Ama onu göndermeyin.", "[firm, entering] Take half of Michael's salary out of mine. But don't send him away.")
l("o09y_h", "HALE", "[nods] Kabul.", "[nods] Agreed.")
l("o09y_a2", "A24", "[smiling] Kalıyorsun.", "[smiling] You're staying.")
l("o09y_m", "M24", "[moved] Bunu neden yaptın?", "[moved] Why did you do that?")
l("o09y_a3", "A24", "[warm] Sen olsan sen de yapardın.", "[warm] You'd have done the same.")
l("o09d_w", "WEBER", "[sighs] Fesih tazminatı çok yüksek. Tutalım, bakalım iyileşecek mi.", "[sighs] The severance is too high. Let's keep him and see if he recovers.")
l("b09_n1", "NARR", "Kıta Tacı, kıtanın en büyük kulüpler kupası. Michael sakatlıktan döneli üç hafta olmuştu.", "The Continental Crown is the continent's biggest club trophy. Michael had been back from injury for three weeks.")
l("b09_n2", "NARR", "[tense] Skor bir bir. Dakika seksen beş.", "[tense] One-all. Eighty-fifth minute.")
l("b09_m1", "M24", "[quiet, pleading] Sakatlıktan beri kendimi kanıtlayamadım. Penaltıyı bana verir misin?", "[quiet, pleading] I haven't proved myself since the injury. Will you let me take the penalty?")
# ---------------------------------------------------------------- B10
l("o10a_a", "A24", "[warm] Al, sen at.", "[warm] Here, you take it.")
l("o10a_a2", "A24", "[whispering] Kaleci hep sağa atlıyor.", "[whispering] The keeper always dives right.")
l("o10a_m", "M24", "[ecstatic, screaming] Başardık!", "[ecstatic, screaming] We did it!")
l("o10b_a", "A24", "[firm] Hayır, ben atacağım.", "[firm] No, I'm taking it.")
l("b10_d1", "DUVAL", "[low, urgent] Altın Küre oylaması bu gece bitiyor. Finalde golü kim atarsa ödülü o alır. Topu kimseye verme.",
  "[low, urgent] Voting for the Golden Orb closes tonight. Whoever scores in the final gets the award. Don't give the ball to anyone.")
l("b10_m1", "M24", "[quiet, tense] Son hücumda top bende olursa ve sen de boştaysan... Son hücumda ne yapayım?", "[quiet, tense] If I have the ball in the last attack and you're open too... What do I do in the last attack?")
# ---------------------------------------------------------------- B11
l("o11a_a", "A24", "[sincere] Kim boştaysa ona ver. Takım kazansın.", "[sincere] Give it to whoever's open. Let the team win.")
l("o11a_m", "M24", "[smiling] Tamam.", "[smiling] Okay.")
l("o11b_a", "A24", "[intense] Bana ver. Altın Küre bu golle belli olacak.", "[intense] Give it to me. This goal decides the Golden Orb.")
l("o11b_m", "M24", "[looking away, quiet] Anladım.", "[looking away, quiet] Got it.")
l("b11_spk", "SPK", "[commentator, excited] Son hücum! Top Michael Reyes'te!", "[commentator, excited] Last attack! Michael Reyes has the ball!")
l("b11_a1", "A24", "[shouting, sprinting] Michael! Boşum!", "[shouting, sprinting] Michael! I'm open!")
l("b11_goal", "SPK", "[screaming, ecstatic] Gol! Atlas şampiyon!", "[screaming, ecstatic] Goal! Atlas are champions!")
l("b11p_mp", "M24", "[laughing through tears] Parktaki pası şimdi ödedim.", "[laughing through tears] Now I've paid you back for the pass in the park.")
l("b11p_ms", "M24", "[laughing through tears] Bu sefer ben verdim.", "[laughing through tears] This time I passed it.")
l("b11n_a", "A24", "[hurt, angry] Neden pas vermedin? Bomboştum.", "[hurt, angry] Why didn't you pass? I was wide open.")
l("b11n_m", "M24", "[cold, hurt] Sen bana kaç kere pas verdin, Anton?", "[cold, hurt] How many times did you pass to me, Anton?")
l("mn_sut", "M24", "[bitter] Parkta bomboştum. Şutu kendin çektin.", "[bitter] I was wide open in the park. You took the shot.")
l("mn_stern", "M24", "[bitter] Stern'in odasında bir şey diyemedin.", "[bitter] In Stern's office, you couldn't say a word.")
l("mn_hast", "M24", "[bitter, hurt] Hastanede yanıma gelmedin.", "[bitter, hurt] You never came to see me in the hospital.")
l("mn_pen", "M24", "[bitter] Penaltıyı bana vermedin.", "[bitter] You didn't give me the penalty.")
l("mn_bana", "M24", "[bitter, quiet] Bu gece de 'Bana ver' dedin.", "[bitter, quiet] And tonight you said, 'Give it to me.'")
l("q_ozur", "NARR", "[quiet, serious] Michael'dan özür dileyecek misin?", "[quiet, serious] Will you apologise to Michael?")
# ---------------------------------------------------------------- B12
l("o12o_a", "A24", "[sincere, broken] Özür dilerim. Haklısın. Hepsinde haklısın.", "[sincere, broken] I'm sorry. You're right. You're right about all of it.")
l("o12b_a", "A24", "[dismissive] Kupayı kazandık, bunu büyütme.", "[dismissive] We won the cup. Don't make a big deal of it.")
l("b12_q", "NARR", "[quiet] Konuşmanda Michael'ı sahneye çağıracak mısın?", "[quiet] In your speech, will you call Michael up to the stage?")
# ---------------------------------------------------------------- B11K
l("o11ky_a", "A24", "[on the phone, determined] Michael, tedavi masraflarını ben ödeyeceğim. Başkanı da şimdi arıyorum.", "[on the phone, determined] Michael, I'll pay for your treatment. And I'm calling the president right now.")
l("o11ky_a2", "A24", "[on the phone, firm] Başkanım, Michael'ı göndermeyin. Masrafları ben karşılarım.", "[on the phone, firm] Mr. Hale, don't let Michael go. I'll cover the costs.")
l("o11ky_h", "HALE", "[on the phone] Peki Anton. Michael kalıyor.", "[on the phone] All right, Anton. Michael stays.")
l("o11kd_a", "A24", "[distracted, hurried] Michael, benim de maçım var. Sonra konuşuruz.", "[distracted, hurried] Michael, I've got a match too. We'll talk later.")
l("b11k_n1", "NARR", "Anton, Imperia'nın formasıyla yetiştiği kulübe karşı oynuyordu. Michael sakatlıktan dönmüştü ve Atlas'ın orta sahasındaydı.",
  "Anton was wearing Imperia's shirt, against the club that raised him. Michael was back from injury, in Atlas's midfield.")
l("b11k_n2", "NARR", "[tense] Skor bir bir. Doksan artı üç.", "[tense] One-all. Ninety plus three.")
l("b11k_m", "M24", "[screaming in pain] Ah! Dizim!", "[screaming in pain] Argh! My knee!")
l("b11k_v", "BENCH", "[shouting, frantic] Vur! Vur!", "[shouting, frantic] Shoot! Shoot!")
l("b11k_q", "NARR", "[tense] Michael yerde. Topu taca atıp oyunu durduracak mısın?", "[tense] Michael is down. Will you kick the ball out and stop the game?")
# ---------------------------------------------------------------- A1
l("oa1_a", "A10", "[cold] Beni seçtiler, Michael. Kabul et.", "[cold] They picked me, Michael. Accept it.")
l("oa1_l", "LEON", "[cheerful] Hadi Anton, bin bakalım.", "[cheerful] Come on, Anton, hop in.")
l("a1_m1", "M10", "[warm, a little lonely] Anton, ben Michael. Nasılsın? Park seni çok özledi. Teo'lar hâlâ o dört-dörtlük maçı konuşuyor. Bir hafta sonu gelirsen maç yaparız.",
  "[warm, a little lonely] Anton, it's Michael. How are you? The park really misses you. Teo and the guys still talk about that four-all game. Come by some weekend and we'll play.")
l("a1_r1", "ROOM", "[curious] Kim bu?", "[curious] Who's that?")
l("a1_a1", "A10", "[indifferent] Mahalleden bir arkadaş.", "[indifferent] Just a friend from the neighbourhood.")
l("a1_q", "NARR", "[quiet] Michael'ın mesajına cevap verecek misin?", "[quiet] Will you answer Michael's message?")
# ---------------------------------------------------------------- A2
l("oa2c_a", "A10", "[happy, recording a message] Michael! Bu cumartesi geliyorum, maç yapalım.", "[happy, recording a message] Michael! I'm coming this Saturday. Let's play.")
l("oa2c_m", "M10", "[laughing] Hâlâ sol ayağın berbat.", "[laughing] Your left foot is still terrible.")
l("oa2i_a", "A24", "[quiet] İmzalıyorum.", "[quiet] I'm signing.")
l("oa2i_ms", "M24", "[bitter, quiet] Söz vermiştin.", "[bitter, quiet] You promised.")
l("oa2i_mn", "M24", "[cold] Tebrikler.", "[cold] Congratulations.")
l("a2_n1", "NARR", "Michael'ın babası Carlos, yirmi yıldır mahalledeki fabrikada çalışıyordu.", "Michael's father, Carlos, had worked at the neighbourhood factory for twenty years.")
l("a2_m1", "M24", "[tired, determined] Okulu bırakıyorum baba. Pazarda kasa taşıyacağım.", "[tired, determined] I'm quitting school, Dad. I'll carry crates at the market.")
l("a2_c1", "CARLOS", "[pleading] Hayır oğlum, sen okuyacaksın...", "[pleading] No, son, you're going to study...")
l("a2_e1", "ELENA", "[worried, on the phone] Michael'ın babası işsiz kalmış, duydun mu? Fabrika kapanmış. Michael da okulu bırakıp pazarda çalışıyormuş.",
  "[worried, on the phone] Did you hear Michael's dad lost his job? The factory closed. Michael quit school and is working at the market.")
l("a2_q", "NARR", "[quiet] Otobüsü durdurup Michael'ın yanına inecek misin?", "[quiet] Will you stop the bus and go to Michael?")
# ---------------------------------------------------------------- A3
l("oa3i_a", "A24", "[shouting] Durun!", "[shouting] Stop the bus!")
l("oa3i_m", "M24", "[surprised] Ne işin var burada? Islanacaksın.", "[surprised] What are you doing here? You'll get soaked.")
l("oa3i_a2", "A24", "[smiling] Bana bir çay ısmarla, sonra giderim.", "[smiling] Buy me a tea, then I'll go.")
l("oa3i_a3", "A24", "[warm] Bir şeye ihtiyacın olursa beni ara.", "[warm] If you ever need anything, call me.")
l("a3_o0", "OSCAR", "[firm] Bilet?", "[firm] Ticket?")
l("a3_m1", "M24", "[eager] Ben Anton Criston'ın çocukluk arkadaşıyım. İlk maçını izlemek istiyorum.", "[eager] I'm Anton Criston's childhood friend. I want to watch his first match.")
l("a3_o1", "OSCAR", "[into a radio] Oscar, kapı üçten konuşuyorum. Anton Criston'ı soran biri var, arkadaşıymış.", "[into a radio] Oscar here, gate three. Someone's asking for Anton Criston. Says he's a friend.")
l("a3_f1", "OFF", "[hurried] Kapıda Michael Reyes diye biri var, senin arkadaşınmış. Bileti yok. Michael'ı içeri alalım mı?",
  "[hurried] There's a Michael Reyes at the gate, says he's your friend. He has no ticket. Shall we let Michael in?")
# ---------------------------------------------------------------- A4
l("oa4a_a", "A24", "[happy] Evet, onu içeri alın.", "[happy] Yes, let him in.")
l("oa4o_a", "A24", "[distracted] Şimdi olmaz, maçım var.", "[distracted] Not now, I have a match.")
l("oa4o_o", "OSCAR", "[apologetic] Bugün olmuyor kardeşim.", "[apologetic] Not today, pal.")
l("a4_m1", "M24", "[worried, on the phone] Baba, öksürüyorsun. İlacını aldın mı?", "[worried, on the phone] Dad, you're coughing. Did you take your medicine?")
l("a4_c1", "CARLOS", "[coughing, on the phone] İyiyim oğlum, iyiyim.", "[coughing, on the phone] I'm fine, son, I'm fine.")
l("a4_ma", "MARA", "[bright, TV host] İyi akşamlar, ben Mara Lind. Bu akşamki konuğum Anton Criston. Anton, kariyerin bir mahalle parkında başlamış. O gün ne oldu?",
  "[bright, TV host] Good evening, I'm Mara Lind. My guest tonight is Anton Criston. Anton, your career started in a neighbourhood park. What happened that day?")
l("a4_q", "NARR", "[quiet] Parktaki golü nasıl anlatacaksın?", "[quiet] How will you tell the story of the goal in the park?")
# ---------------------------------------------------------------- A5
l("oa5a_a", "A24", "[sincere] O gün en yakın arkadaşım Michael bomboştu. Pas vermem gerekiyordu. O golün yarısı hâlâ onun.",
  "[sincere] That day my best friend Michael was wide open. I should have passed. Half of that goal is still his.")
l("oa5a_w", "WAITER", "[surprised] Senden mi bahsediyor?", "[surprised] Is he talking about you?")
l("oa5t_a", "A24", "[proud] Son dakikaydı. Topu aldım, herkesi geçtim, golü tek başıma attım.", "[proud] It was the last minute. I got the ball, beat everyone, and scored on my own.")
l("oa5t_c", "CHEF", "[yelling] Michael! Maaşından keseceğim!", "[yelling] Michael! That's coming out of your pay!")
l("a5_n1", "NARR", "[somber] Carlos Reyes'in cenazesi.", "[somber] The funeral of Carlos Reyes.")
l("a5_m1", "M24", "[desperate, shouting] Anton!", "[desperate, shouting] Anton!")
l("a5_a1", "A24", "[to the guards] Bırakın.", "[to the guards] Let him through.")
l("a5_m2", "M24", "[ashamed, voice breaking] Babam öldü. Kira borcu yüzünden evden çıkarıyorlar. Hayatımda ilk kez senden bir şey istiyorum.",
  "[ashamed, voice breaking] My dad died. They're evicting me over the rent. For the first time in my life, I'm asking you for something.")
l("a5_d1", "DUVAL", "[whispering, cold] Herkes senden bir şey istiyor, Anton. Bir kere verirsen arkası kesilmez.", "[whispering, cold] Everyone wants something from you, Anton. Give once, and it never stops.")
l("a5_m3", "M24", "[pleading] Bana yardım eder misin?", "[pleading] Will you help me?")
# ---------------------------------------------------------------- A6
l("a6_a1", "A24", "[cold, tired] Herkese yardım edemem, Michael.", "[cold, tired] I can't help everyone, Michael.")
l("a6_m1", "M30", "[hoarse] Anton.", "[hoarse] Anton.")
l("a6_m2", "M30", "[hoarse, bitter] Benim. Michael. Parktaki Michael.", "[hoarse, bitter] It's me. Michael. Michael from the park.")
l("a6_a2", "A24", "[shocked] Michael? Ne oldu sana?", "[shocked] Michael? What happened to you?")
l("a6_m3", "M30", "[bitter laugh] Ne mi oldu?", "[bitter laugh] What happened?")
l("a6_m4", "M30", "[trembling, bitter] Ben sana hep pas verdim, Anton. Sen bana bir kere bile vermedin.", "[trembling, bitter] I always passed to you, Anton. You never passed to me. Not once.")
# ---------------------------------------------------------------- endings
l("s1_a", "A24", "[emotional] Bu ödülü tek başıma kazanmadım. Finaldeki son pası bana Michael verdi. Michael, buraya gelir misin?",
  "[emotional] I didn't win this award alone. Michael gave me the last pass in the final. Michael, will you come up here?")
l("s1_k", "KID", "[shouting, excited] Boşum!", "[shouting, excited] I'm open!")
l("s2_a", "A24", "[proud] Bu ödülü yıllarca tek başıma çalışarak kazandım.", "[proud] I won this award through years of working on my own.")
l("s2b_a", "A24", "[hopeful] Michael, buraya gelir misin?", "[hopeful] Michael, will you come up here?")
l("s3_a", "A24", "[humble] Finalde golü Michael attı. Ben ona hep borçluydum ve bunu çok geç söyledim. Michael, buraya gelir misin?",
  "[humble] Michael scored in the final. I always owed him, and I said it far too late. Michael, will you come up here?")
l("s3_m", "M24", "[moved] Sonunda söyledin.", "[moved] You finally said it.")
l("s4b_a", "A24", "[defensive, angry] Ben çalıştım, sen vazgeçtin.", "[defensive, angry] I worked. You gave up.")
l("s4g_a", "A24", "[shaken] Özür dilerim, haksızdım.", "[shaken] I'm sorry. I was wrong.")
l("s4g_m", "M30", "[quiet, cold] Çok geç, Anton.", "[quiet, cold] Too late, Anton.")
l("s4_m", "M30", "[trembling with rage, dangerously calm] Bedelini ödeyeceksin, Anton.", "[trembling with rage, dangerously calm] You're going to pay for this, Anton.")
l("s4_n", "NARR", "[somber, plain] O gece Anton Criston bıçaklanarak hastaneye kaldırıldı. Altın Küre ertesi sabah ara sokakta, bir su birikintisinin içinde bulundu.",
  "[somber, plain] That night, Anton Criston was stabbed and taken to hospital. The Golden Orb was found the next morning in the alley, lying in a puddle.")
l("s5_a", "A24", "[sincere, broken] Özür dilerim, Michael. Haksızdım. Parkta da, sonra da.", "[sincere, broken] I'm sorry, Michael. I was wrong. In the park, and after.")
l("s5_m", "M30", "[breaking down, sobbing] Çok yoruldum, Anton.", "[breaking down, sobbing] I'm so tired, Anton.")
l("s5_a2", "A24", "[gentle] Benimle geliyorsun. Bu gece de, yarın da.", "[gentle] You're coming with me. Tonight, and tomorrow.")
l("s5_m2", "M24", "[coaching, warm, shouting] Boşta olana ver!", "[coaching, warm, shouting] Pass to whoever's open!")
l("s6_n", "NARR", "Maç penaltılara gitti. Atlas kazandı.", "The match went to penalties. Atlas won.")
l("s6_m", "M24", "[warm, smiling] Topu atmasaydın kupa senindi.", "[warm, smiling] If you hadn't kicked it out, the cup was yours.")
l("s6_a", "A24", "[warm] Biliyorum.", "[warm] I know.")
l("s7_g", "SPK", "[screaming, ecstatic] Gol! Imperia şampiyon!", "[screaming, ecstatic] Goal! Imperia are champions!")
l("s7_sun", "SUN", "[grand, building] Yılın en iyi futbolcusu ödülü, Altın Küre... [triumphant, shouting] Imperia'dan Anton Criston'a gidiyor!",
  "[grand, building] The award for the best player of the year, the Golden Orb... [triumphant, shouting] goes to Anton Criston of Imperia!")
l("s8_a", "A24", "[firm, kind] Yardım ederim. Kiranı yarın ben ödüyorum. Sana Atlas'ta da iş bulacağım.", "[firm, kind] I'll help. I'm paying your rent tomorrow. And I'll find you a job at Atlas.")
l("s8_m", "M24", "[warm, teasing] Islanma, yarın antrenman var.", "[warm, teasing] Don't get wet. We've got training tomorrow.")

NARR = "DpEiQMnL9WxMsymCsjPY"
VOICES = {"NARR": NARR, "SUN": "7VqWGAWwo2HMrylfKrcm", "A10": "DUnzBkwtjRWXPr6wRbmL", "M10": "pDx8Z50wrzWlatwIixrm", "A24": "IKne3meq5aSn9XLyUdCD",
          "M24": "mvcjgQpGFL7QBa2OzZqV", "M30": "mvcjgQpGFL7QBa2OzZqV", "LEON": "pNInz6obpgDQGcFmaJgB", "STERN": "Y2T2O1csKPgWgyuKcU0a",
          "DUVAL": "cjVigY5qzO86Huf0OWal", "TEO": "loY1uopAz31XyhAEhNSa", "KID": "XjGYkUkzth8BPs29fmcV", "BRUNO": "OMPrkDOvnYasPecb05Rb",
          "SPK": "5RyvChxppAoRnQsfCtIh", "MARA": "PdYVUd1CAGSXsTvZZTNn", "RUI": "xGTDz7OJgnhpupime6Pt", "ROOM": "4o3sDWBlSa4mX3bXm63Z",
          "HALE": "MuOq11XzQTthwLhmGZ2V", "WEBER": "h8EofzLDfSJrxFjCeZK7", "OSCAR": "jnDqEE64N4w8R63llIwA",
          "ELENA": "XrExE9yKIg1WjnnlVkGX", "CARLOS": "pqHfZKP75CvOlQylNhV4", "DOC": "onwK4e9ZLuTAKqWW03F9", "WAITER": "bIHbv24MWmeRgasZH58o",
          "CHEF": "CwhRBWXzGAHq8TQ4Fs17", "OFF": "iP95p4xoKVk53GoZ742B", "BENCH": "TX3LPaxmHKxFdv7VOQHJ"}

if __name__ == "__main__":
    import re
    n = sum(len(t) + len(e) for _, _, t, e in L)
    print(len(L), "lines", n, "chars")
    ids = [x[0] for x in L]; assert len(ids) == len(set(ids)), [i for i in ids if ids.count(i) > 1]
    for _, sp, _, _ in L: assert sp in VOICES, sp
