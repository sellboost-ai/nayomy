---
name: "skylos"
description: "Dead code detection, security scanning, and code quality analysis for Python, TypeScript, and Go. 98% recall with fewer false positives than Vulture. Includes AI-powered remediation."
description_tr: "Python, TypeScript ve Go için ölü kod tespiti, güvenlik taraması ve kod kalitesi analizi. %98 recall oranıyla Vulture'den daha az yanlış pozitif sonuç verir. AI destekli düzeltme özellikleri içerir."
category: "Security"
repo: "duriantaco/skylos"
stars: 1127
url: "https://github.com/duriantaco/skylos"
body_length: 27965
license: "Apache-2.0"
language: "Python"
homepage: "https://skylos.dev/"
body_tr: |-
  <div align="center">
      
      <h1>Skylos</h1>
      <h3>Açık kaynak, yerel-öncelikli ölü kod, güvenlik sorunları, sırlar, kalite gerillemeleri ve AI kodu hataları için merge öncesi kontroller.</h3>
  </div>
  
  ![Lisans: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)
  [![codecov](https://codecov.io/gh/duriantaco/skylos/branch/main/graph/badge.svg)](https://codecov.io/gh/duriantaco/skylos)
  ![PyPI - Python Sürümü](https://img.shields.io/pypi/pyversions/skylos)
  [![PyPI sürümü](https://img.shields.io/pypi/v/skylos)](https://pypi.org/project/skylos/)
  ![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/oha.skylos-vscode-extension)
  [![Astronomer Trust](https://img.shields.io/badge/Astronomer%20Trust-A-brightgreen?style=flat&logo=github&logoColor=white)](#star-authenticity-audit)
  [![Discord](https://img.shields.io/badge/Discord-Join-5865F2?style=flat&logo=discord&logoColor=white)](https://discord.gg/Ftn9t9tErf)
  
  [Web Sitesi](https://skylos.dev) |
  [Dokümanlar](https://docs.skylos.dev) |
  [Repo Haritası](https://duriantaco.github.io/skylos/repo-map/) |
  [Hızlı Başlangıç](https://docs.skylos.dev/quick-start) |
  [GitHub Action](https://github.com/duriantaco/skylos/blob/HEAD/action.yml) |
  [VS Code Uzantısı](https://github.com/duriantaco/skylos/blob/HEAD/editors/vscode/README.md) |
  [Gerçek Dünya Sonuçları](https://github.com/duriantaco/skylos/blob/HEAD/REAL_WORLD_RESULTS.md) |
  [Kıyaslamalar](https://github.com/duriantaco/skylos/blob/HEAD/BENCHMARK.md) |
  [Yol Haritası](https://github.com/duriantaco/skylos/blob/HEAD/ROADMAP.md) |
  [Katkı Sağlama](https://github.com/duriantaco/skylos/blob/HEAD/CONTRIBUTING.md)
  
  **English** | [Deutsch](https://github.com/duriantaco/skylos/blob/HEAD/docs/i18n/README.de.md) | [简体中文](https://github.com/duriantaco/skylos/blob/HEAD/docs/i18n/README.zh-CN.md) | [Çeviriler](https://github.com/duriantaco/skylos/blob/HEAD/docs/i18n/README.md)
  
  ## Skylos Nedir?
  
  Skylos, Python, TypeScript, JavaScript, Java, Go, PHP, Rust, Dart, C#, Shell ve deployment config için açık kaynak statik analiz CLI aracıdır. Varsayılan olarak yerel çalışır ve ayrıca CI/CD PR kapısı olarak da kullanılabilir.
  
  Şu durumlar için bir repo veya pull request'i kontrol etmek istediğinizde Skylos kullanın:
  
  - ölü kod ve kullanılmayan dosyalar
  - güvenlik kusurları ve tehlikeli veri akışları
  - sırlar ve bağımlılık CVE'leri
  - CI/CD ve edge-cihaz deployment yanlış konfigürasyonları
  - karmaşıklık, duplicate dallar ve derin iç içelik gibi kalite gerillemeleri
  - eksik korumaları ve sahte yardımcıları içeren yaygın AI tarafından üretilen kod hataları
  - güvenli olmayan tool kullanımı ve eksik çıktı doğrulaması gibi LLM uygulaması riskleri
  
  ## 60 Saniyede Başlayın
  
  ```bash
  pip install skylos
  skylos .
  ```
  
  Varsayılan tarama ölü koda odaklanır. Güvenlik, sırlar, kalite ve bağımlılık kontrollerini `-a` ile ekleyin:
  
  ```bash
  skylos . -a
  ```
  
  Eşikler, görmezden gelenler, şablon hooks ve vibe sözlüğü uzantılarıyla bir proje config'i oluşturun:
  
  ```bash
  skylos init
  ```
  
  Başlangıç yerel rule pack'i oluşturun:
  
  ```bash
  skylos rules init
  skylos rules validate .skylos/rules/local.yml
  skylos rules list --json
  skylos rules list cross --json
  skylos rules list --packs --json
  skylos cache stats
  ```
  
  Bir GitHub Actions PR kapısı oluşturun:
  
  ```bash
  skylos cicd init
  git add .github/workflows/skylos.yml
  git commit -m "Add Skylos CI gate"
  git push
  ```
  
  Daha fazla komut mı gerekiyor? [CLI Referansını](https://docs.skylos.dev/cli-reference) okuyun.
  
  ## Yaygın İş Akışları
  
  | Hedef | Komut | Elde Ettikleriniz | Daha Fazla Bilgi |
  |:---|:---|:---|:---|
  | İlk ölü-kod taraması | `skylos .` | Kullanılmayan fonksiyonlar, sınıflar, importlar, dosyalar ve framework entrypoint hatalarını bulur | [Ölü kod dokümanları](https://docs.skylos.dev/dead-code-detection) |
  | Güvenlik ve kalite denetimi | `skylos . -a` | Tehlikeli akış, sırlar, bağımlılık, config ve kalite kontrolleri ekler | [Güvenlik dokümanları](https://docs.skylos.dev/security-analysis) |
  | PR kapısı | `skylos cicd init` | Annotation'lar ve başarısızlık eşikleriyle bir GitHub Actions workflow'u oluşturur | [CI/CD rehberi](https://docs.skylos.dev/ci-cd) |
  | Okunabilir terminal raporu | `skylos . --format pretty` | Bulguları dosya başına gruplandırır, şiddet rozetleri, snippet'ler ve kopyalanabilir `file:line` konumlarıyla | [CLI çıktı modları](https://github.com/duriantaco/skylos/blob/HEAD/docs/cli-output.md) |
  | Seçilebilir terminal triyajı | `skylos . --tui` | Klavye kontrollü kategori listesi, bulgu listesi ve detay panelini açar | [CLI çıktı modları](https://github.com/duriantaco/skylos/blob/HEAD/docs/cli-output.md) |
  | IDE/test-script çıktısı | `skylos --format concise src/test.py` | Yalnızca `file:line` bulgularını yazdırır ve bulgular olduğunda sıfır olmayan exit olur | [CLI Referansı](https://docs.skylos.dev/cli-reference) |
  | Değişen-satır incelemesi | `skylos . -a --diff origin/main` | Bulguları eski borçtan ziyade aktif işe odaklanır | [Kalite kapısı dokümanları](https://docs.skylos.dev/quality-gate) |
  | Runtime destekli ölü-kod kontrolü | `skylos . --trace` | Dinamik-kod yanlış pozitiflerini azaltmak için runtime izlerini kullanır | [Smart tracing](https://docs.skylos.dev/smart-tracing) |
  | Yerel rule pack | `skylos rules init` | Projeye özgü güvenlik ve kalite kontrolleri için YAML rule'ları iskele oluşturur | [Özel rule'lar](https://docs.skylos.dev/custom-rules) |
  | AI destekli inceleme | `skylos agent scan .` | Statik analiz artı isteğe bağlı LLM incelemesi ve düzeltme önerileri | [AI özellikleri](https://docs.skylos.dev/ai-features) |
  | LLM uygulaması savunması | `skylos defend .` | OWASP LLM risklerine eşlenen eksik AI uygulaması güvenlik önlemlerini bulur | [AI savunması](https://docs.skylos.dev/ai-defense) |
  | Teknik borç triyajı | `skylos debt .` | Sıcak noktaları ve borç trendlerini sıralar | [Teknik borç](https://docs.skylos.dev/technical-debt) |
  
  ## Skylos Neyi Yakalar
  
  | Kategori | Örnekler | Neden Önemli |
  |:---|:---|:---|
  | Ölü kod | kullanılmayan fonksiyonlar, sınıflar, importlar, paket entrypoint'leri, route handler'ları | dinamik framework'leri kırmadan bakım maliyetini azaltır |
  | Güvenlik kusurları | SQL enjeksiyonu, XSS, SSRF, path traversal, command injection, unsafe deserialization | exploitable akışları kodun main'e ulaşmadan önce yakalar |
  | Sırlar | API anahtarları, tokenlar, özel credentials, yüksek entropi stringler | credentials'ların commit'ler ve PR'lar üzerinden sızmasını önler |
  | CI/CD workflow'ları | GitHub Actions ve GitLab CI tehlikeli tetikleyiciler, sabitlemeyen action'lar/include'lar, geniş tokenlar, OIDC yanlış kullanımı, cache poisoning, mutable image'lar | CI/CD supply-chain riskini release job'ları çalışmadan önce azaltır |
  | Edge deployment config | Docker Compose ayrıcalıklı cihaz erişimi, host networking, systemd root servisleri, geniş yetenekler, eksik sandboxing | repo kontrolü altındaki ayarları app bug'larını cihaz kompromisine dönüştüren yakalanır |
  | Kalite gerillemeleri | karmaşıklık, derin iç içelik, duplicate dallar, uzun fonksiyonlar, tutarsız return'ler | AI destekli refactor'ların kırılgan kod eklemesini önler |
  | AI kod hataları | phantom güvenlik çağrıları, eksik decorators, tamamlanmamış stub'lar, devre dışı kontroller, timeout olmayan network çağrıları | yaygın halüsine edilmiş veya tamamlanmamış kod yollarını yakalar |
  | LLM uygulaması riskleri | güvenli olmayan tool kullanımı, prompt enjeksiyonu maruziyeti, eksik çıktı doğrulaması, eksik rate limit'ler | ekiplerin AI özelliklerini güvenlik önlemleriyle sevk etmesine yardımcı olur |
  
  Tam [Rules Referansını](https://docs.skylos.dev/rules-reference) görün.
  
  ## Skylos Nasıl Uygun
  
  Skylos, her uzmanlaşmış scanner'ın yerine geçmez. Birkaç yaygın inceleme kontrolünü bir CLI'nin arkasına koyan yerel-öncelikli repo ve PR kontrol aracıdır.
  
  - **Framework farkında ölü kod tespiti:** FastAPI, Django, Flask, pytest, SQLAlchemy, Next.js, React, paket entrypoint'leri ve yaygın plugin pattern'leri.
  - **PR odaklı çıktı:** diff taraması, CI eşikleri, GitHub annotation'ları ve mevcut bulgular için baseline'lar.
  - **Yerel-öncelikli operasyon:** temel statik analiz, bulut yüklemesi veya LLM çağrıları gerektirmez.
  - **AI destekli değişim incelemesi:** üretilen veya düzenlenen kodda kaldırılan doğrulama, auth, logging, CSRF, rate limiting, timeout'lar ve diğer korumaları kontrol eder.
  - **Projeye özgü rule'lar:** yerel YAML rule'ları ekleyin ve config'ten prompt, credential, sensitive-file ve timeout sözlüklerini genişletin.
  - **Tek komut arayüzü:** ölü kod, güvenlik, sırlar, bağımlılık, kalite, teknik borç, agent incelemesi ve AI savunması komutları aynı CLI'ı paylaşır.
  
  ## Kurulum Seçenekleri
  
  ```bash
  # Temel statik analiz
  pip install skylos
  
  # LLM destekli agent workflow'ları
  pip install "skylos[llm]"
  
  # Tüm yayınlanan isteğe bağlı ekstralar
  pip install "skylos[all]"
  ```
  
  Container image'ı:
  
  ```bash
  docker pull ghcr.io/duriantaco/skylos:latest
  docker run --rm -v "$PWD":/work -w /work ghcr.io/duriantaco/skylos:latest . --json --no-provenance
  ```
  
  Kaynak kurulumları, container kullanımı ve isteğe bağlı bağımlılıklar için [Kurulumu](https://docs.skylos.dev/installation) görün.
  
  ## Şablonları ve Vibe Kontrolleri Yapılandırın
  
  `skylos init` çalıştırarak bu bölümleri `pyproject.toml`a ekleyin:
  
  ```toml
  [tool.skylos.templates]
  # security = ".skylos/templates/security.md"
  # quality = ".skylos/templates/quality.md"
  # security_audit = ".skylos/templates/security_audit.md"
  # review = ".skylos/templates/review.md"
  
  [tool.skylos.vibe]
  extra_phantom_names = ["verify_enterprise_auth"]
  extra_phantom_decorators = ["tenant_admin_required"]
  extra_credential_names = ["tenant_signing_secret"]
  extra_network_timeout_calls = ["vendor_sdk.fetch"]
  ```
  
  Şablon dosyaları Skylos'un yerleşik promptlarını genişletir; JSON-yalnızca çıktı kontratını veya güvenilir olmayan kod güvenlik kurallarını değiştirmezler. Vibe sözlüğü uzantıları, ekiplerin Skylos'u yerel sahte-auth yardımcıları, proje credential adları, sensitive dosyaları ve timeout ayarlaması gereken network çağrıları hakkında öğretmelerini sağlar.
  
  ## Dil Desteği
  
  | Dil | Ölü Kod | Güvenlik | Kalite | Notlar |
  |:---|:---:|:---:|:---:|:---|
  | Python | Evet | Evet | Evet | en güçlü kapsama; framework farkında statik analiz ve isteğe bağlı tracing |
  | TypeScript / JavaScript | Evet | Evet | Evet | Tree-sitter parsing, package graph reachability, framework conventions |
  | Java | Evet | Evet | Evet | Tree-sitter parsing ve yapılandırılmış güvenlik-akış analizi |
  | Go | Evet | Kısmi | Kısmi | ölü-kod ve seçilmiş güvenlik benchmark kapsamı |
  | PHP | Evet | Evet | Kısmi | PHP parser kapsamı artı taint-stili güvenlik sink'leri ve kaynakları |
  | Rust | Evet | Evet | Kısmi | Rust parser kapsamı artı güvenlik sink/kaynak kontrolleri |
  | Dart | Evet | Evet | Kısmi | Dart parser kapsamı artı seçilmiş güvenlik sink'leri ve kaynakları |
  | C# | Evet | Evet | Kısmi | C# sembol kapsamı artı seçilmiş ASP.NET, process, SQL, HTTP ve file sink'ler |
  | Shell | Hayır | Evet | Kısmi | command injection, SSRF ve path traversal için shell-script güvenlik kontrolleri |
  
  Rule aileleri ve scanner kapsamı için [Rules Referansını](https://docs.skylos.dev/rules-reference) görün.
  
  ## Config ve Deployment Desteği
  
  | Yüzey | Dosyalar | Güvenlik Kapsamı |
  |:---|:---|:---|
  | GitHub Actions | `.github/workflows/*.yml`, `.github/workflows/*.yaml`, `action.yml`, `action.yaml` | tehlikeli tetikleyiciler, token izinleri, sabitlemeyen action'lar, şablon injection'ı, sırlar, OIDC, cache ve artifact policy'si |
  | GitLab CI | `.gitlab-ci.yml` | mutable image'lar, sabitlemeyen include'lar, literal sırlar, güvenilir olmayan eval, Docker-in-Docker, OIDC, cache, timeout ve runner-tag policy'si |
  | Edge Docker Compose | `compose*.yml`, `compose*.yaml`, `docker-compose*.yml`, `docker-compose*.yaml` | ayrıcalıklı container'lar, geniş host cihaz/kontrol mount'ları, GPU/cihaz runtime'ı ve host networking'i |
  | Edge systemd | `*.service` | root edge servisleri, mutable `ExecStart` yolları, eksik sandboxing, geniş yetenekler ve geniş cihaz erişimi |
  
  ## Kıyaslama Snapshot'ı
  
  Skylos, ölü kod, güvenlik, kalite ve agent incelemesi için kontrol edilmiş regresyon kıyaslamalarına sahiptir. Bunlar katı regresyon kapıları olup, herhangi bir aracın evrensel olarak en yeni çağda olduğunun geniş kanıtı değildir.
  
  | Suite | Mevcut Skylos Sonucu | Baseline |
  |:---|:---|:---|
  | Ölü kod regresyonu | 16 case, TP=36 FP=0 FN=0 TN=59, skor 100.0 | Ruff skor 62.67; Vulture son yerel rerun'da kurulu değil |
  | Güvenlik regresyonu | 56 case, TP=35 FP=0 FN=0 TN=23, skor 100.0 | Bandit skor 47.14 Python uygulanabilir case'ler üzerinde |
  | Kalite regresyonu | 13 case, skor 100.0 | yalnızca regresyon kapısı |
  | Agent incelemesi | 25 case, skor 100.0 | yalnızca regresyon kapısı |
  
  Donmuş `golden-v0.2` öne çıkanları:
  
  | Donmuş Suite | Skylos Sonucu | Uyarı |
  |:---|:---|:---|
  | Ölü kod tohumlanan dev | genel skor 96.28; TS/JS/Go/Java skor 100.0; Python skor 93.33 | Python kalıntıları etiket-inceleme öğeleridir |
  | Güvenlik tohumlanan dev | genel skor 96.52; bir Python `urljoin` yanlış pozitifiyle tam recall | etiket gözden geçirilmelidir |
  | OWASP Java güvenlik dev | TP=105 FP=0 FN=15 TN=120, skor 94.37 | request-wrapper, LDAP, XPath ve property weak-hash boşlukları kalır |
  | Kalite tohumlanan dev | TP=1 FP=0 FN=0 TN=1, skor 100.0 | yalnızca bir tohumlanan case |
  
  Metodoloji, komutlar, rekabet eden satırlar ve uyarılar için [BENCHMARK.md](https://github.com/duriantaco/skylos/blob/HEAD/BENCHMARK.md)'i görün.
  
  ## Proje Kanıtı
  
  Skylos destekli ölü-kod temizleme PR'ları
  [Black](https://github.com/psf/black/pull/5041),
  [NetworkX](https://github.com/networkx/networkx/pull/8572),
  [Optuna](https://github.com/optuna/optuna/pull/6547),
  [mitmproxy](https://github.com/mitmproxy/mitmproxy/pull/8136),
  [pypdf](https://github.com/py-pdf/pypdf/pull/3685),
  [beets](https://github.com/beetbox/beets/pull/6473) ve
  [Flagsmith](https://github.com/Flagsmith/flagsmith/pull/6953) projeleriyle merge edilmiştir. Bunlar kabul edilen temizleme PR'ları olup, proje onaylamaları değildir. [Gerçek Dünya Sonuçlarını](https://github.com/duriantaco/skylos/blob/HEAD/REAL_WORLD_RESULTS.md) görün.
  
  <a id="star-authenticity-audit"></a>
  
  26 Nisan 2026'da yerel Astronomer taraması 420 stargazer'ı hesapladı ve **genel güven: A** döndürdü. StarGuard ayrıca **düşük sahte-star riski** bildirdi.
  
  ## İntegrasyonlar
  
  | İntegrasyon | Link | Amaç |
  |:---|:---|:---|
  | GitHub Action | [GitHub Action](https://github.com/duriantaco/skylos/blob/HEAD/action.yml) | PR kapıları, annotation'lar ve CI zorlaması |
  | VS Code uzantısı | [VS Code uzantısı](https://github.com/duriantaco/skylos/blob/HEAD/editors/vscode/README.md) | editör içinde bulgular ve AI destekli düzeltmeler |
  | MCP server'ı | [MCP setup](https://docs.skylos.dev/mcp-server) | Skylos taramalarını AI agent'leri ve coding asistan'larına maruz bırakın |
  | Docker image'ı | [Kurulum](https://docs.skylos.dev/installation) | Skylos'u yerel Python kurulumu olmadan çalıştırın |
  | Skylos Cloud | [Cloud workflow'u](https://docs.skylos.dev/cloud-workflow) | isteğe bağlı yükleme ve dashboard workflow'ları |
  
  CLI'den bir GitHub Actions workflow'u oluşturun:
  
  ```bash
  skylos cicd init --upload
  skylos cicd init --upload --scan-path apps/api
  ```
  
  Oluşturulan yükleme workflow'u GitHub OIDC kullanır, PR head commit/branch metadata'sını gönderir ve `--scan-path` aracılığıyla monorepo alt projelerini destekler.
  
  ## Doküman Haritası
  
  | İhtiyaç | Bunu Okuyun |
  |:---|:---|
  | Kurulum seçenekleri, kaynak kurulum ve Docker | [Kurulum](https://docs.skylos.dev/installation) |
  | İlk tarama ve temel workflow'lar | [Hızlı Başlangıç](https://docs.skylos.dev/quick-start) |
  | CLI komutları, flag'ler ve örnekler | [CLI Referansı](https://docs.skylos.dev/cli-reference) |
  | CLI çıktı modları, güzel raporlar ve TUI kontrolleri | [CLI Çıktı Modları](https://github.com/duriantaco/skylos/blob/HEAD/docs/cli-output.md) |
  | CI setup, PR kapıları, annotation'lar ve branch koruması | [CI/CD](https://docs.skylos.dev/ci-cd) |
  | Ölü-kod davranışı ve framework farkındalığı | [Ölü Kod Tespiti](https://docs.skylos.dev/dead-code-detection) |
  | Güvenlik taraması ve taint analizi | [Güvenlik Analizi](https://docs.skylos.dev/security-analysis) |
  | Rule ID ön ekleri ve ürün terminolojisi | [Rule Sözlüğü](https://github.com/duriantaco/skylos/blob/HEAD/dictionary.md) |
  | Agent tarama, doğrulama, düzeltme ve model setup'ı | [AI Özellikleri](https://docs.skylos.dev/ai-features) |
  | AI savunması kontrolleri ve LLM güvenlik önlemleri | [AI Savunması](https://docs.skylos.dev/ai-defense) |
  | MCP server'ı setup'ı | [MCP Server'ı](https://docs.skylos.dev/mcp-server) |
  | Gerçek dünya merge edilmiş temizleme PR'ları | [Gerçek Dünya Sonuçları](https://github.com/duriantaco/skylos/blob/HEAD/REAL_WORLD_RESULTS.md) |
  | Baseline'lar, filtreleme, bastırma ve whitelist'ler | [Konfigürasyon](https://docs.skylos.dev/configuration) |
  | Smart tracing | [Smart Tracing](https://docs.skylos.dev/smart-tracing) |
  | Rule aileleri ve dil desteği | [Rules Referansı](https://docs.skylos.dev/rules-reference) |
  | Bulut yüklemeleri ve dashboard akışı | [CLI to Dashboard](https://docs.skylos.dev/cloud-workflow) |
  | VS Code uzantısı | [VS Code Uzantısı](https://docs.skylos.dev/vscode) |
  | Kıyaslamalar ve metodoloji | [BENCHMARK.md](https://github.com/duriantaco/skylos/blob/HEAD/BENCHMARK.md) |
  | Güvenlik politikası | [SECURITY.md](https://github.com/duriantaco/skylos/blob/HEAD/SECURITY.md) |
  | Release süreci | [RELEASE_WORKFLOW.md](https://github.com/duriantaco/skylos/blob/HEAD/RELEASE_WORKFLOW.md) |
  | Katkı öncelikleri | [ROADMAP.md](https://github.com/duriantaco/skylos/blob/HEAD/ROADMAP.md) |
  | Katkı Sağlama | [CONTRIBUTING.md](https://github.com/duriantaco/skylos/blob/HEAD/CONTRIBUTING.md) |
  
  ## Sık Sorulan Sorular
  
  **Skylos, Bandit, Semgrep, CodeQL veya Vulture'ün yerine geçer mi?**
  
  Hayır. Skylos onlarla yan yana çalışabilir. Framework farkında ölü-kod sinyali, PR gating, AI çağı regresyon kontrolleri ve ölü kod, güvenlik, sırlar ve kalite arasında birleşik workflow'a odaklanır.
  
  **Skylos bir LLM gerektiriyor mu?**
  
  Hayır. Temel statik analiz API anahtarları olmadan yerel çalışır. LLM özellikleri `skylos[llm]` ve agent komutları aracılığıyla isteğe bağlıdır.
  
  **Bunu yalnızca değişen kod üzerinde kullanabilir miyim?**
  
  Evet. `skylos . -a --diff origin/main` yerel olarak kullanın veya CI kapılarını yeni bulgulara odaklanacak şekilde yapılandırın.
  
  **Bilinçli dinamik kodu nasıl ele almalıyım?**
  
  Baseline'lar, whitelist'ler, satır içi bastırmalar veya runtime tracing kullanın. [Konfigürasyon dokümanlarını](https://docs.skylos.dev/configuration) ve [smart tracing dokümanlarını](https://docs.skylos.dev/smart-tracing) görün.
  
  ## Katkı Sağlama ve Destek
  
  - Güvenlik sorunlarını [SECURITY.md](https://github.com/duriantaco/skylos/blob/HEAD/SECURITY.md) aracılığıyla bildirin.
  - Minimal repro'larla bug'lar ve yanlış-pozitif raporları açın.
  - Yararlı katkı alanları için [ROADMAP.md](https://github.com/duriantaco/skylos/blob/HEAD/ROADMAP.md) kontrol edin.
  - Bir pull request göndermeden önce [CONTRIBUTING.md](https://github.com/duriantaco/skylos/blob/HEAD/CONTRIBUTING.md) okuyun.
  - Proje kalitesi ve kapı beklentileri için [QUALITY.md](https://github.com/duriantaco/skylos/blob/HEAD/QUALITY.md)'yi görün.
  - Topluluk desteği için [Discord](https://discord.gg/Ftn9t9tErf)'a katılın.
  
  ## Lisans
  
  Skylos, [Apache License 2.0](https://github.com/duriantaco/skylos/tree/HEAD/LICENSE) altında lisanslanmıştır.
  
  <!-- mcp-name: io.github.duriantaco/skylos -->
---

<div align="center">
    
    <h1>Skylos</h1>
    <p><strong>Checks what your coding agent did before you merge.</strong></p>

[![PyPI version](https://img.shields.io/pypi/v/skylos)](https://pypi.org/project/skylos/)
![PyPI - Python Version](https://img.shields.io/pypi/pyversions/skylos)
![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)
[![codecov](https://codecov.io/gh/duriantaco/skylos/branch/main/graph/badge.svg)](https://codecov.io/gh/duriantaco/skylos)
![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/oha.skylos-vscode-extension)
[![MCP Toplist](https://mcptoplist.com/badge/io.github.duriantaco%2Fskylos.svg)](https://mcptoplist.com/server/io.github.duriantaco%2Fskylos)

[Command Groups](#command-groups) · [Quick Start](#quick-start) · [Skylos Cloud](#skylos-cloud) · [Docs & Guides](https://github.com/duriantaco/skylos/blob/HEAD/docs/README.md) · [Website](https://skylos.dev) · [VS Code](https://github.com/duriantaco/skylos/blob/HEAD/editors/vscode/README.md) · [Discord](https://discord.gg/Ftn9t9tErf)

**English** | [Deutsch](https://github.com/duriantaco/skylos/blob/HEAD/docs/i18n/README.de.md) | [简体中文](https://github.com/duriantaco/skylos/blob/HEAD/docs/i18n/README.zh-CN.md)

</div>

## What is Skylos?

Skylos is a free, open-source (Apache-2.0) checker for projects where coding agents such as Claude Code, Codex and Cursor write some of the code. It does three jobs:

- **Is the agent really done?** `skylos done` runs your tests itself and fails the branch if tests were deleted or skipped, or if code was written only to pass them.
- **Dead code.** `skylos .` finds functions, classes, imports and variables that nothing uses. It knows most of what frameworks such as Django, FastAPI, Flask and pytest call on their own.
- **Security.** `skylos . -a` also looks for injection bugs, hard-coded secrets, vulnerable dependencies and packages that don't exist.

It runs on your machine, inside your agent's loop and as a pull request check. You don't need an account, an API key or an LLM.

## Quick start

```bash
pip install skylos
skylos . -a          # run every check; your code stays on your machine
```

---

## Command groups

Skylos has commands for local scanning, coding-agent guardrails, CI gates, release checks, and Skylos Cloud. Everything is split into **8 groups** so you always know where to look:

| # | Group | What it is used for | Key commands | Guide |
|---:|---|---|---|---|
| **1** | [**Start Here & Daily Workflow**](#1-start-here--daily-workflow) | Set up a repository once and open one local page for your codebase map, changes, and check runs every day. | `skylos setup`, `skylos open`, `skylos doctor`, `skylos commands`, `skylos tour` | [Tutorial](https://github.com/duriantaco/skylos/blob/HEAD/docs/workflow.md) |
| **2** | [**Code Scanning, Cleanup & Reports**](#2-code-scanning-cleanup--reports) | Scan code locally for dead code, security flaws, secrets, vulnerable packages, quality issues, import cycles, and tech debt. | `skylos .`, `skylos . -a`, `skylos lint`, `skylos debt`, `skylos report`, `skylos explain`, `skylos graph`, `skylos secrets-history`, `skylos sbom`, `skylos clean`, `skylos cleanup`, `skylos review`, `skylos suite` | [All commands](https://github.com/duriantaco/skylos/tree/HEAD/docs/commands.md#2-code-scanning-cleanup--reports) |
| **3** | [**Coding Agent Guardrails**](#3-coding-agent-guardrails) | Check Claude Code, Codex, and Cursor while they work, block fake package installs and secret reads, and verify when they say "done". | `skylos agent install-hooks`, `skylos done`, `skylos verify`, `skylos stack`, `skylos hook`, `skylos agent harden`, `skylos agent recap`, `skylos mcp`, `skylos contract`, `skylos provenance` | [Agent hooks](https://github.com/duriantaco/skylos/blob/HEAD/docs/agent-hooks.md) · [Done gate](https://github.com/duriantaco/skylos/blob/HEAD/docs/done-gate.md) |
| **4** | [**AI Review & AI App Safety**](#4-ai-review--ai-app-safety) | Run optional LLM audits and dead-code reviews, or check guardrails and runtime behavior of AI/LLM apps you build. | `skylos discover`, `skylos defend`, `skylos agent init`, `skylos agent test`, `skylos agent scan`, `skylos agent verify`, `skylos agent audit`, `skylos agent remediate`, `skylos key` | [AI review](https://github.com/duriantaco/skylos/blob/HEAD/docs/ai-review.md) · [AI app safety](https://github.com/duriantaco/skylos/blob/HEAD/docs/agent-verification.md) |
| **5** | [**CI/CD & Pull Request Gates**](#5-cicd--pull-request-gates) | Block failing PRs, post inline review comments, require human approval on risky edits, and check Postgres migrations in CI. | `skylos cicd init`, `skylos cicd gate`, `skylos cicd review`, `skylos cicd annotate`, `skylos cicd risk-review`, `skylos cicd postgres-check` | [First gated PR](https://github.com/duriantaco/skylos/blob/HEAD/docs/first-gated-pr.md) · [CI platforms](https://github.com/duriantaco/skylos/blob/HEAD/docs/ci-platforms.md) |
| **6** | [**Release, Containers & External Scanners**](#6-release-containers--external-scanners) | Check built GPU artifacts, scan pinned container images, verify signed Cloud verdicts before deploy, and compare other scanners. | `skylos preflight`, `skylos image scan`, `skylos verify-verdict`, `skylos ingest`, `skylos compare` | [Release commands](https://github.com/duriantaco/skylos/tree/HEAD/docs/commands.md#6-release-containers--external-scanners) |
| **7** | [**Config, Baselines & Utilities**](#7-config-baselines--utilities) | Set up config files, freeze existing debt in a baseline, whitelist symbols, manage rules and cache, or migrate from Sonar. | `skylos init`, `skylos baseline`, `skylos whitelist`, `skylos rules`, `skylos cache`, `skylos badge`, `skylos sonar import`, `skylos feedback` | [All commands](https://github.com/duriantaco/skylos/tree/HEAD/docs/commands.md#7-config-baselines--utilities) |
| **8** | [**Skylos Cloud (Optional)**](#skylos-cloud) | View scans in a team web dashboard, enforce shared PR gates and policies, track decisions, and generate compliance reports. | `skylos cloud`, `skylos login`, `skylos whoami`, `skylos project`, `skylos sync`, `skylos upload --retry`, `skylos credits` | [Cloud guide](https://github.com/duriantaco/skylos/blob/HEAD/docs/skylos-cloud.md) |

> Need the full command-by-command breakdown? See **[All Commands by Group](https://github.com/duriantaco/skylos/blob/HEAD/docs/commands.md)** or run `skylos commands`.

---

## See it work

A 20-line Flask app scanned with every check (`skylos . -a --format concise`):

```text
app.py:15  SKY-D211  Possible SQL injection: tainted or string-built query.
app.py:5  SKY-L012  Import from local module 'billing' requests 'issue_refund', but that name is not defined or re-exported there.
app.py:8  SKY-S101  Potential stripe secret detected
requirements.txt:1  SKY-SCA-GHSA-68rp-wp8r-4726  flask@3.1.2: Flask session does not add `Vary: Cookie` header when accessed in some ways
billing.py:1  SKY-U001  unused function: charge_card
```

Every finding names the file, line, and rule ID. Security findings include source-to-sink trace paths; `--format json` outputs the full evidence.

---

## 1. Start Here & Daily Workflow

Use two commands for day-to-day work with or without coding agents:

```bash
skylos setup    # once per repo: connects agent hooks/MCP, tests, PR check, and code map
skylos open     # every day: opens one local page with your code diagram, change map, and check runs
```

Check your installation and active config anytime with `skylos doctor`, or run `skylos tour` for a quick walkthrough. See the [Setup-to-PR Tutorial](https://github.com/duriantaco/skylos/blob/HEAD/docs/workflow.md).

---

## 2. Code Scanning, Cleanup & Reports

No account or LLM required. Everything runs locally:

```bash
skylos .                         # dead code (fast, default)
skylos . -a                      # every check: security, secrets, dependencies, quality, AI-code mistakes
skylos . -a --diff origin/main   # only findings on changed lines
skylos . --coverage-report coverage.xml --min-new-coverage 80 --diff origin/main --gate
skylos . --duplication --max-new-duplication 3 --diff origin/main --gate
skylos . --gate                  # fail the build when local gate limits are exceeded
skylos . --format pretty         # grouped report with code snippets (also: concise, json, sarif)
skylos . --tui                   # keyboard-driven terminal triage
skylos lint                      # local import cycles and configured architecture layers
skylos debt .                    # technical-debt score and hotspot ranking
skylos report .                  # write a shareable one-page HTML or Markdown report
skylos secrets-history .         # scan local Git commit history for leaked credentials
skylos sbom .                    # export CycloneDX 1.6 or SPDX 2.3 SBOM offline
skylos clean . --dry-run         # preview Python dead-code removal (--apply writes edits)
skylos cleanup . --top 5         # prioritized fix queue for you or a coding agent
```

Step through saved security traces with `skylos explain REPORT.json --interactive`, explore call graphs with `skylos graph`, or record local triage decisions with `skylos review`. Have custom decorators, plugin folders, or repo-specific conventions? See [Configuration & Repo Conventions](https://github.com/duriantaco/skylos/blob/HEAD/docs/configuration.md) or run `skylos whitelist --suggest`. See [CLI Output Modes](https://github.com/duriantaco/skylos/blob/HEAD/docs/cli-output.md) and [All Commands — Group 2](https://github.com/duriantaco/skylos/tree/HEAD/docs/commands.md#2-code-scanning-cleanup--reports).

### What Skylos catches

| Category | Examples |
|---|---|
| AI-code mistakes | Imports of missing functions, invented package APIs, fake/typosquatted packages, impossible versions, unfinished stubs, removed controls |
| Security flaws | SQL injection, XSS, SSRF, path traversal, command injection, unsafe deserialization, ReDoS |
| Secrets | API keys, tokens, private credentials, high-entropy strings, leaked secrets in git history |
| Dependencies | Known CVEs, static reachability (Python, JS/TS, Go, Rust), malicious packages, license policy, offline SBOM |
| Quality | Complexity, deep nesting, duplicate branches, long functions, inconsistent returns, import cycles |
| Test coverage | Overall and refactor-aware new-code line coverage from LCOV, Cobertura, JaCoCo, Go `coverprofile`, and OpenCover ([guide](https://github.com/duriantaco/skylos/blob/HEAD/docs/test-coverage.md)) |
| Code duplication | Multi-language copy-paste detection with overall and refactor-aware new-code limits ([guide](https://github.com/duriantaco/skylos/blob/HEAD/docs/code-duplication.md)) |
| Dead code | Unused functions, classes, imports, files, and dependencies (framework-aware: FastAPI, Django, Flask, Next.js, React, Laravel, ...) |
| CI/CD & deployment | Risky GitHub Actions and GitLab CI, Dockerfiles, Docker Compose, systemd, Kubernetes |
| LLM apps | Unsafe tool use, prompt-injection exposure, missing output validation |

Every rule: [Rules Reference](https://docs.skylos.dev/rules-reference) and [Rule Dictionary](https://github.com/duriantaco/skylos/blob/HEAD/dictionary.md).

---

## 3. Coding Agent Guardrails

Use the [Skylos plugin](https://github.com/duriantaco/skylos/blob/HEAD/plugins/skylos/README.md) with Claude Code, Codex
or Antigravity to scan a project, review a diff or run the Done check.
Installing the plugin leaves automatic hooks off.

### Real-time agent hooks

[Agent hooks](https://github.com/duriantaco/skylos/blob/HEAD/docs/agent-hooks.md) check edits, secret reads, package installs and Git commands while your agent works. Choose the command for your agent. If you use Claude Code `/steward`, [set up PR watches first](https://github.com/duriantaco/skylos/tree/HEAD/docs/hooks/install.md#claude-code-pr-watches).

```bash
skylos agent install-hooks            # Claude Code
skylos agent install-hooks --codex    # Codex
skylos agent install-hooks --cursor   # Cursor
```

Run `skylos doctor` to [check the installation](https://github.com/duriantaco/skylos/tree/HEAD/docs/hooks/install.md#check-the-hooks). In Codex, trust the entries in `/hooks`.

[Fix a blocked edit](https://github.com/duriantaco/skylos/blob/HEAD/docs/hooks/edits.md) · [Review a blocked install](https://github.com/duriantaco/skylos/blob/HEAD/docs/hooks/packages.md) · [Harden agent settings](https://github.com/duriantaco/skylos/tree/HEAD/docs/hooks/config.md#harden-agent-settings) · [Troubleshoot hooks](https://github.com/duriantaco/skylos/blob/HEAD/docs/hooks/troubleshooting.md)

### Verify the agent is really done

```bash
skylos done --base main
```

The [Done gate](https://github.com/duriantaco/skylos/blob/HEAD/docs/done-gate.md) compares your branch with `main` and runs your tests. It checks for deleted or skipped tests, weaker settings and code that hard-codes test answers. Run `skylos done receipt` to see [what passed and what blocked](https://github.com/duriantaco/skylos/blob/HEAD/docs/done/receipts.md).

Done reads settings from `main`. It detects pytest automatically. For other runners, [set the test command and JUnit report path](https://github.com/duriantaco/skylos/tree/HEAD/docs/done/settings.md#test-results). If tests read expected answers from files, [protect those fixtures](https://github.com/duriantaco/skylos/blob/HEAD/docs/done/fixtures.md).

To check each PR, use the [Skylos Done action](https://github.com/duriantaco/skylos-done) or [copy the workflow](https://github.com/duriantaco/skylos/blob/HEAD/docs/done/ci.md).

[More agent commands](https://github.com/duriantaco/skylos/tree/HEAD/docs/commands.md#3-coding-agent-guardrails) · `skylos verify` for static AI-code checks · [`skylos done replay`](https://github.com/duriantaco/skylos/blob/HEAD/docs/regression-replay-prototype.md) for regression tests · `skylos stack` for stacked PRs · `skylos contract` for project contracts

---

## 4. AI Review & AI App Safety

### Check the AI/LLM apps you build (no LLM needed)

```bash
skylos discover .                            # list LLM calls, agent tools, and prompt sites
skylos defend .                              # score guardrails (OWASP LLM & Agentic Top 10)
skylos defend . --fail-on critical           # CI gate
skylos defend . --format md -o evidence.md   # shareable evidence report
skylos agent init && skylos agent test       # runtime behavior contract testing for your agent
```

### Optional LLM-assisted code review (`pip install "skylos[llm]"`)

```bash
skylos key add                 # store your model provider key locally
skylos . -a --ai-review        # AI double-check of unused code and Python security findings
skylos agent scan .            # hybrid static + LLM scan
skylos agent verify .          # LLM (or --dead-code-review jev) review of dead-code candidates
skylos agent security-deep .   # staged deep security audit
skylos agent remediate .       # scan and propose/apply fixes
```

See [Agent Verification](https://github.com/duriantaco/skylos/blob/HEAD/docs/agent-verification.md), [Agent Behavior Testing](https://github.com/duriantaco/skylos/blob/HEAD/docs/agent-behavior-testing.md), [AI Review](https://github.com/duriantaco/skylos/blob/HEAD/docs/ai-review.md), and [Dead-Code Review](https://github.com/duriantaco/skylos/blob/HEAD/docs/dead-code-review.md).

---

<a id="cicd"></a>

## 5. CI/CD & Pull Request Gates

Block failing pull requests with no account or token needed:

```bash
git checkout -b add-skylos-gate
skylos cicd init --no-upload
git add .github/workflows/skylos.yml
git commit -m "Add Skylos pull request gate"
git push -u origin add-skylos-gate
```

`skylos cicd init` supports GitHub Actions, GitLab CI, Jenkins, Bitbucket Pipelines, Azure Pipelines, and CircleCI ([all CI platforms](https://github.com/duriantaco/skylos/blob/HEAD/docs/ci-platforms.md)).

- **Default gate:** Always fails on critical security issues, hard-coded secrets, and critical AI-code mistakes; other findings fail above your `[tool.skylos.gate]` limits (read from the base branch so PRs cannot loosen their own gate).
- **Human sign-off on risky PRs:** Add `--risk-review` (`skylos cicd risk-review`) to require a human approval whenever a PR deletes tests, removes auth checks, changes dependencies, touches migrations, or weakens CI ([Risk Review](https://github.com/duriantaco/skylos/blob/HEAD/docs/risk-review.md)).
- **Other CI commands:** `skylos cicd gate`, `skylos cicd review` (inline PR comments), `skylos cicd annotate`, and `skylos cicd postgres-check`.

Walkthrough: [Your First Gated PR](https://github.com/duriantaco/skylos/blob/HEAD/docs/first-gated-pr.md).

---

## 6. Release, Containers & External Scanners

Run final checks before shipping artifacts or compare Skylos against existing tools:

```bash
skylos preflight                                           # check a built GPU artifact against .skylos/gpu-targets.yml
skylos image scan IMAGE@sha256:<digest> --platform linux/amd64   # scan a pinned container image with Trivy
skylos verify-verdict bundle.json --require-passed         # verify a signed Skylos Cloud deploy verdict
skylos ingest trivy --input trivy.json                     # import external Trivy or Claude Security reports
skylos compare . --against existing.sarif                  # compare Skylos side-by-side with another scanner
```

See [Verify a Signed Verdict](https://github.com/duriantaco/skylos/blob/HEAD/docs/verify-verdict.md), [Container Image Reports](https://github.com/duriantaco/skylos/blob/HEAD/docs/container-image-reports.md), and [Scanner Comparison](https://github.com/duriantaco/skylos/blob/HEAD/docs/scanner-comparison.md).

---

## 7. Config, Baselines & Utilities

`skylos init` creates a starter config in `pyproject.toml`. Projects without one can use `skylos.toml`:

```toml
# skylos.toml (use [tool.skylos.*] in pyproject.toml)
exclude = ["generated", "dist"]

[dead_code]
# Entrypoints are reachability roots: helpers they call stay live too.
entrypoint_paths = ["plugins/**/*.py"]

[[dead_code.entrypoints]]
decorators = ["my_app.task"]
reason = "registered by internal task runner"

[overrides."tools/cli/**"]
ignore = ["SKY-D212"]
reason = "local developer CLI intentionally runs user-selected tools"

[gate]
max_high = 5
max_quality = 10
max_ai_defects = 10

[done]
test_command = "npm test"
```

### Handling repo-specific false positives (without tons of inline ignores)

| Situation | Recommended fix |
|---|---|
| A worker or external tool loads a symbol that looks unused | Confirm the launch target. Run `skylos whitelist --suggest .` and add the [exact entrypoint](https://github.com/duriantaco/skylos/tree/HEAD/docs/configuration.md#celery-workers-and-schedulers) to the project config. A single Celery app can get a suggestion. |
| Burst of findings from one folder, decorator, or class | Run `skylos whitelist --suggest` (or `-a`) to generate 1 config rule |
| Custom decorators, base classes, or plugin/demo modules | Declare `dead_code.entrypoints`, `entrypoint_paths`, `entrypoint_modules`, or `non_library_dirs` |
| One folder exempt from a specific rule (e.g. a local CLI) | Add `[tool.skylos.overrides."path/**"]` with `ignore` / `whitelist` and `reason` |
| Legacy findings on an existing codebase | Run `skylos baseline .` then scan with `--baseline` (or `--diff origin/main`) |
| 1–3 one-off symbols or lines | `skylos whitelist <name> --reason "..."` or `# skylos: ignore[SKY-D211] why it is safe` |

Full guide with copy-paste examples: **[Configuration & Repo Conventions](https://github.com/duriantaco/skylos/blob/HEAD/docs/configuration.md)**.

- **Other utilities:** `skylos whitelist --show|--suggest`, `skylos rules`, `skylos cache stats|clear`, `skylos badge`, `skylos sonar import` (exclusions, coverage paths, `--quality-gate`, `--issues`), and `skylos feedback`.

---

<a id="skylos-cloud"></a>

## 8. Skylos Cloud (Optional)

[Skylos Cloud](https://skylos.dev) is the optional paid web platform for teams (includes a 14-day Workspace trial with no card and a Free tier). It keeps scan history across branches, enforces shared PR gates and policies, tracks team decisions, and generates compliance evidence.

### Set up in 5 steps (no token to copy)

| Step | Run or do | What happens |
|---:|---|---|
| 1 | `skylos cloud` | Opens `skylos.dev` in your browser to sign in and link a project, then scans locally and uploads findings (not your full repo). |
| 2 | Click the printed `Open:` link | Opens your scan, gate verdict, and issue details at [skylos.dev/dashboard](https://skylos.dev/dashboard). |
| 3 | `skylos cicd init` | Writes `.github/workflows/skylos.yml` and prints the git commands and GitHub App link. |
| 4 | Install the GitHub App & merge the PR | Enables verified CI uploads on every PR and push with no secret token to copy. |
| 5 | `skylos setup` | Marks the Skylos check as required on your default branch so failing PRs cannot merge. |

> Laptop uploads (`skylos cloud`) are saved as **report only** and never block merges; only verified CI scans block PRs and update the official project verdict.

### Skylos Cloud components and how to use them

| Component | What it is for | How to use it |
|---|---|---|
| **Home & Projects** | One overview of every repository's gate status, branches, and scan history. | Sign in at [skylos.dev](https://skylos.dev), add repos or run `skylos cloud`, then open any project tab (**Overview**, **Issues**, **Pull requests**, **Scans**). |
| **Pull Requests & Quality Gate** | Block failing PRs automatically and see exactly what caused a failure, including uncovered lines and duplicate blocks. | Connect CI with `skylos cicd init`. On paid plans, Admins/Owners can approve a logged **Merge anyway** override when needed. |
| **Issues & "Not Fixing"** | Track open issues across branches, assign owners, and manage approved exceptions with expiry dates. | Open any issue to inspect its trace and copy a **Fix brief**, or click **Not fixing this** to record a reason and expiry date. |
| **Supply Chain** | Monitor vulnerable dependencies, reachability, license rules, and install risks across repos. | Upload scans via CI or `skylos cloud` and review flagged packages under **Supply chain**. |
| **AI Oversight** (`Coding agents`, `AI app safety`, `Deep scans`) | Review coding-agent check runs, track LLM app guardrails, and run on-demand AI deep security scans. | Upload `skylos done` / `skylos defend` runs from CI or launch a Deep scan from the dashboard (uses credits). |
| **Policy & Governance** | Set workspace-wide or per-project blocking rules, new-issue limits, coverage and duplication limits, custom rules, and fix-by deadlines. | Configure under **Policy** (Admins/Owners), import existing Sonar quality gates, and pull rules into your repo with `skylos sync pull`. |
| **Fixes & Cleanup** | Turn findings into ready-to-paste agent fix briefs, automatic fix PRs, or weekly cleanup PRs. | Copy a **Fix brief** from an issue, or enable automatic fix / weekly cleanup PRs in project settings. |
| **Audit Evidence & Compliance Reports** | Keep an audit log of gate runs, overrides, and policy changes, and export compliance packets (e.g. SOC 2). | View logs in **Audit evidence**, generate packets in **Compliance reports** (uses credits), or verify signed verdicts with `skylos verify-verdict`. |
| **Settings, Integrations & Billing** | Manage team roles (Viewer/Member/Admin/Owner), SSO/2FA, tokens, alerts, plans, and credits. | Connect GitHub, Slack, Discord, Jira, or webhooks under **Settings**; manage plans and credits under **Billing** (or check balance with `skylos credits`). |

**Cloud CLI commands:** `skylos cloud`, `skylos login`, `skylos whoami`, `skylos project`, `skylos sync`, `skylos upload --retry`, `skylos credits`.

Full walkthrough: **[Skylos Cloud User Guide](https://github.com/duriantaco/skylos/blob/HEAD/docs/skylos-cloud.md)**.

---

## Language Support

| Language | Dead code | Security | Quality |
|---|:---:|:---:|:---:|
| Python | Yes | Yes | Yes |
| TypeScript / JavaScript | Yes | Yes | Yes |
| Java | Yes | Yes | Yes |
| Go | Yes | Partial | Partial |
| PHP | Yes | Yes | No |
| Rust | Experimental | Partial | Partial |
| Ruby | Partial | Partial | No |
| Dart | Yes | Partial | No |
| C# | Partial | Partial | Partial |
| C++ | Partial | Partial | No |
| Kotlin | Partial | Partial | No |
| Swift | Partial | Partial | No |
| Shell | No | Partial | No |
| PostgreSQL | Unused CTE chains and unreachable CASE arms | Routine search paths, grants, login roles | Query filters, counts, index migrations, foreign keys |

- Python has the deepest coverage.
- Go uses the bundled `skylos-go` engine (included in Linux, macOS 12+, and Windows wheels; elsewhere `skylos doctor` prints the build command).
- PostgreSQL `.sql` checks need `pip install "skylos[postgres]"` and `--quality --danger` (see [PostgreSQL guide](https://github.com/duriantaco/skylos/tree/HEAD/docs/handbook/intro/03-languages.md#checking-postgresql-scripts) and [benchmark](https://github.com/duriantaco/skylos/blob/HEAD/benchmarks/postgresql/README.md)).
- Dart needs `pip install "skylos[dart]"`.
- Rust dead-code checks are experimental (`skylos . --confidence 40`); Rust security checks (`--danger`) trace SQL, shell, path, HTML, SSRF, TLS, secrets, and crypto flows (see [Rust coverage benchmark](https://github.com/duriantaco/skylos/blob/HEAD/benchmarks/security/rust_coverage/README.md)).

Full matrix and per-language limits: [Language Support](https://docs.skylos.dev/language-support).

---

## Integrations

| Integration | What it does |
|---|---|
| [GitHub Action](https://github.com/duriantaco/skylos/blob/HEAD/action.yml) | Pull-request gate and optional container-image gate |
| [GitLab, Bitbucket, Azure, Jenkins, CircleCI](https://github.com/duriantaco/skylos/blob/HEAD/docs/ci-platforms.md) | Pull-request gate for other CI platforms |
| [Agent hooks](https://github.com/duriantaco/skylos/blob/HEAD/docs/agent-hooks.md) | Real-time checks for Claude Code, Codex, and Cursor |
| [MCP server](https://docs.skylos.dev/mcp-server) | Exposes Skylos scans as tools for AI assistants |
| [VS Code extension](https://github.com/duriantaco/skylos/blob/HEAD/editors/vscode/README.md) | Inline findings in your editor |
| [Skylos Cloud](https://github.com/duriantaco/skylos/blob/HEAD/docs/skylos-cloud.md) | Optional team dashboard, shared gates, policies, and compliance reports |

---

## Install options

```bash
pip install skylos              # core checks
pip install "skylos[llm]"       # optional LLM review commands
pip install "skylos[all]"       # every optional extra
```

Or run via Docker:

```bash
docker run --rm -v "$PWD":/work -w /work ghcr.io/duriantaco/skylos:latest . -a
```

More extras (`verdict`, `dart`, `postgres`) and source installs: [Installation](https://docs.skylos.dev/installation).

---

## What leaves your machine

- **Nothing goes to Skylos Cloud** unless you run `skylos cloud` or pass `--upload`. A saved login never uploads automatically, and there are no analytics.
- **Dependency checks** query OSV.dev and public package registries with package names and versions only — never source code.
- **Optional LLM commands** send code only to the model provider you configure.

Full list of network calls and how to turn them off: [Privacy and network](https://github.com/duriantaco/skylos/blob/HEAD/docs/privacy-and-network.md).

---

## Results

21 Skylos-assisted dead-code cleanup PRs have been merged into 19 open-source repositories, including [Black](https://github.com/psf/black/pull/5041), [NetworkX](https://github.com/networkx/networkx/pull/8572), [Optuna](https://github.com/optuna/optuna/pull/6547), [mitmproxy](https://github.com/mitmproxy/mitmproxy/pull/8136), and [pypdf](https://github.com/py-pdf/pypdf/pull/3685). See [Real-World Results](https://github.com/duriantaco/skylos/blob/HEAD/REAL_WORLD_RESULTS.md) and [BENCHMARK.md](https://github.com/duriantaco/skylos/blob/HEAD/BENCHMARK.md).

---

<a id="common-questions"></a>

## FAQ

**Does Skylos replace Semgrep, CodeQL, Bandit, or Vulture?**
No — it runs alongside them, adding coding-agent guardrails, framework-aware dead code, and one unified gate across security, secrets, dependencies, and quality.

**Does it need an LLM or account?**
No. All core checks run locally with no model and no account. LLM review (`skylos[llm]`) and Skylos Cloud are optional.

**Is it free?**
The CLI is free and open source (Apache-2.0). Skylos Cloud has a free tier and paid plans; see [pricing](https://skylos.dev/pricing).

**Can I scan only what my branch changed?**
Yes: `skylos . -a --diff origin/main`. Removed security controls (like a deleted auth decorator) are still caught.

**What about dynamically called code?**
Use inline ignores, a baseline, or `--trace` to record what runs. See [smart tracing](https://docs.skylos.dev/smart-tracing) and the full [FAQ](https://docs.skylos.dev/faq).

---

## Documentation

Browse every guide grouped by topic in **[Docs & Guides](https://github.com/duriantaco/skylos/blob/HEAD/docs/README.md)**, or jump straight to:

- **[All Commands by Group](https://github.com/duriantaco/skylos/blob/HEAD/docs/commands.md)** — every command in all 8 groups
- **[Setup-to-PR Tutorial](https://github.com/duriantaco/skylos/blob/HEAD/docs/workflow.md)** — `skylos setup` and `skylos open` in practice
- **[Skylos Cloud Guide](https://github.com/duriantaco/skylos/blob/HEAD/docs/skylos-cloud.md)** — every Cloud component and how to use it
- **[Agent Hooks](https://github.com/duriantaco/skylos/blob/HEAD/docs/agent-hooks.md)** & **[Done Gate](https://github.com/duriantaco/skylos/blob/HEAD/docs/done-gate.md)** — coding-agent guardrails
- **[First Gated PR](https://github.com/duriantaco/skylos/blob/HEAD/docs/first-gated-pr.md)** & **[CI Platforms](https://github.com/duriantaco/skylos/blob/HEAD/docs/ci-platforms.md)** — pull-request gates
- **[Test Coverage](https://github.com/duriantaco/skylos/blob/HEAD/docs/test-coverage.md)** & **[Code Duplication](https://github.com/duriantaco/skylos/blob/HEAD/docs/code-duplication.md)** — refactor-aware coverage and copy-paste gates
- **[CLI Output Modes](https://github.com/duriantaco/skylos/blob/HEAD/docs/cli-output.md)** — formats, TUI, and exit codes
- **[Rule Dictionary](https://github.com/duriantaco/skylos/blob/HEAD/dictionary.md)** & **[Rules Reference](https://docs.skylos.dev/rules-reference)** — all `SKY-*` rules
- **[Privacy & Network](https://github.com/duriantaco/skylos/blob/HEAD/docs/privacy-and-network.md)** — what leaves your machine

---

## Contributing

- Read [CONTRIBUTING.md](https://github.com/duriantaco/skylos/blob/HEAD/CONTRIBUTING.md) before opening a pull request.
- Report bugs with `skylos feedback` (no account needed) or open a GitHub issue.
- Report security issues through [SECURITY.md](https://github.com/duriantaco/skylos/blob/HEAD/SECURITY.md).
- Analyzer changes are regression-tested with [liveness_primer](https://github.com/mcdigman/liveness_primer) ([guide](https://github.com/duriantaco/skylos/blob/HEAD/docs/liveness-primer.md)).
- Roadmap & community: [ROADMAP.md](https://github.com/duriantaco/skylos/blob/HEAD/ROADMAP.md) · [Discord](https://discord.gg/Ftn9t9tErf).

## License

Apache License 2.0. See [LICENSE](https://github.com/duriantaco/skylos/tree/HEAD/LICENSE).

<!-- mcp-name: io.github.duriantaco/skylos -->
