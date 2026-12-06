# ALTIN TOP — Seslendirme ve altyazı metinleri (TR + EN)

Her satırın bir kimliği var: `B<bölüm>-<sıra>`, varyant satırları `-a/-b/-c` ile. Karar ekranı metinleri `K<numara>` ile. Bu kimlikler ses dosyası adı ve `words.json` anahtarı olarak kullanılabilir (örn. `B01-08_tr.wav`).

Seslendirme notu: anlatıcı yok, hikâyeyi karakterler taşır. Çocuk sesleri (10 yaş) çocuk oyuncu ya da perdesi yükseltilmiş yetişkin sesiyle. Michael'ın 30 yaş sesi kısık ve yorgun.

## Seçilen oyuncu kadrosu (ElevenLabs, eleven_v4)

Zey 2. turda alternatif seti seçti (5 Aralık 2026). Her karakter iki dilde aynı sesle konuşur.

| Karakter | Ses | Not |
| --- | --- | --- |
| Sunucu | Fatih Yıldırım | Derin, net, Türkçe ana dilli |
| Anton 10 | Mark | Türkçe ana dilli çocuk karakter sesi |
| Michael 10 | Zuu | Türkçe ana dilli çocuk karakter sesi |
| Anton 24 | Charlie | Kendinden emin genç yetişkin |
| Michael 24 / 30 | AltinTop Michael TR (tasarım) | Hırıltılı, sıcak; 30 yaşta [low, gravelly voice] [tired, bitter] |
| Leon | Adam | Kuru, küçümseyici |
| Stern | Cavit Pancar | Sert, otoriter, Türkçe ana dilli |
| Duval | Eric | Pürüzsüz, ikna edici |

Duygu: her satıra sahnenin o anki duygusu satır içi etiketle verilir ([voice breaking], [breathless], [whispers, conspiratorial] gibi), vurgu büyük harf ve "..." ile. Stability Stern'de 0.5, diğer herkeste 0.0. Ses kimlikleri ve ayarlar bilgisayardaki `altin-top/ses_deneme/cast_final.json` dosyasında.

## Karar ekranı metinleri

| ID | TR | EN |
| --- | --- | --- |
| K1 | Ne yapacaksın? · Şutu kendin çek · Michael'a pas ver · Topa bas, geri dön | What do you do? · Take the shot yourself · Pass to Michael · Hold the ball, turn back |
| K2 | Ne diyeceksin? · Michael'a destek ol · "Beni kıskanma" · Sessiz kal | What do you say? · Stand up for Michael · "Don't be jealous" · Stay silent |
| K3 | Michael'a ne diyeceksin? · "Sana borçluyum" · "Zaten beni de alacaklardı" | What do you tell Michael? · "I owe you one" · "They'd have taken me anyway" |
| K4 | Kaybın ardından? · Özür dile · "Senin yüzünden kaybettik" | After the loss? · Apologise · "We lost because of you" |
| K5 | Sahanın ışıkları yanıyor · Michael'ı uyandır · Tek başına çalış · Stern'in odasına git | The pitch lights are on · Wake Michael · Train alone · Go to Stern's office |
| K6 | Cevap verecek misin? · "Ben de parkı özledim" · Görmezden gel · "Artık farklı dünyalardayız" | Will you reply? · "I miss the park too" · Ignore it · "We live in different worlds now" |
| K7 | Michael'ın sırrı · Sakla · Stern'e söyle · Birlikte gidin | Michael's secret · Keep it · Tell Stern · Go together |
| K8 | Arabayı durduracak mısın? · Arabadan in · El salla · Geç git | Stop the car? · Get out · Wave · Drive past |
| K9 | Kalemi alacak mısın? · "Michael olmadan imzalamam" · İmzala, söz ver · İmzala ve kutla | Take the pen? · "Not without Michael" · Sign and promise · Sign and celebrate |
| K10 | Kapıdaki Michael · İçeri al · Forma gönder · Arabana bin | Michael at the gate · Let him in · Send a shirt · Get in the car |
| K11 | Serbest vuruşu kim kullanacak? · Kendin · Park numarası · Rui | Who takes the free kick? · You · The park trick · Rui |
| K12 | Imperia teklifi · Atlas'ta kal · Tek başına git · "Michael da gelirse" | The Imperia offer · Stay at Atlas · Go alone · "Only with Michael" |
| K13 | Hikâyeyi nasıl anlatacaksın? · Michael'ı anlat · "Tek başıma" · Röportajı kes | How do you tell it? · Tell them about Michael · "All on my own" · End the interview |
| K14 | Ne yapacaksın? · Yanında ol · Para gönder · Reddet | What do you do? · Be there for him · Send money · Turn him down |
| K15 | Penaltıyı kim kullanacak? · Ona ver · Kendin at · Rui'ye bırak | Who takes the penalty? · Give it to him · Take it yourself · Leave it to Rui |
| K16 | Duval'dan sonra · "Takım kazansın" · "O gol benim" · Michael'a gerçeği anlat | After Duval · "As long as we win" · "That goal is mine" · Tell Michael the truth |
| K17 | Son hücum · "Michael, pas!" · Sessizce koş | Last attack · "Michael, pass!" · Run in silence |
| K18 | Michael yerde · Topu taça at · Devam et | Michael is down · Kick it out · Play on |
| K19 | Dani boşta · Şutu çek · Dani'ye pas | Dani is open · Shoot · Pass to Dani |
| K20a | Kupayı ilk kim kaldıracak? · Michael · Beraber · Sen | Who lifts the cup first? · Michael · Together · You |
| K20b | Ne cevap vereceksin? · Özür dile · "On yaşındaydım!" · Uzaklaş | What do you say? · Apologise · "I was ten!" · Walk away |
| K20c | Telefon · Michael'ı ara · Partiye dön | The phone · Call Michael · Back to the party |
| K21 | Konuşman · Michael'ı sahneye çağır · Adını an · Kendi yolculuğun | Your speech · Call Michael up · Say his name · Your own story |
| K22 | Ne yapacaksın? · Dur ve konuş · Para uzat · Yürümeye devam et | What do you do? · Stop and talk · Offer money · Keep walking |
| K23 | Michael'a ne diyeceksin? · Özür dile · "Ben çalıştım, sen vazgeçtin" | What do you tell him? · Apologise · "I worked, you gave up" |
| K24 | Bağıracak mısın? · "Pas ver!" · Sus | Will you shout? · "Pass it!" · Stay quiet |

## B01 Gözbebeği

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B01-01 | Sunucu | Ve bu yılın Altın Küre ödülü... | And this year's Golden Orb goes to... |
| B01-02 | Sunucu | Anton Criston! | Anton Criston! |
| B01-03 | Çocuklar (uzak) | (kahkahalar, "Buraya at!", "Koş!") | (laughter, "Over here!", "Run!") |
| B01-04 | Teo | Dördü dört! Beşi atan kazanır! | Four-four! Next goal wins! |
| B01-05 | Michael | Anton! Boşum! | Anton! I'm open! |

## B02 Banktaki Adamlar

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B02-01a | Çocuklar | Gooool! Anton! Anton! | Goooal! Anton! Anton! |
| B02-02a | Leon | Ne şuttu ama. Bunu kesin almalıyız. | What a shot. We have to sign that kid. |
| B02-03a | Bruno | Çok güzel şuttu evlat. Atlas'tan geliyoruz. Seni altyapıya almak istiyoruz. | Great shot, son. We're from Atlas. We want you in our academy. |
| B02-04a | Michael | Beni almayacak mısınız? Ben de iyi oynadım. Pası kimin attığını gördünüz! | What about me? I played well too. You saw who made that pass! |
| B02-05a | Leon | Biz yancı istemiyoruz evlat. Kahraman istiyoruz. Arkadaşının nasıl şut çektiğini gördün. | We're not looking for sidekicks, son. We want heroes. You saw how your friend shot. |
| B02-06a | Michael | Ama pas vermeliydi... Ben bomboştum. | But he should've passed... I was wide open. |
| B02-07a1 | Anton (K2 destek) | O olmasaydı o golü atamazdım. Michael gelmezse ben de gelmem. | I couldn't have scored without him. If Michael doesn't come, neither do I. |
| B02-08a1 | Bruno | (bakışırlar) Peki. İkiniz de gelin. | (they share a look) Fine. You both come. |
| B02-07a2 | Anton (K2 kibir) | Beni kıskanma. Seni değil, beni seçtiler. | Don't be jealous. They picked me, not you. |
| B02-08a2 | Michael | ... (topunu alır) Tamam. Git o zaman. | ... (picks up his ball) Fine. Go, then. |
| B02-08a3 | Bruno (K2 sessiz) | Peki, peki... Sen de gel. Bir bakalım. | Alright, alright... You come too. We'll see. |
| B02-01b | Çocuklar (pas) | Gooool! Michael! | Goooal! Michael! |
| B02-02b | Leon | Bu bitiriciliği beğendik evlat. | We like the way you finish, son. |
| B02-03b | Michael | Pası Anton verdi. O olmasa bu gol yoktu. Onu da alın, yoksa ben de gelmem. | Anton made the pass. No pass, no goal. Take him too, or I'm not coming. |
| B02-04b1 | Anton (K3) | Sana borçluyum. | I owe you one. |
| B02-05b1 | Michael | Bir gün ödersin. | You'll pay me back someday. |
| B02-04b2 | Anton (K3) | Zaten beni de alacaklardı. | They'd have taken me anyway. |
| B02-05b2 | Michael | (güler) Tabii. Tabii ki. | (laughs) Sure. Of course. |
| B02-01c | Michael (topa bas) | Ben bomboştum, Anton! | I was wide open, Anton! |
| B02-02c | Leon | Bugün kimse yok. | Nobody today. |
| B02-03c1 | Anton (K4) | Özür dilerim... | I'm sorry... |
| B02-04c1 | Michael | Yarın yine oynarız. | We'll play again tomorrow. |
| B02-03c2 | Anton (K4) | Senin yüzünden kaybettik. İyi koşmadın. | We lost because of you. You didn't run. |

## B03 Atlas'ın Kapısı

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B03-01 | Stern | Üç yıl sonra bu sahadan sadece bir kişi profesyonel sözleşme alacak. | Three years from now, only one of you walks off this pitch with a pro contract. |
| B03-02 | Stern | Birbirinize arkadaş demeyin. Rakip deyin. | Don't call each other friends. Call each other rivals. |
| B03-03 | Michael | Bir kişi mi? Hangimiz? | One? Which one of us? |
| B03-04a | Anton (K5 beraber) | Kalk. Işıklar yanık. Park numarasını büyük sahada deneyelim. | Get up. The lights are on. Let's try the park trick on a real pitch. |
| B03-04b | Stern (pencerede, K5 yalnız) | Yalnız kurt. | A lone wolf. |
| B03-04c | Anton (K5 ofis) | Beni Michael'la eşleştirmeyin. Beni yavaşlatıyor. | Don't pair me with Michael. He slows me down. |
| B03-05c | Stern | İşte aradığım açlık. | That's the hunger I'm looking for. |
| B03-K1 | Michael (mesaj, Kibir) | Nasılsın yıldız? Park seni özledi. | How's the star? The park misses you. |
| B03-K2a | Anton (K6) | Ben de parkı özledim. | I miss the park too. |
| B03-K2c | Anton (K6) | Artık farklı dünyalardayız, Michael. | We live in different worlds now, Michael. |

## B04 Kırık Bilek

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B04-01 | Michael | Kimseye söyleme. Bu turnuvayı kaçırırsam beni gönderirler. | Don't tell anyone. If I miss this tournament, they'll send me home. |
| B04-02 | Stern (koridor) | Yarın kadro açıklanıyor! | Squad list goes up tomorrow! |
| B04-03a | Michael (K7 sakla) | Sağ ol. Sana güvenebileceğimi biliyordum. | Thanks. I knew I could trust you. |
| B04-03b | Michael (K7 söyle) | Listede yokum... Kim söyledi? | I'm not on the list... Who told him? |
| B04-03c | Anton (K7 birlikte) | Yalnız gitmeyeceksin. Ben de yanındayım. | You're not going in alone. I'm with you. |
| B04-04c | Stern | İkiniz de cesursunuz. Bilek iyileşince seni yeniden denerim. | Brave, both of you. When that ankle heals, I'll try you again. |
| B04-K1 | Komşu (Kibir) | Babası işten çıkarılmış, duydun mu? | His dad lost his job, did you hear? |
| B04-K2 | Michael (K8 yanına git) | Hâlâ sol ayağın berbat. | Your left foot's still terrible. |
| B04-K3 | Anton | (güler) Seninki de. | (laughs) So's yours. |

## B05 Tek İmza

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B05-01 | Stern | Anton. Bu senin. Michael'a sonra ben söylerim. | Anton. This is yours. I'll tell Michael later. |
| B05-02a | Anton (K9) | Michael olmadan imzalamam. | I won't sign without Michael. |
| B05-03a | Başkan | Parktaki o numarayı izledim. İkisi birden, Emil. | I watched that park trick of theirs. Both of them, Emil. |
| B05-02b | Anton (K9) | İmzalıyorum. Ama sana yardım edeceğim, söz. | I'm signing. But I'll help you, I promise. |
| B05-03b | Michael | Söz mü? | Promise? |
| B05-02c | Anton (K9 kutla) | Profesyoneliz! Şampanyalar benden! | We're pros! Drinks on me! |
| B05-K1 | Güvenlik | Kartın yoksa giremezsin. | No pass, no entry. |
| B05-K2 | Michael | Ben onun arkadaşıyım... Parktan. | I'm his friend... From the park. |

## B06 İlk Gol

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B06-01 | Spiker | Doksan artı iki, bir bir, ceza sahasının hemen dışında serbest vuruş! | Ninety plus two, one-all, free kick just outside the box! |
| B06-02 | Michael | Park numarası? | Park trick? |
| B06-03a | Spiker | Anton Criston! Üst köşe! Yeni bir kral doğdu! | Anton Criston! Top corner! A new king is born! |
| B06-03b | Spiker | Dokundu... Michael Reyes! Gol! İkisi birden! | A touch... Michael Reyes! Goal! What a combination! |
| B06-03c | Rui | Bir gün bir topu başkasına bırakmayı öğrenirsen, o gün kaptan olursun. | The day you learn to give the ball to someone else, that's the day you become a captain. |

## B07 Menajer

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B07-01 | Stern | Delta'daki şu çocuk... Parktaki arkadaşın değil mi? | That kid at Delta... Isn't he your friend from the park? |
| B07-02 | Duval | Seni istiyorlar. Sadece seni. Michael mı? Michael bir dipnot, Anton. | They want you. Only you. Michael? Michael's a footnote, Anton. |
| B07-03a | Duval (K12 kal) | Bu fırsat bir daha gelmez. | This chance won't come again. |
| B07-03c | Anton (K12) | Michael da gelirse giderim. | I'll go if Michael comes too. |
| B07-04c | Duval | (güler, sonra telefonu açar) ...Paket istiyor. Evet. İkisi. | (laughs, then picks up the phone) ...He wants a package deal. Yes. Both. |

## B08 Gecenin Işıkları

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B08-01 | Mara | Kariyerinin bir parkta başladığını söylüyorlar. O gün ne oldu? | They say your career started in a park. What happened that day? |
| B08-02a | Anton (K13, şut rotaları) | O gün Michael bomboştu. Pas vermeliydim. | Michael was wide open that day. I should've passed. |
| B08-02a2 | Anton (K13, pas rotası) | Pası ben verdim, golü o attı. Beni o kurtardı. | I made the pass, he scored. He's the one who saved me. |
| B08-02b | Anton (K13) | Son dakika, dördü dört... Tek başıma. | Last minute, four-four... All on my own. |
| B08-02c | Anton (K13) | Geçmiş geçmişte kaldı. | The past is the past. |

## B09 Düşüş

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B09-01 | Yönetici | Sezon bitti, belki kariyeri de. Sözleşmesini feshedelim. | His season's over, maybe his career. Let's terminate the contract. |
| B09-02a | Anton (K14) | Maaşını benim maaşımdan ödeyin. Tedavisini ben takip edeceğim. | Pay him out of my salary. I'll handle his recovery myself. |
| B09-03a | Michael | Bu sefer de yalnız bırakmadın. | You didn't leave me alone this time either. |
| B09-K1 | Michael (Kibir) | Bir kere, sadece bir kere yardım iste diye geldim. | I came to ask for help. Just once. |
| B09-K2c | Anton (K14 reddet) | Herkese yardım edemem, Michael. | I can't help everyone, Michael. |

## B10 Yarı Final

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B10-01 | Spiker | Penaltı! Criston düşürüldü! | Penalty! Criston's brought down! |
| B10-02 | Michael | Ben... geçen ay kaçırdım. | I... missed last month. |
| B10-02k | Dani (Kibir, KK) | Ben atabilir miyim? | Can I take it? |
| B10-03a | Anton (K15 ver) | Kaleci sağa yatıyor. | The keeper dives right. |

## B11 Soyunma Odası

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B11-01 | Duval | Altın Küre oylaması yarın kapanıyor. Bu gece golü atan alır. Topu kimseye bırakma. | Golden Orb voting closes tomorrow. Whoever scores tonight wins it. Don't give that ball to anyone. |
| B11-02 | Stern (K5 ofis seçildiyse) | Anton bir gün bana "Beni Michael'la eşleştirmeyin" demişti. İşte o açlık bizi buraya getirdi. | Anton once told me, "Don't pair me with Michael." That hunger is what brought us here. |
| B11-03a | Anton (K16) | Takım kazansın, yeter. | As long as the team wins. |
| B11-03b | Anton (K16) | O gol benim olacak. | That goal is going to be mine. |
| B11-03c | Anton (K16) | Bana topu kimseye bırakma dediler. Bu gece topu sana verirsem, al onu. | They told me not to give the ball to anyone. If I pass to you tonight, take it. |
| B11-04c | Michael | (şaşırır, güler) Sen de bana. | (surprised, laughs) Same goes for you. |

## B12 Final: Son Hücum

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B12-01 | Spiker | Doksan artı üç! Son hücum! Top Michael Reyes'te! | Ninety plus three! Last attack! Reyes has the ball! |
| B12-02a | Anton (K17) | Michael, pas! | Michael, pass! |
| B12-03a | Spiker (pas) | Reyes... Criston'a! Gol! Kıta Tacı Atlas'ın! | Reyes... to Criston! Goal! The Continental Crown belongs to Atlas! |
| B12-03b | Spiker (pas yok) | Reyes kendisi vuruyor... Gol! Şampiyon! | Reyes goes himself... Goal! Champions! |
| B12-KK1 | Spiker (K18) | Reyes yerde! Hakem devam diyor! | Reyes is down! The referee waves play on! |
| B12-KK2a | Spiker (taç) | Criston topu dışarı atıyor! İnanılmaz bir centilmenlik! | Criston kicks it out! What sportsmanship! |
| B12-K1 | Dani (Kibir) | Anton! Boşum! | Anton! I'm open! |
| B12-K2b | Dani (K19 pas sonrası) | Neden bana verdin? | Why did you give it to me? |
| B12-K3b | Anton | Biri bunu bana çok önce öğretmeye çalışmıştı. | Someone tried to teach me that a long time ago. |

## B13 Kupa Gecesi

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B13-01 | Anton | Bana pas verdiğin için teşekkür ederim. | Thank you for passing to me. |
| B13-02 | Michael (Kardeş) | Senin sayende buraya geldim. Parkta o adamlara beni de almaları için yalvardığın zamanı hatırlamıyor musun? | I'm here because of you. Don't you remember begging those men to take me too, back in the park? |
| B13-02p | Michael (Pas) | Parkta sen bana pas vermiştin. Bugün borcumu ödedim. | You passed to me in the park. Today I paid you back. |
| B13-03 | Anton | Neden pas vermedin? | Why didn't you pass? |
| B13-04 | Michael | Çünkü sen bu pası hak etmedin. Scoutların önünde nasıl sessiz kaldığını hatırlamıyor musun? | Because you didn't deserve it. Don't you remember how you stayed silent in front of those scouts? |
| B13-05a | Anton (K20b) | Haklısın. O gün de, sonra da. | You're right. That day, and every day after. |
| B13-05b | Anton (K20b) | On yaşındaydım! | I was ten! |
| B13-KK | Michael (S6) | Parkta pas vermedin. Bugün verdin. | You didn't pass in the park. Today you did. |

## B14 Altın Küre

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B14-01a | Anton (K21) | Bu ödül bana ait değil. Michael, buraya gelir misin? | This award isn't mine. Michael, will you come up here? |
| B14-01b | Anton (K21) | Ve her şeyi borçlu olduğum biri var: Michael Reyes. | And there's someone I owe everything to: Michael Reyes. |
| B14-01c | Anton (K21) | Bir parkta başladım. Ve buraya... tek başıma geldim. | I started in a park. And I got here... on my own. |
| B14-S3 | Michael (S3) | Bu sefer pası sen verdin. | This time, you made the pass. |

## B15 Beni Hatırladın mı?

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B15-01 | Michael | Anton... Beni hatırladın mı? | Anton... Do you remember me? |
| B15-02 | Anton (flashback sesi, 10 yaş) | Beni kıskanma. Seni değil, beni seçtiler. | Don't be jealous. They picked me, not you. |
| B15-03b | Michael (K22 para) | Herkese yardım edemem demiştin. | You said you couldn't help everyone. |
| B15-04a | Anton (K23) | O gün haksızdım. Buraya kadar seni basamak yaptım. Hepsi senin pasındı. | I was wrong that day. I climbed all the way up on your back. It was all your pass. |
| B15-05a | Michael (S5) | Geç kaldın... Ama geldin. | You're late... But you came. |
| B15-05x | Michael (S4) | Çok geç, Anton. | Too late, Anton. |
| B15-04b | Anton (K23) | Ben çalıştım, sen vazgeçtin. | I worked. You gave up. |

## B15S Vitrin

| ID | Karakter | TR | EN |
| --- | --- | --- | --- |
| B15S-01 | Sunucu (TV) | Ve bu yılın Altın Küre ödülü... Teo Marlow! | And this year's Golden Orb goes to... Teo Marlow! |
| B15S-02 | Anton (fısıltı) | Anton Criston... | Anton Criston... |
| B15S-03 | Anton | Keşke o gün pas verseydim. | I wish I'd passed that day. |
| B15S-04 | Michael (K4 özür seçildiyse) | Anton? Al, üşüyeceksin. Yarın parka gel. Çocuklara pas vermeyi öğret. | Anton? Here, you'll freeze. Come to the park tomorrow. Teach the kids how to pass. |
| B15S-05 | Çocuk | Boşum! | I'm open! |
| B15S-06a | Anton (K24) | Pas ver! | Pass it! |
