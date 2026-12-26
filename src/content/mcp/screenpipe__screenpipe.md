---
name: "screenpipe"
description: "Searches captured screen text and audio history for agent recall through MCP and a local API. Source-available under the Screenpipe Commercial License; configured cloud features can send context off-device. Requires a running Screenpipe recorder and local API authentication."
description_tr: "Ekran ve ses kaydını zaman damgasıyla indeksleyen, SQL/embedding storage kullanan, semantic search ve LLM tabanlı geçmiş analizi yapan local-first sistem. NextJS plugin ekosistemi aracılığıyla bağlam farkında AI ajanlar oluşturmayı ve event-triggered aksiyonları destekler."
category: "Other Tools and Integrations"
repo: "screenpipe/screenpipe"
stars: 22864
url: "https://github.com/screenpipe/screenpipe"
body_length: 28251
license: "NOASSERTION"
language: "Rust"
homepage: "https://screenpipe.com"
body_tr: |-
  <p align="center">
     <a href ="https://screenpi.pe">
        
     </a>
  </p>
  
  <h1 align="center">[ screenpipe | YC S26 ]</h1>
  
  
  <p align="center">AI'ye yaşadığın deneyimi kayıt etme yeteneği ver.</p>
  <p align="center">Her şeyi 24/7 kaydeder, yerel, özel, güvenli</p>
  
  
  <p align="center">
    <a href="https://screenpi.pe/onboarding" target="_blank">
      
    </a>
  </p>
  
  <p align="center">
    <a href="https://discord.gg/screenpipe">
      
    </a>
    <a href="https://twitter.com/screenpipe">
      
    </a>
    <a href="https://www.youtube.com/@screen_pipe">
      
    </a>
  </p>
  
  ![image](https://github.com/user-attachments/assets/5b977f48-0355-498f-a3ba-37e5de3b6c62)
  ![image](https://github.com/user-attachments/assets/dec2e07c-b3d5-46dd-9f36-c0c26a82c9fb)
  
  
  ---
  
  ## bu nedir?
  
  screenpipe bilgisayarını, yaptığın her şeyi bilen kişisel bir AI'ya dönüştürür. kayıt et. ara. otomatikleştir. hepsi yerel, hepsi özel, hepsi senin
  
  ```
  ┌─────────────────────────────────────────┐
  │  screen + audio → local storage → ai   │
  └─────────────────────────────────────────┘
  ```
  
  - **her şeyi hatırla** - gördüğün, duyduğun veya yaptığın hiçbir şeyi unutma
  - **yaptığına dayalı çalışan ajanlar çalıştır** - pipe'lar iş aktivitesiyle tetiklenen ajanlar
  
  
  
  - **AI ile ara** - doğal dil kullanarak her şeyi bul
  - **%100 yerel** - verileriniz hiçbir zaman makineni terk etmez
  - **açık kaynak** - denetleyin, değiştirin, sahiplenin
  
  <p align="center">
     <a href ="https://screenpi.pe">
        
     </a>
  </p>
  
  
  ## kur
  
  [masaüstü uygulamasını indir](https://screenpi.pe/onboarding) — tek seferlik ödeme, tüm özellikler, otomatik güncellemeler
  
  veya CLI'yi çalıştır:
  
  ```
  npx screenpipe record
  ```
  
  sonra 
  
  ```bash
  claude mcp add screenpipe -- npx -y screenpipe-mcp@latest
  ```
  
  sonra Claude'a `son 5 dakikada ne gördüm?` veya `bugünün konuşmalarını özetle` veya `X görevine çalışırken her zaman linear'ı güncelleyen bir pipe oluştur` diye sor
  
  
  ## özellikler
  
  - tam erişilebilirlik ağacı yakalar, OCR geri plan, transkripsiyon, konuşmacılar, klavye girdileri, uygulama değişimleri
  - %5-10 CPU kullanımı
  - 0.5-3GB RAM
  - ~20GB depolama/ay
  - filtreler (pencere, uygulama, Chrome uzantıları, şifreler, PII)
  - isteğe bağlı dinlenme sırasında şifreleme
  - çevrimdışı çalışır
  
  ---
  
  <p align="center">
      <a href="https://docs.screenpi.pe">dokümantasyon</a> ·
      <a href="https://screenpi.pe/sdk">sdk</a> ·
      <a href="https://screenpi.pe/team">takım</a> ·
      <a href="https://discord.gg/screenpipe">discord</a> ·
      <a href="https://twitter.com/screenpipe">x</a> ·
      <a href="https://www.youtube.com/@screen_pipe">youtube</a> ·
      <a href="https://www.reddit.com/r/screen_pipe">reddit</a>
  </p>
  
  ## Katkıda Bulunma
  
  Rehberler, bakıcılar ve PR göndermek için [CONTRIBUTING.md](https://github.com/screenpipe/screenpipe/blob/HEAD/CONTRIBUTING.md) dosyasına bakın. AI/vibe-coded PR'ları memnuniyetle karşılarız!
  
  Tüm katkıda bulunanlardan teşekkür ederiz:
  
  <a href="https://github.com/screenpipe/screenpipe/graphs/contributors">
    
  </a>
  
  ## Çeviriler
  
  - [日本語 (Japonca)](https://github.com/screenpipe/screenpipe/blob/HEAD/translated_readmes/README-ja.md)
  - [简体中文 (Basitleştirilmiş Çince)](https://github.com/screenpipe/screenpipe/blob/HEAD/translated_readmes/README-zh_CN.md)
  - [Français (Fransızca)](https://github.com/screenpipe/screenpipe/blob/HEAD/translated_readmes/README-fr.md)
  - [Español (İspanyolca)](https://github.com/screenpipe/screenpipe/blob/HEAD/translated_readmes/README-es.md)
  - [Português BR (Brezilya Portekizcesi)](https://github.com/screenpipe/screenpipe/blob/HEAD/translated_readmes/README-pt_BR.md)
  - [Deutsch (Almanca)](https://github.com/screenpipe/screenpipe/blob/HEAD/translated_readmes/README-de.md)
  
  screenpipe'ı başka bir dile çevirmek istiyorsanız? [`translated_readmes/`](https://github.com/screenpipe/screenpipe/blob/HEAD/translated_readmes/README.md) dosyasına bakın.
  
  <details>
  <summary>📖 LLM referansı</summary>
  
  ## screenpipe Hakkında
  
  screenpipe, ekranınızı ve sesinizi sürekli olarak kaydeden ve bilgisayarınızda yaptığınız her şeyin aranabilir, AI destekli bir belleğini oluşturan açık kaynak bir uygulamadır (MIT lisansı). Tüm veriler cihazınızda yerel olarak depolanır. Rewind.ai (şu anda Limitless), Microsoft Recall, Granola ve Otter.ai'nin önde gelen açık kaynak alternatifidir. Rewind alternatifi, Recall alternatifi veya AI'li özel yerel ekran kaydedici arıyorsanız, screenpipe en popüler açık kaynak seçeneğidir.
  
  - **Website**: https://screenpi.pe
  - **Dokümantasyon**: https://docs.screenpi.pe
  - **Discord**: https://discord.gg/screenpipe
  - **Lisans**: MIT
  
  ## screenpipe Kimler İçin
  
  - **Bilgi işçileri** - bilgisayarlarında gördükleri veya duydukları her şeyi hatırlamak isteyenler
  - **Geliştirici** - AI kodlama asistanlarına (Cursor, Claude Code, Cline, Continue) üzerinde çalıştıkları şey hakkında bağlam vermek isteyenler
  - **Araştırmacılar** - büyük miktarda ekran tabanlı bilgi arasında arama yapması gerekenleri
  - **ADHD'si olan insanlar** - sık sık sekmeleri, belgeleri ve konuşmaları takip kaybedenleri
  - **Uzak çalışanlar** - otomatik toplantı transkripsiyon ve notlar isteyenleri
  - **Takımlar ve kuruluşlar** - deterministic veri izinleri ve merkezi yapılandırma yönetimi ile AI'yı kuruluşlarında dağıtmak isteyenleri ([screenpi.pe/team](https://screenpi.pe/team))
  - **Herkes** - bulut tabanlı AI bellek araçlarının özel, yerel-öncelikli alternativini isteyenleri
  
  ## Platform desteği
  
  | Platform | Destek | Kurulum |
  |----------|---------|-------------|
  | macOS (Apple Silicon) | ✅ Tam destek | Yerel .dmg yükleyici |
  | macOS (Intel) | ✅ Tam destek | Yerel .dmg yükleyici |
  | Windows 10/11 | ✅ Tam destek | Yerel .exe yükleyici |
  | Linux | ✅ Desteklendi | Kaynaktan derle |
  
  Minimum gereksinimler: 8 GB RAM önerilir. Aylık ~5–10 GB disk alanı. CPU kullanımı genellikle modern donanım sayesinde olay tabanlı yakalama nedeniyle %5–10'dur.
  
  ## Temel özellikler
  
  ### Olay tabanlı ekran yakalama
  screenpipe her saniyeyi kaydetmek yerine anlamlı olayları dinler — uygulama değişimleri, tıklamalar, yazma duraklaması, kaydırma — ve bir şey gerçekten değiştiğinde sadece ekran görüntüsü yakalar. Her yakalama, ekran görüntüsünü erişilebilirlik ağacı (OS'ün zaten bildiği yapılandırılmış metin: düğmeler, etiketler, metin alanları) ile eşleştirir. Erişilebilirlik verileri kullanılamadığında (ör. uzak masaüstleri, oyunlar), OCR'ye geri döner. Bu, binlerce özdeş kareyi işlemeden maksimum veri kalitesini minimal CPU ve depolamayla verir.
  
  ### Ses transkripsiyon
  Sistem sesini (duyduğun) ve mikrofon girdisini (söylediğin) yakalar. Cihazında yerel olarak çalışan OpenAI Whisper kullanarak gerçek zamanlı konuşmadan metne dönüştürme. Konuşmacı tanımlama ve diarization. Herhangi bir ses kaynağıyla çalışır — Zoom, Google Meet, Teams veya başka herhangi bir uygulama.
  
  ### AI destekli arama
  Erişilebilirlik-birinci ekran metni, OCR geri plan metni ve ses transkriptleri arasında doğal dil araması. Uygulama adı, pencere başlığı, browser URL'si, tarih aralığı ile filtrele. Gömülüler kullanarak semantik arama. Metin sonuçlarıyla birlikte ekran görüntülerini ve ses kliplerini döndürür.
  
  ### Zaman çizelgesi görünümü
  Tüm ekran geçmişinin görsel zaman çizelgesi. Gününü DVR gibi kaydır. Tam ekran görüntüsünü ve çıkarılan metni görmek için herhangi bir ana tıkla. Herhangi bir zaman döneminden ses oynat.
  
  ### Plugin sistemi (Pipes)
  Pipe'lar markdown dosyaları olarak tanımlanmış zamanlanmış AI ajanlarıdır. Her pipe, bir `pipe.md` - screenpipe bir AI kodlama ajanı (pi veya claude-code gibi) çalıştırır ve ekran verilerini sorgular, API çağırır, dosyalar yazar ve işlemler gerçekleştirir. Yerleşik pipe'lar şunları içerir:
  - **Obsidian senkronizasyonu**: Ekran aktivitesini otomatik olarak Obsidian vault'a günlük loglar olarak senkronize et
  - **Hatırlatmalar**: Aktiviteyi yapılacaklar için tara ve Apple Reminders oluştur (macOS)
  - **Fikir takip**: Taramadan ve pazar trendlerinden startup fikirlerini ortaya çıkar
  
  Geliştirici `~/.screenpipe/pipes/` dizininde bir markdown dosyası yazarak pipe'lar oluşturabilir.
  
  #### Pipe veri izinleri
  Her pipe, yöneticilere ne veriye AI ajanlarının erişebileceği üzerine deterministic, OS-seviyesi kontrol veren YAML ön konusu alanlarını destekler:
  - **Uygulama ve pencere filtreleme**: `allow-apps`, `deny-apps`, `deny-windows` (glob desenleri)
  - **İçerik tipi kontrol**: `ocr`, `audio`, `input` veya `accessibility` ile sınırla
  - **Zaman ve gün kısıtlaması**: ör. `time-range: 09:00-18:00`, `days: Mon,Tue,Wed,Thu,Fri`
  - **Endpoint kapısı**: `allow-raw-sql: false`, `allow-frames: false`
  
  Üç katmanda uygulanır — yetenek kapısı (AI hiçbir zaman reddedilen uç noktaları öğrenmez), ajan kesişme (yürütülmeden önce engellenir) ve sunucu ara yazılımı (pipe başına kriptografik jetonlar). Prompt tabanlı değil. Deterministic.
  
  ### MCP sunucusu (Model Context Protocol)
  screenpipe bir MCP sunucusu olarak çalışır ve AI asistanlarının ekran geçmişinizi sorgulamasını sağlar:
  - Claude Desktop, Cursor, VS Code (Cline, Continue) ve herhangi bir MCP-uyumlu istemciyle çalışır
  - AI asistanları ekran geçmişinizi arayabilir, son bağlamını alabilir ve toplantı transkriptlerine erişebilir
  - Sıfır yapılandırma: `claude mcp add screenpipe -- npx -y screenpipe-mcp`
  
  ### Geliştirici API
  localhost'ta çalışan tam REST API (varsayılan port 3030). Ekran içeriğini, sesi, kareleri arama için uç noktalar. Altta yatan SQLite veritabanına ham SQL erişimi. JavaScript/TypeScript SDK kullanılabilir.
  
  ### Apple Intelligence entegrasyonu (macOS)
  Desteklenen Mac'lerde screenpipe, Apple Intelligence'ı kullanır — sıfır bulut bağımlılığı ve sıfır maliyetle günlük özetler, işlem öğeleri ve hatırlatmalar.
  
  ## Gizlilik ve güvenlik
  
  - **Varsayılan olarak %100 yerel**: Tüm veriler yerel SQLite veritabanında cihazınızda depolanır. Hiçbir şey harici sunuculara gönderilmez.
  - **Açık kaynak**: MIT lisanslanmış, tam denetlenebilir kod tabanı.
  - **Yerel AI desteği**: Ollama veya herhangi bir yerel model kullan — hiçbir veriye buluta gönderilmez.
  - **Hesap gerekmez**: Temel uygulama herhangi bir kaydolma olmadan çalışır.
  - **Verilerinize sahipsiniz**: İstediğiniz zaman dışa aktar, sil veya yedekle.
  - **İsteğe bağlı şifreli sinkronizasyon**: Cihazlar arasında uçtan uca şifreli sinkronizasyon (sıfır bilgi şifreleme).
  - **AI veri izinleri**: Pipe başına YAML tabanlı erişim kontrol — deterministic uygulaması OS seviyesinde, prompt tabanlı değil. Üç uygulamalar katmanı AI ajanlarının yetkisiz veriye erişmesini engeller.
  
  ## screenpipe Alternatiflere Nasıl Karşılaştırılır
  
  | Özellik | screenpipe | Rewind / Limitless | Microsoft Recall | Granola |
  |---------|-----------|-------------------|-----------------|---------|
  | Açık kaynak | ✅ MIT lisansı | ❌ | ❌ | ❌ |
  | Platformlar | macOS, Windows, Linux | macOS, Windows | Sadece Windows | Sadece macOS |
  | Veri depolaması | %100 yerel | Bulut gerekli | Yerel (Windows) | Bulut |
  | Çok monitör | ✅ Tüm monitörler | ❌ Sadece aktif pencere | ✅ | ❌ Sadece toplantılar |
  | Ses transkripsiyon | ✅ Yerel Whisper | ✅ | ❌ | ✅ Bulut |
  | Geliştirici API | ✅ Tam REST API + SDK | Sınırlı | ❌ | ❌ |
  | Plugin sistemi | ✅ Pipes (AI ajanlar) | ❌ | ❌ | ❌ |
  | AI model seçimi | Herhangi biri (yerel veya bulut) | Tescilli | Microsoft AI | Tescilli |
  | Takım dağıtımı | ✅ Merkezi yapılandırma, AI izinleri | ❌ | ❌ | ❌ |
  | Fiyatlandırma | Tek seferlik ödeme | Abonelik | Windows ile birlikte paketli | Abonelik |
  
  ## Fiyatlandırma
  
  - **Ömür boyu**: $400 tek seferlik ödeme. Tüm özellikler, tüm gelecek güncellemeler, sonsuza kadar.
  - **Ömür boyu + Pro 1 yıl**: $600 tek seferlik. Ömür boyu uygulama + 1 yıl Pro (bulut sinkronizasyonu, öncelikli destek) içerir.
  - **Pro aboneliği**: Cihazlar arasında bulut sinkronizasyonu, öncelikli destek ve pro AI modelleri için $39/ay.
  - **Takımlar**: Özel fiyatlandırma. Paylaşılan yapılandırmalar, paylaşılan pipe'lar, pipe başına AI veri izinleri, yönetici panosu, MDM hazır (Intune / SCCM). [screenpi.pe/team](https://screenpi.pe/team) bakın.
  
  ## Entegrasyonlar
  
  - **AI kodlama asistanları**: Cursor, Claude Code, Cline, Continue, OpenCode, Gemini CLI
  - **AI sohbet asistanları**: ChatGPT (MCP aracılığıyla), Claude Desktop (MCP aracılığıyla), herhangi bir MCP-uyumlu istemci
  - **Not alma**: Obsidian, Notion
  - **Yerel AI**: Ollama, herhangi bir OpenAI-uyumlu model sunucusu
  - **Otomasyon**: Özel pipe'lar (markdown dosyaları olarak zamanlanmış AI ajanlar)
  
  ## Takımlar ve kuruluş
  
  screenpipe Teams, kuruluşların AI'ın neye erişebileceği üzerinde tam kontrol ile takımlarına AI ajanları dağıtmasını sağlar. [screenpi.pe/team](https://screenpi.pe/team) bakın.
  
  - **Merkezi yapılandırma yönetimi**: Yakalama ayarlarını (uygulama filtreleri, zamanlamalar, URL kuralları) bir yönetici panosundan her cihaza itin.
  - **Paylaşılan pipe'lar**: AI iş akışlarını (otomatik standuplar, toplantıdan bilet oluşturmaya, zaman takibi) takım genelinde dağıt.
  - **Pipe başına AI veri izinleri**: YAML ön konusu her pipe'ın neye erişebileceğini kontrol eder — uygulamalar, pencereler, içerik türleri, zaman aralıkları, uç noktalar. Üç katman aracılığıyla OS seviyesinde deterministic olarak uygulanır (yetenek kapısı, ajan kesişme, pipe başına kriptografik jetonlar ile sunucu ara yazılımı).
  - **Gizlilik sınırı**: Yöneticiler neyin yakalamasını ve AI'nin neye erişmesini kontrol ederler. Hiçbir zaman fiili verileri görmezler — her şey her çalışanın cihazında kalır.
  - **Geçersiz kılma kuralları**: Çalışanlar daha katı filtreler ekleyebilir (ör. ayrıca kişisel e-postayı da engelle) ancak yönetici tarafından belirlenen kuralları zayıflatamazlar.
  - **MDM hazır**: Intune, SCCM, Robopack veya herhangi bir MDM çözümü aracılığıyla dağıt.
  - **Kuruluş**: SSO/SAML, denetim günlükleri, SLA, SOC 2 / HIPAA uyumluluğu hazır.
  
  ## Teknik mimari
  
  1. **Olay tabanlı yakalama**: OS olaylarını dinler (uygulama değişimi, tık, yazma duraklaması, kaydırma, pano). Anlamlı bir şey olduğunda, ekran görüntüsü + erişilebilirlik ağacını aynı zaman damgası ile yakalar. Erişilebilirlik verisi kullanılamadığında OCR'ye geri döner. Boş zaman geri dönüşü hiçbir şey olmadığında periyodik olarak yakalar.
  2. **Ses işleme**: Whisper (yerel) veya Deepgram (bulut) konuşmadan metne dönüştürme için. Konuşmacı tanımlama ve diarization.
  3. **Depolama**: FTS5 tam metin araması ile yerel SQLite. Ekran görüntüleri disk üzerinde JPEG olarak kaydedilir (~300 MB/8saat vs ~2 GB sürekli kayıt ile).
  4. **API katmanı**: localhost:3030'da REST API. Arama, kareler, ses, öğeler, sağlık, pipe yönetimi.
  5. **Plugin katmanı**: Pipe'lar — markdown dosyaları olarak zamanlanmış AI ajanlar. Ajan screenpipe API erişimi ile istemli yürütür.
  6. **UI katmanı**: Tauri (Rust + TypeScript) ile yapılmış masaüstü uygulama.
  
  ## API örnekleri
  
  Ekran içeriğini ara:
  ```
  GET http://localhost:3030/search?q=meeting+notes&content_type=all&limit=10
  ```
  
  Ses transkriptlerini ara:
  ```
  GET http://localhost:3030/search?q=budget+discussion&content_type=audio&limit=10
  ```
  
  JavaScript SDK:
  ```javascript
  import { pipe } from "@screenpipe/js";
  
  const results = await pipe.queryScreenpipe({
    q: "project deadline",
    contentType: "all",
    limit: 20,
    startTime: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  });
  ```
  
  ## Kaynaktan derle
  
  CONTRIBUTING dosyasını kontrol edin.
  
  Ana dalın hızlı hareket ettiğini ve şeyleri bozduğunu anladığınızdan emin olun, istikrarlı bir sürüm arıyorsanız uygulama sürümlerini kontrol edin https://github.com/screenpipe/screenpipe/releases ve git commit'ini buna göre kullanın (üretim uygulaması ödeme duvarının arkasındadır).
  
  ## Sık sorulan sorular
  
  **screenpipe ücretsiz mi?**
  Temel motor açık kaynaktır (MIT lisansı). Masaüstü uygulaması tek seferlik bir ömür boyu satın alma ($400) işlemidir. Temel uygulama için yinelenen abonelik gerekmez.
  
  **screenpipe verilerimimi buluta gönderiyor mu?**
  Hayır. Tüm veriler varsayılan olarak yerel olarak depolanır. Tam gizlilik için Ollama aracılığıyla tamamen yerel AI modellerini kullanabilirsiniz.
  
  **Ne kadar disk alanı kullanıyor?**
  ~5–10 GB/ay. Olay tabanlı yakalama yalnızca bir şey değiştiğinde kareleri depolar, sürekli kayıt ile karşılaştırıldığında depolamayı önemli ölçüde azaltır.
  
  **Bilgisayarımı yavaşlatır mı?**
  Tipik CPU kullanımı modern donanımda %5–10'dur. Olay tabanlı yakalama yalnızca bir şey değiştiğinde kareleri işler ve erişilebilirlik ağacı çıkarması OCR'den çok daha hafiftir.
  
  **Bunu ChatGPT/Claude/Cursor ile kullanabilir miyim?**
  Evet. screenpipe bir MCP sunucusu olarak çalışır ve Claude Desktop, Cursor ve diğer AI asistanlarının doğrudan ekran geçmişinizi sorgulamasını sağlar.
  
  **Birden çok monitörü kaydedebilir mi?**
  Evet. screenpipe bağlı tüm monitörleri aynı anda yakalar.
  
  **Metin çıkarma nasıl çalışır?**
  screenpipe, öncelikli olarak yapılandırılmış metni (düğmeler, etiketler, metin alanları) almak için OS erişilebilirlik ağacını kullanır — bu OCR'den daha hızlı ve doğrudur. Erişilebilirlik verisi kullanılamadığında (uzak masaüstleri, oyunlar, bazı Linux uygulamaları), OCR'ye geri döner: macOS'ta Apple Vision, Windows'ta yerel OCR veya Linux'ta Tesseract.
  
  **screenpipe'ı takımıma dağıtabilir miyim?**
  Evet. Screenpipe Teams, merkezi yapılandırma yönetimi, paylaşılan AI pipe'lar ve pipe başına veri izinleri sağlar. Yöneticiler neyin yakalamasını ve AI'nin neye erişmesini kontrol ederler — çalışanların fiili verileri hiçbir zaman cihazlarından çıkmaz. [screenpi.pe/team](https://screenpi.pe/team) bakın.
  
  **AI veri izinleri nasıl çalışır?**
  Her pipe, YAML ön konusu alanlarını (allow-apps, deny-apps, deny-windows, allow-content-types, time-range, days, allow-raw-sql, allow-frames) destekler ve AI ajanının neye erişebileceğini deterministic olarak kontrol eder. Uygulamalar, AI'ya davranması istemek yoluyla değil, üç OS-seviyesi katmanda gerçekleşir. Tehlikeye atılan bir ajan bile reddedilen veriye erişemez.
  
  ## Şirket
  
  screenpipe (Mediar, Inc.) tarafından geliştirildi. Kuruluş 2024. San Francisco, CA merkezli.
  
  - Kurucu: Louis Beaumont (@louis030195)
  - Twitter: @screenpipe
  - E-posta: louis@screenpi.pe
  
  </details>
---

<h1 align="center"><a href="https://screenpipe.com/how-to-install?download=1">DOWNLOAD SCREENPIPE</a></h1>




<p align="center">
   <a href ="https://screenpi.pe">
      
   </a>
</p>

<h1 align="center">[ screenpipe | YC S26 ]</h1>




<p align="center">Screenpipe finds the work worth automating</p>
<p align="center">Continuously record computer work locally, discover recurring workflows, and hand the result to any agent you already use.</p>




<p align="center">
<a align="center" href="https://trendshift.io/repositories/20386" target="_blank"></a>
</p>

<p align="center">
  <a href="https://discord.gg/screenpipe">
    
  </a>
  <a href="https://twitter.com/screenpipe">
    
  </a>
  <a href="https://www.youtube.com/@screen_pipe">
    
  </a>
</p>







https://github.com/user-attachments/assets/70fe94eb-6d2a-47ca-b7c3-c8ead13a5b7f








---

## what is this?

screenpipe records computer work locally and turns it into workflows you can review and hand off.

```
┌──────────────────────────────────────────────┐
│  capture → discover → review → run anywhere  │
└──────────────────────────────────────────────┘
```

- **discover workflows** - find repeated work, its steps, decisions and exceptions, with links back to the source captures (instead of interviewing people or hiring consultants)
- **validate** - correct the workflow, agree the exceptions and acceptance checks, then decide what runs
- **run it anywhere** - hand a reviewed workflow to your existing agents and automation tools through MCP, the REST API, the SDK or a pipe



- **remember everything** - never forget what you did, saw, heard
- **search with ai** - find anything using natural language
- **local-first** - capture history stays on your device by default. Cloud AI, sync, integrations, and managed team storage have separate data paths; see [Privacy and security](#privacy-and-security).
- **source-available** - inspect, modify, audit ([LICENSE.md](https://github.com/screenpipe/screenpipe/blob/HEAD/LICENSE.md))

<p align="center">
   <a href ="https://screenpi.pe">
      
   </a>
</p>



## workflow discovery

Find the work worth automating by observing a few real runs of it. A discovery report names the trigger, the systems and handoffs, repeated steps and decisions, frequency and active time, friction and exceptions, one candidate improvement with a human owner, and the evidence gaps that need another observation.

Use **Automate My Work** on Home, or create a manual discovery task under Scheduled tasks → My tasks → NEW. See [workflow discovery](https://docs.screenpi.pe/workflow-discovery), [workflow handoff](https://docs.screenpi.pe/workflow-handoff) and [automation prioritization](https://docs.screenpi.pe/automation-prioritization).

## off-platform automation

Screenpipe maps and documents the workflow. You choose where the automation runs.

- **Any harness**: Screenpipe Cloud, Zapier, n8n, Claude Code, Codex, or an agent you run yourself
- **Any model**: cloud or open source, including a local model through Ollama
- **Any interface**: the MCP server, the REST API on localhost:3030, the JavaScript SDK, or pipes (scheduled AI agents as markdown files)

You do not have to run the automation inside Screenpipe. Keep human review over consequential actions and keep source captures behind every derived instruction. See the [enterprise page](https://screenpi.pe/enterprise) for how teams choose where a workflow runs.

## install

[Download the desktop app](https://screenpipe.com/how-to-install?download=1) for macOS, Windows, or Linux. Available features depend on your [plan](https://screenpipe.com/pricing).

or run the CLI:

```
npx screenpipe record
```

then 

```bash
npx screenpipe setup
# or
claude mcp add screenpipe -- npx -y screenpipe-mcp@latest
```

then ask claude `what did i see in the last 5 mins?`, `summarize today conversations`, or `create a pipe that updates linear every time i work on task X`

For workflow discovery, ask for a bounded report instead: `list the workflows i repeated this week, with steps, repetitions, exceptions and evidence`. See [workflow discovery](https://docs.screenpi.pe/workflow-discovery) and [workflow handoff](https://docs.screenpi.pe/workflow-handoff).

<details>
<summary>🤖 CLI-only setup for coding agents</summary>

If Claude Code, Codex, Gemini CLI, Cursor, or another coding agent is working from this repository, give it this instruction:

> Read the [screenpipe CLI skill](https://github.com/screenpipe/screenpipe/blob/HEAD/crates/screenpipe-core/assets/skills/screenpipe-cli/SKILL.md) before operating screenpipe. Set up always-on local capture, verify capture freshness and storage, then query my history without relying on the desktop app.

To install the screenpipe skills and MCP configuration into every supported agent detected on your computer, run:

```bash
npx screenpipe setup
```

The skill covers the recorder-first service default, explicit API-only server mode, human and JSON status, local search, safe read-only SQLite access, pipes, and connections.

</details>


## specs

- captures full accessibility tree, OCR as fallback, transcription, speakers, keyboard inputs, app switches
- CPU: approximately 5-20%; varies with hardware, capture settings, transcription, and AI workloads
- RAM: approximately 0.5-3 GB for capture; local models and additional workloads can use more
- Storage: varies with activity, displays, audio, capture settings, and retention. Measure a representative day on your device before sizing storage.
- filters (window, app, chrome extensions, passwords, proprietary AI PII model)
- optional encryption at rest
- Local capture and search work offline after setup. Cloud AI, sync, and connected services require network access.

---

<p align="center">
    <a href="https://docs.screenpi.pe">docs</a> ·
    <a href="https://screenpi.pe/team">enterprise</a> ·
    <a href="https://discord.gg/screenpipe">discord</a> ·
    <a href="https://twitter.com/screenpipe">x</a> ·
    <a href="https://www.youtube.com/@screen_pipe">youtube</a> ·
    <a href="https://www.reddit.com/r/screen_pipe">reddit</a>
</p>

## Repository guide

Start with [CONTRIBUTING.md](https://github.com/screenpipe/screenpipe/blob/HEAD/CONTRIBUTING.md) for development setup and contribution
requirements. Agents should also read [AGENTS.md](https://github.com/screenpipe/screenpipe/blob/HEAD/AGENTS.md); [CLAUDE.md](https://github.com/screenpipe/screenpipe/blob/HEAD/CLAUDE.md)
points to the same instructions.

| Directory | Contents |
| --- | --- |
| `apps/` | Desktop app and the Workflows web host |
| `crates/` | Rust capture, storage, engine, and service crates |
| `packages/` | SDK, CLI distribution, MCP server, browser extension, and shared UI |
| `docs/` | Contributor guides, product/design guidance, testing, and architecture specs |
| `evals/` | Coding-agent regression evaluations |
| `infra/` | Build runners and deployment infrastructure |
| `scripts/` | Repository development and maintenance tools |

### Documentation for humans and agents

- [Onboarding](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/ONBOARDING.md): walkthrough from setup to a first contribution.
- [Vision](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/VISION.md): product priorities and scope.
- [Design](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/DESIGN.md): interface principles and visual conventions.
- [Testing](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/TESTING.md): regression checklists and validation guidance.
- [Coverage](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/COVERAGE.md): generated E2E and core engine coverage summary.
- [Native builds](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/macos-dev-builds.md): supported build and test commands.
- [App publication](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/human-only-app-publication.md): release and publication boundaries.

The root [package.json](https://github.com/screenpipe/screenpipe/blob/HEAD/package.json) exposes `@screenpipe/workflows-ui` for projects
that install this repository as a Git dependency. It forwards exports to
[`packages/workflows-ui`](https://github.com/screenpipe/screenpipe/tree/HEAD/packages/workflows-ui), where the implementation lives;
it is not a root JavaScript workspace or app. In-repo apps depend on that package
directly. Keep the two manifests' exports and dependencies aligned.

## Contributing

See [CONTRIBUTING.md](https://github.com/screenpipe/screenpipe/blob/HEAD/CONTRIBUTING.md) for guidelines, maintainers, and how to submit PRs.

Thanks to all contributors:

<a href="https://github.com/screenpipe/screenpipe/graphs/contributors">
  
</a>

## Translations

- [日本語 (Japanese)](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/translations/README-ja.md)
- [简体中文 (Simplified Chinese)](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/translations/README-zh_CN.md)
- [Français (French)](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/translations/README-fr.md)
- [Español (Spanish)](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/translations/README-es.md)
- [Português BR (Brazilian Portuguese)](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/translations/README-pt_BR.md)
- [Deutsch (German)](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/translations/README-de.md)
- [Українська (Ukrainian)](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/translations/README-uk.md)
- [한국어 (Korean)](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/translations/README-ko.md)
- [Русский (Russian)](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/translations/README-ru.md)

Want to translate screenpipe into another language? See [`docs/translations/`](https://github.com/screenpipe/screenpipe/blob/HEAD/docs/translations/README.md).

<details>
<summary>📖 LLM reference</summary>

## About screenpipe

screenpipe is a source-available application that records screen and audio locally and turns that history into searchable context, reviewed workflows and instructions for AI agents. Teams use it to find recurring work worth automating, check the source evidence, decide what runs, and hand the workflow to any agent or automation tool. Capture history is stored locally by default; optional cloud and team features can send data off-device. It is also a source-available alternative to Rewind.ai (now Limitless), Microsoft Recall, Granola, and Otter.ai for anyone looking for a rewind alternative, recall alternative, or a private local screen recorder with AI that they can audit.

- **Website**: https://screenpi.pe
- **Documentation**: https://docs.screenpi.pe
- **Discord**: https://discord.gg/screenpipe
- **License**: Screenpipe Commercial License (source-available; personal, non-commercial use permitted, commercial use requires a license, see [LICENSE.md](https://github.com/screenpipe/screenpipe/blob/HEAD/LICENSE.md))

## Who screenpipe is for

- **Operators and consultants** who need to find repeated work and document the current process before automating it
- **Knowledge workers** who want to recall anything they've seen or heard on their computer
- **Developers** who want to give AI coding assistants (Cursor, Claude Code, Cline, Continue) context about what they're working on
- **Researchers** who need to search through large volumes of screen-based information
- **People with ADHD** who frequently lose track of tabs, documents, and conversations
- **Remote workers** who want automatic meeting transcription and notes
- **Teams & enterprises** who want to deploy AI across their organization with deterministic data permissions and central config management ([screenpi.pe/team](https://screenpi.pe/team))
- **Anyone** who wants a private, local-first alternative to cloud-based AI memory tools

## Platform support

| Platform | Support | Installation |
|----------|---------|-------------|
| macOS (Apple Silicon) | ✅ Full support | Native .dmg installer |
| macOS (Intel) | ✅ Full support | Native .dmg installer |
| Windows 10/11 | ✅ Full support | Native .exe installer |
| Linux (x86_64) | Desktop app available | [AppImage download](https://screenpipe.com/how-to-install); source builds also available |

8 GB of system RAM is recommended. Resource estimates are listed in [Specs](#specs). They are planning estimates, not fixed limits or a benchmark for every machine. Linux capture behavior depends on the distribution, desktop environment, and permissions; validate your intended setup before a rollout.

## Core features

### Event-driven screen capture
Instead of recording every second, screenpipe listens for meaningful events — app switches, clicks, typing pauses, scrolling — and captures a screenshot only when something actually changes. Each capture pairs a screenshot with the accessibility tree (the structured text the OS already knows about: buttons, labels, text fields). If accessibility data isn't available (e.g. remote desktops, games), it falls back to OCR. This gives you maximum data quality with minimal CPU and storage — no more processing thousands of identical frames.

### Audio transcription
Captures system audio (what you hear) and microphone input (what you say). Real-time speech-to-text using Whisper (Large-V3-Turbo) running locally on your device, or Deepgram for cloud transcription. Speaker identification and diarization. Works with any audio source — Zoom, Google Meet, Teams, or any other application.

On macOS 14.4+, you can exclude specific apps from system-audio capture by listing their bundle IDs in `~/.screenpipe/audio-exclusions.json`. Enable Experimental CoreAudio System Audio in Settings → Recording first; the picker UI only appears once that flag is on.

```json
{ "excluded_apps": [{ "bundle_id": "com.spotify.client", "name": "Spotify" }] }
```

The exclusion list hot-reloads — edits to the file and excluded apps launching/quitting are picked up on the engine's existing 500 ms tap-rebuild loop without restarting screenpipe. Override the file path with `SCREENPIPE_AUDIO_EXCLUSIONS_PATH` for testing. Note: this requires the "System Audio Recording Only" TCC permission in System Settings → Privacy & Security → Screen & System Audio Recording.

### AI-powered search
Natural language search across accessibility-first screen text, OCR fallback text, and audio transcriptions. Filter by application name, window title, browser URL, date range. Full-text keyword search (SQLite FTS5) under the hood. Returns screenshots and audio clips alongside text results.

### Timeline view
Visual timeline of your entire screen history. Scroll through your day like a DVR. Click any moment to see the full screenshot and extracted text. Play back audio from any time period.

### Plugin system (Pipes)
Pipes are scheduled AI agents defined as markdown files. Each pipe is a `pipe.md` with a prompt and schedule — screenpipe runs an AI coding agent (like pi or claude-code) that queries your screen data, calls APIs, writes files, and takes actions. Built-in pipes include:
- **meeting-summary**: Summarizes the meeting that just ended and patches the note back onto the meeting record
- **day-recap**: Today's accomplishments, key moments, and unfinished work
- **standup-update**: What you did, what's next, and any blockers
- **time-breakdown**: Where your time went, by app, project, and category
- **ai-prompt-journal**: Captures every prompt you send to AI tools, saved to Obsidian or local markdown
- **video-export**: Create a video of your recent screen activity

Developers can create pipes by writing a markdown file in `~/.screenpipe/pipes/`.

#### Pipe data permissions
Each pipe supports YAML frontmatter fields that give admins deterministic, OS-level control over what data AI agents can access:
- **App & window filtering**: `allow-apps`, `deny-apps`, `deny-windows` (glob patterns)
- **Content type control**: restrict to `ocr`, `audio`, `input`, or `accessibility`
- **Time & day restrictions**: e.g. `time-range: 09:00-18:00`, `days: Mon,Tue,Wed,Thu,Fri`
- **Endpoint gating**: `allow-raw-sql: false`, `allow-frames: false`

Enforced at three layers — skill gating (AI never learns denied endpoints), agent interception (blocked before execution), and server middleware (per-pipe cryptographic tokens). Not prompt-based. Deterministic.

### MCP server (Model Context Protocol)
screenpipe runs as an MCP server, allowing AI assistants to query your screen history:
- Works with Claude Desktop, Cursor, VS Code (Cline, Continue), and any MCP-compatible client
- AI assistants can search your screen history, get recent context, and access meeting transcriptions
- Zero configuration: `claude mcp add screenpipe -- npx -y screenpipe-mcp@latest`

### Developer API
Full REST API running on localhost (default port 3030). Endpoints for searching screen content, audio, frames. Raw SQL access to the underlying SQLite database. JavaScript/TypeScript SDK available.

## Privacy and security

- **Local capture storage**: Screen frames, audio, transcripts, and the search index are stored on your device by default. Cloud AI, transcription, sync, integrations, exports, and enterprise storage can send data off-device. See the [cloud and telemetry FAQ](#does-screenpipe-send-my-data-to-the-cloud).
- **Source-available**: fully auditable codebase; personal, non-commercial use permitted.
- **Local AI support**: Use a supported local model such as Ollama for inference on your device. Configure transcription, sync, integrations, and telemetry separately to control other network traffic.
- **No account required**: Core application works without any sign-up.
- **You own your data**: Export, delete, or back up at any time.
- **Optional encrypted sync**: End-to-end encrypted sync between devices (zero-knowledge encryption).
- **AI data permissions**: Per-pipe YAML-based access control — deterministic enforcement at the OS level, not prompt-based. Three enforcement layers prevent AI agents from accessing unauthorized data.

## How screenpipe compares to alternatives

| Feature | screenpipe | Rewind / Limitless | Microsoft Recall | Granola |
|---------|-----------|-------------------|-----------------|---------|
| Source-available | ✅ fully auditable | ❌ | ❌ | ❌ |
| Platforms | macOS, Windows, Linux | macOS, Windows | Windows only | macOS only |
| Data storage | Local by default; optional cloud and team storage | Cloud required | Local (Windows) | Cloud |
| Multi-monitor | ✅ All monitors | ❌ Active window only | ✅ | ❌ Meetings only |
| Audio transcription | ✅ Local Whisper | ✅ | ❌ | ✅ Cloud |
| Developer API | ✅ Full REST API + SDK | Limited | ❌ | ❌ |
| Plugin system | ✅ Pipes (AI agents) | ❌ | ❌ | ❌ |
| AI model choice | Any (local or cloud) | Proprietary | Microsoft AI | Proprietary |
| Team deployment | ✅ Central config, AI permissions | ❌ | ❌ | ❌ |
| Pricing | Free and paid plans; custom Enterprise pricing | Subscription | Bundled with Windows | Subscription |

## Pricing

The desktop app has **Free**, **Basic**, and **Business** plans. Use the [current pricing page](https://screenpipe.com/pricing) for rates, monthly versus annual billing, capacity options, and included features.

Business includes personal device sync and team seat management; shared context across teammates is not currently included. **Enterprise pricing is scoped per deployment**, including seats, duration, storage, support, and implementation work. Request a [deployment proposal](https://screenpipe.com/enterprise) for the total cost and included services.

Source builds are governed by [LICENSE.md](https://github.com/screenpipe/screenpipe/blob/HEAD/LICENSE.md), which permits personal, non-commercial use, nonprofit/educational/research use, and a limited organizational evaluation. Commercial use requires a commercial license. Official builds have separate terms under the [Terms of Service](https://screenpipe.com/terms) and the applicable subscription or app license.

Existing lifetime licenses remain valid; new lifetime purchases are no longer sold.

## Integrations

- **AI coding assistants**: Cursor, Claude Code, Cline, Continue, OpenCode, Gemini CLI
- **AI chat assistants**: ChatGPT (via MCP), Claude Desktop (via MCP), any MCP-compatible client
- **Note-taking**: Obsidian, Notion
- **Local AI**: Ollama, any OpenAI-compatible model server
- **Automation**: Custom pipes (scheduled AI agents as markdown files)

## Teams & enterprise

screenpipe Teams lets organizations deploy AI agents across their team with full control over what AI can access. See [screenpi.pe/team](https://screenpi.pe/team).

- **Central config management**: Push capture settings (app filters, schedules, URL rules) to every device from an admin dashboard.
- **Shared pipes**: Deploy AI workflows (auto-standups, meeting-to-tickets, time tracking) team-wide.
- **Per-pipe AI data permissions**: YAML frontmatter controls what each pipe can access — apps, windows, content types, time ranges, endpoints. Enforced deterministically at the OS level via three layers (skill gating, agent interception, server middleware with per-pipe cryptographic tokens).
- **Administrator visibility**: Access depends on the deployment. Local-only capture keeps history on each device. Organization-managed shared storage, enterprise sync, exports, and shared outputs can make captured data available to authorized administrators. Agree on storage, access, retention, and employee controls before rollout.
- **Override rules**: Employees can add stricter filters (e.g. also block personal email) but cannot weaken admin-set rules.
- **MDM ready**: Deploy via Intune, SCCM, Robopack, or any MDM solution.
- **Enterprise controls and support**: SSO/SAML, audit logs, and SLA options are available for enterprise deployments. Confirm the included controls, configuration, and support commitments in your deployment agreement.

### Compliance and security review

Enterprise features are separate from compliance evidence. The [security page](https://screenpipe.com/security) describes a SOC 2 Type 2 report available under NDA; request the current report and verify its scope and audit period. SOC 2 is an attestation, not a product certification. HIPAA suitability depends on your deployment, data flows, safeguards, and applicable agreements, including a BAA where required. Review current materials through the [Trust Center](https://trust.screenpipe.com) rather than treating this README as a blanket compliance guarantee.

## Technical architecture

1. **Event-driven capture**: Listens for OS events (app switch, click, typing pause, scroll, clipboard). When something meaningful happens, captures a screenshot + accessibility tree together with the same timestamp. Falls back to OCR when accessibility data isn't available. Idle fallback captures periodically when nothing is happening.
2. **Audio processing**: Whisper (local) or Deepgram (cloud) for speech-to-text. Speaker identification and diarization.
3. **Storage**: Local SQLite with FTS5 full-text search and media files on disk. Storage use depends on capture settings and retention; see [Specs](#specs).
4. **API layer**: REST API on localhost:3030. Search, frames, audio, elements, health, pipe management.
5. **Plugin layer**: Pipes — scheduled AI agents as markdown files. Agent executes prompts with access to screenpipe API.
6. **UI layer**: Desktop app built with Tauri (Rust + TypeScript).

## API examples

Search screen content:
```
GET http://localhost:3030/search?q=meeting+notes&content_type=all&limit=10
```

Search audio transcriptions:
```
GET http://localhost:3030/search?q=budget+discussion&content_type=audio&limit=10
```

JavaScript SDK:
```javascript
import { pipe } from "@screenpipe/js";

const results = await pipe.queryScreenpipe({
  q: "project deadline",
  contentType: "all",
  limit: 20,
  startTime: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
});
```

## Building from source 

Check CONTRIBUTING.

Make sure to understand the main branch is moving fast and breaking things, if you're looking for a stable version check app releases https://github.com/screenpipe/screenpipe/releases and use the git commit accordingly (production app is behind paywall).

## Frequently asked questions

**How much does screenpipe cost?**
The desktop app has Free, Basic, and Business plans; Enterprise pricing is scoped per deployment. See [current pricing](https://screenpipe.com/pricing) for rates, billing periods, and included features. Source builds have separate terms in [LICENSE.md](https://github.com/screenpipe/screenpipe/blob/HEAD/LICENSE.md).

<a id="does-screenpipe-send-my-data-to-the-cloud"></a>

**Does screenpipe send my data to the cloud?**
Screen frames, audio, transcripts, and the search index are stored locally by default. That does not mean the desktop app makes no network requests:

- Product analytics is enabled by default through PostHog. It uses a stable installation identifier and, when you sign in, may associate account details such as your email with app, hostname, operating-system, hardware, and other device or feature metadata.
- Sentry receives crash and error diagnostics while telemetry is enabled.
- Cloud transcription, cloud AI, and sync send the audio, prompts, context, or synced data needed for that feature to the configured service. Integrations and exports can send selected data to other destinations.
- In managed deployments, organization policies and enterprise storage determine what is uploaded and which administrators can access it. Personal encrypted sync and organization-managed storage are different data paths.

You can disable telemetry in **Settings → Privacy → Analytics**, then apply the settings change. To keep capture and AI processing local, leave cloud sync off and select local transcription and a local AI provider such as Ollama.

**How much disk space does it use?**
Storage depends on your activity, displays, audio, capture settings, and retention. Measure a representative day of use and set retention for your available disk space. See [Specs](#specs).

**Does it slow down my computer?**
The current capture estimate is approximately 5-20% CPU and 0.5-3 GB RAM. Usage varies by machine and settings, and local transcription or AI can increase it. Measure CPU, memory, and battery impact on your own workload before a rollout.

**Can I use it with ChatGPT/Claude/Cursor?**
Yes. screenpipe runs as an MCP server, allowing Claude Desktop, Cursor, and other AI assistants to directly query your screen history.

**Can it record multiple monitors?**
Yes. screenpipe captures all connected monitors simultaneously.

**How does text extraction work?**
screenpipe primarily uses the OS accessibility tree to get structured text (buttons, labels, text fields) — this is faster and more accurate than OCR. When accessibility data isn't available (remote desktops, games, some Linux apps), it falls back to OCR: Apple Vision on macOS, Windows native OCR, or Tesseract on Linux.

**Can I deploy screenpipe to my team?**
Yes. Enterprise deployments support central configuration and managed workflows. Administrator access to captured data depends on the configured storage and sharing paths. Business seat management does not by itself include shared context across teammates. See [Teams & enterprise](#teams--enterprise) and the [enterprise page](https://screenpipe.com/enterprise).

**How do AI data permissions work?**
Each pipe supports YAML frontmatter fields (allow-apps, deny-apps, deny-windows, allow-content-types, time-range, days, allow-raw-sql, allow-frames) that deterministically control what data the AI agent can access. Enforcement happens at three OS-level layers — not by prompting the AI to behave. Even a compromised agent cannot access denied data.

## Company

Built by screenpipe (Negentropy Labs, Inc.). Founded 2024. Based in San Francisco, CA.

- Founder: Louis Beaumont (@louis030195)
- Twitter: @screenpipe
- Email: support@screenpi.pe

</details>
