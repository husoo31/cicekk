# Hilalimm

Hilal için Hüseyin'den Türkçe doğum günü deneyimi. Doğum günü deneyimi Türkiye saatiyle 12 Aralık 2026 00.00'da açılır. İçeriğe şifreyle erişilir ve otomatik kapanış yoktur. [Tasarım ve doğrulama raporu](DESIGN_REPORT.md).

## Yerel kurulum

Node 24.22.3 kullanın. npm kilit dosyası tüm doğrudan ve geçişli sürümleri belirler.

```sh
npm ci
BIRTHDAY_PIN=4826 APP_URL=http://localhost:3000 npm run dev
```

Örnekteki PIN yalnızca yerel geliştirme içindir. Uygulama varsayılan olarak 3000 portunda çalışır. `GET /api/health` başarılı başlangıçta 200 döndürür.

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

Playwright production derlemesini yerelde 3417 portunda çalıştırır. Tüm viewport çekimlerini üretmek için `HILALIMM_CAPTURE=/tmp/hilalimm-shots npm test -- tests/phase2.spec.ts` kullanın. WebKit kuruluysa `HILALIMM_WEBKIT=1 npm test -- --project webkit` ile aynı akışı çalıştırın. Mevcut Chromium için `PLAYWRIGHT_CHROMIUM_EXECUTABLE` ile tam yolu verin. Testler ayrı geçici dizin ve yalnızca test sunucusuna yüklenen saat modülü kullanır. Production saati sistem UTC epoch değerinden gelir.

## İçerik

```sh
mkdir -p content/photos content/music
cp -n defaults/config.json content/config.json
```

`content/letter.txt` UTF-8 metindir. Bu dosya yoksa onaylanan `defaults/letter.txt` sunucu tarafında kullanılır. Volume üzerindeki mektup önceliklidir ve uygulama metni açılıştan sonra şifreyle doğrulanmış oturumlara sunar. Satır ve paragraf ayrımları korunur. Kullanım hakkı bulunan Those Eyes — New West dosyasını `content/music/birthday.mp3` yoluna yerleştirin. 3–4 fotoğrafı `content/photos/` altına kopyalayıp `photos` alanına gösterim sırasıyla `{"file":"foto-1.jpg","caption":"…"}` nesneleri ekleyin. JPG, JPEG, PNG ve WebP desteklenir. ASCII harf, sayı, alt çizgi, tire ve uzantı noktası kullanın. `letter` ve `music` alanları yalnızca dosya adıdır. Eksik dosyalar akışı engellemez.

`defaults/config.json` repodaki metin şablonudur. Kişisel düzenlemeleri Git tarafından yok sayılan içerik dizininde veya volume içinde yapın. Dosyaları atomik yeniden adlandırmayla değiştirin ve içerik sunucusunun okuma izinlerini koruyun. Galeri sırasını etkin ziyaretler arasında değiştirmek, mevcut bir oturumdaki indeks ve açıklama eşleşmesini etkileyebilir.

## Ortam değişkenleri

| Değişken | Varsayılan ve kullanım |
| --- | --- |
| `APP_URL` | `https://hilalimm.dynvel.com`. Uygulama origin'i. |
| `BIRTHDAY_UNLOCK_AT` | `2026-12-12T00:00:00+03:00`, dahil. |
| `BIRTHDAY_PIN` | Zorunlu dört rakamlı çalışma zamanı sırrı. |
| `BIRTHDAY_SESSION_SECRET` | İsteğe bağlı, en az 32 baytlık rastgele runtime sırrı. Boşsa her sunucu süreci kendi anahtarını üretir ve yeniden başlatıldığında oturumlar sıfırlanır. |
| `CONTENT_DIR` | Yerelde `content`, Docker'da `/data/content`. |
| `TZ` | Coolify için `Europe/Istanbul`. Zaman karşılaştırması açık offset içeren değişkenlerden yapılır. |

Eski dağıtımlardaki `BIRTHDAY_LOCK_AT` değişkeni artık kullanılmaz. `.env.example` Coolify değerlerini içerir. Playwright açılış öncesi ve açılış sonrası erişimi test eder.

## Docker ve Coolify

```sh
docker build -t hilalimm .
docker run --rm -p 127.0.0.1:3000:3000 --env-file .env.example -e BIRTHDAY_PIN=4826 -e APP_URL=http://localhost:3000 --mount source=hilalimm-data,target=/data hilalimm
```

1. Kullanıcı deployment onayını verdikten sonra Coolify'da mevcut private repository'yi kaynak olarak seçin. Build Pack olarak Dockerfile ve container portu olarak 3000 kullanın.
2. `.env.example` değerlerini runtime değişkenleri olarak ekleyin. Persistent storage için `/data` mount edin. `/data/content` içeriğini yükleyin ve container kullanıcısının (UID 1000) okuma iznini sağlayın.
3. İlk dağıtımdan önce `Environment Variables` bölümünden `BIRTHDAY_PIN` değerini runtime secret olarak ekleyin. Değer bir sonraki deployment ile uygulanır. Birden fazla replica kullanıyorsanız hepsine aynı rastgele `BIRTHDAY_SESSION_SECRET` değerini tanımlayın.
4. `https://hilalimm.dynvel.com` adresini Coolify reverse proxy üzerinde yapılandırın. Proxy veya CDN üzerinde özel API yanıtlarının önbelleğe alınmasını kapalı tutun. DNS ve TLS'yi deployment sırasında doğrulayın.
5. Health check yolunu `/api/health` olarak ayarlayın. Health yanıtı sunucuyu kontrol eder. Eksik medya ve mektup isteğe bağlıdır. Dubai sunucusunun sistem saatini NTP ile doğrulayın.
6. Kullanıcı onayından sonra release'i deploy edin ve [test raporundaki](TEST_REPORT.md) saha kontrollerini tamamlayın.

Cloud Docker build, ortam proxy sertifikası gerektiğinde `--secret id=proxy_ca,src="$NODE_EXTRA_CA_CERTS"` build seçeneğini destekler.

## Gizlilik ve sınırlamalar

Açılıştan sonra fotoğraf, müzik, mektup ve sahne API’leri imzalı bir oturum çerezi ister. Başarısız şifre denemeleri sunucu süreci başına dakikada 20 ile sınırlanır. GitHub üzerinden dağıtılan dosyaların erişimini repository gizliliği belirler. Önceden alınan yanıtlar, ekran görüntüleri, açık indirmeler veya kaydedilmiş içerik geri alınamaz. Uygulama yeni isteklerde oturumu sunucuda kontrol eder. Tarayıcı oturum çerezini silerse ziyaretçi tekrar şifre girer. Time API aralıklarla ve odak bağlantısı geri geldiğinde tekrar doğrulanır. iOS Safari cihaz sesini işletim sistemi üzerinden yönetebilir. Mektup açıldığında programatik ses azaltma tarayıcı desteğine bağlıdır. Animasyonlar azaltılmış hareket tercihini, yavaş güncelleme özelliğini ve sekme görünürlüğünü izler.
