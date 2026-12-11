# Esra Çınar portföyü — proje yol haritası

Hedef, doğrulanmış içerik ve özgün proje görselleriyle İngilizce ve Türkçe statik bir portföy yayımlamak. Ek bütçe **0 TL**. Fazlar yalnızca yetkilendirilen görevlerle ilerler.

**10 Aralık 2026 oturum kapanışı** — Faz 0–6 uygulaması ve Faz 7’nin statik kontrolleri tamamlandı. Proje sahibi `https://esracinar0.github.io/`, `SITE_BASE=/` ve GPA ile lise bilgilerini içeren mevcut iki CV PDF’sini onayladı. Astro içerik önbelleği yenilendi. Gerçek geliştirme sunucusunda dil başına dört öne çıkan kart, dokuz liste kartı ve dokuz detay rotası ile toplam 12 proje görseli doğrulandı. Tip denetimi temiz geçti ve hedef yapılandırmayla 22 sayfa derlendi. Ayrıntılar [PROGRESS.md](PROGRESS.md) dosyasında.

| Faz | Amaç ve ana çıktılar | Bağımlılıklar | Kabul ölçütleri | Kullanıcı girdisi veya onayı | Durum |
|---|---|---|---|---|---|
| **0 — Ortam ve planlama** | P0-01 ortam doğrulaması, P0-01.1 bağımsız dizin doğrulaması, P0-02 mimari doğrulaması, P0-03 yönetişim, gizlilik ve kalıcı talimatlar, P0-04 yol haritası ve temel hazırlığı | WSL ortamı, bağımsız dizin kontrolü ve proje yöneticisi incelemesi | Mimari kararlar, gizlilik kuralları ve sonraki fazın giriş koşulları kayıtlı | P0-01.1 dizin ve izin teyidi alındı | Tamamlandı |
| **1 — Proje temeli** | Yönetişim dosyalarını koruyarak statik Astro kurulumu, bağımlılık doğrulaması ve kurulumu, katı TypeScript, Tailwind 4, `.nvmrc`, `package-lock.json`, merkezi yapılandırma, EN ve TR rota temeli, yerel Git | Faz 0, npm kaydına erişim ve uyumlu Node.js | Geliştirme sunucusunda iki temel rota, başarılı tip denetimi ve statik üretim derlemesi, doğrulanmış ignore kuralları ve yerel Git | Kullanıcı normal WSL'de yerel Git'i ve iki rotayı doğruladı | Tamamlandı ve kabul edildi |
| **2 — Tasarım ve prototip** | Görsel yön, tipografi, palet, tasarım değişkenleri, ana sayfa prototipi, gezinme, altbilgi, örnek proje kartı ve açık/koyu tema temeli | Faz 1 | Prototip mobil, tablet ve masaüstünde çalışır. Klavye, odak ve kontrast kontrolleri tamamlanır | Tasarım tüm sayfalara uygulanmadan önce açık ana sayfa onayı | Tamamlandı. Proje sahibi ana sayfayı onayladı. Ayrıntılı tarayıcı kontrolleri Faz 7’ye taşındı. |
| **3 — Kişisel bilgiler ve CV** | Doğrulanmış Hakkında, Deneyim, Eğitim, Sertifikalar ve İletişim bölümleri, bağımsız EN ve TR CV bağlantıları | Onaylı tasarım, doğrulanabilir kişisel ve mesleki bilgiler | İki PDF her iki dilde indirilebilir. Yayın kopyalarının içeriği ve metadata’sı incelenir | Yalnızca ilgili CV dosyaları, herkese açık profil bağlantıları ve yayın onayı | P3-01–P3-06 uygulaması tamamlandı. İletişim, altbilgi ve kişisel içerik incelemesi eklendi. Mevcut EN/TR CV’lerin yayın kapsamı onaylandı. |
| **4 — Proje içerik mimarisi** | Proje envanteri ve durumları, öne çıkan projeler, kategoriler, içerik şemaları, filtreler, yeniden kullanılabilir vaka şablonu ve bir örnek detay sayfası | Onaylı tasarım ve doğrulanabilir proje kaynakları | Şemalar kayıtları doğrular, filtreler çalışır ve bir doğrulanmış proje şablondan görüntülenir | Proje portföyü belgeleri, ilgili depo bağlantıları ve öne çıkanların teyidi | P4-01–P4-06 uygulaması tamamlandı. P4-06 teknik inceleme PASS. |
| **5 — Proje görselleri ve vaka incelemeleri** | Dokuz projeyi ortak şablonda iki dilli işleme, hazırlanan görselleri değerlendirme ve onaylı proje çıktılarını optimize ederek ekleme | Faz 4, özgün proje çıktıları ve doğrulanmış ölçümler | Her iki dilde eşdeğer vaka sayfaları. Kullanılan görsellerin kökeni ve yayın izni teyitli. Sonuçlar kaynak ve kapsamla uyumlu. | Kullanılacak içerik ve varlıkların nihai incelemesi | Yerel önizlemede dokuz yeni temsili kapak iki dilde kullanılıyor. Üç onaylı özgün çıktı vaka sayfalarında yer alıyor. Proje sahibi görsel düzeni onayladı. Kapakların doğruluk, gizlilik ve yayın hakkı denetimi açık. |
| **6 — İki dilli içerik incelemesi** | EN ve TR metinlerini tamamlama, eşdeğer rotaları ve dil geçişini inceleme | Faz 3–5 içerikleri ve Faz 1 rota temeli | Çeviriler doğru ve tutarlı, dil bağlantıları karşılık gelen sayfayı açıyor, katkılar ve proje durumları doğrulanmış | Anlam, rol veya proje durumuyla ilgili açık noktaların teyidi | 22 sayfa ve 11 EN/TR çiftinin bölüm yapısı, dil geçişi ve iç bağlantıları doğrulandı. |
| **7 — SEO, performans ve kalite** | Metadata, canonical, hreflang, sitemap, `robots.txt`, yapılandırılmış veri, işlevsel kontroller, Lighthouse ölçümü ve yayın denetimleri | Faz 6, planlanan yayın URL’si ve taban yolu | Tarayıcıda duyarlı düzen, font görüntüleme, klavye erişimi, kontrast, temalar, filtreler, CV indirmeleri, bağlantılar ve görsel performansı kontrol edilir. Tip denetimi, üretim derlemesi ve ilgili otomatik testler geçer. Lighthouse ve gizlilik denetimi sonuçları kaydedilir | Nihai HTTPS adresi, taban yolu ve CV yayın kapsamı | Yayın öncesi denetim tamamlandı. 220 Chrome görünümü, 24 axe taraması ve yerel performans örnekleri kaydedildi. İçerik doğruluğu, yayın hakları ve dağıtım yapılandırması için sahip kararı gerekiyor. |
| **8 — Yayınlama** | GitHub Actions ile GitHub Pages’e statik yayın ve canlı site testi | Faz 7, aşamaya alınmış dosya ve Git geçmişi gizlilik denetimleri | Canlı sayfalar HTTPS üzerinden açılır, rotalar ve varlık yolları çalışır | Herkese açık depo oluşturma, push ve yayın için açık onay | Başlamadı |
| **9 — Google dizine ekleme ve profesyonel duyuru** | Search Console doğrulaması, sitemap gönderimi, dizine ekleme isteği ve profil/CV bağlantılarını güncelleme rehberi | Faz 8’de doğrulanmış canlı URL | Site sahipliği doğrulanır, sitemap gönderilir ve onaylı URL paylaşım için hazırdır. Dizine ekleme ve sıralama Google’ın kararına bağlıdır | Kullanıcı Search Console sahipliğini doğrular ve profesyonel profillerindeki güncellemeleri yönetir | Başlamadı |
| **10 — Bakım rehberi** | Proje, CV, sertifika ve mesleki bilgi güncellemeleri ile yeniden yayınlama adımlarını belgeleme | Onaylı içerik yapısı ve doğrulanmış yayın akışı | Rehber yerel düzenleme, doğrulama, gizlilik kontrolü ve yeniden yayın adımlarını izlenebilir biçimde tarif eder | Gerekirse bakım sorumluluğu veya yayın akışı teyidi | Başlamadı |

## Yayın öncesi denetim kararı

Üretim derlemesi, iki dilli rotalar ve manuel GitHub Pages iş akışı yerelde doğrulandı. İlk denetlenmiş Git kontrol noktası, uzak depo ve Pages ayarı bekliyor. Temsili kapaklarda doğrulanmamış sonuçlar, kişi tanımları ve üçüncü taraf görsel hakları yayın öncesi karara bağlanmalı. Bu görseller sosyal kart önizlemelerine alınmadı. Bulgular [PROGRESS.md](PROGRESS.md) dosyasında.

Proje sahibi mevcut tasarımı, dokuz kapağın sunumunu, proje gezinmesini, sertifikaları ve kişisel site içeriğini görsel olarak onayladı. Kapaklardaki ölçümlerin doğrulanması, kişi tanımlarının incelenmesi ve üçüncü taraf görsel hakları ayrı yayın kararlarıdır.

## Sonraki oturum

1. Proje sahibinin denetim bulgularına ilişkin kararını al. Kapak iddialarını, kişi tanımlarını ve yayın haklarını onaylanan kapsamda çöz.
2. Kapak kararları uygulandıktan sonra yayın varlıklarını, sosyal kart eşlemelerini ve performans ölçümlerini tekrar doğrula.
3. Aşamaya alınacak dosyaları ve Git geçmişini denetle. Yetki verildiğinde ilk yerel Git kontrol noktasını oluştur.
4. Açık sahip yetkisinden sonra uzak depoda GitHub Actions yayın kaynağını seç, manuel Pages iş akışını çalıştır ve canlı siteyi doğrula.

## Faz 4 görev ayrımı

| Görev | Kapsam |
|---|---|
| **P4-01 — Project Source Inventory and Portfolio Audit** | İki dilli yerel kaynak ve görsel envanteri. Proje yöneticisi değerlendirmesi PASS, belge çıktısı kabul edildi. |
| **P4-01.1 — Portfolio Decisions and Documentation** | Proje sahibinin ana sayfa seçkisi, tam portföy sıra ve kategori önerileri ve görev sırası kaydedildi. |
| **P4-02 — Project Content Architecture and Schema** | İki dilli proje içerik yapısı ve şema doğrulaması. |
| **P4-03 — Project Listing and Filtering** | Proje listeleme ve kategori filtreleri. |
| **P4-04 — Reusable Case Study Template** | Yeniden kullanılabilir vaka inceleme şablonu. |
| **P4-05 — First Project Detail Page** | Doğrulanmış bir projeyi şablonla gösteren ilk detay sayfası. |
| **P4-06 — Phase 4 Integration and Review** | Onaylı ana sayfa seçkisi merkezi koleksiyona bağlandı. Liste, filtreler ve Churn detay bağlantıları kök ve depo taban yolunda doğrulandı. |
| **Proje gezinmesi ve GitHub bağlantıları** | Dokuz projenin kapak, başlık ve vaka bağlantıları iki dilde ilgili detay sayfasına yöneliyor. Dört doğrulanmış açık GitHub deposu yalnızca ilgili vaka sayfalarında gösteriliyor. |
| **Vaka görsellerinin boyutlandırılması** | Ortak vaka şablonunda ana ve galeri görselleri 900 × 500 px üst sınırına ve kullanılabilir genişliğe oranını koruyarak sığıyor. Küçük görseller doğal boyutlarında ortalanıyor. |

Onaylı ana sayfa düzeni bir ana proje (Customer Churn Prediction) ve sırasıyla üç ikincil proje (Network Intrusion Detection, Sportify, Distributed Multi-Agent System) içerir. Tam portföy sırası ve kategori atamaları özel proje envanterinde öneri olarak kayıtlıdır. Her uygulama görevi ayrı yetki gerektirir. Görsel düzeltme ve optimizasyonu ile bireysel vaka incelemelerinin uygulanması ve gözden geçirilmesi Faz 5 kapsamındadır.

## Ayrı takip görevi

**P3-02.1 — Homepage Portrait Refinement.** Proje sahibi, ana sayfada daha küçük ve sade bir portre sunumu istedi. Amaç, portrenin görsel ağırlığını azaltmak ve profesyonel giriş metniyle çevresindeki boşluğu dengelemek. Onaylı Bordo editoryal kimliği, mevcut portre varlığı, tipografi, renk paleti, iki dilli ana sayfa içeriği, duyarlı düzen ve açık/koyu tema desteği korunacak. Uygulandı ve teknik incelemeden geçti. EN masaüstü koyu tema ekran görüntüsü incelendi. Diğer genişlikler ve temalar Faz 7’de doğrulanacak.

## Faz 1 için önerilen görev ayrımı

1. **P1-01 — Kurulum ön kontrolü ve Astro temeli.** Proje dizinini ve mevcut yönetişim dosyalarını doğrula. Node.js/npm sürümlerini, npm erişimini ve paketlerin `engines` ile `peerDependencies` alanlarını kontrol et. Statik Astro temelini başlat, onaylı bağımlılıkları kur, `.nvmrc` ve `package-lock.json` oluştur. Katı TypeScript ve `@tailwindcss/vite` yapılandırmasını aynı görevde tamamla.
2. **P1-02 — Rota temeli, doğrulama ve yerel Git.** Merkezi site yapılandırmasını ve rota eşlemesini oluştur. İngilizce varsayılan rota ile `/tr/` rotasını ekle. Geliştirme sunucusunda iki rotayı kontrol et, tip denetimini ve üretim derlemesini çalıştır. Ardından gizlilik kontrolleriyle yerel Git’i başlat. Faz 1 yerel çalışma ile sınırlıdır.

### Kurulum öncesi kararlar

- **DNS ve ağ.** İlk yetkili kurulumda terminalin npm kayıt sunucusuna erişimini yeniden kontrol et. DNS veya ağ kısıtı sürerse hatayı kaydet ve paket kurulumunu beklet. Web üzerinden görülen metadata, terminalin paket indirebildiğini doğrulamaz. İlerlemek için normal WSL oturumunda erişimi doğrula. Sandbox, DNS veya proxy ayarlarını aşmaya çalışma.
- **Paket uyuşmazlığı.** Kurulumdan önce adayların yayımlandığını, Node/npm gereksinimlerini ve eş bağımlılıkları doğrula. Çatışma varsa mevcut ve önerilen uyumlu sürümleri gerekçesiyle bildirip değişiklik için proje sahibinin onayını al. Çatışmayı zorla geçersiz kılma.
- **Node.js uyumluluğu.** Etkin sürümü NVM ve `.nvmrc` ile hizala. Paket farklı bir sürüm gerektirirse desteklenen LTS adayını gerekçelendir ve onay sonrası yerel ve gelecekteki CI sabitlemelerini birlikte güncelle.
- **Dolu dizinde Astro.** Mevcut `AGENTS.md`, `.gitignore`, `PROGRESS.md` ve `PROJECT_PLAN.md` dosyalarını koru. Başlatıcı dolu dizini reddederse veya üzerine yazma isterse, yalnızca yetkili Faz 1 görevi içinde geçici bir çalışma dizininde iskelet oluştur ve çakışmayan gerekli dosyaları gözden geçirerek aktar.
- **Yerel Git ve gizlilik.** Başlatmadan önce `.gitignore` kapsamını ve hedef depo kökünü doğrula. Başlattıktan sonra `git check-ignore` ve `git status --short --ignored` ile kuralları gözden geçir. Yalnızca gözden geçirilmiş yolları aşamaya al ve herhangi bir commit öncesinde aşamaya alınan içeriği denetle. Faz 1’de uzak depo, push veya dağıtım yok.

**Ön onaylı adaylar** — Node.js 26.14.0, npm 11.21.3, Astro 7.4.14, Tailwind CSS 4.3.5, `@tailwindcss/vite` 4.3.5, TypeScript 6.0.3, `@astrojs/check` 0.9.12, `@astrojs/sitemap` 3.7.7. Sürümler paket kurulumu ve üretim derlemesiyle doğrulanana kadar aday statüsündedir.
