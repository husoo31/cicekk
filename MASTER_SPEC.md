# Hilalimm teknik şartnamesi

Hilal için Hüseyin'den Türkçe deneyim. Hedef cihaz mobil telefon, hedef adres `hilalimm.dynvel.com`. Dubai sunucusunda Coolify ve HTTPS reverse proxy kullanılacak.

| Durum | Europe/Istanbul | UTC |
| --- | --- | --- |
| COUNTDOWN sonu ve ACTIVE başlangıcı | 12 Aralık 2026 00.00 | 11 Aralık 2026 21.00 |

Açılış anı dahil olmak üzere site şifreyle erişilebilir kalır. Otomatik kapanış tarihi yoktur. Sunucu saati yetkilidir. Açılış, telefon saati, sunucu saat dilimi, cron ve yeniden dağıtımdan bağımsızdır. İstemci geri sayımda monoton saatle ilerler, açılış için sunucu onayı bekler ve görünürlük ya da bağlantı değişiminde yeniden eşitlenir.

## Sahne ve içerik

0. Geri sayım ve sunucu doğrulaması. Açılıştan sonra şifre ekranı.
1. Sinematik açılış.
2. Duygusal geçiş.
3. Oranını koruyan, sıralı ve açıklamalı 3–4 fotoğraf.
4. Mumlar yanar, söndürülür ve kutlama görünür. Yeniden başlatma durumu sıfırlar.
5. Zarfı açıp UTF-8 mektubu özgün satırlarla oku. Kullanıcı finale kendisi geçer.
6. Büyük final. Baştan başla ve mektuba dön seçenekleri.

Onaylı tüm metinler [config şablonunda](defaults/config.json) birebir kayıtlıdır. Uygulama `CONTENT_DIR` altında `config.json`, `letter.txt`, `photos/` ve `music/birthday.mp3` okur. Müzik Those Eyes — New West. Kullanıcı etkileşimi başlatır. Sahne geçişleri oynatıcıyı korur. Mektupta desteklenen tarayıcılarda ses azalır ve finalde yükselir. Eksik içerikler isteğe bağlıdır.

## Uygulama sınırları

Next.js App Router, React, TypeScript strict, Tailwind, Playwright ve multi-stage Docker. Uygulama dört rakamlı şifreyi çalışma zamanı değişkeninden alır. Özel API uç noktaları açılıştan sonra imzalı oturum çerezi ister. Hesap, veritabanı ve ayrı backend gerektirmez. Erişim doğrulaması her özel API isteğinde uygulanır. İzinli ad ve uzantılar, gerçek dosya yolu ve config listesi erişimi sınırlar. Tek müzik byte-range isteği desteklenir. Özel yanıtlar no-store'dur. Genel HTML, RSC, preload, prefetch ve istemci bundle'ı özel içerikleri taşımaz. Next Image optimizasyonu özel görseller için kapalıdır. Robots ve X-Robots-Tag indekslemeyi sınırlar. Genel metadata kişisel görsel veya Open Graph içeriği taşımaz. Production saatinde test override girişi yoktur. Uygulama analitik ya da üçüncü taraf veri aktarımı kullanmaz.

Mobil arayüz 320–480 px, yatay taşmasız akış, safe area, dynamic viewport, kaydırılabilir uzun mektup, 44 px dokunma alanı, rotasyon ve tarayıcı yakınlaştırmasını hedefler. Phase 2, görsel bileşenlere odaklanır. Teknik test kapsamı ve sonuçları [test raporundadır](TEST_REPORT.md).
