# Phase 1 ilerleme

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

## Phase 2 ve bilinen sınırlamalar

- Premium mobil tasarım ve animasyonlar yerelde uygulanacak. Gerçek 3–4 fotoğraf, değiştirilmemiş UTF-8 mektup ve kullanım hakkı olan MP3 kullanıcı tarafından eklenecek.
- Gerçek iOS Safari, tarayıcı askıya alma ve gerçek medya doğrulaması bekliyor.
- Coolify, DNS ve HTTPS kontrolü production deployment onayından sonra yapılacak.
- Ayrıntılı doğrulama [TEST_REPORT.md](TEST_REPORT.md) dosyasında.

## Son doğrulama

TypeScript, lint, Next.js production build ve 21 Playwright testi geçti. Docker imajı UID 1000 ile çalıştı. Health endpoint'i 200, açılış öncesi mektup isteği 403 ve aktif test penceresinde volume üzerinden mektup yanıtı 200 döndü. Bulut kurulum ve başlangıç talimatları ortam taslağına kaydedildi.
