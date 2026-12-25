---
name: "tfmcp"
description: "A Terraform MCP server allowing AI assistants to manage and operate Terraform environments, enabling reading configurations, analyzing plans, applying configurations, and managing Terraform state."
description_tr: "Terraform MCP sunucusu, yapay zeka asistanlarına Terraform ortamlarını yönetmek için güç vererek konfigürasyonları okumak, planları analiz etmek, konfigürasyonları uygulamak ve Terraform state'ini yönetmek imkanı tanır."
category: "Cloud Platforms"
repo: "nwiizo/tfmcp"
stars: 371
url: "https://github.com/nwiizo/tfmcp"
body_length: 30072
license: "MIT"
language: "Rust"
homepage: "https://crates.io/crates/tfmcp"
body_tr: |-
  # tfmcp: Terraform Model Context Protocol Aracı
  
  [![Trust Score](https://archestra.ai/mcp-catalog/api/badge/quality/nwiizo/tfmcp)](https://archestra.ai/mcp-catalog/nwiizo__tfmcp)
  
  *⚠️  Bu proje üretim ortamına hazır güvenlik özelliklerini içermesine rağmen hala aktif geliştirme aşamasındadır. Güvenlik sistemi güçlü koruma sağlamasına rağmen, lütfen üretim ortamlarında tüm işlemleri dikkatli bir şekilde inceleyin. ⚠️*
  
  tfmcp, Terraform'u Model Context Protocol (MCP) aracılığıyla yönetmenize yardımcı olan bir komut satırı aracıdır. LLM'lerin Terraform ortamlarınızı yönetmesine ve işletmesine olanak tanır; buna şunlar dahildir:
  
  ## 🎮 Demo
  
  tfmcp'yi Claude Desktop ile çalışırken görün:
  
  ![tfmcp Demo with Claude Desktop](https://raw.githubusercontent.com/nwiizo/tfmcp/HEAD/.github/images/tfmcp-demo.gif)
  
  - Terraform konfigürasyon dosyalarını okuma
  - Terraform plan çıktılarını analiz etme
  - Terraform konfigürasyonlarını uygulama
  - Terraform state'ini yönetme
  - Terraform konfigürasyonları oluşturma ve değiştirme
  
  ## 🎉 En Son Yayın
  
  tfmcp'nin en yeni sürümü (v0.1.9) artık Crates.io'da kullanılabilir! Cargo kullanarak kolayca yükleyebilirsiniz:
  
  ```bash
  cargo install tfmcp
  ```
  
  ### 🆕 v0.1.9'daki Yenilikler
  - **📊 Plan Analizi**: Risk puanlaması ve öneriler ile yapılandırılmış plan analizi
  - **🔍 State Analizi**: Drift tespiti ile derin state incelemesi
  - **📁 Workspace Yönetimi**: Tam terraform workspace desteği (list, show, new, select, delete)
  - **📥 İçe Aktarma Yardımcısı**: Konfigürasyon oluşturma ile rehberli kaynak içe aktarma
  - **✨ Kod Biçimlendirme**: terraform fmt entegrasyonu
  - **🔗 Bağımlılık Grafiği**: DOT çıktısı ile terraform graph görselleştirmesi
  - **📤 Çıktı Yönetimi**: terraform output erişimi
  - **🏷️ Taint/Untaint**: Kaynak taint yönetimi (1.5+ için kullanımdan kaldırma uyarıları ile)
  - **🔄 State Yenileme**: Açık state yenileme işlemleri
  - **📦 Provider Bilgisi**: Lock dosyası ayrıştırması ile ayrıntılı sağlayıcı bilgileri
  - **🦀 Rust Edition 2024**: Rust Edition 2024'e geçiş yapıldı (Rust 1.85.0+ gereklidir)
  
  ## Özellikler
  
  - 🚀 **Terraform Entegrasyonu**
    Terraform CLI ile derin entegrasyon; işlemleri analiz etmek ve yürütmek için.
  
  - 📄 **MCP Server Özellikleri**
    Model Context Protocol sunucusu olarak çalışır ve AI asistanlarının Terraform'a erişmesine ve yönetmesine olanak tanır.
  
  - 🔬 **Modül Sağlık Analizi**
    Infrastructure as Code'a whitebox yaklaşımı; cohesion/coupling analizi, sağlık puanlaması ve yazılım mühendisliği ilkelerine dayanan yeniden düzenleme önerileri.
  
  - 📊 **Kaynak Bağımlılık Grafiği**
    Açık depends_on ve örtük referans bağımlılıkları dahil olmak üzere kaynak ilişkilerini görselleştirin.
  
  - 📦 **Module Registry Entegrasyonu**
    Terraform modüllerini kayıt defterinden arayın ve keşfedin; modül ayrıntılarını ve sürümlerini alın.
  
  - 🔐 **Kurumsal Güvenlik**
    Üretim ortamına hazır güvenlik kontrolleri; konfigüre edilebilir ilkeler, denetim günlüğü ve erişim kısıtlamaları.
  
  - 📊 **Gelişmiş Analiz**
    En iyi uygulama önerileri ve güvenlik kontrolleri ile ayrıntılı Terraform konfigürasyonu analizi.
  
  - 📋 **Kılavuz Uygunluğu** (v0.1.8)
    Future Architect Terraform yönergeleri entegrasyonu; uygunluk puanlaması, gizli tespiti ve değişken kalitesi kontrolleri.
  
  - ⚡️ **Yıldırım Hızı**
    Rust ekosistemi tarafından desteklenen yüksek hızlı işleme; optimize edilmiş ayrıştırma ve önbelleğe alma.
  
  - 🛠️ **Otomatik Kurulum**
    Gerektiğinde otomatik olarak örnek Terraform projeleri oluşturur; yeni kullanıcılar için bile sorunsuz işlemi sağlar.
  
  - 🐳 **Docker Desteği**
    Tüm bağımlılıkları önceden yüklenmiş containerize ortamda tfmcp'yi çalıştırın.
  
  ## Kurulum
  
  ### Kaynaktan
  ```bash
  # Depoyu klonlayın
  git clone https://github.com/nwiizo/tfmcp
  cd tfmcp
  
  # İnşa edin ve kurun
  cargo install --path .
  ```
  
  ### Crates.io'dan
  ```bash
  cargo install tfmcp
  ```
  
  ### Docker Kullanarak
  ```bash
  # Depoyu klonlayın
  git clone https://github.com/nwiizo/tfmcp
  cd tfmcp
  
  # Docker imajını oluşturun
  docker build -t tfmcp .
  
  # Konteyneri çalıştırın
  docker run -it tfmcp
  ```
  
  ## Gereksinimler
  
  - Rust (edition 2021)
  - PATH'de kurulu ve erişilebilir Terraform CLI
  - AI asistan entegrasyonu için Claude Desktop
  - Containerized dağıtım için Docker (isteğe bağlı)
  
  ## Kullanım
  
  ```bash
  $ tfmcp --help
  ✨ A CLI tool to manage Terraform configurations and operate Terraform through the Model Context Protocol (MCP).
  
  Usage: tfmcp [OPTIONS] [COMMAND]
  
  Commands:
    mcp       Launch tfmcp as an MCP server
    analyze   Analyze Terraform configurations
    help      Print this message or the help of the given subcommand(s)
  
  Options:
    -c, --config <PATH>    Path to the configuration file
    -d, --dir <PATH>       Terraform project directory
    -V, --version          Print version
    -h, --help             Print help
  ```
  
  ### Docker Kullanarak
  
  Docker kullanırken tfmcp komutlarını şu şekilde çalıştırabilirsiniz:
  
  ```bash
  # MCP sunucusu olarak çalıştırın (varsayılan)
  docker run -it tfmcp
  
  # Belirli komut ve seçenekler ile çalıştırın
  docker run -it tfmcp analyze --dir /app/example
  
  # Terraform proje dizininizi monte edin
  docker run -it -v /path/to/your/terraform:/app/terraform tfmcp --dir /app/terraform
  
  # Ortam değişkenlerini ayarlayın
  docker run -it -e TFMCP_LOG_LEVEL=debug tfmcp
  ```
  
  ### Claude Desktop ile Entegrasyon
  
  tfmcp'yi Claude Desktop ile kullanmak için:
  
  1. Henüz yapmadıysanız, tfmcp'yi kurun:
     ```bash
     cargo install tfmcp
     ```
  
     Alternatif olarak, Docker'ı kullanabilirsiniz:
     ```bash
     docker build -t tfmcp .
     ```
  
  2. Kurulu tfmcp yürütülebilir dosyasının yolunu bulun:
     ```bash
     which tfmcp
     ```
  
  3. `~/Library/Application\ Support/Claude/claude_desktop_config.json` dosyasına aşağıdaki konfigürasyonu ekleyin:
  
  ```json
  {
    "mcpServers": {
      "tfmcp": {
        "command": "/path/to/your/tfmcp",
        "args": ["mcp"],
        "env": {
          "HOME": "/Users/yourusername",
          "PATH": "/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",
          "TERRAFORM_DIR": "/path/to/your/terraform/project"
        }
      }
    }
  }
  ```
  
  Claude Desktop ile Docker kullanıyorsanız, konfigürasyonu şu şekilde ayarlayabilirsiniz:
  
  ```json
  {
    "mcpServers": {
      "tfmcp": {
        "command": "docker",
        "args": ["run", "--rm", "-v", "/path/to/your/terraform:/app/terraform", "tfmcp", "mcp"],
        "env": {
          "TERRAFORM_DIR": "/app/terraform"
        }
      }
    }
  }
  ```
  
  4. Claude Desktop'ı yeniden başlatın ve tfmcp aracını etkinleştirin.
  
  5. tfmcp, bir proje bulunamazsa `~/terraform` dizininde otomatik olarak örnek bir Terraform projesi oluşturur; bu da Claude'un hemen Terraform ile çalışmaya başlamasını sağlar. Örnek proje, bu deponun `example/demo` dizinine dahil edilen örneklere dayalıdır.
  
  ## MCP Tools
  
  tfmcp, AI asistanları için 31 MCP aracı sağlar:
  
  ### Temel Terraform İşlemleri
  | Tool | Açıklama |
  |------|----------|
  | `init_terraform` | Terraform çalışma dizinini başlat |
  | `get_terraform_plan` | Execution plan oluştur ve göster |
  | `analyze_plan` | **YENİ** Risk puanlaması ve öneriler ile plan analizi |
  | `apply_terraform` | Terraform konfigürasyonunu uygula |
  | `destroy_terraform` | Terraform tarafından yönetilen altyapıyı yok et |
  | `validate_terraform` | Konfigürasyon söz dizimini doğrula |
  | `validate_terraform_detailed` | Yönergeleri ile ayrıntılı doğrulama |
  | `get_terraform_state` | Geçerli state'i göster |
  | `analyze_state` | **YENİ** Drift tespiti ile state analizi |
  | `list_terraform_resources` | Yönetilen tüm kaynakları listele |
  | `set_terraform_directory` | Etkin proje dizinini değiştir |
  
  ### Workspace & State (v0.1.9)
  | Tool | Açıklama |
  |------|----------|
  | `terraform_workspace` | **YENİ** Workspaces'i yönet (list, show, new, select, delete) |
  | `terraform_import` | **YENİ** Mevcut kaynakları içe aktar |
  | `terraform_taint` | **YENİ** Kaynakları taint/untaint et |
  | `terraform_refresh` | **YENİ** State'i yenile |
  
  ### Kod & Çıktı (v0.1.9)
  | Tool | Açıklama |
  |------|----------|
  | `terraform_fmt` | **YENİ** Kodu biçimlendir |
  | `terraform_graph` | **YENİ** Bağımlılık grafiği oluştur |
  | `terraform_output` | **YENİ** Çıktı değerlerini al |
  | `terraform_providers` | **YENİ** Lock dosyası ile sağlayıcı bilgisi al |
  
  ### Analiz & Güvenlik
  | Tool | Açıklama |
  |------|----------|
  | `analyze_terraform` | Konfigürasyonu analiz et |
  | `analyze_module_health` | Cohesion/coupling metrikleri ile modül sağlığı |
  | `get_resource_dependency_graph` | Kaynak bağımlılıkları görselleştirmesi |
  | `suggest_module_refactoring` | Yeniden düzenleme önerileri |
  | `get_security_status` | Gizli tespiti ile güvenlik taraması |
  
  ### Registry
  | Tool | Açıklama |
  |------|----------|
  | `search_terraform_providers` | Sağlayıcıları ara |
  | `get_provider_info` | Sağlayıcı ayrıntıları |
  | `get_provider_docs` | Sağlayıcı belgeleri |
  | `search_terraform_modules` | Modülleri ara |
  | `get_module_details` | Modül ayrıntıları |
  | `get_latest_module_version` | En son modül sürümü |
  | `get_latest_provider_version` | En son sağlayıcı sürümü |
  
  ## Günlükler ve Sorun Giderme
  
  tfmcp server günlükleri şu adreste bulunur:
  ```
  ~/Library/Logs/Claude/mcp-server-tfmcp.log
  ```
  
  Sık karşılaşılan sorunlar ve çözümleri:
  
  - **Claude sunucuya bağlanamıyor**: Yapılandırmanızda tfmcp yürütülebilir dosyasının yolunun doğru olduğundan emin olun
  - **Terraform proje sorunları**: tfmcp, hiçbiri bulunamazsa otomatik olarak örnek bir Terraform projesi oluşturur
  - **Method not found hataları**: MCP protokolü desteği resources/list ve prompts/list yöntemlerini içerir
  - **Docker sorunları**: Docker kullanıyorsanız, konteynerinizin uygun volume mount'ları ve izinleri olduğundan emin olun
  
  ## Ortam Değişkenleri
  
  ### Temel Konfigürasyon
  - `TERRAFORM_DIR`: Özel bir Terraform proje dizini belirtmek için bunu ayarlayın. Ayarlanmamışsa, tfmcp komut satırı bağımsız değişkenleri, konfigürasyon dosyaları tarafından sağlanan dizini kullanır veya `~/terraform` dizinine geri döner. `set_terraform_directory` aracını kullanarak proje dizinini runtime'da da değiştirebilirsiniz.
  - `TFMCP_LOG_LEVEL`: Günlük ayrıntılığını kontrol etmek için `debug`, `info`, `warn` veya `error` olarak ayarlayın.
  - `TFMCP_DEMO_MODE`: Ek güvenlik özellikleri ile demo modunu etkinleştirmek için `true` olarak ayarlayın.
  
  ### Güvenlik Konfigürasyonu
  - `TFMCP_ALLOW_DANGEROUS_OPS`: Apply/destroy işlemlerini etkinleştirmek için `true` olarak ayarlayın (varsayılan: `false`)
  - `TFMCP_ALLOW_AUTO_APPROVE`: Tehlikeli işlemler için otomatik onayla etkinleştirmek için `true` olarak ayarlayın (varsayılan: `false`)
  - `TFMCP_MAX_RESOURCES`: Yönetilebilecek kaynakların maksimum sayısını ayarlayın (varsayılan: 50)
  - `TFMCP_AUDIT_ENABLED`: Denetim günlüğünü devre dışı bırakmak için `false` olarak ayarlayın (varsayılan: `true`)
  - `TFMCP_AUDIT_LOG_FILE`: Denetim günlük dosyası için özel yol (varsayılan: `~/.tfmcp/audit.log`)
  - `TFMCP_AUDIT_LOG_SENSITIVE`: Denetim günlüklerine hassas bilgileri dahil etmek için `true` olarak ayarlayın (varsayılan: `false`)
  
  ## Güvenlik Konuları
  
  tfmcp, üretim kullanımı için tasarlanan kapsamlı güvenlik özelliklerini içerir:
  
  ### 🔒 Yerleşik Güvenlik Özellikleri
  - **Erişim Kontrolleri**: Üretim/hassas dosya desenleri otomatik olarak engellenir
  - **İşlem Kısıtlamaları**: Tehlikeli işlemler (apply/destroy) varsayılan olarak devre dışı bırakılmıştır
  - **Kaynak Sınırlamaları**: Konfigüre edilebilir maksimum kaynak sayısı koruması
  - **Denetim Günlüğü**: Zaman damgaları ve kullanıcı tanımlaması ile eksiksiz işlem izleme
  - **Dizin Doğrulaması**: Proje dizinleri için güvenlik ilkesi uygulanması
  
  ### 🛡️ Güvenlik En İyi Uygulamaları
  - **Varsayılan Güvenlik**: Apply/destroy işlemleri varsayılan olarak devre dışı bırakılmıştır - gerektiğinde açıkça etkinleştirin
  - **Planları Gözden Geçirin**: Özellikle AI tarafından oluşturulan Terraform planlarını uygulamadan önce her zaman gözden geçirin
  - **IAM Sınırları**: Bulut ortamlarında uygun IAM izinlerini ve rol sınırlarını kullanın
  - **Denetim Monotorü**: `~/.tfmcp/audit.log` konumunda denetim günlüklerini düzenli olarak gözden geçirin
  - **Dosya Desenleri**: `prod*`, `production*` ve `secret*` desenleri erişimine karşı yerleşik koruma
  - **Docker Güvenliği**: Konteynerleri kullanırken, volume mount'ları ve maruz kalan verileri dikkatle değerlendirin
  
  ### ⚙️ Üretim Konfigürasyonu
  ```bash
  # Önerilen üretim ayarları
  export TFMCP_ALLOW_DANGEROUS_OPS=false    # Güvenlik için devre dışı tutun
  export TFMCP_ALLOW_AUTO_APPROVE=false     # Manual onay iste
  export TFMCP_MAX_RESOURCES=10             # Kaynak kapsamını sınırla
  export TFMCP_AUDIT_ENABLED=true           # Denetim günlüğünü etkinleştir
  export TFMCP_AUDIT_LOG_SENSITIVE=false    # Hassas verileri günlüğe yazma
  ```
  
  ## Katkı Sağlamak
  
  Katkılar memnuniyetle karşılanır! Lütfen bir Pull Request göndermekten çekinmeyin.
  
  1. Depoyu fork edin
  2. Özellik dalınızı oluşturun (`git checkout -b feature/amazing-feature`)
  3. Commit etmeden önce kalite kontrolleri çalıştırın:
     ```bash
     cargo fmt --all
     cargo clippy --all-targets --all-features
     cargo test --all-features
     ```
  4. Değişikliklerinizi commit edin (`git commit -m 'Add some amazing feature'`)
  5. Dalına push edin (`git push origin feature/amazing-feature`)
  6. Bir Pull Request açın
  
  ### Yayın Süreci
  
  Yayınlar el ile yapılır (otomatik CI yayını devre dışı bırakılmıştır):
  
  1. `Cargo.toml` dosyasında sürümü güncelleyin
  2. GitHub yayını oluşturun: `gh release create v0.1.x --title "v0.1.x - Title" --notes "Release notes"`
  3. crates.io'ye yayınlayın: `cargo publish`
  
  ## Yol Haritası
  
  tfmcp'nin planlanmış iyileştirmeleri ve gelecek özellikleri:
  
  ### Tamamlanan
  - [x] **Temel Terraform Entegrasyonu**  
    Terraform CLI ile işlemleri analiz etmek ve yürütmek için temel entegrasyon.
  
  - [x] **MCP Server Uygulaması**  
    AI asistanlarının Terraform'a erişmesi ve yönetmesi için Model Context Protocol sunucusunun ilk uygulanması.
  
  - [x] **Otomatik Proje Oluşturma**  
    Gerektiğinde otomatik olarak örnek Terraform projeleri oluşturma işlevi eklendi.
  
  - [x] **Claude Desktop Entegrasyonu**  
    Claude Desktop ile sorunsuz entegrasyon desteği.
  
  - [x] **Temel MCP Yöntemleri**  
    resources/list ve prompts/list dahil olmak üzere temel MCP yöntemlerinin uygulanması.
  
  - [x] **Hata İşleme İyileştirmeleri**  
    Güçlü işlem için daha iyi hata işleme ve kurtarma mekanizmaları.
  
  - [x] **Dinamik Proje Dizini Değiştirme**  
    Hizmeti yeniden başlatmadan etkin Terraform proje dizinini değiştirme yeteneği eklendi.
  
  - [x] **Crates.io Yayını**  
    Cargo aracılığıyla kolay kurulum için paket Crates.io'ya yayınlandı.
    
  - [x] **Docker Desteği**  
    Daha kolay dağıtım ve platformlar arası uyumluluk için containerization desteği eklendi.
  
  - [x] **Güvenlik Geliştirmeleri**
    Konfigüre edilebilir ilkeler, denetim günlüğü, erişim kontrolleri ve üretim ortamına hazır güvenlik özellikleri ile kapsamlı güvenlik sistemi.
  
  - [x] **Modül Sağlık Analizi (v0.1.6)**
    Cohesion/coupling metrikleri, sağlık puanlaması ve yeniden düzenleme önerileri ile IaC'ye whitebox yaklaşımı.
  
  - [x] **Kaynak Bağımlılık Grafiği (v0.1.6)**
    Açık ve örtük bağımlılıklar dahil olmak üzere kaynak ilişkilerinin görselleştirmesi.
  
  - [x] **Module Registry Entegrasyonu (v0.1.6)**
    Terraform modüllerini kayıt defterinden arayın ve keşfedin.
  
  - [x] **Kapsamlı Test Çerçevesi**
    Gerçek Terraform konfigürasyonları ile entegrasyon testleri dahil olmak üzere 85+ test.
  
  - [x] **RMCP SDK Geçişi (v0.1.8)**
    Daha iyi MCP uyumluluğu için resmi RMCP SDK'ya ve uygun tool ek açıklamalarına geçiş yapılmıştır.
  
  - [x] **Future Architect Yönergeleri (v0.1.8)**
    Terraform kodlama standartları uygunluk kontrolleri; gizli tespiti ve değişken kalitesi doğrulaması.
  
  ### Devam Ediyor
  - [ ] **Çok Ortam Desteği**
    Birden fazla Terraform ortamı, workspace'i ve modülünü yönetme desteği ekleyin.
  
  ### Planlanmış
  - [ ] **Genişletilmiş MCP Protokolü Desteği**
    AI asistanları ile daha zengin entegrasyon için ek MCP yöntemleri ve yeteneklerini uygulayın.
  
  - [ ] **Performans Optimizasyonu**  
    Büyük Terraform projeleri için kaynak kullanımını ve yanıt sürelerini optimize edin.
  
  - [ ] **Maliyet Tahmini**  
    Terraform planları için maliyet tahminleri sağlamak üzere bulut sağlayıcı fiyatlandırma API'lerini entegre edin.
  
  - [ ] **İnteraktif TUI**  
    Yerel kullanım ve hata ayıklama için daha kolay terminal tabanlı bir kullanıcı arayüzü geliştirin.
  
  - [ ] **Diğer AI Platformları ile Entegrasyon**  
    Claude'un ötesinde diğer AI asistanları ve platformlarını destekleyin.
  
  - [ ] **Plugin Sistemi**  
    Temel işlevselliğin genişletilmesine izin vermek için bir plugin mimarisi geliştirin.
  
  ## Lisans
  
  Bu proje MIT Lisansı altında lisanslanmıştır - ayrıntılar için [LICENSE](https://github.com/nwiizo/tfmcp/tree/HEAD/LICENSE) dosyasına bakın.
---

# tfmcp: Terraform Model Context Protocol Tool

[![Trust Score](https://archestra.ai/mcp-catalog/api/badge/quality/nwiizo/tfmcp)](https://archestra.ai/mcp-catalog/nwiizo__tfmcp)

*⚠️  This project includes production-ready security features but is still under active development. While the security system provides robust protection, please review all operations carefully in production environments. ⚠️*

tfmcp runs local Terraform workflows through the Model Context Protocol (MCP).
It helps AI assistants inspect a project, prepare execution, review a saved plan,
apply that same plan, and check the result. Registry and HCP/TFE tools support
these local workflows.

## 🎮 Demo

See tfmcp in action with Claude Desktop:

![tfmcp Demo with Claude Desktop](https://raw.githubusercontent.com/nwiizo/tfmcp/main/.github/images/tfmcp-demo.gif)

- Reading Terraform configuration files
- Analyzing Terraform plan outputs
- Applying Terraform configurations
- Managing Terraform state
- Creating and modifying Terraform configurations

## 🎉 Current Release

tfmcp v0.3.0 is the current release:

```bash
cargo install tfmcp --version 0.3.0
```

### What changed in v0.3.0

Preview MCP tools with `tfmcp mcp --toolsets default --list-tools`. Check the
selected names before connecting a client. Misspelled names now stop startup.
The build uses Rust 1.100.1 and RMCP 3.16.0. Cache hints are verified for
clients that negotiate the 2026-07-28 protocol.

### What's new in v0.2.4

- Reviewed destroy plans with the same saved-plan and permission checks as apply
- Saved-plan listing and disposal to reclaim the 64-plan capacity
- Retained apply results, failed/unknown outcomes, and recovery guidance
- Sensitive output redaction for both full and named output queries
- RMCP 3.5.0, updated dependencies and images, with the Rust 1.88 MSRV retained

## Features

| Area | Capabilities |
| --- | --- |
| Local Terraform | Validate, format, plan/apply workflows, import guidance, outputs, providers, dependency graphs, refresh-only flows, and guarded state operations |
| Repository intelligence | Entrypoint/project detection, configuration analysis, quality checks, security checks, module health, plan review, and drift/state-safety inspection |
| Registry | Public/private provider, module, and policy lookup with HashiCorp-compatible aliases |
| HCP Terraform / TFE | Organizations, projects, workspaces, runs, plans, applies, variables, policy sets, variable sets, tags, stacks, and gated operations |
| MCP deployment | stdio and Streamable HTTP, MCP 2026-07-28 discovery, structured tool results, cache hints, toolsets, resources, health/metrics, sessions, Host/Origin validation, rate limits, TLS wiring, and audit logging |
| Packaging | Cargo, Docker/OCI metadata, MCP Registry metadata, Rust Edition 2024 |

## Installation

### From Source
```bash
# Clone the repository
git clone https://github.com/nwiizo/tfmcp
cd tfmcp

# Build and install
cargo install --path .
```

### From Crates.io
```bash
cargo install tfmcp
```

### Using Docker
```bash
# Clone the repository
git clone https://github.com/nwiizo/tfmcp
cd tfmcp

# Build the Docker image
docker build -t tfmcp .

# Run the container
docker run -it tfmcp
```

## Requirements

- Rust 1.88.0+ (Rust Edition 2024)
- Terraform CLI 1.17.3 installed and available in `PATH`
- An MCP-compatible AI client (for example, Claude Desktop or Codex)
- Docker (optional, for containerized deployment)

## Usage

```bash
$ tfmcp --help
✨ A CLI tool to manage Terraform configurations and operate Terraform through the Model Context Protocol (MCP).

Usage: tfmcp [OPTIONS] [COMMAND]

Commands:
  mcp       Launch tfmcp as an MCP server
  analyze   Analyze Terraform configurations
  help      Print this message or the help of the given subcommand(s)

Options:
  -c, --config <PATH>    Path to the configuration file
  -d, --dir <PATH>       Terraform project directory
  -V, --version          Print version
  -h, --help             Print help
```

### Using Docker

When using Docker, you can run tfmcp commands like this:

```bash
# Run as MCP server (default)
docker run -it tfmcp

# Run with specific command and options
docker run -it tfmcp analyze --dir /app/example

# Mount your Terraform project directory
docker run -it -v /path/to/your/terraform:/app/terraform tfmcp --dir /app/terraform

# Set environment variables
docker run -it -e TFMCP_LOG_LEVEL=debug tfmcp
```

### Integrating with Claude Desktop

To use tfmcp with Claude Desktop:

1. If you haven't already, install tfmcp:
   ```bash
   cargo install tfmcp
   ```

   Alternatively, you can use Docker:
   ```bash
   docker build -t tfmcp .
   ```

2. Find the path to your installed tfmcp executable:
   ```bash
   which tfmcp
   ```

3. Add the following configuration to `~/Library/Application\ Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "tfmcp": {
      "command": "/path/to/your/tfmcp",  // Replace with the actual path from step 2
      "args": ["mcp"],
      "env": {
        "HOME": "/Users/yourusername",  // Replace with your username
        "PATH": "/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",
        "TERRAFORM_DIR": "/path/to/your/terraform/project"  // Optional: specify your Terraform project
      }
    }
  }
}
```

If you're using Docker with Claude Desktop, you can set up the configuration like this:

```json
{
  "mcpServers": {
    "tfmcp": {
      "command": "docker",
      "args": ["run", "--rm", "-v", "/path/to/your/terraform:/app/terraform", "tfmcp", "mcp"],
      "env": {
        "TERRAFORM_DIR": "/app/terraform"
      }
    }
  }
}
```

4. Restart Claude Desktop and enable the tfmcp tool.

5. tfmcp will automatically create a sample Terraform project in `~/terraform` if one doesn't exist, ensuring Claude can start working with Terraform right away. The sample project is based on the examples included in the `example/demo` directory of this repository.

## Local plan/apply workflow

To check which tools a client would see, run the development build offline.
The preview prints one name per line and exits before it opens a transport
or reads project credentials.

```sh
tfmcp mcp --toolsets default --list-tools
tfmcp mcp --tools inspect_terraform_project,validate_terraform --list-tools
```

`--tools` overrides the category selection. A misspelling stops the command
with exit code 2. A listed operation still needs its normal permissions.

Start with `tfmcp --dir /path/to/project mcp --toolsets terraform`.
The default toolset supports preparation and plan review; the `terraform`
toolset also exposes initialization and gated local writes.

1. Call `prepare_terraform_change` to inspect the selected directory, Terraform
   version, workspace, backend, configuration validity, and state readability.
   `ready` means the inspected prerequisites passed; input variables and provider
   credentials are checked by the actual plan. Initialize with `init_terraform`
   when required, then repeat preparation.
2. Call `get_terraform_plan` with `{}` or, for example,
   `{"var_files":["environment.tfvars"]}`. The result includes a `plan_id`,
   `target`, `created_at`, `has_changes`, and a redacted Terraform JSON `plan` string.
   Use `replace` for resource replacement addresses or `refresh_only:true` to
   preview drift without modifying state.
3. Pass the returned `plan_id` to `analyze_plan`, `review_terraform_plan`, and
   `summarize_plan_for_pr`. These calls reuse the saved result. Omitting the ID
   creates a new plan. A review decision is advisory and does not authorize apply.
4. After reviewing and approving the change, call `apply_terraform` with
   `{"plan_id":"<returned ID>","auto_approve":true}`. Both
   `TFMCP_ALLOW_DANGEROUS_OPS=true` and `TFMCP_ALLOW_AUTO_APPROVE=true` must already
   be configured on the server. The saved plan determines the applied changes,
   including when configuration files have subsequently been edited.
5. Check `success`, `status`, `exit_code`, `diagnostics`, `state_verified`, and
   `recovery.next_steps` in the apply result. Retrieve the plan's final status and
   retained `apply_result` with
   `get_terraform_plan({"plan_id":"<returned ID>"})`. After failure or timeout,
   inspect state and create a new plan; the attempted ID cannot be applied again.

**Migration from v0.2.2:** `apply_terraform` requires `plan_id`; calls that only
provide `auto_approve` now return an explanatory error. Approval happens in the
client before the call, because Terraform receives no interactive input.

For a reviewed teardown, create a plan with `get_terraform_plan({"destroy":true})`,
review its `plan_id`, then call `destroy_terraform` with that ID and
`auto_approve:true`. The server must also have `TFMCP_DELETE_ENABLED=true`, in
addition to both apply permissions. Passing a destroy plan to `apply_terraform`
enforces the same permissions. `destroy` cannot be combined with `refresh_only`
or `replace`. **Migration from v0.2.3:** `destroy_terraform` now requires a saved
destroy plan; it no longer creates an unreviewed plan or waits for a prompt.

Use `list_terraform_plans` to find retained IDs and their targets and statuses.
Use `discard_terraform_plan({"plan_id":"<ID>"})` to delete an unneeded plan's
temporary files and free capacity. Discard does not change infrastructure,
cancel an operation, or roll back an apply; inspect failed or unknown outcomes
before removing their records. These tools are available in the default and
Terraform toolsets.

Saved plans use private temporary directories and are bound to the project,
workspace, initialized backend metadata, Terraform version, and provider
lockfile. Plan IDs remain valid only for the current server process, with a
maximum of 64 retained plans. Normal server shutdown removes the temporary
files. `failed` means Terraform returned a nonzero exit code and may have applied
some changes. `outcome_unknown` means no definitive exit result was obtained,
including timeout or cancellation. Both prevent reapplying the same plan and
include recovery guidance: confirm operations have stopped, inspect the recorded
target and actual resources, resolve the cause, then generate and review a new
plan. No rollback or automatic retry is performed. `apply_result` is null when a
request was cancelled before a result could be retained. State verification checks
resource addresses, not all attribute values or output values.
Status retrieval waits for an ongoing operation
to finish; live progress and restart recovery are not provided in this release.

## MCP Tools

tfmcp provides the following MCP tools for AI assistants:

### Core Terraform Operations
| Tool | Description |
|------|-------------|
| `init_terraform` | Initialize Terraform working directory |
| `get_terraform_plan` | Generate a saved plan, or retrieve its redacted result and status by plan ID |
| `list_terraform_plans` | List saved plan IDs, targets, statuses, and destroy flags |
| `discard_terraform_plan` | Remove an unneeded saved plan and free retention capacity |
| `analyze_plan` | **NEW** Analyze plan with risk scoring and recommendations |
| `apply_terraform` | Apply the reviewed saved plan ID and verify state resource addresses |
| `destroy_terraform` | Apply a reviewed saved destroy plan with explicit deletion permissions |
| `validate_terraform` | Validate configuration syntax |
| `validate_terraform_detailed` | Detailed validation with guidelines |
| `get_terraform_state` | Show current state |
| `analyze_state` | **NEW** Analyze state with drift detection |
| `review_terraform_plan` | Review plan risk, blockers, destructive changes, and recommendations |
| `summarize_plan_for_pr` | Generate markdown plan summary for PR comments |
| `run_terraform_quality_checks` | Run CI-friendly validation, module health, guideline, and lockfile checks |
| `inspect_state_safety` | Inspect state readability, drift risk, lockfile status, and blockers |
| `detect_drift_candidates` | Detect drift candidates from readable state without modifying infrastructure |
| `prepare_terraform_change` | Generate blockers, warnings, and a recommended change sequence |
| `list_terraform_resources` | List all managed resources |
| `set_terraform_directory` | Change active project directory |

### Workspace & State (v0.1.9)
| Tool | Description |
|------|-------------|
| `terraform_workspace` | **NEW** Manage workspaces (list, show, new, select, delete) |
| `terraform_import` | **NEW** Import existing resources |
| `terraform_taint` | **NEW** Taint/untaint resources |
| `terraform_refresh` | **NEW** Refresh state |

### Code & Output (v0.1.9)
| Tool | Description |
|------|-------------|
| `terraform_fmt` | **NEW** Format code |
| `terraform_graph` | **NEW** Generate dependency graph |
| `terraform_output` | Get output values with sensitive values redacted, including named queries |
| `terraform_providers` | **NEW** Get provider info with lock file |
| `check_provider_lockfile` | Check `.terraform.lock.hcl` for reproducible provider selections |

### Analysis & Security
| Tool | Description |
|------|-------------|
| `analyze_terraform` | Analyze configuration |
| `inspect_terraform_project` | Inspect local Terraform directories, modules, and likely entrypoints |
| `detect_terraform_entrypoints` | Detect likely root module entrypoints |
| `analyze_module_health` | Module health with cohesion/coupling metrics |
| `get_resource_dependency_graph` | Resource dependencies visualization |
| `suggest_module_refactoring` | Refactoring suggestions |
| `get_security_status` | Security scan with secret detection |

### Registry
| Tool | Description |
|------|-------------|
| `search_providers` | Search providers (HashiCorp-compatible alias) |
| `search_terraform_providers` | Search providers |
| `get_provider_details` | Provider details (HashiCorp-compatible alias) |
| `get_provider_info` | Provider details |
| `get_provider_docs` | Provider documentation |
| `get_provider_capabilities` | Provider resources, data sources, functions, and guides |
| `search_modules` | Search modules (HashiCorp-compatible alias) |
| `search_terraform_modules` | Search modules |
| `get_module_details` | Module details |
| `get_latest_module_version` | Latest module version |
| `get_latest_provider_version` | Latest provider version |
| `search_policies` | Search Sentinel/OPA policy libraries |
| `get_policy_details` | Policy library details |

### HCP Terraform / Terraform Enterprise (Read-only)
| Tool | Description |
|------|-------------|
| `get_token_permissions` | Inspect configured token account details without exposing the token |
| `list_terraform_orgs` | List visible organizations |
| `list_terraform_projects` | List projects in an organization |
| `list_workspaces` | List workspaces in an organization |
| `get_workspace_details` | Get workspace details by ID or organization/name |
| `list_runs` | List workspace runs |
| `get_run_details` | Get run details |
| `get_plan_details` | Get plan details |
| `get_plan_logs` | Get plan logs |
| `get_plan_json_output` | Get Terraform JSON plan output |
| `get_apply_details` | Get apply details |
| `get_apply_logs` | Get apply logs |
| `get_workspace_policy_sets` | Get policy sets attached to a workspace |
| `list_workspace_variables` | List workspace variables |
| `list_variable_sets` | List organization variable sets |
| `read_workspace_tags` | Read workspace tags |
| `list_stacks` | List Terraform stacks |
| `get_stack_details` | Get Terraform stack details |
| `search_private_modules` | Search private registry modules |
| `get_private_module_details` | Get private registry module details |
| `search_private_providers` | Search private registry providers |
| `get_private_provider_details` | Get private registry provider details |

### HCP Terraform / Terraform Enterprise (Gated Operations)
| Tool | Description |
|------|-------------|
| `create_workspace` | Create a workspace when `ENABLE_TF_OPERATIONS=true` |
| `update_workspace` | Update workspace settings when `ENABLE_TF_OPERATIONS=true` |
| `delete_workspace_safely` | Use the safe-delete workspace action when `ENABLE_TF_OPERATIONS=true` |
| `create_run` | Queue a run when `ENABLE_TF_OPERATIONS=true` |
| `action_run` | Apply, discard, cancel, force-cancel, or force-execute a run when `ENABLE_TF_OPERATIONS=true` |
| `create_workspace_variable` | Create a workspace variable when `ENABLE_TF_OPERATIONS=true` |
| `update_workspace_variable` | Update a workspace variable when `ENABLE_TF_OPERATIONS=true` |
| `attach_policy_set_to_workspace` | Attach a policy set to a workspace when `ENABLE_TF_OPERATIONS=true` |
| `create_variable_set` | Create a variable set when `ENABLE_TF_OPERATIONS=true` |
| `create_variable_in_variable_set` | Create a variable in a variable set when `ENABLE_TF_OPERATIONS=true` |
| `delete_variable_in_variable_set` | Delete a variable from a variable set when `ENABLE_TF_OPERATIONS=true` |
| `attach_variable_set_to_workspaces` | Attach a variable set to workspaces when `ENABLE_TF_OPERATIONS=true` |
| `detach_variable_set_from_workspaces` | Detach a variable set from workspaces when `ENABLE_TF_OPERATIONS=true` |
| `create_workspace_tags` | Create or attach workspace tags when `ENABLE_TF_OPERATIONS=true` |

### MCP Resources
| URI | Description |
|-----|-------------|
| `terraform://style-guide` / `/terraform/style-guide` | Terraform style guide |
| `terraform://module-development` / `/terraform/module-development` | Terraform module development guide |
| `terraform://best-practices` | tfmcp security and operational best practices |
| `/terraform/providers/{namespace}/name/{name}/version/{version}` | HashiCorp-compatible provider documentation template |

## Logs and Troubleshooting

The tfmcp server logs are available at:
```
~/Library/Logs/Claude/mcp-server-tfmcp.log
```

Common issues and solutions:

- **Claude can't connect to the server**: Make sure the path to the tfmcp executable is correct in your configuration
- **Terraform project issues**: tfmcp automatically creates a sample Terraform project if none is found
- **Method not found errors**: tfmcp advertises and implements tools/list, resources/list, resources/templates/list, and resources/read
- **Docker issues**: If using Docker, ensure your container has proper volume mounts and permissions

## Environment Variables

### Core Configuration
- `TERRAFORM_DIR`: Set this to specify a custom Terraform project directory. If not set, tfmcp will use the directory provided by command line arguments, configuration files, or fall back to `~/terraform`. You can also change the project directory at runtime using the `set_terraform_directory` tool.
- `TFMCP_LOG_LEVEL`: Set to `debug`, `info`, `warn`, or `error` to control logging verbosity.
- `TFMCP_DEMO_MODE`: Set to `true` to enable demo mode with additional safety features.
- `TFMCP_COMMAND_TIMEOUT_SECONDS`: Positive timeout in seconds for init, plan, saved-plan apply, validation, and execution preparation (default: `900`). Timed-out writes may have partially completed; inspect state before retrying.

### Security Configuration
- `ENABLE_TF_OPERATIONS`: Set to `true` to enable gated HCP Terraform / Terraform Enterprise write tools (default: `false`)
- `TFMCP_ALLOW_DANGEROUS_OPS`: Set to `true` to enable apply/destroy operations (default: `false`)
- `TFMCP_DELETE_ENABLED`: Set to `true` to apply saved destroy plans; both apply permissions are also required (default: `false`)
- `TFMCP_ALLOW_AUTO_APPROVE`: Set to `true` to enable auto-approve for dangerous operations (default: `false`)
- `TFMCP_MAX_RESOURCES`: Set maximum number of resources that can be managed (default: 50)
- `TFMCP_AUDIT_ENABLED`: Set to `false` to disable audit logging (default: `true`)
- `TFMCP_AUDIT_LOG_FILE`: Custom path for audit log file (default: `~/.tfmcp/audit.log`)
- `TFMCP_AUDIT_LOG_SENSITIVE`: Set to `true` to include sensitive information in audit logs (default: `false`)

### HCP Terraform / Terraform Enterprise
- `TFE_ADDRESS`: HCP Terraform or Terraform Enterprise base URL (default: `https://app.terraform.io`)
- `TFE_TOKEN`: API token for HCP Terraform / Terraform Enterprise tools
- `TFE_SKIP_TLS_VERIFY`: Set to `true` only for trusted private TFE installations with custom TLS
- `TFE_MAX_RESPONSE_BYTES`: Maximum HCP/TFE response bytes returned to MCP clients before truncation (default: `65536`)

HCP/TFE write tools are disabled by default and fail closed unless
`ENABLE_TF_OPERATIONS=true` is set. The `default` toolset keeps write tools
hidden; use `--toolsets operations` or `--toolsets all` to expose them.

### MCP Transport
- `TRANSPORT_MODE`: MCP transport mode. Use `stdio` (default) for local desktop clients or `streamable-http` for remote/CI clients.
- `TRANSPORT_HOST`: HTTP bind host for streamable HTTP mode (default: `127.0.0.1`).
- `TRANSPORT_PORT`: HTTP bind port for streamable HTTP mode (default: `8080`).
- `MCP_ENDPOINT`: Streamable HTTP MCP endpoint path (default: `/mcp`).
- `MCP_HEALTH_ENDPOINT`: Health endpoint path (default: `/health`).
- `MCP_METRICS_ENDPOINT`: OTel-compatible JSON metrics snapshot endpoint path (default: `/metrics`).
- `MCP_SESSION_MODE`: `stateful` for normal MCP clients or `stateless` for CI-style JSON responses (default: `stateful`). Applies only to clients negotiating a protocol version before `2026-07-28`; that spec removed sessions, so those requests are always served statelessly.
- `MCP_HEARTBEAT_INTERVAL`: Streamable HTTP SSE keep-alive interval in seconds. Set to `0` to disable (default: `15`).
- `MCP_CORS_MODE`: Response CORS policy: `strict`, `development`, or `disabled` (default: `strict`). MCP request Origin validation remains enabled in all modes.
- `MCP_ALLOWED_ORIGINS`: Comma-separated allowed browser origins. Loopback origins are used by default.
- `MCP_ALLOWED_HOSTS`: Comma-separated HTTP `Host` / authority values accepted by Streamable HTTP. When unset, rmcp's loopback-only defaults apply.
- `MCP_ORGANIZATION_ALLOWLIST`: Comma-separated HCP/TFE organization names that remote requests may access.
- `MCP_RATE_LIMIT_GLOBAL`: Maximum HTTP requests per minute across the server (`0` or unset disables).
- `MCP_RATE_LIMIT_SESSION`: Maximum HTTP requests per minute per `Mcp-Session-Id` (`0` or unset disables). Clients negotiating `2026-07-28` send no session header, so only `MCP_RATE_LIMIT_GLOBAL` bounds them.
- `MCP_TLS_CERT_FILE`: PEM certificate file for HTTPS Streamable HTTP.
- `MCP_TLS_KEY_FILE`: PEM private key file for HTTPS Streamable HTTP.

HCP/TFE credentials and addresses are server configuration. tfmcp intentionally
does not accept request-scoped `TFE_TOKEN`, `Authorization`, or `TFE_ADDRESS`
overrides for downstream passthrough. When an organization allowlist is active,
account-wide and ID-only HCP/TFE requests fail closed because their owning
organization cannot be verified locally.

Example streamable HTTP launch:

```bash
TRANSPORT_MODE=streamable-http \
TRANSPORT_HOST=127.0.0.1 \
TRANSPORT_PORT=8080 \
tfmcp mcp --toolsets default
```

The MCP endpoint is `http://127.0.0.1:8080/mcp`, the health endpoint is
`http://127.0.0.1:8080/health`, and the metrics endpoint is
`http://127.0.0.1:8080/metrics`.

## Security Considerations

tfmcp includes comprehensive security features designed for production use:

### 🔒 Built-in Security Features
- **Access Controls**: Automatic blocking of production/sensitive file patterns
- **Operation Restrictions**: Dangerous operations (apply/destroy) disabled by default
- **Resource Limits**: Configurable maximum resource count protection
- **Audit Logging**: Complete operation tracking with timestamps and user identification
- **Directory Validation**: Security policy enforcement for project directories

### 🛡️ Security Best Practices
- **Default Safety**: Apply/destroy operations are disabled by default - explicitly enable only when needed
- **Review Plans**: Always review Terraform plans before applying, especially AI-generated ones
- **IAM Boundaries**: Use appropriate IAM permissions and role boundaries in cloud environments
- **Audit Monitoring**: Regularly review audit logs at `~/.tfmcp/audit.log`
- **File Patterns**: Built-in protection against accessing `prod*`, `production*`, and `secret*` patterns
- **Docker Security**: When using containers, carefully consider volume mounts and exposed data

### ⚙️ Production Configuration
```bash
# Recommended production settings
export TFMCP_ALLOW_DANGEROUS_OPS=false    # Keep disabled for safety
export TFMCP_ALLOW_AUTO_APPROVE=false     # Require manual approval
export TFMCP_MAX_RESOURCES=10             # Limit resource scope
export TFMCP_AUDIT_ENABLED=true           # Enable audit logging
export TFMCP_AUDIT_LOG_SENSITIVE=false    # Don't log sensitive data
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Enable the repository-managed fast pre-commit checks once per clone:
   ```bash
   git config core.hooksPath .githooks
   ```
4. Run the full correctness checks before pushing:
   ```bash
   cargo fmt --all -- --check
   cargo clippy --all-targets --all-features -- -D warnings
   cargo test --locked --all-targets --all-features
   ```
5. Commit your changes (`git commit -m 'Add some amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

The pre-commit hook always checks staged whitespace and conditionally runs
`cargo fmt`, `actionlint`, Registry metadata validation, module coupling, and
duplicate-code checks for affected files. The optional architecture tools are
still mandatory in `Release.sh`; install `cargo-coupling` and `similarity-rs`
to run the same fast feedback while developing.

### Release Process

Releases are done manually after the local release gate passes:

1. Confirm `Cargo.toml`, `Cargo.lock`, `server.json`, `Dockerfile`, README, and `CHANGELOG.md` use the target version.
2. Run the local release gate: `./Release.sh v0.3.0`.
3. Review `CHANGELOG.md` and the generated package.
4. Commit and push `main`, then confirm CI passed for that exact commit.
5. From the clean commit, publish with `./Release.sh v0.3.0 --publish`.

## Roadmap

Here are some planned improvements and future features for tfmcp:

For the consolidated v0.2.1 scope and future work, see
[docs/releases/v0.2-roadmap.md](https://github.com/nwiizo/tfmcp/blob/HEAD/docs/releases/v0.2-roadmap.md). Release changes
are recorded in [CHANGELOG.md](https://github.com/nwiizo/tfmcp/blob/HEAD/CHANGELOG.md).

The [local development requirements](https://github.com/nwiizo/tfmcp/blob/HEAD/.claude/docs/local-development-requirements.md)
compare the current implementation with Terraform documentation and the local
Terraform in Depth / Terraform at Scale source material, with prioritized jobs
and acceptance criteria for future work.

For a hands-on check with a real local Web app, see the
[local application example](https://github.com/nwiizo/tfmcp/blob/HEAD/example/local-app/README.md). It verifies saved-plan
deployment, HTTP responses, actual Terraform arguments, audit records, and
teardown, and retains the report and logs.

### Completed
- [x] **Basic Terraform Integration**
  Core integration with Terraform CLI for analyzing and executing operations.

- [x] **MCP Server Implementation**
  Initial implementation of the Model Context Protocol server for AI assistants.

- [x] **Automatic Project Creation**
  Added functionality to automatically create sample Terraform projects when needed.

- [x] **Claude Desktop Integration**
  Support for seamless integration with Claude Desktop.

- [x] **Core MCP Methods**
  Implementation of essential MCP methods including tools/list, resources/list, resources/templates/list, and resources/read.

- [x] **Error Handling Improvements**
  Better error handling and recovery mechanisms for robust operation.

- [x] **Dynamic Project Directory Switching**
  Added ability to change the active Terraform project directory without restarting the service.

- [x] **Crates.io Publication**
  Published the package to Crates.io for easy installation via Cargo.

- [x] **Docker Support**
  Added containerization support for easier deployment and cross-platform compatibility.

- [x] **Security Enhancements**
  Comprehensive security system with configurable policies, audit logging, access controls, and production-ready safety features.

- [x] **Module Health Analysis (v0.1.6)**
  Whitebox approach to IaC with cohesion/coupling metrics, health scoring, and refactoring suggestions.

- [x] **Resource Dependency Graph (v0.1.6)**
  Visualization of resource relationships including explicit and implicit dependencies.

- [x] **Module Registry Integration (v0.1.6)**
  Search and explore Terraform modules from the registry.

- [x] **Comprehensive Testing Framework**
  85+ tests including integration tests with real Terraform configurations.

- [x] **RMCP SDK Migration (v0.1.8)**
  Migrated to official RMCP SDK with proper tool annotations for better MCP compliance.

- [x] **Future Architect Guidelines (v0.1.8)**
  Terraform coding standards compliance checks with secret detection and variable quality validation.

### In Progress
- [ ] **Multi-Environment Support**
  Add support for managing multiple Terraform environments, workspaces, and modules.

### Planned
- [ ] **Expanded MCP Protocol Support**
  Implement additional MCP methods and capabilities for richer integration with AI assistants.

- [ ] **Performance Optimization**
  Optimize resource usage and response times for large Terraform projects.

- [ ] **Cost Estimation**
  Integrate with cloud provider pricing APIs to provide cost estimates for Terraform plans.

- [ ] **Interactive TUI**
  Develop a terminal-based user interface for easier local usage and debugging.

- [ ] **Integration with Other AI Platforms**
  Extend beyond Claude to support other AI assistants and platforms.

- [ ] **Plugin System**
  Develop a plugin architecture to allow extensions of core functionality.

## License

This project is licensed under the MIT License - see the [LICENSE](https://github.com/nwiizo/tfmcp/tree/HEAD/LICENSE) file for details.
