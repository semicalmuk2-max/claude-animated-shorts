# ALTIN TOP — Sahne planı

Format: 1080x1920 dikey, 30 fps, bölüm başına 60-90 sn. Kamera dili repodaki skill'den gelir: yumuşak kaymalar (18-40 kare), her duruşta hafif yaklaşma, büyük atlamalarda sert kesme, darbelerde 7 karelik sarsıntı. Işık ayarları: `day` ve `golden` repoda hazır; `night` (stadyum, gala, sokak) yeni yazılacak.

Kısaltmalar: GN = genel plan, OP = orta plan, YP = yakın plan, ÇYP = çok yakın plan, TÜ = tepeden üstten çekim. DOF değerleri skill'in tablosundan (1080 genişlikte piksel): genel 0, OP 10-12, YP 12-14, ÇYP 15-16.

## Setler

| Set | Kullanıldığı bölümler | Işık | Yeni iş |
| --- | --- | --- | --- |
| P1 Park | B01, B02, B04K, B15S, S9 | day (B15S sabahı: golden + kar) | Mini saha (çim plane, beyaz çizgi), 2 çocuk kalesi, tebeşir tabela, bank. Salıncak `swingKid` (iki ip), kaydırak Kenney kitinden, renkleri değiştirilmiş |
| S1 Akademi sahası | B03, B04 | day + yağmur; gece ışıklı varyant | Demir kapı, ıslak çim, 4 projektör direği, yatakhane iç mekânı (pencere ışığı) |
| S2 Stern'in ofisi | B03, B05 | golden, pencereden | Masa, tek sözleşme, buzlu camlı kapı (arkada Michael'ın gölge kartı) |
| S3 Stadyum | B06, B10, B12, B13 | night (yeni) | Kademeli tribün çanağı (instanced), seyirci kartları, HDR projektör + bloom, konfeti kartları, Atlas arması (atlas_arma.png) orta yuvarlakta ve tribün bayraklarında |
| S4 Çatı restoranı | B07 | golden → night | Cam duvar, şehir ışıkları arka planda (DOF ile) |
| S5 TV stüdyosu | B08 | night iç | İki koltuk, büyük ekran; paralel kurgu için otel odası ve lokanta mutfağı |
| S6 Gala salonu | B01, B14, B15S (TV'de) | night iç | Avize (HDR emissive), merdivenli sahne, kırmızı halı, koltuk sıraları, spot konisi |
| S7 Ara sokak | B15 | night + yağmur | Islak asfalt (yansıma), çöp konteyneri, karton, sokak lambası, gala tabelası uzakta |
| S8 Vitrin sokağı | B15S | night + kar | Elektronik mağazası vitrini, TV ekranı (gala görüntüsü doku olarak) |

## Göz geçişi (B01 0:14-0:22, S1 ve S9 sonlarında tersi)

| Kare | Olay |
| --- | --- |
| 0-30 | Gala YP: Anton'un yüzü, gözler dolu. Kamera 0.3 %/kare yaklaşır. Alkış sesi azalır. |
| 30-60 | Geçiş "göz kartı"na: aynı yüzün sadece göz bölgesini 4K çizen ayrı kart (iris kahverengi, gözyaşı damlası, tek parlama; skill'in "parlama yok" kuralı bu kartta bilerek delinir). Kamera kartın gözbebeğine doğru 30 karelik smootherstep kayma yapar. DOF 16. |
| 60-75 | Gözbebeği kareyi doldurur. İrisin içinde, render-to-texture ile park TÜ görüntüsü belirir (opaklık 0 → 0.6). Ses: çocuk kahkahaları içeri sızar. |
| 75-90 | Post-process dairesel maske: siyah gözbebeği merkezden açılır, daire içinde park TÜ, dışında siyah. Daire 15 karede ekranı aşar. 4 karelik beyaz flaş yok, kesintisiz. |
| 90+ | Park TÜ genel, kamera aşağı kayarak sahaya iner. |

Ters yön (S1, S9): park TÜ → kamera bir çocuğun gözüne iner → gözbebeği kapanır → yetişkin karakterin gözü açılır. Aynı maske, ters oynatılır.

## Ayna kamera kuralı

B12 final hücumu, B01 park hücumunun `CAMS` anahtarlarını birebir kullanır, sadece pozisyonlar sahaya göre ölçeklenir (park sahası 20 m, stadyum 105 m; ölçek ×5, yükseklik ×3). B14 gala ve B15S vitrin galası da B01'in gala anahtarlarını aynen kullanır. İzleyici hareketi tanır, bağ kurar.

## Bölüm planları

### B01 Gözbebeği (~80 sn)
| # | Süre | Set | Çekim | Not |
| --- | --- | --- | --- | --- |
| 1 | 4 sn | S6 | TÜ, avizenin yanından aşağı kayma | Sunucu sesi, "Golden Orb" |
| 2 | 5 sn | S6 | TÜ takip: Anton kalkar, alkış dalgası | Seyirci kartları ayağa kalkar |
| 3 | 5 sn | S6 | Drone hareketi: merdiveni çıkarken alçalıp yaklaşma | 40 kare kayma + yaklaşma |
| 4 | 8 sn | S6 | YP → göz geçişi | Yukarıdaki tablo |
| 5 | 6 sn | P1 | TÜ park genel, salıncak, kaydırak, koşan çocuklar | day, DOF 0 |
| 6 | 5 sn | P1 | Kamera sahaya iner, tebeşir tabela 4-4 insert | Tabela kartı okunur olmalı (unlit materyal) |
| 7 | 8 sn | P1 | Alçak takip: Anton topla ilerler, defans ve kaleci önde | Kamera diz hizası, 4° yatış |
| 8 | 4 sn | P1 | OP: Michael sağdan koşar, "Anton! Boşum!" | Kart yüzü shock |
| 9 | 5 sn | P1 | Zaman yavaşlar: Anton YP, ses kısılır | Karar ekranı K1 |

### B02 Banktaki Adamlar (~75 sn, üç varyant)
| # | Süre | Çekim | Not |
| --- | --- | --- | --- |
| 1 | 3 sn | Şut: top üst köşeye, ağ dalgası | Darbe sarsıntısı 7 kare. Pas varyantında Michael vurur; topa bas varyantında Teo kapar |
| 2 | 4 sn | Sevinç kalabalığı, Michael dizlerinde (arka planda, DOF) | Michael'ın yüzü odakta değil, kendi kartı |
| 3 | 5 sn | Kesme: bank, Leon ve Bruno OP | "Ne şuttu ama" |
| 4 | 10 sn | Scoutlar çocuklara yürür, iki kişilik OP | |
| 5 | 12 sn | Michael araya girer: üçlü çekim, kamera Michael'dan Anton'a kayar | |
| 6 | 4 sn | Herkes Anton'a bakar: Anton YP, alçak açı | Karar ekranı K2 / K3 / K4 |
| 7 | 15 sn | Seçime göre son: sarılma / Michael topunu alıp gider / Bruno yumuşar | Varyant kesitleri |

### B03 Atlas'ın Kapısı
| # | Çekim | Not |
| --- | --- | --- |
| 1 | Yağmurda demir kapı, Atlas arması kapının üstünde, kamera kapıdan içeri süzülür | Logo burada ilk kez görünür |
| 2 | Stern ıslak çimde 22 çocuğun önünde, alçak açı | Kalabalık kartları, yağmur kartları |
| 3 | Yatakhane, ranzalar, pencere ışığı; Michael fısıldar | golden pencere ışığı |
| 4 | Gece projektörleri yanan saha, pencereden GN | K5 |
| 5a/5b/5c | Beraber antrenman / tek başına + Stern pencerede / Stern'in ofisi | Varyant kesitleri |
| K | Kibir varyantı: yatakhane tek kişi, telefon ekranı insert (tebeşir 4-4 fotoğrafı) | K6 |

### B04 Kırık Bilek
Soyunma odası, buz torbası, morarmış bilek insert (çizgi film, kan yok). Koridordan Stern sesi. K7 varyantları: oynayan Michael'ın yüzünde acı / kadro listesi panosu / iki çocuk Stern'in kapısında. Kibir varyantı B04K: kulüp aracının içinden cam arkasında park (P1, golden), Michael yalnız top sektiriyor, K8.

### B05 Tek İmza
Stern'in ofisi, masada tek sözleşme ve kalem (ÇYP), buzlu camın arkasında Michael'ın gölgesi. K9. Varyantlar: başkan kapıda / Michael Delta FC çantasıyla koridorda / şampanya köpüğü (efekt kartı). Kibir B05K: stadyum kapısı, güvenlik, buruşuk poster, K10.

### B06 İlk Gol
S3 stadyum ilk kez. GN tribün, alçak takip, serbest vuruş için top ve baraj kartları. K11. Üç varyant: Anton vurur (üst köşe) / park numarası (dokunuş, Michael vurur) / Rui direğe. Sonraki sabah gazete manşeti insert (kurgusal gazete adı, unlit).

### B07 Menajer
S4 çatı restoranı golden → night geçişi tek çekimde (skill'de ışık her çekimde sabit; burada iki çekime böl). Duval kâğıdı masada kaydırır (ÇYP). K12.

### B08 Gecenin Işıkları
S5 stüdyo, Mara ve Anton iki kişilik. Paralel kurgu: otel odası (takım rotaları) ya da lokanta mutfağı, tezgâhtaki eski TV (Kibir). K13. Kibir'de tabak kırılması: darbe sarsıntısı + parça kartları.

### B09 Düşüş
Takım rotaları: hastane koridoru, aralık kapıdan yönetim toplantısı (kapı çerçevesi ön plan prop). Kibir: hayır gecesinin kapısı, yağmur, Michael ıslak. K14.

### B10 Yarı Final
S3 night. Düşürülme (darbe), penaltı noktası ÇYP, Michael'ın yüzü topa bakamıyor. K15. Gol: ağ dalgası + tribün flaş kartları.

### B11 Soyunma Odası
Koridor, Duval Anton'u köşeye çeker (iki kişilik dar çekim, ön planda dolap kapısı). Stern konuşması, aralık kapıdan Michael duyar. K16.

### B12 Final: Son Hücum
S3 night, B01'in hücum anahtarları ölçeklenmiş. Projektörler avize gibi parlar (bloom). Zaman yavaşlar, K17 / K18 / K19. Varyantlar: pas ve gol / Michael kendisi vurur / Michael yerde, top taça / Dani'ye pas.

### B13 Kupa Gecesi
Konfeti kartları, kupa kaldırma (K20a). Hesaplaşma varyantında kalabalık sesi düşer, iki kişilik YP, flashback: P1 bankı, desatüre + hafif sepya, yağmur damlası insert. K20b. Kibir: otel odası, telefon ekranı insert, K20c.

### B14 Altın Küre
S6, B01'in gala anahtarları birebir; bu kez göz geçişi yok, mikrofon OP. K21. S1'de Michael'ın gözüne giren ters göz geçişi.

### B15 Beni Hatırladın mı?
S7 night + yağmur. Arka kapıdan çıkış GN, ara sokakta takip, Michael kartonlardan doğrulur (YP, yüzün yarısı gölgede). Flashback P1. K22, K23. Bıçaklama: el montun içinde kıpırdar (OP) → kesme → Altın Küre asfaltta yuvarlanır (alçak takip, 3 sn) → su birikintisinde durur, yansımada gala tabelası. Sadece ses: darbe, nefes, metal çınlama, yağmur, siren. Alternatif: aynı ses siyah ekranda.

### B15S Vitrin
S6 gala (B01 anahtarları) ama sunucu "Teo Marlow" der → göz YP → kamera bu kez geri çekilir: gözde TV yansıması, evsiz Anton, S8 vitrin sokağı, kar. Sabah P1 bankı, golden + kar, iki çocuk 4-4. K24. S9'da ters göz geçişi.

## Yeni varlık listesi (render öncesi yapılacak)

| Varlık | Dosya (skill yapısında) | Not |
| --- | --- | --- |
| `night` ışık ayarı | lights.ts | Mavi-mor gölge, sodyum ve LED projektör anahtarları, gök koyu lacivert |
| Mini saha, kaleler, tebeşir tabela | build.ts, paint.ts | Tabela yüzü unlit |
| Stadyum çanağı, projektör, Atlas bayrakları | build.ts | Instanced tribün, seyirci kartları cast.ts kalabalık modu |
| Gala salonu, avize, merdiven | build.ts | Avize HDR emissive, bloom eşiği 1.0 |
| Göz kartı | toon.ts (yeni çizim fonksiyonu) | 4K kart, iris + gözyaşı + tek parlama |
| Dairesel maske geçişi | grade.ts ya da yeni post pass | Yarıçap kareye göre, render-to-texture park |
| Top, vuruş pozu, ağ dalgası | cast.ts, build.ts | Top 3D küre + mürekkep; vuruş pozu bodyFront/bodySide üzerine |
| Yağmur, kar, konfeti, parça kartları | cast.ts efekt kartları | |
| Atlas Spor Kulübü arması | paint.ts doku | Hazır: atlas_arma.png ve kaynağı atlas_arma.svg (Atlas Strateji logosundan; lacivert 143456, altın d9a640) |
| Ağız hareketi | cast.ts | words.json kelime zamanlarından aç-kapa, iki dil için ayrı |
