---
name: "jetbrains-index-mcp-plugin"
description: "A JetBrains IDE plugin that exposes an MCP server, enabling AI coding assistants to leverage the IDE's indexing and refactoring capabilities (rename, safe delete, find references, call hierarchy, type hierarchy, diagnostics and more)."
description_tr: "JetBrains IDE eklentisi olup, bir MCP server'ı sunarak AI coding assistantlarının IDE'nin indexleme ve refactoring yeteneklerinden (rename, safe delete, find references, call hierarchy, type hierarchy, diagnostics vb.) yararlanmasını sağlar."
category: "Developer Tools"
repo: "hechtcarmel/jetbrains-index-mcp-plugin"
stars: 414
url: "https://github.com/hechtcarmel/jetbrains-index-mcp-plugin"
body_length: 41009
license: "MIT"
language: "Kotlin"
body_tr: |-
  # IDE Index MCP Sunucusu
  
  ![Build](https://github.com/hechtcarmel/jetbrains-index-mcp-plugin/workflows/Build/badge.svg)
  [![Version](https://img.shields.io/jetbrains/plugin/v/29174.svg)](https://plugins.jetbrains.com/plugin/29174-ide-index-mcp-server)
  [![Downloads](https://img.shields.io/jetbrains/plugin/d/29174.svg)](https://plugins.jetbrains.com/plugin/29174-ide-index-mcp-server)
  
  JetBrains IDE eklentisi olup bir **MCP (Model Context Protocol) sunucusu** sunar; Claude, Codex, Cursor ve Windsurf gibi yapay zeka kodlama asistanlarının IDE'nin güçlü indexleme ve refaktoring yeteneklerinden yararlanmasını sağlar.
  
  **Tamamen test edilmiş**: IntelliJ IDEA, PyCharm, WebStorm, GoLand, RustRover, Android Studio, PhpStorm
  **Çalışabilir** (test edilmemiş): RubyMine, CLion, DataGrip
  
  [!["Buy Me A Coffee"](https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png)](https://www.buymeacoffee.com/hechtcarmel)
  
  <!-- Plugin description -->
  **IDE Index MCP Sunucusu**, yapay zeka kodlama asistanlarına Model Context Protocol (MCP) üzerinden IDE'nin güçlü kod zeka özelliklerine erişim imkanı sağlar.
  
  ### Özellikler
  
  **Çok Dil Desteği**
  Gelişmiş araçlar mevcut eklentilere göre birden fazla dilde çalışır:
  - **Java & Kotlin** - IntelliJ IDEA, Android Studio
  - **Python** - PyCharm (tüm sürümler), Python eklentili IntelliJ
  - **JavaScript & TypeScript** - WebStorm, IntelliJ Ultimate, PhpStorm
  - **Go** - GoLand, Go eklentili IntelliJ IDEA Ultimate
  - **PHP** - PhpStorm, PHP eklentili IntelliJ Ultimate
  - **Rust** - RustRover, Rust eklentili IntelliJ IDEA Ultimate, CLion
  - **Markdown** - dosya yapısında başlık anahatları; Markdown eklentisini kullanan IDE'ler için
  
  **Evrensel Araçlar (Tüm Desteklenen JetBrains IDE'leri)**
  - **Referansları Bul** - Proje genelinde herhangi bir sembolün tüm kullanımlarını bulun
  - **Tanıma Git** - Sembol bildirimine gidin
  - **Kod Tanılama** - Hataları, uyarıları ve hızlı düzeltmeleri gösterir
  - **Index Durumu** - Kod zekasının hazır olup olmadığını kontrol edin
  - **Dosyaları Senkronize Et** - Harici dosya değişikliklerinden sonra VFS/PSI önbelleğini zorla senkronize edin
  - **Projeyi İnşa Et** - Yapılandırılmış hata/uyarı çıktısıyla IDE derlemesini tetikleyin (varsayılan olarak devre dışı)
  - **Sınıf Bul** - camelCase eşleştirmesi ile sınıf/arayüz adına göre hızlı arama
  - **Dosya Bul** - IDE'nin dosya indeksini kullanarak ada göre hızlı dosya araması
  - **Sembol Ara** - IntelliJ Go to Symbol eşleştirmesi ile ada göre kod sembollerini bulun (varsayılan olarak devre dışı)
  - **Metni Ara** - IDE'nin önceden oluşturulmuş kelime indeksini kullanarak metin araması
  - **Dosya Oku** - Yol veya nitelikli ada göre dosya içeriğini okuyun; kütüphane kaynaklarını da dahil (varsayılan olarak devre dışı)
  - **Dosyayı Aç** - Editörde dosya açın; isteğe bağlı gezinti (varsayılan olarak devre dışı)
  - **Aktif Dosyayı Al** - İmleç konumuyla birlikte şu anda etkin editör dosyasını alın (varsayılan olarak devre dışı)
  
  **Genişletilmiş Araçlar (Dile Duyarlı)**
  Bu araçlar yüklü dil eklentilerine göre etkinleşir:
  - **Tür Hiyerarşisi** - Sınıf kalıtım zincirlerini keşfedin
  - **Çağrı Hiyerarşisi** - Metot/fonksiyon çağrı ilişkilerini izleyin
  - **Uygulamaları Bul** - Arayüz/soyut uygulama keşfet
  - **Üst Metodları Bul** - Metot geçersiz kılma hiyerarşisinde gezinin
  - **Dosya Yapısı** - IDE'nin Yapı görünümü gibi hiyerarşik dosya yapısını görüntüleyin; PHP Yapı Görünümü ağaçlarını ve Markdown başlık anahatlarını dahil (varsayılan olarak devre dışı)
  
  **Refaktoring Araçları**
  - **Rename Refaktoring** - Otomatik ilişkili eleman yeniden adlandırması (getters/setters, geçersiz kılan metodlar) ile güvenli yeniden adlandırma - TÜM dillerde çalışır, tamamen headless
  - **Kodu Yeniden Biçimlendir** - Proje kod stilini kullanarak yeniden biçimlendir; import optimizasyonu (varsayılan olarak devre dışı)
  - **Güvenli Sil** - Kullanım kontrolü ile kodu kaldırın (sadece Java/Kotlin)
  - **Java'dan Kotlin'e Dönüştürme** - Intellij'in yerleşik dönüştürücüsünü kullanarak Java'yı Kotlin'e dönüştürün (sadece Java)
  
  ### Bu Eklentiyi Neden Kullanmalısınız?
  
  Basit metin tabanlı kod analizinin aksine, bu eklenti yapay zeka asistanlarına şunlara erişim imkanı verir:
  - IDE'nin AST ve indeksi aracılığıyla **gerçek anlamsal anlama**
  - Dosyalar ve modüller arasında çalışan **çapraz proje referans çözümlemesi**
  - Otomatik olarak dile özgü işleyicileri algılayan ve kullanan **çok dil desteği**
  - Otomatik referans güncellemeleri ve geri alma desteğiyle **güvenli refaktoring işlemleri**
  
  Yapay zeka destekli geliştirme iş akışları için ideal; doğruluk ve güvenliğin önemli olduğu yerler.
  <!-- Plugin description end -->
  
  ## İçindekiler
  
  - [Kurulum](#kurulum)
  - [Hızlı Başlangıç](#hızlı-başlangıç)
  - [Topluluk İntegrasyonları](#topluluk-integrasyonları)
  - [İstemci Yapılandırması](#istemci-yapılandırması)
  - [Kullanılabilir Araçlar](#kullanılabilir-araçlar)
  - [Çok Proje Desteği](#çok-proje-desteği)
  - [Araç Penceresi](#araç-penceresi)
  - [Hata Kodları](#hata-kodları)
  - [Gereksinimler](#gereksinimler)
  - [Katkıda Bulunma](#katkıda-bulunma)
  
  ## Kurulum
  
  ### IDE yerleşik eklenti sistemi kullanarak
  
  <kbd>Ayarlar/Tercihler</kbd> > <kbd>Eklentiler</kbd> > <kbd>Marketplace</kbd> > <kbd>"IDE Index MCP Server" arayın</kbd> > <kbd>Yükle</kbd>
  
  ### JetBrains Marketplace Kullanarak
  
  [JetBrains Marketplace](https://plugins.jetbrains.com/plugin/29174-ide-index-mcp-server) adresine gidin ve <kbd>Yükle...</kbd> düğmesini tıklayarak yükleyin.
  
  ### Manuel Kurulum
  
  [Son sürümü](https://plugins.jetbrains.com/plugin/29174-ide-index-mcp-server/versions) indirin ve manuel olarak yükleyin:
  <kbd>Ayarlar/Tercihler</kbd> > <kbd>Eklentiler</kbd> > <kbd>⚙️</kbd> > <kbd>Diskten eklenti yükle...</kbd>
  
  ## Hızlı Başlangıç
  
  1. **Eklentiyi yükleyin** ve JetBrains IDE'nizi yeniden başlatın
  2. **Bir proje açın** - MCP sunucusu IDE'ye özel varsayılanlarla otomatik olarak başlar:
     - IntelliJ IDEA: `intellij-index` port **29170** üzerinde
     - PyCharm: `pycharm-index` port **29172** üzerinde
     - WebStorm: `webstorm-index` port **29173** üzerinde
     - Diğer IDE'ler: Bkz. [IDE'ye Özel Varsayılanlar](#ide'ye-özel-varsayılanlar)
  3. **Yapay zeka asistanınızı yapılandırın** - "Kodlama Aracılarına Yükle" düğmesini (en kolay) veya manuel olarak kullanın
  4. **Araç penceresini kullanın** (alt panel: "Index MCP Sunucusu") konfigürasyonu kopyalamak veya komutları izlemek için
  5. **Portu değiştirin** (isteğe bağlı): Araç çubuğunda "Portu değiştir, araçları devre dışı bırak" veya <kbd>Ayarlar</kbd> > <kbd>Araçlar</kbd> > <kbd>Index MCP Sunucusu</kbd> kısmını tıklayın
  
  ### "Kodlama Aracılarına Yükle" Düğmesini Kullanma
  
  Yapay zeka asistanınızı yapılandırmanın en kolay yolu:
  1. "Index MCP Sunucusu" araç penceresini açın (alt panel)
  2. Araç çubuğunun sağ tarafındaki prominent **"Kodlama Aracılarına Yükle"** düğmesini tıklayın
  3. İki bölüm içeren bir açılır pencere görüntülenir:
     - **Şimdi Yükle** - Claude Code CLI ve Codex CLI için: Kurulum komutunu otomatik olarak çalıştırır
     - **Konfigürasyonu Kopyala** - Diğer istemciler için: JSON konfigürasyonunu panonuza kopyalar
  4. "Konfigürasyonu Kopyala" istemcileri için, konfigürasyonu uygun yapılandırma dosyasına yapıştırın
  
  ## Topluluk İntegrasyonları
  
  - [opencode-jetbrains-index](https://github.com/ineersa/opencode-jetbrains-index) - Bu eklentiyi kullanan OpenCode için üçüncü taraf entegrasyonu
  
  > **Sorumluluk Reddi**: Bu depo tarafımdan bakılmamaktadır. Entegrasyona özgü sorunlar ve destek için kendi issue tracker'ını kullanınız.
  
  ## İstemci Yapılandırması
  
  ### Claude Code (CLI)
  
  Araç penceresinde "Kodlama Aracılarına Yükle" düğmesini kullanın veya şu komutu çalıştırın (IDE'niz için adı ve portu ayarlayın):
  
  ```bash
  # IntelliJ IDEA
  claude mcp add --transport http --scope user intellij-index http://127.0.0.1:29170/index-mcp/streamable-http
  
  # PyCharm
  claude mcp add --transport http --scope user pycharm-index http://127.0.0.1:29172/index-mcp/streamable-http
  
  # WebStorm
  claude mcp add --transport http --scope user webstorm-index http://127.0.0.1:29173/index-mcp/streamable-http
  ```
  
  Seçenekler:
  - `--scope user` - Tüm projeler için genel olarak ekler
  - `--scope project` - Yalnızca geçerli projeye ekler
  
  Kaldırmak için: `claude mcp remove <server-name>` (örn. `claude mcp remove intellij-index`)
  
  ### Codex CLI
  
  Araç penceresinde "Kodlama Aracılarına Yükle" düğmesini kullanın veya şu komutu çalıştırın (IDE'niz için adı ve portu ayarlayın):
  
  ```bash
  # IntelliJ IDEA
  codex mcp add intellij-index --url http://127.0.0.1:29170/index-mcp/streamable-http
  
  # PyCharm
  codex mcp add pycharm-index --url http://127.0.0.1:29172/index-mcp/streamable-http
  
  # WebStorm
  codex mcp add webstorm-index --url http://127.0.0.1:29173/index-mcp/streamable-http
  ```
  
  Kaldırmak için: `codex mcp remove <server-name>` (örn. `codex mcp remove intellij-index`)
  
  ### Cursor
  
  Proje kökünüzde `.cursor/mcp.json` veya genel olarak `~/.cursor/mcp.json` dosyasına ekleyin (IDE'niz için adı ve portu ayarlayın):
  
  ```json
  {
    "mcpServers": {
      "intellij-index": {
        "url": "http://127.0.0.1:29170/index-mcp/streamable-http"
      }
    }
  }
  ```
  
  ### Windsurf
  
  `~/.codeium/windsurf/mcp_config.json` dosyasına ekleyin (IDE'niz için adı ve portu ayarlayın):
  
  ```json
  {
    "mcpServers": {
      "intellij-index": {
        "serverUrl": "http://127.0.0.1:29170/index-mcp/streamable-http"
      }
    }
  }
  ```
  
  ### VS Code (Jenerik MCP)
  
  ```json
  {
    "mcp.servers": {
      "intellij-index": {
        "url": "http://127.0.0.1:29170/index-mcp/streamable-http"
      }
    }
  }
  ```
  
  > **Not**: Sunucu adını ve portu IDE'nizin varsayılanları ile değiştirin. Aşağıda [IDE'ye Özel Varsayılanlar](#ide'ye-özel-varsayılanlar) kısmına bakınız.
  
  ### IDE'ye Özel Varsayılanlar
  
  Her JetBrains IDE'nin, çatışmalar olmadan aynı anda birden fazla IDE çalıştırabilmek için benzersiz bir varsayılan port ve sunucu adı vardır:
  
  | IDE | Sunucu Adı | Varsayılan Port |
  |-----|-----------|-----------------|
  | IntelliJ IDEA | `intellij-index` | 29170 |
  | Android Studio | `android-studio-index` | 29171 |
  | PyCharm | `pycharm-index` | 29172 |
  | WebStorm | `webstorm-index` | 29173 |
  | GoLand | `goland-index` | 29174 |
  | PhpStorm | `phpstorm-index` | 29175 |
  | RubyMine | `rubymine-index` | 29176 |
  | CLion | `clion-index` | 29177 |
  | RustRover | `rustrover-index` | 29178 |
  | DataGrip | `datagrip-index` | 29179 |
  
  > **İpucu**: Araç penceresindeki "Kodlama Aracılarına Yükle" düğmesini kullanın - IDE'niz için otomatik olarak doğru sunucu adını ve portunu kullanır.
  
  ## Kullanılabilir Araçlar
  
  Eklenti, kullanılabilirliğe göre düzenlenmiş **21 MCP aracı** sağlar. *(varsayılan olarak devre dışı)* işaretli araçlar <kbd>Ayarlar</kbd> > <kbd>Araçlar</kbd> > <kbd>Index MCP Sunucusu</kbd> kısmında etkinleştirilebilir.
  
  ### Evrensel Araçlar
  
  Bu araçlar tüm desteklenen JetBrains IDE'lerinde çalışır.
  
  | Araç | Açıklama |
  |------|---------|
  | `ide_find_references` | Tüm proje genelinde bir sembolün tüm referanslarını bulun |
  | `ide_find_definition` | Bir sembolün tanımı/bildirimi konumunu bulun |
  | `ide_find_class` | camelCase/substring/joker eşleştirmesi ile sınıf/arayüz ada göre arayın |
  | `ide_find_file` | IDE'nin dosya indeksini kullanarak ada göre dosya arayın |
  | `ide_find_symbol` | IntelliJ Go to Symbol eşleştirmesi ile ad göre sembol (sınıf, metot, alan, fonksiyon) arayın *(varsayılan olarak devre dışı)* |
  | `ide_search_text` | Bağlam filtrelemesiyle IDE'nin önceden oluşturulmuş kelime indeksini kullanarak metin araması |
  | `ide_diagnostics` | Açık dosyalar için taze editör tanılaması veya kapalı dosyalar için genel toplu tanılama ile dosya sorunlarını analiz edin; isteğe bağlı derleme/test sonuçları; niyetler en iyi çaba temelinde |
  | `ide_index_status` | IDE'nin dumb mode'da mı yoksa smart mode'da mı olduğunu kontrol edin |
  | `ide_sync_files` | IDE'nin sanal dosya sistemi ve PSI önbelleğini harici dosya değişiklikleriyle senkronize etmeyi zorla |
  | `ide_build_project` | Yapılandırılmış hatalarla IDE derleme sistemi (JPS, Gradle, Maven) kullanarak projeyi derleyin *(varsayılan olarak devre dışı)* |
  | `ide_read_file` | Yol veya nitelikli ada göre dosya içeriğini okuyun; kütüphane/jar kaynakları dahil *(varsayılan olarak devre dışı)* |
  | `ide_get_active_file` | İmleç konumuyla birlikte editördeki şu anda aktif dosya(ları) alın *(varsayılan olarak devre dışı)* |
  | `ide_open_file` | Editörde dosya açın; isteğe bağlı satır/sütun gezintisi *(varsayılan olarak devre dışı)* |
  | `ide_refactor_rename` | Bir sembolü yeniden adlandırın ve proje genelinde tüm referansları güncelleyin (tüm diller) |
  | `ide_move_file` | Dosyayı yeni bir dizine taşıyın; IDE anlamsal taşıma arka ucu sağladığında dile duyarlı referans/paket güncellemeleri uygulayın |
  | `ide_reformat_code` | Proje kod stilini kullanarak kodu yeniden biçimlendir; import optimizasyonu *(varsayılan olarak devre dışı)* |
  
  ### Genişletilmiş Araçlar (Dile Duyarlı)
  
  Bu araçlar mevcut dil eklentilerine göre etkinleşir:
  
  | Araç | Açıklama | Diller |
  |------|---------|--------|
  | `ide_type_hierarchy` | Tam tür hiyerarşisini (üst tipleri ve alt tipleri) alın | Java, Kotlin, Python, JS/TS, Go, PHP, Rust |
  | `ide_call_hierarchy` | Metot çağrısı ilişkilerini analiz edin (arayanlar veya çağrılanlar) | Java, Kotlin, Python, JS/TS, Go, PHP, Rust |
  | `ide_find_implementations` | Bir arayüz veya soyut metotun tüm uygulamalarını bulun | Java, Kotlin, Python, JS/TS, PHP, Rust |
  | `ide_find_super_methods` | Bir metodun geçersiz kıldığı/uyguladığı metodların tam kalıtım hiyerarşisini bulun | Java, Kotlin, Python, JS/TS, PHP |
  | `ide_file_structure` | Hiyerarşik dosya yapısını alın (IDE'nin Yapı görünümüne benzer) *(varsayılan olarak devre dışı)* | Java, Kotlin, Python, JS/TS, PHP, Markdown |
  
  PHP dosya yapısı desteği PHP eklentisi gerektirir ve PhpStorm veya PHP eklentisi etkin olan IntelliJ IDEA Ultimate'de mevcuttur.
  
  ### Java'ya Özel Refaktoring Araçları
  
  | Araç | Açıklama |
  |------|---------|
  | `ide_convert_java_to_kotlin` | IntelliJ'in yerleşik dönüştürücüsünü kullanarak Java dosyalarını Kotlin'e dönüştürün *(varsayılan olarak devre dışı, Java + Kotlin eklentileri gerekir)* |
  | `ide_refactor_safe_delete` | Bir elemanı güvenli şekilde silin; önce kullanımları kontrol edin (sadece Java/Kotlin) |
  
  > **Not**: Refaktoring araçları kaynak dosyaları değiştirir. Tüm değişiklikler <kbd>Ctrl/Cmd+Z</kbd> üzerinden geri almayı destekler.
  
  ### IDE'ye Göre Araç Kullanılabilirliği
  
  **Tamamen Test Edilmiş:**
  
  | IDE | Evrensel | Gezinti | Refaktoring |
  |-----|---------|---------|------------|
  | IntelliJ IDEA | ✓ 14 araç | ✓ 6 araç | ✓ rename + reformat + safe delete + Java→Kotlin |
  | Android Studio | ✓ 14 araç | ✓ 6 araç | ✓ rename + reformat + safe delete + Java→Kotlin |
  | PyCharm | ✓ 14 araç | ✓ 6 araç | ✓ rename + reformat |
  | WebStorm | ✓ 14 araç | ✓ 6 araç | ✓ rename + reformat |
  | GoLand | ✓ 14 araç | ✓ 4 araç | ✓ rename + reformat |
  | RustRover | ✓ 14 araç | ✓ 5 araç | ✓ rename + reformat |
  | PhpStorm | ✓ 14 araç | ✓ 6 araç | ✓ rename + reformat |
  
  **Çalışabilir (Test Edilmemiş):**
  
  | IDE | Evrensel | Gezinti | Refaktoring |
  |-----|---------|---------|------------|
  | RubyMine | ✓ 14 araç | ✓ 2 Markdown aracı | ✓ rename + reformat |
  | CLion | ✓ 14 araç | ✓ 2 Markdown aracı | ✓ rename + reformat |
  | DataGrip | ✓ 14 araç | ✓ 2 Markdown aracı | ✓ rename + reformat |
  
  > **Not**: Gezinti araçları dil eklentileri mevcut olduğunda etkinleşir. Markdown, yerleşik Markdown eklentisi etkinleştirildiğinde başlık araması ve dosya yapısı desteği ekler. Go ve Rust, dil semantiğinden dolayı `ide_find_super_methods` göstermez; Go `ide_find_implementations` göstermez. Rename ve reformat araçları tüm dillerde çalışır. `ide_convert_java_to_kotlin` yalnızca IntelliJ IDEA ve Android Studio'da mevcuttur, hem Java hem de Kotlin eklentilerini gerektirir ve varsayılan olarak devre dışıdır.
  
  Parametreler ve örnekler içeren ayrıntılı araç belgeleri için [USAGE.md](https://github.com/hechtcarmel/jetbrains-index-mcp-plugin/blob/HEAD/USAGE.md) dosyasına bakınız.
  
  ## Çok Proje Desteği
  
  Tek bir IDE penceresinde birden fazla proje açık olduğunda, `project_path` parametresiyle hangi projenin kullanılacağını belirtmelisiniz:
  
  ```json
  {
    "name": "ide_find_references",
    "arguments": {
      "project_path": "/Users/dev/myproject",
      "file": "src/Main.kt",
      "line": 10,
      "column": 5
    }
  }
  ```
  
  `project_path` atlanırsa:
  - **Tek proje açık**: Bu proje otomatik olarak kullanılır
  - **Birden fazla proje açık**: Kullanılabilir projeler listesiyle bir hata döndürülür
  
  ### Workspace Projeleri
  
  Eklenti, tek bir IDE penceresinin, ayrı içerik köklerine sahip modüller olarak birden fazla alt proje içeren **workspace projelerine** destek verir. `project_path` parametresi şunları kabul eder:
  
  - **Workspace kök** yolu
  - **Alt proje yolu** (modül içerik kökü)
  - Herhangi bir açık projenin **alt dizini**
  
  Bir hata oluştuğunda, yanıt `available_projects` döndürür. Varsayılan olarak bu, yapay zeka aracılarının geçerli modül içerik köklerini keşfetmesi için workspace alt projelerini içerir. Daha küçük hata yüklemeleri istiyorsanız, eklenti ayarlarında **Hata Yanıtlarında Proje Listesi** seçeneğini **Kompakt** olarak değiştirerek yalnızca üst düzey proje köklerini döndürün.
  
  ## Araç Penceresi
  
  Eklenti, şunları gösteren bir "Index MCP Sunucusu" araç penceresi (alt panel) ekler:
  
  - **Sunucu Durumu**: Sunucu URL'si ve portu ile çalıştırma göstergesi
  - **Proje Adı**: Şu anda etkin olan proje
  - **Komut Geçmişi**: Tüm MCP araç çağrılarının günlüğü:
    - Zaman damgası
    - Araç adı
    - Durum (Başarılı/Hata/Beklemede)
    - Parametreler ve sonuçlar (genişletilebilir)
    - Yürütme süresi
  
  ### Araç Penceresi İşlemleri
  
  | İşlem | Açıklama |
  |------|---------|
  | Yenile | Sunucu durumunu ve komut geçmişini yenile |
  | URL'yi Kopyala | MCP sunucu URL'sini panoya kopyala |
  | Geçmişi Temizle | Komut geçmişini temizle |
  | Geçmişi Dışa Aktar | Geçmişi JSON veya CSV dosyasına dışa aktar |
  | **Kodlama Aracılarına Yükle** | MCP sunucusunu yapay zeka asistanlarına yükle (sağ taraftaki prominent düğme) |
  
  ## Hata Kodları
  
  ### JSON-RPC Standart Hataları
  
  | Kod | Adı | Açıklama |
  |-----|-----|---------|
  | -32700 | Parse Error | JSON-RPC isteği ayrıştırılamadı |
  | -32600 | Invalid Request | Geçersiz JSON-RPC istek biçimi |
  | -32601 | Method Not Found | Bilinmeyen metot adı |
  | -32602 | Invalid Params | Geçersiz veya eksik parametreler |
  | -32603 | Internal Error | Beklenmeyen iç hata |
  
  ### Özel MCP Hataları
  
  | Kod | Adı | Açıklama |
  |-----|-----|---------|
  | -32001 | Index Not Ready | IDE dumb mode'dadır (indexleme devam ediyor) |
  | -32002 | File Not Found | Belirtilen dosya mevcut değil |
  | -32003 | Symbol Not Found | Belirtilen konumda sembol bulunamadı |
  | -32004 | Refactoring Conflict | Refaktoring tamamlanamıyor (örn. ad çakışması) |
  
  ## Ayarlar
  
  Eklentiyi <kbd>Ayarlar</kbd> > <kbd>Araçlar</kbd> > <kbd>Index MCP Sunuc
---

# IDE Index MCP Server

![Build](https://github.com/hechtcarmel/jetbrains-index-mcp-plugin/workflows/Build/badge.svg)
[![Version](https://img.shields.io/jetbrains/plugin/v/29174.svg)](https://plugins.jetbrains.com/plugin/29174-ide-index-mcp-server)
[![Downloads](https://img.shields.io/jetbrains/plugin/d/29174.svg)](https://plugins.jetbrains.com/plugin/29174-ide-index-mcp-server)

A JetBrains IDE plugin that exposes an **MCP (Model Context Protocol) server**, enabling AI coding assistants like Claude, Codex, Cursor, and Windsurf to leverage the IDE's powerful indexing and refactoring capabilities.

**Fully tested**: IntelliJ IDEA, PyCharm, WebStorm, GoLand, RustRover, Android Studio, PhpStorm
**May work** (untested): RubyMine, CLion, DataGrip
**Not supported**: Rider (its ReSharper backend does not expose the IntelliJ PSI APIs this plugin relies on; see [#167](https://github.com/hechtcarmel/jetbrains-index-mcp-plugin/issues/167))

[!["Buy Me A Coffee"](https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png)](https://www.buymeacoffee.com/hechtcarmel)

<!-- Plugin description -->
**IDE Index MCP Server** provides AI coding assistants with access to the IDE's powerful code intelligence features through the Model Context Protocol (MCP).

### Features

**Multi-Language Support**
Advanced tools work across multiple languages based on available plugins:
- **Java & Kotlin** - IntelliJ IDEA, Android Studio
- **Python** - PyCharm (all editions), IntelliJ with Python plugin, including symbol-based definition/reference lookup
- **JavaScript & TypeScript** - WebStorm, IntelliJ Ultimate, PhpStorm
- **Go** - GoLand, IntelliJ IDEA Ultimate with Go plugin
- **PHP** - PhpStorm, IntelliJ Ultimate with PHP plugin
- **Rust** - RustRover, IntelliJ IDEA Ultimate with Rust plugin, CLion
- **Scala** - IntelliJ IDEA with the Scala plugin (Scala 2 sources)
- **Markdown** - heading outlines in file structure for IDEs with the bundled Markdown plugin

**Universal Tools (All Supported JetBrains IDEs)**
- **Find References** - Locate all usages of any symbol across the project
- **Go to Definition** - Navigate to symbol declarations
- **Code Diagnostics** - Access errors, warnings, and quick fixes
- **Index Status** - Check if code intelligence is ready
- **Sync Files** - Force sync VFS/PSI cache after external file changes
- **Reload Project** - Refresh linked Maven/Gradle build models after dependency or build-file changes (disabled by default)
- **Import Modules** - Import external Maven project directories as modules for cross-project code intelligence and refactoring (disabled by default)
- **Open Workspace** - Scan a root directory for Maven projects, or provide an explicit list of directories (Maven and non-Maven), and open them all in one IntelliJ window with full cross-project code intelligence (disabled by default)
- **Build Project** - Trigger IDE build with structured error/warning output (disabled by default)
- **Find Class** - Fast class/interface search by name with camelCase matching
- **Find File** - Fast file search by name using IDE's file index
- **Symbol Search** - Find code symbols by name with IntelliJ Go to Symbol matching (disabled by default)
- **Search Text** - Text search using IntelliJ Find in Files (substring and regex matching)
- **Read File** - Read file content by path or qualified name, including library sources (disabled by default)
- **Open File** - Open a file in the editor with optional navigation (disabled by default)
- **Get Active File** - Get currently active editor file(s) with cursor position (disabled by default)

**Extended Tools (Language-Aware)**
These tools activate based on installed language plugins:
- **Type Hierarchy** - Explore class inheritance chains
- **Call Hierarchy** - Trace method/function call relationships
- **Find Implementations** - Discover interface/abstract implementations
- **Find Super Methods** - Navigate method override hierarchies
- **File Structure** - View hierarchical file structure like IDE's Structure view, including PHP Structure View trees and Markdown heading outlines; shows start and end line for each element (disabled by default)

**Refactoring Tools**
- **Rename Refactoring** - Safe renaming with automatic related element renaming (getters/setters, overriding methods) - works across ALL languages, fully headless
- **Move File** - Move files with IDE-aware reference and package updates when supported
- **Reformat Code** - Reformat using project code style with import optimization (disabled by default)
- **Optimize Imports** - Remove unused imports and organize imports without reformatting (disabled by default)
- **Edit Member** - Replace an entire member declaration (signature + body) with new content (Java/Kotlin, disabled by default)
- **Insert Member** - Insert a new member at a structural position (Java/Kotlin, disabled by default)
- **Replace Member** - Replace method body or field initializer only, preserving the signature (Java/Kotlin, disabled by default)
- **Safe Delete** - Remove code with usage checking (Java/Kotlin only)
- **Java to Kotlin Conversion** - Convert Java to Kotlin using Intellij's built-in converter (Java only)

**Project Lifecycle Management**

When working across many projects simultaneously, idle ones consume memory unnecessarily and leave editors open for no reason. Lifecycle management sleeps and wakes projects based on window focus and MCP activity. It is opt-in — disabled by default; turn on "Enable lifecycle management" in Settings → Tools → Index MCP Server, after which no further configuration is required.

- **Automatic sleep/wake** - Projects move from active → background (Power Save on) → dormant (editor tabs closed, PSI cache freed) → closed (fully unloaded), and auto-reopen transparently on the next MCP call. Every MCP tool call restarts a project's idle countdown, and the tabs a dormant transition closed reopen when you return to the project window
- **`ide_project_status`** - Combined snapshot of every open and managed project
- **`ide_set_project_mode`** / **`ide_get_project_modes`** - Explicit mode control
- **`ide_release_project`** - Unenroll a project from lifecycle management
- **`ide_lifecycle_log`** - Timestamped event log with trigger reasons, for diagnosing unexpected behaviour. The ring buffer is always active; file output enables via Help → Diagnostic Tools → Debug Log Settings

### Why Use This Plugin?

Unlike simple text-based code analysis, this plugin gives AI assistants access to:
- **True semantic understanding** through the IDE's AST and index
- **Cross-project reference resolution** that works across files and modules
- **Multi-language support** - automatically detects and uses language-specific handlers
- **Headless and remote development support** - starts in regular IDE windows, JetBrains remote development sessions, and headless automation runs
- **Safe refactoring operations** with automatic reference updates and undo support

Perfect for AI-assisted development workflows where accuracy and safety matter.

### Security

The server binds to `127.0.0.1` with no authentication — any local process can call its
tools with your IDE's file access. On a single-user dev machine that's the same trust
boundary your shell already has; on a shared machine, it's worth weighing before you
enable the write tools.
<!-- Plugin description end -->

## Table of Contents

- [Installation](#installation)
- [Quick Start](#quick-start)
- [Community Integrations](#community-integrations)
- [Client Configuration](#client-configuration)
- [Exposed Tools](#exposed-tools)
- [Multi-Project Support](#multi-project-support)
- [Lifecycle Management](#lifecycle-management)
- [Tool Window](#tool-window)
- [Error Codes](#error-codes)
- [Settings](#settings)
- [Requirements](#requirements)
- [Architecture](#architecture)
- [Contributing](#contributing)
- [License](#license)

## Installation

### Using the IDE built-in plugin system

<kbd>Settings/Preferences</kbd> > <kbd>Plugins</kbd> > <kbd>Marketplace</kbd> > <kbd>Search for "IDE Index MCP Server"</kbd> > <kbd>Install</kbd>

### Using JetBrains Marketplace

Go to [JetBrains Marketplace](https://plugins.jetbrains.com/plugin/29174-ide-index-mcp-server) and install it by clicking the <kbd>Install to ...</kbd> button.

### Manual Installation

Download the [latest release](https://plugins.jetbrains.com/plugin/29174-ide-index-mcp-server/versions) and install it manually:
<kbd>Settings/Preferences</kbd> > <kbd>Plugins</kbd> > <kbd>⚙️</kbd> > <kbd>Install plugin from disk...</kbd>

## Quick Start

1. **Install the plugin** and restart your JetBrains IDE
2. **Open a project** - the MCP server starts automatically with IDE-specific defaults:
   - IntelliJ IDEA: `intellij-index` on port **29170**
   - PyCharm: `pycharm-index` on port **29172**
   - WebStorm: `webstorm-index` on port **29173**
   - Other IDEs: See [IDE-Specific Defaults](#ide-specific-defaults)
3. **Configure your AI assistant** using the "Install on Coding Agents" button (easiest) or manually
4. **Use the tool window** (bottom panel: "Index MCP Server") to copy configuration or monitor commands
5. **Change port** (optional): Click "Change port, disable tools" in the toolbar or go to <kbd>Settings</kbd> > <kbd>Tools</kbd> > <kbd>Index MCP Server</kbd>

### Using the "Install on Coding Agents" Button

The easiest way to configure your AI assistant:
1. Open the "Index MCP Server" tool window (bottom panel)
2. Click the prominent **"Install on Coding Agents"** button on the right side of the toolbar
3. A popup appears with two sections:
   - **Install Now** - For Claude Code CLI and Codex CLI: Runs the installation command automatically
   - **Copy Configuration** - For other clients: Copies the JSON config to your clipboard
4. For "Copy Configuration" clients, paste the config into the appropriate config file

## Community Integrations

- [opencode-jetbrains-index](https://github.com/ineersa/opencode-jetbrains-index) - a third-party integration for OpenCode that uses this plugin

> **Disclaimer**: This repository is not maintained by me. Please use its own issue tracker for integration-specific issues and support.

## Client Configuration

### Claude Code (CLI)

Use the "Install on Coding Agents" button in the tool window, or run this command (adjust name and port for your IDE):

```bash
# IntelliJ IDEA
claude mcp add --transport http --scope user intellij-index http://127.0.0.1:29170/index-mcp/streamable-http

# PyCharm
claude mcp add --transport http --scope user pycharm-index http://127.0.0.1:29172/index-mcp/streamable-http

# WebStorm
claude mcp add --transport http --scope user webstorm-index http://127.0.0.1:29173/index-mcp/streamable-http
```

Options:
- `--scope user` - Adds globally for all projects
- `--scope project` - Adds to current project only

To remove: `claude mcp remove <server-name>` (e.g., `claude mcp remove intellij-index`)

### Codex CLI

Use the "Install on Coding Agents" button in the tool window, or run this command (adjust name and port for your IDE):

```bash
# IntelliJ IDEA
codex mcp add intellij-index --url http://127.0.0.1:29170/index-mcp/streamable-http

# PyCharm
codex mcp add pycharm-index --url http://127.0.0.1:29172/index-mcp/streamable-http

# WebStorm
codex mcp add webstorm-index --url http://127.0.0.1:29173/index-mcp/streamable-http
```

To remove: `codex mcp remove <server-name>` (e.g., `codex mcp remove intellij-index`)

### Cursor

Add to `.cursor/mcp.json` in your project root or `~/.cursor/mcp.json` globally (adjust name and port for your IDE):

```json
{
  "mcpServers": {
    "intellij-index": {
      "url": "http://127.0.0.1:29170/index-mcp/streamable-http"
    }
  }
}
```

### Rovo CLI

Select **Install on Coding Agents** → **Copy Configuration** → **Rovo CLI**.
Run [`rovo mcp`](https://community.atlassian.com/forums/discussion/3315222/introducing-rovo-cli-beta)
to open `~/.rovo/mcp.json`. If you already have servers, merge the copied entry
into `mcpServers` to keep them. The snippet includes the IDE's server name,
Streamable HTTP URL, and `"transport": "http"`.

### Windsurf

Add to `~/.codeium/windsurf/mcp_config.json` (adjust name and port for your IDE):

```json
{
  "mcpServers": {
    "intellij-index": {
      "serverUrl": "http://127.0.0.1:29170/index-mcp/streamable-http"
    }
  }
}
```

### VS Code (Generic MCP)

```json
{
  "mcp.servers": {
    "intellij-index": {
      "url": "http://127.0.0.1:29170/index-mcp/streamable-http"
    }
  }
}
```

> **Note**: Replace the server name and port with your IDE's defaults. See [IDE-Specific Defaults](#ide-specific-defaults) below.

### IDE-Specific Defaults

Each JetBrains IDE has a unique default port and server name to allow running multiple IDEs simultaneously without conflicts:

| IDE | Server Name | Default Port |
|-----|-------------|--------------|
| IntelliJ IDEA | `intellij-index` | 29170 |
| Android Studio | `android-studio-index` | 29171 |
| PyCharm | `pycharm-index` | 29172 |
| WebStorm | `webstorm-index` | 29173 |
| GoLand | `goland-index` | 29174 |
| PhpStorm | `phpstorm-index` | 29175 |
| RubyMine | `rubymine-index` | 29176 |
| CLion | `clion-index` | 29177 |
| RustRover | `rustrover-index` | 29178 |
| DataGrip | `datagrip-index` | 29179 |
| Aqua | `aqua-index` | 29180 |
| DataSpell | `dataspell-index` | 29181 |

> **Tip**: Use the "Install on Coding Agents" button in the tool window - it automatically uses the correct server name and port for your IDE.

## Exposed Tools

The plugin provides **52 MCP tools** organized by availability. Tools marked *(disabled by default)* can be enabled in <kbd>Settings</kbd> > <kbd>Tools</kbd> > <kbd>Index MCP Server</kbd> > <kbd>Exposed Tools</kbd>.

### Universal Tools

These tools work in all supported JetBrains IDEs.

| Tool | Description |
|------|-------------|
| `ide_find_references` | Find all references to a symbol across the entire project, optionally restricted to path globs via `paths` |
| `ide_find_definition` | Find the definition/declaration location of a symbol; accepts top-level `symbolId`, position, or qualified-name selectors plus an equivalent nested `target`, and returns a reusable `symbolId` |
| `ide_symbol_info` | Resolved signature and documentation for a symbol — accepts the same flat or nested targets as `ide_find_definition`; parameter and return types expanded to fully qualified names (Java), structured `parameters`, modifiers, containing declaration, and the doc comment as plain text, without reading the file *(disabled by default)* |
| `ide_find_class` | Search for classes/interfaces by name with camelCase/substring/wildcard matching |
| `ide_find_file` | Search for files by name using IDE's file index |
| `ide_find_symbol` | Search for symbols (classes, methods, fields, functions) by name with IntelliJ Go to Symbol matching *(disabled by default)* |
| `ide_search_text` | Text search using IntelliJ Find in Files with context filtering (substring and regex matching), optionally restricted to path globs via `paths` |
| `ide_diagnostics` | Analyze one `file` or up to 100 supplied `files` under one shared timeout budget, with per-file coverage states and configurable `maxProblems`; accepts relative or in-project absolute paths, plus optional build/test results; intentions are best-effort and single-file only |
| `ide_project_diagnostics` | Batch/project-scope diagnostics for many files including unopened ones, with fail-closed coverage metadata: a `complete` flag plus per-file `analyzed`/`timed_out`/`failed`/`skipped`/`not_analyzed` states, so an empty result can never be mistaken for a clean project. Long analyses return an `analysisId` to poll; `fileTimeoutSeconds` can extend large-file analysis up to 600 seconds within the run deadline *(disabled by default)* |
| `ide_index_status` | Check if the IDE is in dumb mode or smart mode |
| `ide_sync_files` | Force sync IDE's virtual file system and PSI cache for relative or in-project absolute paths, including deleted targets via their nearest existing parent |
| `ide_reload_project` | Force-reload Maven or Gradle build model after modifying `pom.xml`/`build.gradle` *(disabled by default)* |
| `ide_link_build_system` | Link an unlinked Maven/Gradle project for dependency resolution *(disabled by default)* |
| `ide_import_modules` | Import external Maven project directories as modules into the current IntelliJ window *(disabled by default, requires Maven plugin)* |
| `ide_rename_module` | Rename a Maven module atomically: directory, artifactId, parent pom module entry, and dependency references across all project pom.xml files *(disabled by default)* |
| `ide_open_workspace` | Scan a root directory for Maven projects, or provide an explicit module list, and open them all in one IntelliJ window with full cross-project code intelligence. Call once with every repository; a single repository belongs in `ide_open_project` *(disabled by default, requires Maven plugin)* |
| `ide_build_project` | Build project using IDE's build system (JPS, Gradle, Maven, CMake (CLion)) with structured errors. Long builds return a `buildId` to poll, so the MCP client's request timeout is never hit *(disabled by default)* |
| `ide_run_tests` | Run tests via the IDE's run configuration infrastructure; structured pass/fail results with per-test console output, read from the IDE's test runner (works with any framework — JUnit, TestNG, pytest, Jest, Go test, PHPUnit). Class/method **FQN targeting is Java/Kotlin-only**; other languages pass an existing run-config name. Long runs return a `runId` to poll, so the MCP client's request timeout is never hit; each poll reports the failures so far *(disabled by default)* |
| `ide_read_file` | Read file content by path or qualified name, including library/jar sources *(disabled by default)* |
| `ide_get_active_file` | Get the currently active file(s) in the editor with cursor position *(disabled by default)* |
| `ide_open_file` | Open a file in the editor with optional line/column navigation *(disabled by default)* |
| `ide_set_power_save_mode` | Enable or disable IDE Power Save Mode — suspends background inspections while keeping the index and all code intelligence operational *(disabled by default)* |
| `ide_close_project` | Close an open project window and free its memory — refuses to close the last open project *(disabled by default)* |
| `ide_create_module` | Add a directory as an IntelliJ module with a content root, enabling code intelligence for non-Maven projects (TypeScript, plain directories, etc.) *(disabled by default)* |
| `ide_open_project` | Open a project by absolute path and wait until indexing completes (configurable timeout); returns immediately if already open. Auto-registers a content root for non-Maven/Gradle projects *(disabled by default)* |
| `ide_install_plugin` | Install a plugin zip into the IDE, replacing any existing version — auto-detects `build/distributions/*.zip` when no path is given *(disabled by default)* |
| `ide_restart` | Restart the IDE — the MCP server is down only while the IDE relaunches; poll `ide_index_status` until it answers, then continue. Call after `ide_install_plugin` *(disabled by default)* |
| `ide_refactor_rename` | Preview with `dryRun`, or rename a symbol by `symbolId`/position (or a file) and update all references across the project (all languages; use `targetType` for explicit file mode) |
| `ide_move_file` | Move a file to a new directory, applying language-aware reference/package updates when the IDE provides a semantic move backend |
| `ide_reformat_code` | Reformat code using project code style with import optimization *(disabled by default)* |
| `ide_optimize_imports` | Optimize imports without reformatting code *(disabled by default)* |
| `ide_structural_search_replace` | Pattern-based code search and transformation using IntelliJ's Structural Search and Replace engine, optionally restricted to path globs via `paths` (Java, Kotlin) *(disabled by default)* |
| `ide_create_file` | Create a new source file with content, immediately indexed by IntelliJ — use instead of Write for `.java`, `.kt`, `.ts`, `.tsx`, `.py` files *(disabled by default)* |
| `ide_replace_text_in_file` | Find and replace text in a file using IntelliJ's Document API — changes immediately visible to index and PSI without `ide_sync_files` *(disabled by default)* |
| `ide_change_signature` | Preview or change a Java/Kotlin JVM method signature by exact/nested target, updating callers automatically *(disabled by default)* |
| `ide_edit_member` | Replace an entire member declaration (signature + body) with new content (Java, Kotlin) *(disabled by default)* |
| `ide_insert_member` | Insert a new member at a structural position in a class or file (Java, Kotlin) *(disabled by default)* |
| `ide_replace_member` | Replace a method body or field initializer only, preserving the signature (Java, Kotlin) *(disabled by default)* |

### Extended Tools (Language-Aware)

These tools activate based on available language plugins:

| Tool | Description | Languages |
|------|-------------|-----------|
| `ide_type_hierarchy` | Get a bounded, cursor-paginated type hierarchy in deterministic breadth-first order, accepting and returning `symbolId` | Java, Kotlin, Python, JS/TS, Go, PHP, Rust, Scala |
| `ide_call_hierarchy` | Analyze callers or callees in bounded, cursor-paginated breadth-first order, accepting and returning `symbolId` | Java, Kotlin, Python, JS/TS, Go, PHP, Rust, Scala |
| `ide_find_implementations` | Find all implementations of an interface or abstract method | Java, Kotlin, Python, JS/TS, PHP, Rust, Scala |
| `ide_find_super_methods` | Find the full inheritance hierarchy of methods that a method overrides/implements | Java, Kotlin, Python, JS/TS, PHP, Scala |
| `ide_file_structure` | Get legacy file structure text; opt into structured nodes and exact handles with `includeNodes`/`includeSymbolIds` *(disabled by default)* | Java, Kotlin, Python, JS/TS, PHP, Markdown, Scala |

PHP file structure support requires the PHP plugin and is available in PhpStorm or IntelliJ IDEA Ultimate with the PHP plugin enabled.

### Bounded hierarchy pages with legacy tree compatibility

Without `maxNodes` or `cursor`, call/type hierarchies keep nested trees and legacy limits.
Explicit pagination returns bounded breadth-first pages with traversal-local `nodeId`,
`parentId`, and `depth`. Continuations are scoped to the project, tool, and server session.
A continuation budget limit preserves the computed page and reports `truncationReason`;
narrow the query when `hasMore=true` has no cursor. Cancellation and indexing transitions
propagate through reflective handlers instead of completing an empty hierarchy.

### Java-Specific Tools

| Tool | Description |
|------|-------------|
| `ide_list_tests` | List all test methods/classes discovered by the IDE's test framework extension points (JUnit, TestNG, etc.) *(disabled by default, requires Java plugin)* |
| `ide_convert_java_to_kotlin` | Convert Java files to Kotlin using IntelliJ's built-in converter *(disabled by default, requires Java + Kotlin plugins)* |
| `ide_refactor_safe_delete` | Preview or safely delete an exact/nested symbol target or file after checking usages (Java/Kotlin only) |

> **Note**: Applied refactorings modify source files and support undo via
> <kbd>Ctrl/Cmd+Z</kbd>. `dryRun: true` previews do not modify files or create an undo command.

### Symbol handles across navigation and member editing

Class, symbol, reference, implementation, and super-method searches return opaque `symbolId`
handles for exact declarations. Reference and implementation searches plus `ide_edit_member` and
`ide_replace_member` accept the same nested `target` variants as definition and symbol-info tools.
Cached search pages remain marked `stale: true` after PSI edits and materialize handles only for
the returned page from exact smart pointers. Deleted declarations and handles from another project
or server session are rejected; successful member edits return current declaration metadata.

`ide_file_structure` keeps the legacy `structure` response by default and avoids returning a
structured-node payload or allocating handles. Use `includeNodes=true`
for structured declarations, and `includeSymbolIds=true` when exact handles are needed (it implies
`includeNodes`). Handle allocation is opt-in and capped at 100 per response; lower it with
`maxSymbolIds` (1–100). Large responses report `symbolIdsTruncated` and `symbolIdsOmitted`.

### Project Lifecycle Management Tools

`ide_project_status` is enabled by default. All other lifecycle tools are disabled by default — enable them in Settings → Tools → Index MCP Server.

| Tool | Description | Default |
|------|-------------|---------|
| `ide_project_status` | Combined snapshot: every open project and every managed project with open/managed/mode per row | Enabled |
| `ide_set_project_mode` | Set a project's lifecycle mode: `active`, `background`, `dormant`, or `closed` | Disabled |
| `ide_get_project_modes` | List all managed projects and their current modes, including closed ones | Disabled |
| `ide_set_all_project_modes` | Set all managed projects to the same mode at once (active/background/dormant) | Disabled |
| `ide_enroll_all_projects` | Enroll every currently open project in lifecycle management | Disabled |
| `ide_release_project` | Unenroll a project from lifecycle management | Disabled |
| `ide_release_all_projects` | Release every managed project (including closed ones) from lifecycle management | Disabled |
| `ide_lifecycle_log` | Query recent lifecycle events from a ring buffer; each event has a `trigger` field explaining the cause | Disabled |
| `ide_set_lifecycle_log_file` | Enable or disable writing lifecycle events to `mcp-lifecycle.log` | Disabled |

**Lifecycle modes** — transitions are automatic, driven by window focus and MCP activity:

| Mode | Power Save | Editors | PSI Cache | Auto-transition |
|------|-----------|---------|-----------|-----------------|
| `active` | off | open | loaded | focus lost for N min → background |
| `background` | on | open | loaded | N min idle → dormant |
| `dormant` | on | native Git Log stays open; other tabs reopen on focus or release | freed | N min idle → closed |
| `closed` | — | — | freed | next MCP call → background (auto-reopens) |

"Idle" means no MCP tool call: every call on a managed project restarts its background → dormant countdown, and the countdown only runs while the project window is unfocused (an `active` project has no countdown). Native Git Log editor tabs stay open to preserve the current log view. A `dormant` transition closes the other editor tabs but remembers them — across IDE restarts too — and reopens them the moment the window regains focus (or the project is released); an MCP wake leaves them closed, since the agent does not need them.

Timing thresholds are configurable in Settings. Lifecycle management is opt-in (disabled by default); once "Enable lifecycle management" is turned on in Settings → Tools → Index MCP Server, projects enroll automatically on first MCP use and auto-reopen when an MCP tool targets a closed project — existing tools require no changes.

**MCP availability guarantee:** the lifecycle manager never closes below the configurable minimum of open managed projects (default 4) — projects at the floor stay in `dormant` (memory mostly freed, MCP still reachable) instead of closing. If all projects are somehow closed (e.g., the user manually closes the last window), any MCP tool call without a `project_path` automatically reopens a managed-closed project to restore access.

### Tool Availability by IDE

**Fully Tested:**

| IDE | Universal | Navigation | Refactoring |
|-----|-----------|------------|-------------|
| IntelliJ IDEA | ✓ all universal tools | ✓ 6 tools | ✓ rename + move + reformat + optimize imports + safe delete + Java→Kotlin |
| Android Studio | ✓ all universal tools | ✓ 6 tools | ✓ rename + move + reformat + optimize imports + safe delete + Java→Kotlin |
| PyCharm | ✓ all universal tools | ✓ 6 tools | ✓ rename + move + reformat + optimize imports |
| WebStorm | ✓ all universal tools | ✓ 6 tools | ✓ rename + move + reformat + optimize imports |
| GoLand | ✓ all universal tools | ✓ 4 tools | ✓ rename + move + reformat + optimize imports |
| RustRover | ✓ all universal tools | ✓ 5 tools | ✓ rename + move + reformat + optimize imports |
| PhpStorm | ✓ all universal tools | ✓ 6 tools | ✓ rename + move + reformat + optimize imports |

**May Work (Untested):**

| IDE | Universal | Navigation | Refactoring |
|-----|-----------|------------|-------------|
| RubyMine | ✓ all universal tools | ✓ 2 Markdown tools | ✓ rename + move + reformat + optimize imports |
| CLion | ✓ all universal tools | ✓ 2 Markdown tools | ✓ rename + move + reformat + optimize imports |
| DataGrip | ✓ all universal tools | ✓ 2 Markdown tools | ✓ rename + move + reformat + optimize imports |

> **Note**: Navigation tools activate when language plugins are present. Markdown adds heading search and file-structure support when the bundled Markdown plugin is enabled. With the Scala plugin enabled, Scala 2 sources get type hierarchy, call hierarchy, implementations, super methods, and file structure; Java and Kotlin declarations those results reach are reported with their own language. Go and Rust do not expose `ide_find_super_methods` due to language semantics, and Go does not expose `ide_find_implementations`. Rename, move, reformat, and optimize-imports tools work across all languages. `ide_convert_java_to_kotlin` is available only in IntelliJ IDEA and Android Studio, requires both Java and Kotlin plugins, and is disabled by default.

For detailed tool documentation with parameters and examples, see [USAGE.md](https://github.com/hechtcarmel/jetbrains-index-mcp-plugin/blob/HEAD/USAGE.md).

For Claude Code users: [hooks](https://github.com/hechtcarmel/jetbrains-index-mcp-plugin/blob/HEAD/docs/claude-code-hooks.md) that enforce IDE tool usage over bash/grep/sed fallbacks.

For agent-heavy workflows: [recommended IDE settings](https://github.com/hechtcarmel/jetbrains-index-mcp-plugin/blob/HEAD/docs/recommended-ide-settings.md) that prevent modal dialogs from blocking headless MCP sessions.

## Multi-Project Support

When multiple projects are open in a single IDE window, you must specify which project to use with the `project_path` parameter:

```json
{
  "name": "ide_find_references",
  "arguments": {
    "project_path": "/Users/dev/myproject",
    "file": "src/Main.kt",
    "line": 10,
    "column": 5
  }
}
```

If `project_path` is omitted:
- **Single project open**: That project is used automatically
- **Multiple projects open**: An error is returned with the list of available projects

### Workspace Projects

The plugin supports **workspace projects** where a single IDE window contains multiple sub-projects as modules with separate content roots. The `project_path` parameter accepts:

- The **workspace root** path
- A **sub-project path** (module content root)
- A **subdirectory** of any open project

When an error occurs, the response returns `available_projects`. By default this includes workspace sub-projects so AI agents can discover valid module content roots. If you want smaller error payloads, switch **Project list in error responses** to **Compact** in plugin settings to return only top-level project roots.

## Lifecycle Management

When you use the plugin across multiple projects simultaneously — common when an AI agent is working across a monorepo — open projects compete for memory even when they're not being actively used. Lifecycle management handles this, but it is opt-in: enable "Enable lifecycle management" in Settings → Tools → Index MCP Server (disabled by default).

Once enabled, projects enroll on their first MCP tool call and are notified via balloon. From that point, transitions happen based on focus and MCP activity:

1. **Focus lost** → after 2 minutes, Power Save Mode on (`background`)
2. **No MCP calls** → after 2 more minutes, editor tabs close and PSI cache is freed (`dormant`). Every MCP call restarts this countdown. The closed tabs come back when the window regains focus
3. **Still idle** → after 10 minutes, project window closes entirely (`closed`)
4. **Next MCP call** → project reopens automatically, indexes, and responds normally

No changes are needed in existing MCP tools — `ProjectResolver` handles the reopen transparently. The auto-reopen typically takes 5–15 seconds on first open; subsequent opens are faster.

The lifecycle manager never closes below the configurable minimum of open managed projects (default 4): projects at the floor stay dormant (memory mostly freed, MCP still reachable) instead of closing. If all projects are closed by other means, any tool call automatically reopens one managed project to restore MCP access.

Use `ide_project_status` to see the current state of all projects at a glance, and `ide_lifecycle_log` to see what happened and why — useful when a project closed unexpectedly. Each log event has a `trigger` field: `timer:inactivity`, `timer:close`, `focus_gained`, `mcp_call`, `auto_open`, `user`, etc., and a `detail` where it helps — e.g. how long a project had no MCP call when the inactivity timer fired, or how many editor tabs a dormant transition closed.

Timing thresholds are configurable in Settings → Tools → Index MCP Server → Project Lifecycle Management.

## Resilience Proxy (Opt-In)

The MCP Resilience Proxy is an opt-in child process that sits between MCP clients and the IDE server, absorbing transient outages (GC pauses, EDT freezes) so clients never see disconnects.

**How it works:**
- When enabled, the IDE server shifts to an internal port (`port + 100`) and the proxy takes the well-known port
- Read-only tools (find references, search, diagnostics) are retried automatically within a 40-second budget
- Write tools (rename, move, edit) fail immediately — they are never retried
- If the EDT stays frozen past the kill threshold (120s), the proxy kills the IDE and relaunches it
- A circuit breaker stops after 3 consecutive restarts to prevent restart loops
- The proxy exits automatically when the IDE closes (parent PID monitoring)

**Enable:** Settings → Tools → Index MCP Server → Enable MCP Resilience Proxy

**Ports:** With proxy enabled on default port 29170, the proxy listens on 29170 and the IDE server moves to 29270. MCP client configuration does not change.

**Limitations:**
- Streamable HTTP only — legacy SSE clients must connect to the internal port directly
- The proxy runs in "buffering-only" mode (no restart capability) when the IDE launch command cannot be captured

## Tool Window

The plugin adds an "Index MCP Server" tool window (bottom panel) that shows:

- **Server Status**: Running indicator with server URL and port
- **Project Name**: Currently active project
- **Command History**: Log of all MCP tool calls with:
  - Timestamp
  - Tool name
  - Status (Success/Error/Pending)
  - Parameters and results (expandable)
  - Execution duration

### Tool Window Actions

| Action | Description |
|--------|-------------|
| Refresh | Refresh server status and command history |
| Copy URL | Copy the MCP server URL to clipboard |
| Clear History | Clear the command history |
| Export History | Export history to JSON or CSV file |
| **Install on Coding Agents** | Install MCP server on AI assistants (prominent button on right) |

## Error Codes

### JSON-RPC Standard Errors

| Code | Name | Description |
|------|------|-------------|
| -32700 | Parse Error | Failed to parse JSON-RPC request |
| -32600 | Invalid Request | Invalid JSON-RPC request format |
| -32601 | Method Not Found | Unknown method name |
| -32602 | Invalid Params | Invalid or missing parameters |
| -32603 | Internal Error | Unexpected internal error |

### Tool Errors

Since v5.0.0, tool-level failures (index not ready, file not found, symbol not found, refactoring conflicts) are returned as MCP tool results with `isError: true` and a descriptive message — not as custom JSON-RPC error codes. JSON-RPC error codes are reserved for transport-level protocol violations handled by the MCP SDK.

## Settings

Configure the plugin at <kbd>Settings</kbd> > <kbd>Tools</kbd> > <kbd>Index MCP Server</kbd>:

| Setting | Default | Description |
|---------|---------|-------------|
| Server Port | IDE-specific | MCP server port (range: 1024-65535, auto-restart on change). See [IDE-Specific Defaults](#ide-specific-defaults) |
| Server Host | `127.0.0.1` | Listening host. Change to `0.0.0.0` for remote/WSL access |
| Max History Size | 100 | Maximum number of commands to keep in history |
| Project List in Error Responses | Expanded | Controls `available_projects` detail for invalid/missing `project_path` errors. `Expanded` includes workspace sub-projects; `Compact` returns only top-level project roots |
| Sync External Changes | false | Sync external file changes before operations (**WARNING: significant performance impact**) |
| Response Format | JSON | Tool response serialization: JSON or TOON |
| Disabled Tools | Tool-specific | Per-tool enable/disable toggles on the Exposed Tools sub-page. Disabled tools stay hidden and cannot be called until enabled |
| **Lifecycle Management** | | |
| Enable lifecycle management | false | Master toggle for the automatic sleep/wake state machine — no automatic sleep/wake happens until this is enabled |
| Active → Background (minutes) | 2 | Focus-loss grace period before switching to Power Save Mode |
| Background → Dormant (minutes) | 2 | MCP-idle time before closing editors and freeing PSI caches |
| Dormant → Closed (minutes) | 10 | Idle time before fully closing the project window |
| Minimum open projects | 4 | Floor of managed projects kept open (1-20); projects at the floor stay dormant instead of closing |
| Event log buffer size | 500 | How many events `ide_lifecycle_log` retains in memory (100–10,000) |

## Requirements

- **JetBrains IDE** 2025.3 or later (any IDE based on IntelliJ Platform)
- **JVM** 21 or later
- **MCP Protocol** 2025-03-26 (primary Streamable HTTP), with 2024-11-05 legacy SSE compatibility

### Supported IDEs

**Fully Tested:**
- IntelliJ IDEA (Community/Ultimate)
- Android Studio
- PyCharm (Community/Professional)
- WebStorm
- GoLand
- RustRover
- PhpStorm

**May Work (Untested):**
- RubyMine
- CLion
- DataGrip

**Not Supported:**
- Rider — the plugin is declared incompatible with Rider (`com.intellij.modules.rider`) because its ReSharper backend does not provide the IntelliJ PSI APIs the tools depend on. Rider support is tracked in [#167](https://github.com/hechtcarmel/jetbrains-index-mcp-plugin/issues/167).

> The plugin uses standard IntelliJ Platform APIs and should work on any IntelliJ-based IDE other than Rider, but has only been tested on the IDEs listed above.

## Architecture

The plugin runs a **custom embedded Ktor CIO HTTP server** with **dual MCP transports**:

### Streamable HTTP Transport (Primary, MCP 2025-03-26)

```
AI Assistant ──────► POST /index-mcp/streamable-http (initialize or request)
                     ◄── JSON-RPC response or HTTP 202 Accepted
             ──────► POST /index-mcp/streamable-http (follow-up requests/notifications)
                     ◄── JSON-RPC response or HTTP 202 Accepted
```

The plugin uses stateless Streamable HTTP for the primary MCP transport. It does not
issue `Mcp-Session-Id` headers, does not require session resumption, and does not
implement or advertise authentication capabilities.

### Legacy SSE Transport (MCP Inspector, older clients)

```
AI Assistant ──────► GET /index-mcp/sse              (establish SSE stream)
                     ◄── event: endpoint             (receive POST URL with sessionId)
             ──────► POST /index-mcp?sessionId=x     (JSON-RPC requests)
                     ◄── HTTP 202 Accepted
                     ◄── event: message              (JSON-RPC response via SSE)
```

This dual approach:
- **Primary MCP transport** - Streamable HTTP per MCP `2025-03-26`
- **MCP Inspector compatible** - Legacy SSE transport per MCP `2024-11-05`
- **Configurable port** - IDE-specific default port, changeable in settings
- Works with any MCP-compatible client
- Single server instance across all open projects

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `./gradlew test`
5. Submit a pull request

### Development Setup

```bash
# Build the plugin
./gradlew build

# Run IDE with plugin installed
./gradlew runIde

# Run tests — everything, ~40s. Use -Ptier=unit for the fast headless tier only.
./gradlew test

# Run plugin verification
./gradlew verifyPlugin
```

See [CONTRIBUTING.md](https://github.com/hechtcarmel/jetbrains-index-mcp-plugin/blob/HEAD/CONTRIBUTING.md) for the test tiers and assertion rules.

## License

This project is licensed under the MIT License - see the [LICENSE](https://github.com/hechtcarmel/jetbrains-index-mcp-plugin/tree/HEAD/LICENSE) file for details.

---

Plugin based on the [IntelliJ Platform Plugin Template](https://github.com/JetBrains/intellij-platform-plugin-template).
