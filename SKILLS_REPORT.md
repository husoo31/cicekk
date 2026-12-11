# Hilalimm Phase 2 skill raporu

11 Aralık 2026 · Codex Cloud · `work`

**VERIFIED** proje yolundan Codex keşfi doğrulandı. Komut içeren skill’ler için aşağıda belirtilen çalışma kontrolleri de yapıldı. **INSTALLED** dosyalar kuruldu ve keşif veya çalışma kontrolü bekliyor. **FAILED** doğrulama başarısız. **NOT AVAILABLE** istenen bağımsız skill güncel upstream’de sunulmuyor.

| İstenen alan | Kurulu skill veya güncel kaynak | Durum | Görev |
| --- | --- | --- | --- |
| Emil Kowalski — Animations on the Web | `emil-design-eng` | VERIFIED | Emil’in açık kaynak tasarım mühendisliği rehberi. Easing, süre, kesilebilir hareket ve dokunma geri bildirimi. |
| Frontend Design | `frontend-design` | VERIFIED | Anthropic. Görsel dil, tipografi, kompozisyon ve tasarım eleştirisi. |
| UI/UX Pro Max | `ui-ux-pro-max` | VERIFIED | Yerel UX kataloğu, tasarım sistemi, mobil ergonomi ve Next.js önerileri. |
| GSAP Animation | `gsap-react`, `gsap-timeline` | VERIFIED | GreenSock. React yaşam döngüsü, cleanup, timeline sıralaması ve senkronizasyon. |
| Three.js | `threejs-fundamentals` | VERIFIED | CloudAI-X topluluk kaynağı. Sahne, kamera, render döngüsü ve GPU kaynaklarının temizlenmesi. |
| Vercel React Best Practices | `vercel-react-best-practices` | VERIFIED | Vercel. React render maliyeti, bundle sınırları ve gecikmeli yükleme. |
| Web Design Guidelines | `web-design-guidelines` | VERIFIED | Vercel. Web arayüzü, etkileşim, erişilebilirlik ve mobil yerleşim incelemesi. |
| Next.js Best Practices | Next.js 16.5.1 ile gelen resmi `node_modules/next/dist/docs/app/` | NOT AVAILABLE | Vercel bağımsız skill’i emekliye ayırdı. Sürüm eşleşmeli resmi belgelerin yerelde varlığı doğrulandı. |
| Playwright | `playwright` | VERIFIED | OpenAI’nin Microsoft Playwright CLI uyarlaması. Tarayıcı navigasyonu, snapshot ve etkileşim incelemesi. |
| Web Performance | `gsap-performance` ve `vercel-react-best-practices` | VERIFIED | İlk açılış yükü, animasyon frame maliyeti ve layout thrashing. LCP, INP ve CLS ölçüm yorumu için [Web Vitals](https://web.dev/articles/vitals). |
| Mobile Responsive Design | `ui-ux-pro-max` ve `web-design-guidelines` | VERIFIED | Mobil öncelikli yerleşim, safe area, yatay/portre görünüm ve dokunma alanları. |
| Accessibility | `web-design-guidelines`, `ui-ux-pro-max` ve Playwright ile test | VERIFIED | Odak, klavye, kontrast, semantik, azaltılmış hareket ve zoom. Başarı ölçütleri için [WCAG 2.2](https://www.w3.org/TR/WCAG22/). |

## Kaynak ve sürüm sabitlemeleri

| Kurulu skill | Sürüm veya kaynak revizyonu | Lisans |
| --- | --- | --- |
| `emil-design-eng` | [emilkowalski/skill @ 8191efe](https://github.com/emilkowalski/skill/tree/8191efe18fc813cc77854c0b7dc10960d18130fa/skills/emil-design-eng) | MIT |
| `frontend-design` | [anthropics/skills @ c82f95b](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design) | Apache-2.0 |
| `ui-ux-pro-max` | 2.15.0 · [nextlevelbuilder/ui-ux-pro-max-skill @ 95b29e8](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/95b29e8302d486bb41278b3e0d3602637d7e059a/.claude/skills/ui-ux-pro-max) | MIT, veri atıfları pakette |
| `gsap-react`, `gsap-timeline`, `gsap-performance` | Plugin 1.0.0 · [greensock/gsap-skills @ aed9cfd](https://github.com/greensock/gsap-skills/tree/aed9cfd3277740755f6bfc1155c7aa645403b760/skills) | MIT |
| `threejs-fundamentals` | [CloudAI-X/threejs-skills @ 0e18186](https://github.com/CloudAI-X/threejs-skills/tree/0e181866f095b5f06d005133876e926515390d95/skills/threejs-fundamentals) | MIT |
| `vercel-react-best-practices` | 1.0.0 · [vercel-labs/agent-skills @ 5a37a63](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/react-best-practices) | MIT |
| `web-design-guidelines` | 1.1.0 · [vercel-labs/agent-skills @ 5a37a63](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/web-design-guidelines) · Kural metni [434b7f9](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/command.md) | MIT |
| `playwright` | [openai/skills @ 49f948f](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/playwright) · Wrapper `@playwright/cli@0.1.26` kullanır | Apache-2.0, Microsoft atfı pakette |

Emil’in public rehberi, yayımlanmış skill olarak seçildi. Ücretli kurs materyali bu kurulumun kapsamı dışındadır. Eski Next.js skill’inin yerini [upstream taşıma duyurusu](https://github.com/vercel-labs/next-skills/blob/c522619e45aa3492fd2bfc916b308b275eff7798/README.md) ve [sürümle gelen agent kılavuzu](https://nextjs.org/docs/app/guides/ai-agents) açıklar. Vercel platform metriği ve Vercel hesabı gerektiren `vercel-optimize` bu Coolify akışı için gerekli görülmedi.

## Güvenlik ve doğrulama

- Kaynaklar geçici dizinde alındı. Seçilen `SKILL.md` dosyaları, referanslar, lisanslar ve çalıştırılabilir yardımcılar incelendi. Sembolik bağlantı bulunmadı. Upstream yükleyicileri çalıştırılmadı.
- UI/UX Pro Max, Python 3.12.14 ve standart kütüphane ile çalıştı. UX ve Next.js aramaları sonuç döndürdü. `validate_data.py`, 12 domain ve 23 stack dosyasıyla reasoning tablosunu doğruladı. Kaynak katalog, atıflar ve çalışma betikleri korundu. Upstream test klasörü dağıtıma alınmadı.
- Web Design Guidelines kural metninin SHA-256 değeri upstream manifestteki `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234` ile eşleşti. Skill kural metnini yerelden okur.
- Playwright için Microsoft npm paketinin yayın kimliği, bütünlük kaydı ve Node ≥20 gereksinimi incelendi. Wrapper, proje yolunu ve sabit CLI sürümünü kullanacak biçimde uyarlandı. npm lifecycle script’leri kapatıldı. `--version`, 0.1.26 döndürdü. Cloud Chromium ile loopback test sayfası açıldı ve beklenen başlık snapshot’ta bulundu. Bu yerel doğrulama, Cloud Chromium SUID kısıtı nedeniyle geçici `PLAYWRIGHT_MCP_SANDBOX=false` ayarıyla ve yalnızca sentetik test sayfasında yapıldı. Ayar repoya eklenmedi. Uygulamanın mevcut Playwright test runner’ı ayrı kalır.
- GSAP ve Three.js skill’lerinin keşfi yalnızca rehberi yükler. Registry’de GSAP 3.15.1, React köprüsü 2.1.2 ve Three.js 0.187.0 görüldü. Rehberdeki Three.js örnekleri r186 kullanıyor. Gerçek runtime sürümünü ve tarayıcı desteğini Phase 2 implementasyonu sırasında doğrulayın. Renderer örneklerini yerel, aynı origin kaynak kuralına uyarlayın. Uzaktaki örnek CDN bağlantılarını üretim uygulamasına taşımayın.
- Codex CLI `0.172.0-alpha.2` App Server `skills/list` çağrısında `forceReload: true` ile 10 skill’in tamamını doğru proje yolu, `repo` kapsamı ve etkin durumla buldu. Bu kontrol model çağrısı gerektirmedi. Local Codex aynı checkout ile açıldığında proje kökündeki `.agents/skills/` dizinini kullanır.

## Phase 2 sahne eşlemesi

| Sahne | Skill ve kontrol |
| --- | --- |
| 0 · Geri sayım | Frontend Design ile ilk kompozisyon. UI/UX Pro Max ve Web Design Guidelines ile mobil boşluklar, sayaç okunabilirliği ve erişilebilir duyurular. Playwright ile sunucu onaylı geçiş. |
| 1 · Sinematik açılış | Frontend Design ile görsel hiyerarşi. Emil ile hareketin amacı ve zamanlaması. GSAP Timeline ve React ile tek giriş sekansı ve güvenli cleanup. |
| 2 · Duygusal geçiş | Emil ile kesilebilir geçiş ve azaltılmış hareket. GSAP Timeline ile kullanıcı kontrollü akış. |
| 3 · Galeri | UI/UX Pro Max ve Web Design Guidelines ile dokunma, klavye, oranlar ve açıklamalar. Vercel React ile iş yükü ve layout kayması. Next.js belgeleriyle özel içerik sınırları. |
| 4 · Pasta | Three.js Fundamentals ile 3D seçilirse kamera, sahne yaşam döngüsü ve kaynak temizliği. GSAP React ve Performance ile söndürme geri bildirimi. Web Design Guidelines ile erişilebilir kontrol ve hareket alternatifi. |
| 5 · Mektup | Frontend Design ile tipografi ve zarf. Emil ile açılma geri bildirimi. UI/UX Pro Max ve Web Design Guidelines ile uzun metin, zoom ve odak. Playwright ile uzun mektup ve kilitlenme. |
| 6 · Büyük final | GSAP Timeline ile kutlama sekansı. GSAP Performance ile kare maliyeti. Web Design Guidelines ile yeniden başlatma ve mektuba dönme kontrolleri. |
| 7 · Kilitli ekran | Frontend Design ile son kompozisyon. GSAP React ve Vercel React ile tüm animasyon ve kaynakların kapanışı. Playwright ile aktif sahne, içerik ve ses temizliği. |

Tüm sahnelerde `AGENTS.md`, `MASTER_SPEC.md` ve `DESIGN_SPEC.md` kaynak alınır. Next.js runtime belgeleri ve React rehberi, Phase 1 erişim kontrolü ile istemci sınırlarını incelemek için kullanılır. Tarayıcı ölçümleri ve gerçek cihaz doğrulaması Phase 2 tasarım aşamasında yapılır.
