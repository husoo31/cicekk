# Phase 1 test raporu

Codex Cloud, Node 24.22.3, Chromium headless ve Playwright. Test saati test runner sürecinde enjekte edildi. Gerçek mektup, fotoğraf ve müzik dosyaları yerine teknik test verileri kullanıldı. Müzik yaşam döngüsü için testte üretilen PCM ses kullanıldı.

| Kontrol | Sonuç |
| --- | --- |
| Açılışa 24 saat kala | PASS |
| Açılışa 1 saat kala | PASS |
| Açılışa 1 dakika kala | PASS |
| Açılışa 1 saniye kala | PASS |
| Tam açılış | PASS |
| Açılıştan 1 saniye sonra | PASS |
| Aktif pencerenin ortası | PASS |
| Kilitlenmeye 1 saat kala | PASS |
| Kilitlenmeye 1 dakika kala | PASS |
| Kilitlenmeye 1 saniye kala | PASS |
| Tam kilitlenme | PASS |
| Kilitlenmeden 1 saniye sonra | PASS |
| Kilitlenmeden 1 gün sonra | PASS |
| İstemci saati ileri ve geri | PASS |
| Sunucu zaman hesabı UTC | PASS |
| Sunucu zaman hesabı Asia/Dubai | PASS |
| Sunucu zaman hesabı Europe/Istanbul | PASS |
| İstemci America/Los_Angeles ve Europe/Istanbul | PASS |
| Sayfa yenileme ve otomatik açılış | PASS |
| Arka plandan dönme işleyicisi | PASS, görünürlük olayı enjekte edildi |
| Bağlantı kesme ve geri bağlanma | PASS, tarayıcı çevrimdışı modu ve online olayı |
| Birden fazla sekme | PASS |
| Açılış öncesi özel API erişimi | PASS, 403 |
| Aktif özel API erişimi | PASS, 200 veya 206 |
| Kilitli özel API erişimi | PASS, 403 |
| Müzik byte range ve reddedilen range | PASS |
| Path traversal ve sembolik bağlantı | PASS |
| Özel API no-store ve koşullu istek | PASS |
| Doğrudan içerik URL'si ve Next Image optimizasyonu | PASS |
| HTML, RSC isteği, prefetch ve indeksleme başlığı | PASS |
| Açık mektupta kilitlenme | PASS |
| Müzik çalarken kilitlenme ve mektupta ses düşürme | PASS |
| Finalde kilitlenme | PASS |
| Eksik fotoğraf, mektup ve müzik | PASS |
| Sahne akışı, finale geçiş ve mektuba dönüş | PASS |
| Baştan başlatma ve mum durumu | PASS |
| 320, 375 ve 480 px, yatay viewport, uzun mektup ve 44 px dokunma alanı ölçümü | PASS |
| Gerçek iOS Safari, gerçek arka plan askısı, sistem sesi, zoom ve çentik | NOT TESTED |
| Gerçek kullanıcı medyası ve mektubu | NOT TESTED |
| Dubai host, Coolify, DNS ve gerçek HTTPS reverse proxy | NOT TESTED |
| Production JavaScript bundle'da özel metin taraması | PASS |
| npm ci, TypeScript strict ve lint | PASS |
| Next.js production build | PASS |
| Playwright | PASS, 21/21 |
| Docker multi-stage build | PASS, Cloud CA BuildKit secret üzerinden okundu |
| Docker başlangıç, UID 1000 ve health | PASS, health 200 ve açılış öncesi mektup 403 |
| Docker `/data` volume üzerinden mektup | PASS, yerel ACTIVE penceresinde 200 ve tam gövde |

## Phase 2 tekrar doğrulama

| Kontrol | Sonuç |
| --- | --- |
| Phase 1 regresyonları | PASS, 21/21 Chromium |
| Phase 2 yeni kontroller | PASS, 11/11 Chromium |
| 320×568, 360×800, 375×812, 390×844, 393×852, 412×915, 430×932, 480×960, tablet 768×1024, masaüstü 1440×900 | PASS, her ölçüde sekiz sahne ve açık mektup, yatay taşma ve 44 px hedef kontrolleri |
| Galeri portre/yatay/kare yer tutucuları, yön gezinme ve oran koruma | PASS |
| Mum, duman/yinelenen etkileşim, mektup, son cümle, yeniden başlatma, reduced motion ve kilitlenme | PASS |
| TypeScript, lint, production build ve Docker build | PASS |
| Docker yerel smoke | PASS, health 200, açılış öncesi mektup 403, pasta varlığı 200 |
| Lighthouse 13.8.0 mobil laboratuvar | PASS, geri sayım 92 ve açılış 89 performans, her ikisi 100 erişilebilirlik. LCP 3.30 sn ve 3.61 sn. |
| WebKit | NOT TESTED, resmî tarayıcı indirmesi ve konteyner katmanları Cloud ağ politikasında 403 |
| iOS/Android fiziksel cihaz, uygulama içi tarayıcı, gerçek cihaz kare hızı | NOT TESTED |
| Gerçek fotoğraf/metin/MP3, Coolify ve canlı HTTPS | NOT TESTED |

Phase 1 davranış beklentileri korundu. Ardışık gezinme kontrolleri tamamlanmış sahne geçişini, ses testi ise 200 ms azaltmanın bitmesini bekleyecek şekilde güncellendi. Chromium viewport çekimleri ve iki inceleme turu [tasarım raporunda](DESIGN_REPORT.md).

## Şifre ekranı

| Kontrol | Sonuç |
| --- | --- |
| 320×568 Chromium, geri sayımdan şifre ekranına yenilemesiz geçiş, yanlış şifre mesajı, doğru şifre ve yenileme sonrası oturum | PASS |
| Oturumsuz veya sahte çerezle sahne, mektup, fotoğraf ve müzik erişimi, Range ve no-store, tam kapanışta oturum reddi | PASS |
| Standalone sunucuda Secure ve HttpOnly çerezi, 20 başarısız giriş sonrasında HTTP 429 | PASS |
| Chromium regresyonları, TypeScript, lint ve production build | PASS, 32/32 Chromium |
| Bu değişiklikle canlı Coolify, fiziksel cihaz ve WebKit | NOT TESTED |

## Şifreli sürekli erişim

| Kontrol | Sonuç |
| --- | --- |
| Türkiye saatiyle 12 Aralık 00.00 öncesi geri sayım ve açılışta yenilemesiz şifre ekranı | PASS |
| Eski kapanış anında ve bir gün sonrasında şifreli erişim, sahnelerin açık kalması ve eski `BIRTHDAY_LOCK_AT` ayarının etkisiz kalması | PASS |
| Şifresiz ve sahte çerezli özel içerik istekleri, yanlış şifre, doğru şifre ve yenileme sonrası oturum | PASS |
| Chromium, TypeScript, lint ve production build | PASS, 32/32 Chromium |
| Canlı Coolify ve fiziksel cihaz | NOT TESTED |
