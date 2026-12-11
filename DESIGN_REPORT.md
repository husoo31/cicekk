# Hilalimm Phase 2 tasarım raporu

Sekiz sahne, İstanbul saatine göre açılıp kapanan mevcut deneyime bağlandı. Tasarım gece moru, bordo, gül pembesi, şampanya altını ve kremden oluşuyor. Cormorant Garamond sahne tipografisini, Manrope kontrolleri, Caveat ise finalin son cümlesini taşıyor. Fontlar yerel olarak sunulur. Hafif film greni, altın çizgiler ve gökyüzünün katmanları sahneler arasında görsel süreklilik sağlar.

## Sahneler

| Sahne | Uygulanan tasarım ve etkileşim |
| --- | --- |
| Geri sayım | Yörünge çizgileri ve ışıldayan hilal, tabular rakamlı saat–dakika–saniye düzeni. Sunucu onayında açılış yüklenir. |
| Sinematik açılış | Eğik ışık huzmesi, döndürülmüş yörüngeler ve özgün tipografik hiyerarşi. Birincil düğme müziği kullanıcı etkileşimiyle başlatır. |
| Romantik mesaj | Yumuşak bordo ışık altında üç onaylı satır, kısa tipografik giriş ve kullanıcı kontrollü ilerleme. |
| Galeri | Birbirine açılı duran albüm yaprakları, tek odak fotoğrafı ve önceki/sonraki kontrolleri. Görseller `object-fit: contain` ile kadrajı korur. Test görselleri geometrik yer tutuculardır ve öyle etiketlenir. |
| Pasta | Özgün 900×1125 WebP pasta portresi, üç CSS mum alevi ve dokunarak söndürme. Söndürme sıcak ışığı kısar, dumanı, konfeti ve gül yapraklarını başlatır. |
| Mektup | Bordo mum mühür, açılan zarf kapağı, yükselen kâğıt ve krem okuma alanı. Mektup açılınca desteklenen cihazlarda 200 ms ses azaltma uygulanır. Dosya metni ve satır aralıkları korunur. |
| Final | Hilal, iki havai fişek patlaması, altın parçacıklar ve gül yaprakları. Son satır el yazısı karakteri ve mürekkep açığa çıkma hareketiyle birebir gösterilir. Yeniden başlatma ve mektuba dönüş çalışır. |
| Kilitli ekran | Küçük hilal, seyrek yıldızlar ve iki onaylı satır. Aktif sahne ağacı, özel medya elemanları ve animasyonları kaldırılır. |

## Skill kararları

- **Frontend Design ve UI/UX Pro Max** ile tipografi rolleri, mobil öncelik, 44 px dokunma alanları ve uzun mektup tasarlandı. Yerel UI/UX kataloğundaki klavye odağı sorgusu ve tasarım sistemi çıktısı incelendi. Tasarım, şartnamedeki renkleri ve kullanıcı kontrollü sekiz sahnelik akışı izledi.
- **Emil Kowalski, GSAP React, GSAP Timeline ve GSAP Performance** ile kısa basma geri bildirimi, hızlı başlayan easing, kademeli giriş ve dokunma ile en çok 120 ms süren dekoratif çıkış uygulandı. Klavye etkileşimi doğrudan ilerler. Sahne kapsamındaki GSAP bağlamı kaldırılınca temizlenir. Azaltılmış hareket ve yavaş güncelleme tercihleri efektleri azaltır. Gizli sekmedeki dekorasyonlar duraklatılır.
- **Three.js Fundamentals** ile kamera, render döngüsü ve GPU kaynak maliyeti değerlendirildi. Pasta tek bir 62 KB portre ve CSS katmanlarıyla oluşturuldu. Bu karar kompozisyona özel WebGL başlatma ve sürekli render yükünü önledi.
- **Vercel React Best Practices ve Next.js belgeleri** ile aktif arayüz dinamik ayrıldı, aktif sahne ağacı tekrar eden sayaç render’larından yalıtıldı ve medya istekleri ilgili sahneye bırakıldı.
- **Web Design Guidelines ve Playwright** ile focus-visible, klavye, azaltılmış hareket, responsive yerleşim, eksik içerik, medya ve tarih sınırları denetlendi.

## İyileştirme turları

1. İlk 390×844 ve 1440×900 çekimleri üzerinden açılışın ışık huzmesi ve yörünge açısı, açık zarfın başlıkla boşluğu, pasta portresinin kenar geçişi ve dokunma kontrolü hiyerarşisi düzenlendi. Film greni ve finalin lokal bordo ışığı eklendi.
2. İkinci çekimlerden sonra masaüstü pasta iki sütuna taşındı, portre ve galeri çerçevesi büyütüldü. Açılan mektup klavye odağını kâğıda taşıyor. Mobilde mevcut tek sütun ve fotoğraf kadrajı korunuyor. Testlerde geçişler yeni sahnenin görünmesiyle eşitlendi. Tam viewport taramasında 320 px final düğmelerinin ikisi de ilk ekranda kalacak şekilde yerleşim sıkılaştırıldı.

## Ekran görüntüleri

Test fotoğrafları geometrik yer tutuculardır. Açık mektup, yalnızca tipografi ve kaydırma için kullanılan etiketli test metnini gösterir. Uygulama fotoğrafları, mektubu ve müziği aynı korumalı uçlardan alır.

- [Mobil sahneler](docs/design/mobile.jpg)
- [Masaüstü sahneler](docs/design/desktop.jpg)
- [Mum söndürme ve final hareketinden iki kare](docs/design/motion.jpg)

## Gerçek içerik ve Coolify

1. Onaylanmış gerçek fotoğrafları `/data/content/photos/` altına koyun. `/data/content/config.json` içindeki `photos` listesine sıralı dosya adlarını ve açıklamalarını ekleyin.
2. Gerçek UTF-8 mektubu `/data/content/letter.txt` olarak yerleştirin. Ses kaydını kullanma hakkı doğrulanırsa `/data/content/music/birthday.mp3` yoluna ekleyin. Her ikisini de doğrudan volume üzerinde değiştirebilirsiniz.
3. Coolify’da Dockerfile, 3000 portu, `/data` persistent mount ve `/api/health` ayarlarını kullanın. Proxy özel API yanıtlarını cache’lememeli. [Coolify adımları](README.md#docker-ve-coolify)

Those Eyes için sanatçı sitesi, Apple Music ve müzik lisansı araştırma uçları Cloud’da 403 ile engellendi. Uygulamadan MP3 sunmaya izin verdiği doğrulanmış bir lisans bulunamadı. Bir satın alma veya stream erişiminin web sitesinden yeniden sunum hakkını sağladığı doğrulanmış sayılmaz. Lisansın hem kayıt hem beste için bu kullanım biçimini kapsaması gerekir. [ABD Telif Hakları Ofisi müzik eserleri ve ses kayıtları rehberi](https://www.copyright.gov/engage/musicians/)

## Performans ve doğrulama

Lighthouse 13.8.0 ve headless Chromium, yerel production build’de mobil simülasyon. Her durum bir kez ölçüldü. Bunlar laboratuvar ölçümleridir.

| Durum | Performans | Erişilebilirlik | FCP | LCP | TBT | CLS | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Geri sayım | 92/100 | 100/100 | 765 ms | 3.30 sn | 117 ms | 0.0011 | 335 kB |
| Açılış | 89/100 | 100/100 | 760 ms | 3.61 sn | 132 ms | 0.0009 | 368 kB |

Geri sayım kaydında yalnızca saat API’si çağrıldı. Açılış kaydında saat ve sahne API’leri çağrıldı. Ölçülen her iki LCP de 2.5 sn hedefinin üzerinde. 390×844 headless Chromium’da mum söndürmenin 1.52 saniyelik tek `requestAnimationFrame` örneğinde ortalama 60.0 zamanlama/s ve p95 16.8 ms kare aralığı ölçüldü. Bu ölçüm çizilen GPU karelerini veya fiziksel cihaz hızını doğrulamaz. Gerçek cihazda kare hızı, saha performansı ve gerçek medya ile yük ölçümü bekliyor. Lighthouse erişilebilirlik skoru fiziksel cihaz, sesli okuma veya WCAG uygunluk beyanı yerine geçmez.

| Kontrol | Sonuç |
| --- | --- |
| Chromium, sekiz sahne ve açık mektup, 10 viewport | PASS |
| TypeScript, lint ve production build | PASS |
| Sunucu saati, medya koruması, galeri, pasta, mektup, final, normal ve azaltılmış hareket | [Test sonuçları](TEST_REPORT.md#phase-2-tekrar-doğrulama) |
| Lighthouse performans ve erişilebilirlik ölçümü | PASS, laboratuvar çalıştırması tamamlandı |
| WebKit | NOT TESTED, resmî Playwright CDN ve Microsoft container katmanları Cloud ağ politikasında 403 |
| Fiziksel iOS Safari, Android Chrome, WhatsApp ve Instagram içi tarayıcılar | NOT TESTED |
| Gerçek fotoğraflar, mektup, MP3, gerçek cihaz kare hızı ve canlı Coolify | NOT TESTED |
