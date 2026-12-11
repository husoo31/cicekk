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
