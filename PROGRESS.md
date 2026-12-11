# Hilalimm ilerleme

## Phase 1

## Tamamlandı

- UTC erişim penceresi, sunucu doğrulaması ve monoton istemci saati.
- Özel metin ve medya API'leri, path doğrulaması, no-store ve byte range.
- Dokunmatik arayüz, kullanıcı kontrollü sahneler, pasta ve zarf, galeri ve müzik.
- Persistent storage ile içerik düzenleme, Docker ve Coolify yönergeleri.
- Test kapsamı ve Phase 2 belgeleri.

## Mimari kararlar

- Genel sayfa kabuğu sunucuda özel veri taşımaz. İstemci ACTIVE onayıyla sahne metinlerini alır. Mektup zarf açılınca, fotoğraflar galeriye girilince istenir.
- Sunucunun `Date.now()` değeri yetkilidir. İstemci son ölçüm ve `performance.now()` ile kapanışı uygular. Test saatinin yüklenmesi Playwright sunucu süreciyle sınırlıdır.
- Genel metin şablonu `defaults/` altında. Runtime içerik dizini Git ve Docker bağlamı dışında tutulur.

## Phase 1 devir notları

- Gerçek 3–4 fotoğraf, değiştirilmemiş UTF-8 mektup ve kullanım hakkı olan MP3 kullanıcı tarafından eklenecek.
- Gerçek iOS Safari, tarayıcı askıya alma ve gerçek medya doğrulaması bekliyor.
- Coolify, DNS ve HTTPS kontrolü production deployment onayından sonra yapılacak.
- Ayrıntılı doğrulama [TEST_REPORT.md](TEST_REPORT.md) dosyasında.

## Son doğrulama

TypeScript, lint, Next.js production build ve 21 Playwright testi geçti. Docker imajı UID 1000 ile çalıştı. Health endpoint'i 200, açılış öncesi mektup isteği 403 ve aktif test penceresinde volume üzerinden mektup yanıtı 200 döndü. Bulut kurulum ve başlangıç talimatları ortam taslağına kaydedildi.

## Phase 2

Sekiz sahnenin görünümleri ve animasyonları uygulandı. Mobil ve masaüstü çekimleri üzerinden iki görsel iyileştirme turu yapıldı. Orijinal pasta portresi yerel WebP olarak eklenirken kişisel medya mevcut korumalı içerik akışında tutuldu. Sahne, saat ve güvenlik doğrulaması için [TEST_REPORT.md](TEST_REPORT.md), görsel kararlar ve saha kontrolleri için [DESIGN_REPORT.md](DESIGN_REPORT.md) kaynak alınır.

Son hazırlık, gerçek fotoğraflar ve UTF-8 mektubu volume’a eklemeyi, MP3 kullanım hakkını doğrulamayı ve fiziksel iOS/Android cihazlarda son kontrolü içerir. Canlı ortam değişiklikleri kullanıcı onayından sonra yapılır.

## Şifreli sürekli erişim

Açılış 12 Aralık 2026 saat 00.00 Türkiye saatinde kalır. Otomatik kapanış kaldırıldı. Dört rakamlı çalışma zamanı şifresi ve imzalı tarayıcı oturumu özel içerik için zorunludur. Coolify uygulamasında `BIRTHDAY_PIN` dağıtımdan önce ayarlanmalıdır.
