---
name: "CloudBase-AI-Toolkit"
description: "One-stop backend services for WeChat Mini-Programs and full-stack apps. Provides specialized MCP tools for serverless cloud functions, databases, and one-click deployment to production with China market access through WeChat ecosystem."
description_tr: "WeChat Mini-Program ve full-stack uygulamalar için hepsi-bir-arada backend servisleri. Serverless cloud function'lar, veritabanları ve WeChat ekosistemi üzerinden Çin pazarına erişimle birlikte production'a tek tıklamayla deployment yapılabilen özel MCP araçları sunar."
category: "Cloud Platforms"
repo: "TencentCloudBase/CloudBase-AI-Toolkit"
stars: 1186
url: "https://github.com/TencentCloudBase/CloudBase-AI-Toolkit"
body_length: 24145
license: "MIT"
language: "JavaScript"
homepage: "https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/"
body_tr: |-
  <div align="center"><a name="readme-top"></a>
  
    
  <a href="https://cloud.tencent.com/developer/article/2649588" target="_blank"></a>
  
  ![](https://raw.githubusercontent.com/TencentCloudBase/CloudBase-AI-ToolKit/HEAD/scripts/assets/toolkit-better.gif)
  
  <h1>CloudBase MCP</h1>
  
  **🪐 AI programlama, tek tıkla yayına al**<br/>
  AI IDE'yi Tencent Cloud CloudBase ile bağlayan dağıtım köprüsü, AI uygulamanızı anında yayına alın<br/>
  <sup>💡 Vercel + Supabase gibi, ama tamamen AI odaklı——istemden üretim ortamına doğru</sup>
  
  [English](https://github.com/TencentCloudBase/CloudBase-AI-ToolKit/blob/HEAD/README-EN.md) · **简体中文** · [Belgeler][docs] · [Değişiklik Günlüğü][changelog] · [Geri Bildirim][github-issues-link]
  
  <!-- SHIELD GROUP -->
  
  
  [![][npm-version-shield]][npm-link]
  [![][npm-downloads-shield]][npm-link]
  [![][github-stars-shield]][github-stars-link]
  [![][github-forks-shield]][github-forks-link]
  [![][github-issues-shield]][github-issues-link]
  ![][github-license-shield]
  ![][github-contributors-shield]
  [![][cnb-shield]][cnb-link]
  [![][deepwiki-shield]][deepwiki-link]
  
  ⭐ Bu projeyi beğendin mi? Yıldız ekle, yeni sürüm yayınlandığında bildirim al～
  
  **AI programlaması ile tek tıkla uygulamayı yayına alan harika bir araç buldum, AI programlamayı kullanan arkadaşlara tavsiye et**
  
  [![][share-x-shield]][share-x-link]
  [![][share-telegram-shield]][share-telegram-link]
  [![][share-weibo-shield]][share-weibo-link]
  
  <sup>AI isteminden uygulama yayınına kadar en kısa yol</sup>
  
  
  
  [![][github-trending-shield]](https://github.com/TencentCloudBase/CloudBase-MCP)
  
  [](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/tutorials)
  
  </div>
  
  ## Neden CloudBase MCP'ye ihtiyacın var?
  
  AI programlama araçları (OpenClaw, Cursor, CodeBuddy gibi) **kod üretimi** sorununu çözdü.
  
  Ancak, "kod üretimi"nden "uygulama yayını"na (dağıtım, veritabanı yapılandırması, CDN, alan adı) giden yol hâlâ zor.
  
  **CloudBase MCP** (önceki adı CloudBase AI ToolKit) bu boşluğu doldurur.
  
  Artık ihtiyacın yok:
  - ❌ Karmaşık DevOps yapılandırması ve YAML dosyaları
  - ❌ Bulut fonksiyonları ve veritabanını manuel ayarlama
  - ❌ IDE ile bulut kontrol paneli arasında ileri geri gidip gelme
  
  Sadece AI IDE'de doğal dil kullanarak "fikirden" "yayına" kadar tüm süreci tamamla.
  
  <details>
  <summary><kbd>İçindekiler</kbd></summary>
  
  - [🚀 Hızlı Başlangıç](#-hızlı-başlangıç)
  - [✨ Temel Özellikler](#-temel-özellikler)
  - [📦 Kurulum ve Yapılandırma](#-kurulum-ve-yapılandırma)
  - [🎯 Kullanım Örnekleri](#-kullanım-örnekleri)
  - [🧩 MCP Araçları](#-mcp-araçları)
  - [📚 Daha Fazla Kaynak](#-daha-fazla-kaynak)
  
  </details>
  
  ## 🚀 Hızlı Başlangıç
  
  ### Tek satır yapılandırma, hemen kullan
  
  MCP'yi destekleyen AI IDE'ye (Cursor, WindSurf, CodeBuddy vb.) aşağıdaki yapılandırmalardan birini ekle. Bağlantı yöntemleri iki şekilde vardır:
  
  ---
  
  #### Yöntem 1: Yerel Mod (Önerilir)
  
  **Anlam**: MCP servisi yerel makinenizde `npx` aracılığıyla başlatılır, IDE ile aynı makinede çalışır.
  **Avantaj**: En tam işlevli (yükle/indir, şablon yükleme gibi yerel dosya sistemine bağlı özellikleri içerir).
  **Gereksinimler**: Makinenizde Node.js yüklü olmalı ve `npx` çalıştırabilmeli.
  
  ```json
  {
    "mcpServers": {
      "cloudbase": {
        "command": "npx",
        "args": ["@cloudbase/cloudbase-mcp@latest"]
      }
    }
  }
  ```
  
  ---
  
  #### Yöntem 2: Barındırılan Mod
  
  **Anlam**: MCP servisi Tencent Cloud'da çalışır, IDE HTTP aracılığıyla bulut hizmetine bağlanır, yerel Node kurulumuna gerek yoktur.
  **Avantaj**: Yerel ortama bağlı değil, API anahtarını yapılandırdıktan sonra hemen kullanılabilir.
  **Sınırlama**: Yerel dosya sistemine bağlı bazı özellikler kullanılamaz (yerel dosya yükleme, şablon makinaya indirme gibi).
  
  Aşağıdaki yapılandırmada `<env_id>`, `<Tencent Cloud Secret ID>`, `<Tencent Cloud Secret Key>` değerlerini kendi ortam ID'niz ve Tencent Cloud API anahtarı ile değiştirin:
  
  ```json
  {
    "mcpServers": {
      "cloudbase": {
        "type": "http",
        "url": "https://tcb-api.cloud.tencent.com/mcp/v1?env_id=<env_id>",
        "headers": {
          "X-TencentCloud-SecretId": "<Tencent Cloud Secret ID>",
          "X-TencentCloud-SecretKey": "<Tencent Cloud Secret Key>"
        }
      }
    }
  }
  ```
  
  #### Yöntem 3: Kendi Sunucunuza Dağıtım (Cloud Mode)
  
  **Anlam**: MCP hizmetini kendi sunucunuzda çalıştırın, `CLOUDBASE_MCP_CLOUD_MODE=true` ortam değişkeni ile bulut modunu etkinleştirin.
  **Kullanım Senaryosu**: MCP sunucu tarafını kendi uzak sunucunuzda dağıtmak, dışarıya Streamable HTTP arayüzü sağlamak gerektiğinde.
  **Güvenlik Mekanizması**: Cloud Mode etkinleştirildikten sonra, yerel dosya sistemi okuma/yazma ve yerel süreç başlatma ile ilgili tüm araçlar **otomatik olarak devre dışı bırakılır**, uzak arayanın sunucu yerel kaynaklarını işletememesini garantiler.
  
  ```bash
  # Bulut modunu etkinleştiren ortam değişkeni (ikisinden biri)
  export CLOUDBASE_MCP_CLOUD_MODE=true
  # veya
  export MCP_CLOUD_MODE=true
  ```
  
  Cloud Mode altında devre dışı bırakılan araçlar: `downloadRemoteFile`, `downloadTemplate`, `manageCloudRun` (yerel çalıştırma), `manageApps` (yerel kod yükleme dağıtımı), `manageStorage` (yerel dosya yükle/indir), `createFunction` (yerel kod yükleme) vb. yerel dosya G/Ç işlemlerini içeren işlemler.
  
  > [!IMPORTANT]
  > **Dağıtım Modu Seçimi Önerisi:**
  > - **Kişisel Geliştirme**: Yerel Mod (`npx`) kullan, en çok işlevlilik
  > - **Takım İşbirliği / Uzak Hizmet**: Tencent Cloud barındırılan mod (Yöntem 2) kullan, operasyon yok
  > - **Kendi Sunucunuz**: Mutlaka `CLOUDBASE_MCP_CLOUD_MODE=true` ayarla, yerel dosya işleme araçlarını devre dışı bırak
  
  ---
  
  **Barındırılan Mod İsteğe Bağlı: URL üzerinden eklenti etkinleştirme aralığını kontrol et**
  
  `url` içinde sorgu parametreleri üzerinden eklenti etkinleştirme aralığını kontrol edebilirsin:
  
  - `enable_plugins`: Yalnızca belirtilen eklentileri etkinleştir, birden fazla eklenti virgülle ayrılır, örneğin sadece `env` ve `database` etkinleştir
  - `disable_plugins`: Varsayılan eklenti setinden belirtilen eklentileri devre dışı bırak, birden fazla eklenti virgülle ayrılır, örneğin `rag` ve `env` devre dışı bırak
  
  ```
  # Sadece belirtilen eklentileri etkinleştir
  https://tcb-api.cloud.tencent.com/mcp/v1?env_id=YOUR_ENV_ID&enable_plugins=env,database
  
  # Belirtilen eklentileri devre dışı bırak
  https://tcb-api.cloud.tencent.com/mcp/v1?env_id=YOUR_ENV_ID&disable_plugins=rag,env
  ```
  
  Şu anda yapılandırılabilir eklentiler `mcp/src/server.ts` dosyasına göre belirlenmiştir, canonical adları kullanmanız önerilir: `env`, `database`, `functions`, `hosting`, `storage`, `setup`, `rag`, `download`, `gateway`, `cloudrun`, `app-auth`, `permissions`, `logs`, `agents`, `invite-code`, `capi`, `apps`.
  
  > [!TIP]
  > **CloudBase AI CLI Kullanmanız Önerilir**
  > 
  > Tek tıkla kurulum, otomatik yapılandırma, birçok AI programlama aracını destekler:
  > 
  > ```bash
  > npm install @cloudbase/cli@latest -g
  > ```
  > 
  > Kurulumdan sonra `tcb ai` çalıştır
  > 
  > [Tam Belgeleri Görüntüle](https://docs.cloudbase.net/cli-v1/ai/introduce) | [Ayrıntılı Örnek Öğretici](https://docs.cloudbase.net/practices/ai-cli-mini-program)
  
  ### İlk Kullanım
  
  1. **Bulut Geliştirmede Oturum Aç**
     ```
     Bulut geliştirmede oturum aç
     ```
     AI otomatik olarak giriş arayüzünü açacak ve ortam seçiminde rehberlik edecek
  
  2. **Geliştirmeye Başla**
     ```
     Çift kişili çevrimiçi beşer taş oyunu yapan web sitesi, ağ üzerinden savaş destekleyen, son olarak dağıt
     ```
     AI otomatik olarak kod oluşturacak, buluta dağıtacak ve erişim bağlantısını döndürecek
  
  
  
  ### Desteklenen AI IDE'ler
  
  
  | Araç | Desteklenen Platform | Rehberi Görüntüle |
  |------|----------|----------|
  | [CloudBase AI CLI](https://docs.cloudbase.net/cli-v1/ai/introduce) | Komut Satırı Aracı | [Rehberi Görüntüle](https://docs.cloudbase.net/cli-v1/ai/introduce) |
  | [OpenClaw](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/openclaw) | Komut Satırı Aracı | [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/openclaw) |
  | [WorkBuddy](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/workbuddy) | Bağımsız IDE | [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/workbuddy) |
  | [Cursor](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/cursor) | Bağımsız IDE| [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/cursor) |
  | [WindSurf](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/windsurf) | Bağımsız IDE, VSCode, JetBrains Eklentisi | [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/windsurf) |
  | [CodeBuddy](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/codebuddy) | Bağımsız IDE (CloudBase Önceden Kurulu), VS Code, JetBrains, WeChat Geliştirici Aracı| [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/codebuddy) |
  | [CLINE](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/cline) | VS Code Eklentisi | [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/cline) |
  | [GitHub Copilot](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/github-copilot) | VS Code Eklentisi | [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/github-copilot) |
  | [Trae](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/trae) | Bağımsız IDE | [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/trae) |
  | [Tongyi Lingma](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/tongyi-lingma) | Bağımsız IDE, VS Code, JetBrains Eklentisi | [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/tongyi-lingma) |
  | [RooCode](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/roocode) | VS Code Eklentisi | [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/roocode) |
  | [Baidu Comate](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/baidu-comate) | VS Code, JetBrains Eklentisi| [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/baidu-comate) |
  | [Augment Code](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/augment-code) | VS Code, JetBrains Eklentisi | [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/augment-code) |
  | [Claude Code](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/claude-code) | Komut Satırı Aracı | [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/claude-code) |
  | [Gemini CLI](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/gemini-cli) | Komut Satırı Aracı | [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/gemini-cli) |
  | [OpenAI Codex CLI](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/openai-codex-cli) | Komut Satırı Aracı | [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/openai-codex-cli) |
  | [OpenCode](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/opencode) | Komut Satırı Aracı | [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/opencode) |
  | [Qwen Code](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/qwen-code) | Komut Satırı Aracı | [Rehberi Görüntüle](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/qwen-code) |
  
  
  
  ## ✨ AI Programlaması "Tek Tıkla Yayına" Nasıl Uygulanır?
  
  ### 1. AI Özü (AI-Native)
  
  Basit "yapıştırıcı kod" değiliz. Dahili kural kütüphanesi AI programlaması için tasarlanmıştır, AI'ın doğrudan "dağıtılabilir" CloudBase en iyi uygulamalar kodunu oluşturmasını sağlar.
  
  ```markdown
  İstem: Kullanıcı giriş işlevi oluştur
  - AI otomatik olarak bulut geliştirme standartlarına uygun kod oluşturur
  - Veritabanı, bulut fonksiyonları, güvenlik kurallarını otomatik yapılandırır
  - Tek tıkla buluta dağıt
  ```
  
  
  
  ### 2. Tek Tıkla Dağıtım (One-Click Deploy)
  
  AI otomatikleştirilen MCP dağıtım akışı, AI bulut fonksiyonları, veritabanı ve statik websitelerinin **tümü** bulut kaynak yapılandırması ile ilgilenir.
  
  ```markdown
  İstem: Geçerli projeyi bulut geliştirmeye dağıt
  - Proje türünü otomatik algıla (Web/Mini Program/Backend)
  - Dağıtım parametrelerini akıllıca yapılandır
  - Dağıtım ilerlemesini gerçek zamanlı göster
  - Otomatik erişim bağlantısı döndür
  ```
  
  
  
  ### 3. Akıllı Hata Ayıklama (Smart Debugging)
  
  Dağıtım hatası mı? Endişelenme. AI otomatik olarak günlükleri okuyacak, sorunu analiz edip çözmede yardımcı olacak, gerçekten **geliştirme-dağıtım-hata ayıklama** döngüsünü tamamlayacak.
  
  ```markdown
  İstem: Hata var, hata xxxx
  - AI otomatik olarak bulut fonksiyonu günlüklerini inceler
  - Hata nedenini analiz eder
  - Düzeltme kodu oluşturur
  - Otomatik yeniden dağıtır
  ```
  
  
  
  ### 4. Tam Yığın Desteği (Full-Stack Ready)
  
  Web uygulaması, mini program veya backend hizmeti olsun, AI hepsini sizin için işler, sadece iş mantığına odaklanın.
  
  | Uygulama Türü | Teknoloji Yığını | Dağıtım Yöntemi |
  |---------|--------|---------|
  | **Web Uygulaması** | React/Vue/Next.js | Statik Barındırma + CDN |
  | **WeChat Mini Program** | Yerel/UniApp | Mini Program Yayını |
  | **Backend Hizmeti** | Node.js/Python | Bulut Fonksiyonları/Bulut Barındırması |
  
  
  
  ### 5. Bilgi Araması (Knowledge Search)
  
  Bulut geliştirme, WeChat mini program vb. profesyonel bilgi tabanının akıllı vektör araması dahil, AI'ın bulut geliştirmeyi daha iyi anlamasını sağlar.
  
  ```markdown
  İstem: Bulut veritabanı kullanarak gerçek zamanlı veri senkronizasyonu nasıl yapılır?
  - Bulut geliştirme bilgi tabanını akıllıca arar
  - İlgili belgeler ve en iyi uygulamalar döndürür
  - Kod örnekleri sağlar
  ```
  
  
  
  ### 6. Esnek İş Akışı (Flexible Workflow)
  
  `/spec` ve `/no_spec` komutlarını destekler, görev karmaşıklığına göre akıllıca seçer.
  
  ```markdown
  /spec - Tam iş akışı (Gereksinim→Tasarım→Görev→Uygulama)
  /no_spec - Hızlı yineleme (Doğrudan uygula)
  ```
  
  
  
  
  ## 📦 Kurulum ve Yapılandırma
  
  ### Ön Koşullar
  
  - ✅ Node.js v18.15.0 veya daha yüksek sürüm
  - ✅ [Tencent Cloud Geliştirme Ortamı](https://tcb.cloud.tencent.com/dev) açık
  - ✅ MCP'yi destekleyen AI IDE kurulu ([Desteklenen IDE'ler](#desteklenen-ai-ideler))
  
  ### Yapılandırma Yöntemleri
  
  #### Yöntem 1: CloudBase AI CLI (Önerilir)
  
  ```bash
  # Kur
  npm install @cloudbase/cli@latest -g
  
  # Kullan
  tcb ai
  ```
  
  #### Yöntem 2: MCP'yi Manuel Olarak Yapılandır
  
  Kullanmakta olduğunuz AI IDE'ye göre MCP yapılandırması ekle:
  
  <details>
  <summary><b>Cursor</b></summary>
  
  `.cursor/mcp.json` dosyasına ekle:
  
  ```json
  {
    "mcpServers": {
      "cloudbase": {
        "command": "npx",
        "args": ["@cloudbase/cloudbase-mcp@latest"]
      }
    }
  }
  ```
  
  </details>
  
  <details>
  <summary><b>WindSurf</b></summary>
  
  `.windsurf/settings.json` dosyasına ekle:
  
  ```json
  {
    "mcpServers": {
      "cloudbase": {
        "command": "npx",
        "args": ["@cloudbase/cloudbase-mcp@latest"]
      }
    }
  }
  ```
  
  </details>
  
  <details>
  <summary><b>CodeBuddy</b></summary>
  
  CodeBuddy'de CloudBase MCP önceden kurulu, yapılandırma gerekli değil, doğrudan kullan.
  
  </details>
  
  <details>
  <summary><b>Diğer IDE'ler</b></summary>
  
  Diğer IDE'lerin yapılandırma yöntemi için [tam yapılandırma rehberini](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/) görüntüle.
  
  </details>
  
  
  ## 🎯 Kullanım Örnekleri
  
  ### Örnek 1: Çift Kişili Çevrimiçi Beşer Taş Oyunu
  
  **Geliştirme Süreci:**
  1. İstem gir: "Çift kişili çevrimiçi beşer taş oyunu web sitesi yap, ağ üzerinden savaş destekle"
  2. AI oluştur: Web uygulaması + Bulut veritabanı + Gerçek zamanlı veri itişi
  3. Otomatik dağıt ve erişim bağlantısını al
  
  **Deneyim Adresi:** [Beşer Taş Oyunu](https://cloud1-5g39elugeec5ba0f-1300855855.tcloudbaseapp.com/gobang/#/)
  
  <details>
  <summary>Geliştirme ekran görüntülerini görüntüle</summary>
  
  | Geliştirme Süreci | Son Sonuç |
  |---------|---------|
  | ![][image-case1-dev] | ![][image-case1-result] |
  
  </details>
  
  ### Örnek 2: AI Pet Yetişme Mini Program
  
  **Geliştirme Süreci:**
  1. İstem: "Pet Pocket Monsters yetişme mini programı geliştir, AI ile etkileşimi geliştir"
  2. AI oluştur: Mini Program + Bulut veritabanı + AI bulut fonksiyonları
  3. WeChat Geliştirici Aracına aktar ve yayınla
  
  <details>
  <summary>Geliştirme ekran görüntülerini ve mini program önizlemesini görüntüle</summary>
  
  ![][image-case2]
  
  </details>
  
  ### Örnek 3: Akıllı Sorun Teşhisi
  
  Uygulama sorun gösteriyorsa, AI otomatik olarak günlükleri inceler, hatayı analiz eder ve düzeltme kodu oluşturur.
  
  <details>
  <summary>Akıllı tanı sürecini görüntüle</summary>
  
  ![][image-case3]
  
  </details>
  
  ## 🧩 MCP Araçları
  
  Ortam yönetimi, veritabanı, bulut fonksiyonları, statik barındırma, mini program yayını gibi çekirdek işlevleri kapsar.
  
  | Kategori | Araç | Temel İşlevler |
  |------|------|----------|
  | **Ortam** | 4 araç | Giriş doğrulaması, ortam sorgusu, alan adı yönetimi |
  | **Veritabanı** | 11 araç | Koleksiyon yönetimi, belge CRUD, indeks, veri modeli |
  | **Bulut Fonksiyonları** | 9 araç | Oluştur, güncelle, çağır, günlük, tetikleyici |
  | **Statik Barındırma** | 5 araç | Dosya yükleme, alan adı yapılandırması, website dağıtımı |
  | **Mini Program** | 7 araç | Yükle, önizle, oluştur, yapılandır, hata ayıkla |
  | **Araç Desteği** | 4 araç | Şablonlar, bilgi tabanı araması, ağ araması, etkileşimli sohbet |
  
  [Tam Araç Belgelerine Bak](https://github.com/TencentCloudBase/CloudBase-AI-ToolKit/blob/HEAD/doc/mcp-tools.md) | [Araç Spesifikasyonu JSON](https://github.com/TencentCloudBase/CloudBase-AI-ToolKit/blob/HEAD/scripts/tools.json)
  
  ## 📚 Daha Fazla Kaynak
  
  ### Belgeler
  
  - [Hızlı Başlangıç](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/getting-started)
  - [IDE Yapılandırma Rehberi](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/)
  - [Proje Şablonları](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/templates)
  - [Geliştirme Rehberi](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/development)
  - [Eklenti Sistemi](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/plugins)
  - [Sık Sorulan Sorular](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/faq)
  
  ### Son Makaleler
  
  - [Tek kişi tüm takım: OpenClaw+CloudBase ile tam otomatik geliştirme yayını](https://mp.weixin.qq.com/s/vKcnro2GrbjI_QyQohpNRw)
  - [Agent Skills Gerçek Dünya Paylaşımı: AI Programlamasının Son Adımı, Kodun localhost'ta ölmesine izin verme](https://mp.weixin.qq.com/s/soIEU5DG01xfrKMaCetGAA)
  - [Daha Fazla Video ve Öğretici](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/tutorials)
  
  ## ❓ Sık Sorulan Sorular
  
  <details>
  <summary><b>Vercel / Railway / Netlify ile farkı nedir?</b></summary>
  
  Bu platformlar "dağıtım" sorununu çözer, CloudBase MCP "AI kod oluşturmadan dağıtım yayınına" tam akışını çözer. IDE'den çıkmana gerek yok, yapılandırma dosyası yazma ihtiyacı yok, AI otomatik olarak bulut fonksiyonları, veritabanı, CDN, alan adı vb. tüm bulut kaynaklarını ayarlar. Bir c
---

<div align="center">



# CloudBase AI Toolkit

**AI writes the code. CloudBase runs the backend.**

The CloudBase integration layer for AI coding tools: Plugin installs the stack, Skills steer how code is written, MCP operates databases, functions, storage, and deploys from chat.

**English** · [简体中文](https://github.com/TencentCloudBase/CloudBase-AI-Toolkit/blob/HEAD/README.zh-CN.md) · [Docs][docs] · [Changelog][changelog] · [Issues][github-issues-link]

[![][npm-version-shield]][npm-link]
[![][npm-downloads-shield]][npm-link]
[![][github-stars-shield]][github-stars-link]
[![][github-forks-shield]][github-forks-link]
[![][github-issues-shield]][github-issues-link]
![][github-license-shield]
![][github-contributors-shield]
[![][cnb-shield]][cnb-link]
[![][deepwiki-shield]][deepwiki-link]

</div>

## Recent updates

**v2.40.x** (2026-12)

- Auth: manage auth_v4 users (list, create, update, delete) with a dedicated skill, email templates, and the singular custom-login-key action
- Migration: a Supabase to CloudBase PostgreSQL skill with read-only source connections, DTS guidance, operation channels and OPA function policies
- Stability: per-instance isolation for cloud-mode servers, deterministic skill discovery, and finer error and credential handling
- Skills & packages: slimmed-down IDE mirrors, a single `AGENTS.md` convention, and refreshed DSH plugin compatibility

**v2.39.x** (2026-12)

- Cloud Functions: a new image deployment contract — build images in the cloud or locally, deploy an existing image by URI, and control cloud-side dependency installation
- Domains & environments: inherit a wildcard domain when binding custom domains; choose the environment when several are available; usage modules now follow server defaults (including StableIP)
- Credentials & errors: structured error categories, a clear single-environment invocation boundary, and error-code compatibility checked against the previous release
- Connector & Windows: connect without CLI pre-authorization; the CLI, hooks, package managers and Vite preview now start correctly on Windows

[Releases][changelog] · [Star][github-stars-link] · Watch → Releases

## What it is

AI IDEs (Cursor, Claude Code, Codex, CodeBuddy, and others) are strong at generating code. What usually blocks you is the backend: schemas, permissions, functions, storage, environments, and release.

[CloudBase](https://docs.cloudbase.net/) is Tencent Cloud’s AI-native all-in-one backend (database, storage, auth, cloud functions, Cloud Run, and more). This repo is the Toolkit that connects that backend to AI tools:

| Piece | Role |
|------|------|
| **Plugin** | Installs MCP Server, Agent Skills, and Hooks together—less per-IDE wiring |
| **Agent Skills** | Scenario skills (Web / Mini Program / database / auth / functions, etc.) toward workable CloudBase practice |
| **MCP** | Login, query and change data, manage functions and hosting, read logs—from the conversation |

This repository ships the npm package `@cloudbase/cloudbase-mcp`, Skills, and AI plugins.

You still need your own CloudBase environment, and you should confirm sensitive actions the AI proposes. The Toolkit provides capability and path—not judgment.

### Related repositories

Publishing and sync repos live under [TencentCloudBase](https://github.com/TencentCloudBase). Directly related to this Toolkit:

| Repository | Contents | Typical entry |
|------|------|----------|
| [CloudBase-AI-Toolkit](https://github.com/TencentCloudBase/CloudBase-AI-Toolkit) (this repo) | MCP Server source; marketplace source for Claude Code / Codex | `npx -y @cloudbase/npm-launcher@1.3.0 @cloudbase/cloudbase-mcp@latest` |
| [dsh-plugin](https://github.com/TencentCloudBase/CloudBase-AI-Toolkit/tree/HEAD/dsh-plugin) | DeepSeek Harness plugin (`@cloudbase/dsh-plugin`): MCP bridge + DB/Storage/Auth panel | `dsh plugin add @cloudbase/dsh-plugin` |
| [cloudbase-plugin](https://github.com/TencentCloudBase/cloudbase-plugin) | Open Plugin Spec publish repo (CI-synced): MCP + Skills + Hooks | `npx plugins add TencentCloudBase/cloudbase-plugin` · CNB fallback: `npx plugins add https://cnb.cool/tencent/cloud/cloudbase/cloudbase-plugin.git` |
| [cloudbase-sites-plugin](https://github.com/TencentCloudBase/cloudbase-sites-plugin) | Sites plugin: Vite Web create & deploy | `npx plugins add TencentCloudBase/cloudbase-sites-plugin` · CNB: `https://cnb.cool/tencent/cloud/cloudbase/cloudbase-sites-plugin.git` |
| [cloudbase-skills](https://github.com/TencentCloudBase/cloudbase-skills) | Agent Skills collection | `npx skills add TencentCloudBase/cloudbase-skills` · CNB: `https://cnb.cool/tencent/cloud/cloudbase/cloudbase-skills.git` |
| [skills](https://github.com/TencentCloudBase/skills) | Per-skill install catalog (also on [skills.sh](https://skills.sh)) | `npx skills add tencentcloudbase/skills --skill <name>` |
| [awesome-cloudbase-examples](https://github.com/TencentCloudBase/awesome-cloudbase-examples) | CloudBase examples and case studies | Browse / clone examples |
| [OpenVibeCoding](https://github.com/TencentCloudBase/OpenVibeCoding) | Vibecoding template on CloudBase | Use as a project starter |

Prefer Plugin for the full stack; Skills alone when you only need knowledge constraints. For marketplace IDEs use this repo—do not also run `npx plugins add` on the same tool.

## Quick start

### Fastest way to get started

Copy this AI prompt into your AI IDE. The agent reads `skill.md` and completes the setup:

```
Set up CloudBase for me:
1. Open https://docs.cloudbase.net/skill.md and complete the setup following its instructions.
2. Tell me when you're done, and suggest the most relevant next step.
```

<details>
<summary>Pick one default path for your tool (Plugin / MCP)</summary>

| Your tool | Suggested path |
|----------|----------|
| Claude Code / Codex (native marketplace) | Add this repo as marketplace, then install the `cloudbase` plugin ([plugin docs](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ai-agent-plugins)) |
| Open Plugin Spec tools | `npx plugins add TencentCloudBase/cloudbase-plugin` |
| CodeBuddy / WorkBuddy / Doubao / MiniMax Code / DeepSeek Harness / ZCode / Kimi (built-in) | Use the IDE's built-in CloudBase plugin or connector; for CodeBuddy you can also [install via plugin marketplace](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/codebuddy) |
| Other MCP-capable IDEs | MCP config only (below) |

> Already using CloudBase CLI? `tcb ai` sets up MCP and Skills too ([docs](https://docs.cloudbase.net/cli-v1/ai/introduce)).

#### Plugin

```bash
npx plugins add TencentCloudBase/cloudbase-plugin
```

Details and IDE differences: [AI plugin docs](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ai-agent-plugins).

#### MCP only

```json
{
  "mcpServers": {
    "cloudbase": {
      "command": "npx",
      "args": ["-y", "@cloudbase/npm-launcher@1.3.0", "@cloudbase/cloudbase-mcp@latest"]
    }
  }
}
```

Remote HTTP, self-hosted Cloud Mode, and plugin scoping: [Install & connect](#install--connect).

</details>

### First prompts

```
Login to CloudBase
```

```
Use CloudBase Skills to build a todo app with login, database and permissions, then deploy
```

Skills shape structure and practice; MCP handles environment and resources. You should be able to verify data and APIs in your own environment—not only get local source files.

### Supported AI IDEs



| Tool | Platform | Guide |
|------|------|------|
| [OpenClaw](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/openclaw) | CLI | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/openclaw) |
| [WorkBuddy](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/workbuddy) | Standalone IDE | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/workbuddy) |
| [Doubao](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/doubao) | Desktop & web (plugin marketplace) | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/doubao) |
| [MiniMax Code](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/minimax-code) | Desktop app & terminal CLI (plugin marketplace) | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/minimax-code) |
| [DeepSeek Harness](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/deepseek-harness) | Desktop app (plugin) | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/deepseek-harness) |
| [ZCode](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/zcode) | Standalone IDE (≥ 3.4.1 built-in) | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/zcode) |
| [Kimi Code](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/kimi-code) | CLI (plugin marketplace) | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/kimi-code) |
| [Kimi Work](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/kimi-code) | Desktop app (plugin panel) | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/kimi-code) |
| [Codex App](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/codex) | App | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/codex) |
| [Cursor](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/cursor) | Standalone IDE | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/cursor) |
| [WindSurf](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/windsurf) | IDE / plugins | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/windsurf) |
| [CodeBuddy](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/codebuddy) | Standalone IDE (built-in) | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/codebuddy) |
| [CLINE](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/cline) | VS Code plugin | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/cline) |
| [GitHub Copilot](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/github-copilot) | VS Code plugin | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/github-copilot) |
| [Trae](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/trae) | Standalone IDE | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/trae) |
| [Tongyi Lingma](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/tongyi-lingma) | IDE / plugins | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/tongyi-lingma) |
| [RooCode](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/roocode) | VS Code plugin | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/roocode) |
| [Baidu Comate](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/baidu-comate) | Plugins | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/baidu-comate) |
| [Augment Code](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/augment-code) | Plugins | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/augment-code) |
| [Claude Code](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/claude-code) | CLI | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/claude-code) |
| [Gemini CLI](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/gemini-cli) | CLI | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/gemini-cli) |
| [Codex CLI](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/openai-codex-cli) | CLI | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/openai-codex-cli) |
| [OpenCode](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/opencode) | CLI | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/opencode) |
| [Qwen Code](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/qwen-code) | CLI | [Guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/qwen-code) |

Full setup: [IDE guides](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/).

## Capabilities

After setup, the AI can do typical backend work in your environment (confirm critical steps):

- **Database**: PostgreSQL and document DB, data models, CRUD, permissions and security rules
- **Compute**: author, deploy, invoke, and debug cloud functions / Cloud Run
- **Auth & storage**: login methods, object storage, permission linkage with data
- **Release & ops**: static hosting / Mini Program publish; inspect logs and redeploy

Fits Web, WeChat Mini Programs, and backend services. Platform overview: [CloudBase docs](https://docs.cloudbase.net/).

### Evaluation

Under controlled conditions, the same Todo application brief and frontend scaffold were used to compare two backend paths: a traditional cloud VM (self-managed runtime, process, and network exposure) and CloudBase (managed database, anonymous auth, and related backend services). An AI agent performed end-to-end development and verification. Given the model and task setup, the CloudBase path was more favorable in completion latency, token usage, and tool-call count. These outcomes are conditioned on the model, agent framework, and task definition, and should not be generalized beyond that scope.

Methods, data, and limits: [Same-task evaluation: cloud VM vs CloudBase](https://docs.cloudbase.net/solutions/vibe-coding-platform/vm-vs-cloudbase-comparison)

## Install & connect

### Prerequisites

- Node.js v18.15.0+
- A [CloudBase environment](https://tcb.cloud.tencent.com/dev)
- An AI tool that supports Plugin / Skills / MCP

### Setup options

1. **Plugin** (when the tool supports it)  
   `npx plugins add TencentCloudBase/cloudbase-plugin`
2. **Manual MCP** (write the IDE config file)

> Already using CloudBase CLI? `tcb ai` sets up MCP and Skills too ([docs](https://docs.cloudbase.net/cli-v1/ai/introduce)).

<details>
<summary>Cursor (.cursor/mcp.json)</summary>

```json
{
  "mcpServers": {
    "cloudbase": {
      "command": "npx",
      "args": ["-y", "@cloudbase/npm-launcher@1.3.0", "@cloudbase/cloudbase-mcp@latest"]
    }
  }
}
```

</details>

<details>
<summary>WindSurf (.windsurf/settings.json)</summary>

```json
{
  "mcpServers": {
    "cloudbase": {
      "command": "npx",
      "args": ["-y", "@cloudbase/npm-launcher@1.3.0", "@cloudbase/cloudbase-mcp@latest"]
    }
  }
}
```

</details>

<details>
<summary>CodeBuddy</summary>

CloudBase is built in (MCP / Skills); manual config is usually unnecessary.

You can also install via the plugin marketplace: see the [CodeBuddy setup guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/codebuddy).

</details>

Others: [IDE setup guide](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/).

### MCP connection modes

**Remote** (recommended): your IDE connects over HTTP to Tencent Cloud MCP. No local Node, and interactive clients finish authorization in the browser.

| Site | MCP endpoint |
|------|--------------|
| China (domestic) | `https://tcb-api.cloud.tencent.com/mcp/v1` |
| International | `https://tcb-api.tencentcloud.com/mcp/v1` |

Pick the endpoint matching the site your environment lives in—the two sites use separate accounts, consoles, and credentials.

**OAuth (interactive, recommended)**: the URL is the whole configuration. Your IDE opens the browser for login and consent, and you pick the environment there—no keys in the config file, and nothing to rotate.

```json
{
  "mcpServers": {
    "cloudbase": {
      "type": "http",
      "url": "https://tcb-api.cloud.tencent.com/mcp/v1"
    }
  }
}
```

**Static credentials** (for a client without OAuth, and for CI/CD): append `env_id` and a key pair created on the same site as the endpoint.

```json
{
  "mcpServers": {
    "cloudbase": {
      "type": "http",
      "url": "https://tcb-api.cloud.tencent.com/mcp/v1?env_id=<env_id>",
      "headers": {
        "X-TencentCloud-SecretId": "<Tencent Cloud Secret ID>",
        "X-TencentCloud-SecretKey": "<Tencent Cloud Secret Key>"
      }
    }
  }
}
```

> A static key pair stays valid until it is rotated or deleted; an OAuth session ends when you log out. Use the static form only where the browser flow is impossible—and keep it out of a repository.

**Local**: runs `npx -y @cloudbase/npm-launcher@1.3.0 @cloudbase/cloudbase-mcp@latest` on your machine—full features, including local filesystem upload and template download.

Remote trade-off: local-filesystem features (upload, template download) are unavailable, and the international site does not yet expose NoSQL tools.

Remote URLs also accept `site` (`domestic` / `intl`, only needed for a China-site environment in `ap-singapore`, where the region is ambiguous), plus `enable_plugins` / `disable_plugins` to trim tools (for example `disable_plugins=data-model` hides only data models). Canonical names live in `mcp/src/server.ts`.

**Remote MCP E2E** (official SDK client): `npm run test:hosted-mcp:e2e` — see [`tests/hosted-mcp-e2e/README.md`](https://github.com/TencentCloudBase/CloudBase-AI-Toolkit/blob/HEAD/tests/hosted-mcp-e2e/README.md) for apikey/OAuth modes, TLS-insecure staging, and env vars. Missing credentials skip (exit 0).

**Self-hosted Cloud Mode**: set `CLOUDBASE_MCP_CLOUD_MODE=true` (or `MCP_CLOUD_MODE=true`) so local file and process tools are disabled for remote callers.

| Scenario | Suggestion |
|------|------|
| Personal / fastest start | Remote URL (OAuth) |
| Need local file features | Local `npx` |
| CI / automation | Remote + static credentials |
| Self-hosted MCP | Cloud Mode required |

## Example

**Online Gomoku**: describe the need; get Web + cloud database / realtime and deploy.  
Demo: [Gomoku](https://cloud1-5g39elugeec5ba0f-1300855855.tcloudbaseapp.com/gobang/#/) · More: [tutorials](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/tutorials)

## Docs

- [MCP tools](https://github.com/TencentCloudBase/CloudBase-AI-Toolkit/blob/HEAD/doc/mcp-tools.md) ([tools.json](https://github.com/TencentCloudBase/CloudBase-AI-Toolkit/blob/HEAD/scripts/tools.json))
- [Getting started](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/getting-started)
- [IDE setup](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ide-setup/)
- [AI plugins](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/ai-agent-plugins)
- [Templates](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/templates)
- [FAQ](https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/faq)

## FAQ

<details>
<summary>How is this different from Vercel / Netlify?</summary>

Those focus on shipping frontends or containers. CloudBase provides backend building blocks (database, auth, functions). The Toolkit lets AI tools use them in chat. Deploy is only part of the path.

</details>

<details>
<summary>Can I use this without a GUI IDE?</summary>

Yes. Any tool that can configure an MCP Server or install the matching Plugin / Skills works—including Claude Code, Gemini CLI, OpenCode. [Support list](#supported-ai-ides)

</details>

<details>
<summary>Where does my code go?</summary>

Deploy targets your own CloudBase environment. In local mode MCP runs on your machine; code need not leave until you deploy. Cloud traffic uses HTTPS.

</details>

<details>
<summary>Is self-hosting the MCP server safe?</summary>

Local `npx` is equivalent to running tools yourself. For remote hosts, set `CLOUDBASE_MCP_CLOUD_MODE=true` to disable local file/process tools. Tencent Cloud remote HTTP includes this protection.

</details>

<details>
<summary>Cost?</summary>

The Toolkit (including MCP) is open source under MIT. CloudBase has free quotas; usage beyond that is billed—see [billing](https://cloud.tencent.com/document/product/876/39095).

</details>

<details>
<summary>Login says environment does not exist?</summary>

Confirm an environment exists and is healthy in the [console](https://tcb.cloud.tencent.com/), then login again and pick the right one.

</details>

<details>
<summary>Domestic site env at `ap-singapore` is treated as international?</summary>

Both the domestic site (cloud.tencent.com) and the international site (tencentcloud.com) offer the `ap-singapore` region, so region alone is ambiguous. Without an explicit site, MCP defaults to `intl` for `ap-singapore` (backward compatible). Domestic-site Singapore users must set `TCB_SITE=domestic` (together with `TCB_REGION=ap-singapore`) in the MCP `env`, or add a `.cloudbase/project.json` at the project root:

```json
{ "site": "domestic", "region": "ap-singapore", "envId": "your-env-id" }
```

Credentials are stored per site (`credential.domestic` / `credential.intl`) so domestic and international logins can coexist; legacy single-slot `auth.json` is read as `domestic` and migrated on first write.

**Remote mode**: nothing extra to pass — the endpoint host decides the site (`tcb-api.cloud.tencent.com` = China site, `tcb-api.tencentcloud.com` = international site), and there is no `site` query parameter. This also covers a China-site environment located in `ap-singapore`: keep using the China-site endpoint.

</details>

## Community

| | |
|--|--|
| Docs | [docs.cloudbase.net](https://docs.cloudbase.net/) |
| Issues | [GitHub Issues](https://github.com/TencentCloudBase/CloudBase-AI-Toolkit/issues) |
| Releases | [Changelog][changelog] |

## Activity

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/TencentCloudBase/CloudBase-AI-Toolkit/main/scripts/assets/activity-card-dark.svg">
  
</picture>

## Contributors

[![Contributors](https://contrib.rocks/image?repo=TencentCloudBase/CloudBase-AI-Toolkit)](https://github.com/TencentCloudBase/CloudBase-AI-Toolkit/graphs/contributors)

---

[MIT](https://github.com/TencentCloudBase/CloudBase-AI-Toolkit/tree/HEAD/LICENSE) · [TencentCloudBase](https://github.com/TencentCloudBase)

<!-- Links -->
[docs]: https://docs.cloudbase.net/ai/cloudbase-ai-toolkit/
[changelog]: https://github.com/TencentCloudBase/CloudBase-AI-Toolkit/releases
[github-issues-link]: https://github.com/TencentCloudBase/CloudBase-AI-Toolkit/issues
[github-stars-link]: https://github.com/TencentCloudBase/CloudBase-AI-Toolkit
[github-forks-link]: https://github.com/TencentCloudBase/CloudBase-AI-Toolkit/network/members
[npm-link]: https://www.npmjs.com/package/@cloudbase/cloudbase-mcp
[cnb-link]: https://cnb.cool/tencent/cloud/cloudbase/CloudBase-AI-Toolkit
[deepwiki-link]: https://deepwiki.com/TencentCloudBase/CloudBase-AI-Toolkit

<!-- Shields -->
[npm-version-shield]: https://img.shields.io/npm/v/@cloudbase/cloudbase-mcp?color=3B82F6&label=npm&logo=npm&style=flat-square
[npm-downloads-shield]: https://img.shields.io/npm/dw/@cloudbase/cloudbase-mcp?color=10B981&label=downloads&logo=npm&style=flat-square
[github-stars-shield]: https://img.shields.io/github/stars/TencentCloudBase/CloudBase-AI-Toolkit?color=F59E0B&label=stars&logo=github&style=flat-square
[github-forks-shield]: https://img.shields.io/github/forks/TencentCloudBase/CloudBase-AI-Toolkit?color=8B5CF6&label=forks&logo=github&style=flat-square
[github-issues-shield]: https://img.shields.io/github/issues/TencentCloudBase/CloudBase-AI-Toolkit?color=EC4899&label=issues&logo=github&style=flat-square
[github-license-shield]: https://img.shields.io/badge/license-MIT-6366F1?logo=github&style=flat-square
[github-contributors-shield]: https://img.shields.io/github/contributors/TencentCloudBase/CloudBase-AI-Toolkit?color=06B6D4&label=contributors&logo=github&style=flat-square
[cnb-shield]: https://img.shields.io/badge/CNB-CloudBase--AI--Toolkit-3B82F6?logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iMTIiIHZpZXdCb3g9IjAgMCAxMiAxMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTIiIGhlaWdodD0iMTIiIHJ4PSIyIiBmaWxsPSIjM0I4MkY2Ii8+PHBhdGggZD0iTTUgM0g3VjVINSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIxLjUiLz48cGF0aCBkPSJNNSA3SDdWOUg1IiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjEuNSIvPjwvc3ZnPg==&style=flat-square
[deepwiki-shield]: https://deepwiki.com/badge.svg
