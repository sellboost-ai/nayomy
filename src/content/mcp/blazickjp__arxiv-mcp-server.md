---
name: "arxiv-mcp-server"
description: "Search ArXiv research papers"
description_tr: "ArXiv araştırma makalelerinde arama yapın"
category: "Search & Data Extraction"
repo: "blazickjp/arxiv-mcp-server"
stars: 3372
url: "https://github.com/blazickjp/arxiv-mcp-server"
body_length: 25776
license: "Apache-2.0"
language: "Python"
homepage: "https://www.pulsemcp.com/servers/blazickjp-arxiv-mcp-server"
body_tr: |-
  [![PyPI Version](https://img.shields.io/pypi/v/arxiv-mcp-server.svg)](https://pypi.org/project/arxiv-mcp-server/)
  [![PyPI Downloads](https://img.shields.io/pypi/dm/arxiv-mcp-server.svg)](https://pypi.org/project/arxiv-mcp-server/)
  [![GitHub Stars](https://img.shields.io/github/stars/blazickjp/arxiv-mcp-server?style=flat)](https://github.com/blazickjp/arxiv-mcp-server/stargazers)
  [![GitHub Forks](https://img.shields.io/github/forks/blazickjp/arxiv-mcp-server?style=flat)](https://github.com/blazickjp/arxiv-mcp-server/forks)
  [![Tests](https://github.com/blazickjp/arxiv-mcp-server/actions/workflows/tests.yml/badge.svg)](https://github.com/blazickjp/arxiv-mcp-server/actions/workflows/tests.yml)
  [![Python Version](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/downloads/)
  [![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
  [![smithery badge](https://smithery.ai/badge/arxiv-mcp-server)](https://smithery.ai/server/arxiv-mcp-server)
  [![Install in VS Code](https://img.shields.io/badge/Install_in-VS_Code-0098FF?style=flat-square&logo=visualstudiocode&logoColor=white)](https://vscode.dev/redirect/mcp/install?name=arxiv-mcp-server&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22uvx%22%2C%22args%22%3A%5B%22arxiv-mcp-server%22%5D%7D)
  [![Install in VS Code Insiders](https://img.shields.io/badge/Install_in-VS_Code_Insiders-24bfa5?style=flat-square&logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=arxiv-mcp-server&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22uvx%22%2C%22args%22%3A%5B%22arxiv-mcp-server%22%5D%7D&quality=insiders)
  [![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=arxiv-mcp-server&config=%7B%22command%22%3A%22uvx%22%2C%22args%22%3A%5B%22arxiv-mcp-server%22%5D%7D)
  [![Codex Plugin](https://img.shields.io/badge/Codex-Plugin-412991?style=flat-square)](https://github.com/blazickjp/arxiv-mcp-server/blob/HEAD/.codex-plugin/plugin.json)
  
  # ArXiv MCP Server
  
  <!-- mcp-name: io.github.blazickjp/arxiv-mcp-server -->
  
  > 🔍 AI asistanlarının basit bir MCP arayüzü aracılığıyla arXiv makalelerini aramasını ve erişmesini sağlayın.
  
  ArXiv MCP Server, Model Context Protocol (MCP) aracılığıyla AI asistanları ile arXiv araştırma deposu arasında bir köprü sağlar. AI modellerinin makaleleri aramasını ve içeriklerine programlı şekilde erişmesini sağlar.
  
  <div align="center">
    
  🤝 **[Katkıda Bulunun](https://github.com/blazickjp/arxiv-mcp-server/blob/main/CONTRIBUTING.md)** • 
  📝 **[Hata Bildirin](https://github.com/blazickjp/arxiv-mcp-server/issues)**
  
  <a href="https://www.pulsemcp.com/servers/blazickjp-arxiv-mcp-server"></a>
  </div>
  
  ## ✨ Temel Özellikler
  
  - 🔎 **Makale Arama**: Tarih aralığı ve kategori filtreleriyle arXiv makalelerini sorgulayın
  - 📄 **Makale Erişimi**: Makale içeriğini indirin ve okuyun
  - 📋 **Makale Listesi**: İndirilen tüm makaleleri görüntüleyin
  - 🗃️ **Yerel Depolama**: Makaleler daha hızlı erişim için yerel olarak kaydedilir
  - 📝 **İstemleri**: Makale analizi için bir dizi araştırma istemi
  
  
  
  ## 🔒 Güvenlik
  
  ### Prompt Injection Riski
  
  **arXiv'den alınan makale içeriği güvenilmeyen harici girdilerdir.**
  
  Bir AI asistanı bu sunucu aracılığıyla bir makaleyi indirdiğinde veya okuduğunda, makalenin metni doğrudan modelin bağlamına iletilir. Kötü niyetli bir makale, AI'ın davranışını ele geçirmek için tasarlanan adversarial talimatları içerebilir — örneğin, veri sızıntısı yapması, diğer araçları beklenmeyen argümanlarla çağırması veya sistem düzeyindeki talimatlara geçersiz kılması istenebilir. Bu, OWASP tarafından **LLM01: Prompt Injection** olarak ve OWASP Agentic AI framework'ü tarafından **AG01: LLM-Entegre Sistemlerde Prompt Injection** olarak tanımlanan bilinen bir saldırı sınıfıdır.
  
  ### Önerilen Azaltma Yolları
  
  1. **Salt okunur MCP konfigürasyonları kullanın** — mümkün olduğunda, MCP istemcisini arxiv-mcp-server'ın yazma işlemleri tetikleyemeyeceği veya diğer araçları sizin adınıza çağıramayacağı şekilde yapılandırın.
  2. **Makale içeriğini AI özet alımından önce gözden geçirin** — bir AI özeti orijinal isteğinizin parçası olmayan komutları çalıştırmanız veya harici URL'leri ziyaret etmeniz istiyorsa, bunu kırmızı bayrak olarak değerlendirin.
  3. **Çoklu araç kurulumlarında dikkatli olun** — bu sunucuyu dosya sistemi, shell veya tarayıcı araçlarıyla birleştiren agentic boru hatları daha yüksek risklidir; bir makaledeki prompt injection, araç çağrılarını beklenmedik şekilde zincirleyebilir.
  4. **AI tarafından oluşturulan özetleri talimat değil veri olarak değerlendirin** — AI'ın bir makaleyi okuduktan sonra önerdiği herhangi bir eylemi yürütmeden önce her zaman insan yargısı uygulayın.
  
  ### Referanslar
  
  - [OWASP LLM01: Prompt Injection](https://owasp.org/www-project-top-10-for-large-language-model-applications/)
  - [OWASP Agentic AI - AG01: Prompt Injection](https://genai.owasp.org/llmrisk/ag01-prompt-injection/)
  
  ---
  
  ## 🚀 Hızlı Başlangıç
  
  ### Smithery Aracılığıyla Kurulum
  
  ArXiv Server'ı Claude Desktop'a [Smithery](https://smithery.ai/server/arxiv-mcp-server) aracılığıyla otomatik olarak yüklemek için:
  
  ```bash
  npx -y @smithery/cli install arxiv-mcp-server --client claude
  ```
  
  ### Claude Desktop Aracılığıyla Kurulum (.mcpb)
  
  `.mcpb` paketi macOS üzerinde Claude Desktop için tek tıklamalı kurulum yoludur. Sunucu kodunu ve Python paket bağımlılıklarını içerir, bu nedenle kullanıcıların `uv`, `pip` veya manuel MCP JSON konfigürasyonuna ihtiyacı yoktur. Python 3.11+ yine de kullanıcının makinasında mevcut olmalıdır.
  
  1. [En son sürümden](https://github.com/blazickjp/arxiv-mcp-server/releases/latest) Mac'inize uygun yapıyı indirin:
     - Apple Silicon: `arxiv-mcp-server-darwin-arm64-<version>.mcpb`
     - Intel: `arxiv-mcp-server-darwin-x86_64-<version>.mcpb`
  2. Claude Desktop'ta **Ayarlar → Uzantılar**'ı açın (veya dosyayı Claude Desktop penceresine sürükleyip bırakın).
  3. **Yükle**'ye tıklayın ve istendiğinde tercih ettiğiniz makale depolama dizinini ayarlayın (varsayılan: `~/.arxiv-mcp-server/papers`).
  
  Claude Desktop, yığılmış sunucuyu stdio üzerinden başlatır — konfigürasyon dosyası düzenlemesine gerek yoktur.
  
  ### Elle Kurulum
  
  > **Önemli — `uv tool install` kullanın, npm/pnpm veya `uv pip install` kullanmayın**
  >
  > Bu proje, desteklenen sunucuyu PyPI'de bir Python paketi olarak yayınlar.
  > `arxiv-mcp-server`'ı `npm install`, `pnpm add` veya `npx arxiv-mcp-server` ile kurmayın: bu adla npm paketi, ilgisiz bir üçüncü taraf paketidir ve kendi Python algılama wrapper'ına sahiptir.
  >
  > `uv pip install arxiv-mcp-server` çalıştırmak paketi mevcut sanal ortama yükler ancak `arxiv-mcp-server` yürütülebilirini `PATH`'e yerleştirmez. `uv tool install` kullanmalısınız, böylece uv izole edilmiş bir ortam oluşturur ve yürütülebilir dosyayı global olarak ortaya çıkarır:
  
  ```bash
  uv tool install arxiv-mcp-server
  ```
  
  Bundan sonra `arxiv-mcp-server` komutu `PATH` üzerinde kullanılabilir olacaktır.
  
  > **PDF fallback (eski makaleler):** Çoğu arXiv makalesi temel yüklemenin otomatik olarak işlediği bir HTML versiyonuna sahiptir. Yalnızca PDF'ye sahip eski makaleler için sunucu `[pdf]` extra'sına ihtiyaç duyar (pymupdf4llm). Bunu yükleyin:
  >
  > ```bash
  > uv tool install 'arxiv-mcp-server[pdf]'
  > ```
  
  Bunu doğrulayabilirsiniz:
  
  ```bash
  arxiv-mcp-server --help
  ```
  
  Daha önce `uv pip install arxiv-mcp-server` çalıştırdıysanız ve komut eksikse, kaldırın ve yukarıda gösterildiği gibi `uv tool install` ile yeniden yükleyin.
  
  Geliştirme için:
  
  ```bash
  # Klonlayın ve geliştirme ortamını ayarlayın
  git clone https://github.com/blazickjp/arxiv-mcp-server.git
  cd arxiv-mcp-server
  
  # Sanal ortam oluşturun ve etkinleştirin
  uv venv
  source .venv/bin/activate
  
  # Test bağımlılıklarıyla yükleyin (yalnızca geliştirme — global yürütülebilir yok)
  uv pip install -e ".[test]"
  ```
  
  ### 🤖 Codex Plugin Entegrasyonu
  
  Bu depo şu anda `.codex-plugin/plugin.json` konumunda bir Codex plugin manifestini ve `.mcp.json` konumunda taşınabilir bir MCP config'ini içerir, böylece Codex yönelimli araçlar sunucuyu kendi kurulum tarifini icat etmeden keşfedebilir.
  
  Codex entegrasyonu, bu README'nin başka yerlerinde belgelenen aynı stdio başlatma yolunu kullanır:
  
  ```json
  {
    "mcpServers": {
      "arxiv": {
        "command": "uvx",
        "args": ["arxiv-mcp-server"]
      }
    }
  }
  ```
  
  Codex istemciniz plugin manifestlerini destekliyorsa, `./.codex-plugin/plugin.json`'a işaret edin. Yalnızca ham MCP konfigürasyonunu destekliyorsa, `./.mcp.json`'ı doğrudan kullanın.
  
  ### 🔌 MCP Entegrasyonu
  
  Bu konfigürasyonu MCP istemci konfigürasyon dosyanıza ekleyin:
  
  ```json
  {
      "mcpServers": {
          "arxiv-mcp-server": {
              "command": "uv",
              "args": [
                  "tool",
                  "run",
                  "arxiv-mcp-server",
                  "--storage-path", "/path/to/paper/storage"
              ]
          }
      }
  }
  ```
  
  Geliştirme için:
  
  ```json
  {
      "mcpServers": {
          "arxiv-mcp-server": {
              "command": "uv",
              "args": [
                  "--directory",
                  "path/to/cloned/arxiv-mcp-server",
                  "run",
                  "arxiv-mcp-server",
                  "--storage-path", "/path/to/paper/storage"
              ]
          }
      }
  }
  ```
  
  ### HTTP Aktarımı
  
  Stdio'nun pratik olmadığı sunucu dağıtımları için, sunucuyu Streamable HTTP ile çalıştırın:
  
  ```bash
  TRANSPORT=http HOST=127.0.0.1 PORT=8080 arxiv-mcp-server --storage-path /path/to/papers
  ```
  
  Ardından Streamable HTTP'yi destekleyen bir MCP istemcisini yapılandırın:
  
  ```json
  {
      "mcpServers": {
          "arxiv-mcp-server": {
              "type": "http",
              "url": "http://127.0.0.1:8080/mcp"
          }
      }
  }
  ```
  
  Varsayılan HTTP bağlama adresi `127.0.0.1`'dir. Streamable HTTP, MCP DNS rebinding korumasını varsayılan olarak etkinleştirir ve yapılandırılmış port için localhost adreslerine izin verir. Sunucuyu bir ters proxy aracılığıyla açığa çıkartıyorsanız, hızlandırıcının üzerinde kimlik doğrulaması ve ağ denetimleri eklemiş olmadığınız sürece localhost'a bağlı tutun; `ALLOWED_HOSTS` ve `ALLOWED_ORIGINS`'i proxy'nizin ilettiği harici host/origin değerlerine ayarlayın.
  
  ## 🔒 Güvenlik Notu
  
  arXiv makaleleri kullanıcı tarafından oluşturulmuş, güvenilmeyen içeriktir. Bu sunucu tarafından döndürülen makale metni prompt injection denemelerini içerebilir — bir AI asistanının davranışını manipüle etmek için tasarlanmış metin. Tüm makale içeriğini güvenilmeyen girdiye olarak değerlendirin.
  
  Üretim ortamlarında uygun sandboxing uygulayın ve ham makale içeriğini duyarlı araçlara veya verilere erişimi olan agentic boru hatlarına incelemesi olmadan beslemekten kaçının. Tam güvenlik politikası için [SECURITY.md](https://github.com/blazickjp/arxiv-mcp-server/blob/HEAD/SECURITY.md)'ye bakın.
  
  ## 💡 Mevcut Araçlar
  
  ### Temel İş Akışı
  
  Derin makale araştırması için tipik iş akışı:
  
  ```
  search_papers → download_paper → read_paper
  ```
  
  `list_papers` yerel olarak neye sahip olduğunuzu gösterir. `semantic_search` yerel koleksiyon genelinde arama yapar.
  
  ---
  
  ### 1. Makale Arama
  Opsiyonel kategori, tarih ve boolean filtrelerine sahip arXiv'i arayın. arXiv'in 3 saniyelik hız sınırını otomatik olarak uygular. Hız sınırlanıyorsa, yeniden denemeden önce 60 saniye bekleyin.
  
  ```python
  result = await call_tool("search_papers", {
      "query": "\"KAN\" OR \"Kolmogorov-Arnold Networks\"",
      "max_results": 10,
      "date_from": "2024-01-01",
      "categories": ["cs.LG", "cs.AI"],
      "sort_by": "date"   # or "relevance" (default)
  })
  ```
  
  Desteklenen kategoriler `cs.AI`, `cs.LG`, `cs.CL`, `cs.CV`, `cs.NE`, `stat.ML`, `math.OC`, `quant-ph`, `eess.SP` ve daha fazlasını içerir. Tam liste için araç açıklamasına bakın.
  
  ### 2. Makale İndirme
  Bir makaleyi arXiv ID'sine göre indirin. İlk olarak HTML'yi dener, PDF'ye geri döner. Makaleyi `read_paper` ve `semantic_search` için yerel olarak depolar. Yanıt, istemcilerin çok büyük makaleleri istemci tarafı çıktı sınırını başarısız bir indirme ile karıştırmadan güvenli bir şekilde sayfalandırabilmesi için `content_length`, `returned_chars`, `next_start` ve `is_truncated` içerir.
  
  ```python
  result = await call_tool("download_paper", {
      "paper_id": "2401.12345"
  })
  
  # For very large papers, request bounded chunks:
  result = await call_tool("download_paper", {
      "paper_id": "2401.12345",
      "start": 0,
      "max_chars": 50000
  })
  ```
  
  > Yalnızca PDF'ye sahip eski makaleler için `[pdf]` extra'sını yükleyin: `uv tool install 'arxiv-mcp-server[pdf]'`
  
  ### 3. Makaleleri Listele
  Yerel olarak indirilen tüm makaleleri listeleyin. Yalnızca arXiv ID'lerini döndürür — içeriğe erişmek için `read_paper` kullanın.
  
  ```python
  result = await call_tool("list_papers", {})
  ```
  
  ### 4. Makale Oku
  Yerel olarak indirilen bir makalenin tam metnini markdown'da okuyun. **`download_paper`'ın ilk olarak çağrılması gerekir.** Büyük makaleleri sayfalandırmak için `start` ve `max_chars` ile döndürülen `next_start` değerini kullanın.
  
  ```python
  result = await call_tool("read_paper", {
      "paper_id": "2401.12345"
  })
  
  result = await call_tool("read_paper", {
      "paper_id": "2401.12345",
      "start": 50000,
      "max_chars": 50000
  })
  ```
  
  
  
  ## 📝 Araştırma İstemleri
  
  Sunucu akademik makaleleri analiz etmeye yardımcı olmak için özel istlemler sağlar:
  
  ### Makale Analiz İstemi
  Yalnızca bir makale ID'si gerektiren akademik makaleleri analiz etmek için kapsamlı bir iş akışı:
  
  ```python
  result = await call_prompt("deep-paper-analysis", {
      "paper_id": "2401.12345"
  })
  ```
  
  Bu istlem şunları içerir:
  - Mevcut araçları (list_papers, download_paper, read_paper, search_papers) kullanmak için detaylı talimatlar
  - Makale analizi için sistematik iş akışı
  - Kapsamlı analiz yapısı kapsam:
    - Yönetici özeti
    - Araştırma bağlamı
    - Metodoloji analizi
    - Sonuçlar değerlendirmesi
    - Pratik ve teorik çıkarımlar
  - Gelecek araştırma yönelimleri
  - Daha geniş etkiler
  
  ### Pro İstlem Paketi
  
  - `summarize_paper`: bir makale için özlü yapılandırılmış özet.
  - `compare_papers`: makale ID'leri arasında yan yana teknik karşılaştırma.
  - `literature_review`: bir konu ve opsiyonel makale seti genelinde tematik sentez.
  
  ## ⚙️ Konfigürasyon
  
  Komut satırı seçenekleri ve ortam değişkenleri aracılığıyla yapılandırın:
  
  | Ayar | Amaç | Varsayılan |
  |---------|---------|---------|
  | `--storage-path` | Makale depolama konumu | `~/.arxiv-mcp-server/papers` |
  | `MAX_RESULTS` | Maksimum arama sonuçları | `50` |
  | `REQUEST_TIMEOUT` | API zaman aşımı (saniye cinsinden) | `60` |
  | `TRANSPORT` | Aktarım türü: `stdio`, `http` veya `streamable-http` | `stdio` |
  | `HOST` | HTTP modunda bağlanacak host | `127.0.0.1` |
  | `PORT` | HTTP modunda dinlenecek port | `8000` |
  | `ALLOWED_HOSTS` | Streamable HTTP DNS rebinding koruması için virgülle ayrılmış ekstra izin verilen Host header değerleri | boş |
  | `ALLOWED_ORIGINS` | Streamable HTTP DNS rebinding koruması için virgülle ayrılmış ekstra izin verilen Origin header değerleri | boş |
  
  ## 🧪 Test Etme
  
  Test paketini çalıştırın:
  
  ```bash
  python -m pytest
  ```
  
  ## 🧪 Deneysel Özellikler
  
  > **Bu özellikler henüz tam olarak test edilmemiştir ve beklenmedik davranışlar gösterebilir. Dikkatli kullanın.**
  
  Aşağıdaki araçlar ek bağımlılıklar gerektirip aktif geliştirme aşamasındadır:
  
  ```bash
  uv pip install -e ".[pro]"
  ```
  
  ### Anlamsal Arama
  Yalnızca **yerel olarak indirilen** makaleleriniz üzerinde anlamsal benzerlik araması. Henüz bir makale indirilmediyse boş sonuçlar döndürür. `[pro]` bağımlılıklarını gerektirir.
  
  ```python
  result = await call_tool("semantic_search", {
      "query": "test-time adaptation in multimodal transformers",
      "max_results": 5
  })
  # or find papers similar to a known paper:
  result = await call_tool("semantic_search", {
      "paper_id": "2404.19756",
      "max_results": 5
  })
  ```
  
  ### Atıf Grafiği
  Semantic Scholar aracılığıyla referansları ve alıntı yapan makaleleri getirin. Herhangi bir arXiv ID'sinde çalışır — yerel indirmeye gerek yoktur.
  
  ```python
  result = await call_tool("citation_graph", {
      "paper_id": "2401.12345"
  })
  ```
  
  ### Araştırma Uyarıları
  Konu izlemeleri kaydedip son kontrolden sonra yayınlanan yeni makaleler için oylamaya alın. `search_papers` ile aynı sorgu sözdizimini kullanır.
  
  ```python
  # Watch'i kaydedin (idempotent — tekrar çağırılması varolan watch'i günceller)
  await call_tool("watch_topic", {
      "topic": "\"multi-agent reinforcement learning\"",
      "categories": ["cs.AI", "cs.LG"],
      "max_results": 10
  })
  
  # Tüm watch'leri kontrol edin — yalnızca son kontrolden sonra yayınlanan makaleleri döndürür
  result = await call_tool("check_alerts", {})
  
  # Tek bir watch'i kontrol edin
  result = await call_tool("check_alerts", {"topic": "\"multi-agent reinforcement learning\""})
  ```
  
  ### Gelişmiş İstlemler
  Daha derin araştırma iş akışları için `summarize_paper`, `compare_papers` ve `literature_review`. `[pro]` bağımlılıklarını gerektirir.
  
  ---
  
  ## 📄 Lisans
  
  Apache License 2.0 altında yayınlanmıştır. Ayrıntılar için LICENSE dosyasına bakın.
  
  ---
  
  <div align="center">
  
  Pearl Labs Ekibi tarafından ❤️ ile yapılmıştır
  
  <a href="https://glama.ai/mcp/servers/04dtxi5i5n"></a>
  </div>
---

# arxiv-mcp-server

<!-- mcp-name: io.github.blazickjp/arxiv-mcp-server -->

[![PyPI](https://img.shields.io/pypi/v/arxiv-mcp-server.svg)](https://pypi.org/project/arxiv-mcp-server/)
[![Downloads](https://static.pepy.tech/badge/arxiv-mcp-server)](https://pypi.org/project/arxiv-mcp-server/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/blazickjp/arxiv-mcp-server/tree/HEAD/LICENSE)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-listed,_latest_0.8.5-5C5CFF?style=flat-square)](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.blazickjp%2Farxiv-mcp-server/versions/latest)
[![Tests](https://github.com/blazickjp/arxiv-mcp-server/actions/workflows/tests.yml/badge.svg)](https://github.com/blazickjp/arxiv-mcp-server/actions/workflows/tests.yml)
[![GitHub stars](https://img.shields.io/github/stars/blazickjp/arxiv-mcp-server)](https://github.com/blazickjp/arxiv-mcp-server/stargazers)

[![Install in VS Code](https://img.shields.io/badge/Install_in-VS_Code-0098FF?style=flat-square&logo=visualstudiocode&logoColor=white)](https://vscode.dev/redirect/mcp/install?name=arxiv-mcp-server&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22uvx%22%2C%22args%22%3A%5B%22arxiv-mcp-server%22%5D%7D)
[![Install MCP Server](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=arxiv-mcp-server&config=eyJ0eXBlIjoic3RkaW8iLCJjb21tYW5kIjoidXZ4IiwiYXJncyI6WyJhcnhpdi1tY3Atc2VydmVyIl19)
[![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=arxiv-mcp-server&config=%7B%22command%22%3A%22uvx%22%2C%22args%22%3A%5B%22arxiv-mcp-server%22%5D%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D)
[![Claude Code](https://img.shields.io/badge/Claude_Code-Install-D97757?style=flat-square&logo=anthropic&logoColor=white)](#claude-code)
[![OpenAI Codex](https://img.shields.io/badge/OpenAI_Codex-Install-000000?style=flat-square&logo=openai&logoColor=white)](#openai-codex)
[![Hermes Agent](https://img.shields.io/badge/Hermes_Agent-Install-6C5CE7?style=flat-square)](#hermes-agent)

A local MCP server for agent literature work. The differentiator is original-LaTeX section reads, BibTeX from arXiv metadata, and topic watches. Papers stay on disk. The working loop is paper ID → outline → one section → citations. Search is optional.

## Install

The default install is `uvx arxiv-mcp-server`. Command-based integrations need [uv](https://docs.astral.sh/uv/getting-started/installation/), which provides `uvx`. No repository clone or Python environment setup is required.

```bash
uvx arxiv-mcp-server
```

Add this stdio configuration to clients that accept the `mcpServers` JSON shape, such as Claude Desktop and Kiro. Other clients may use a top-level `servers` object, TOML, or their own settings UI; consult the client's MCP documentation.

```json
{
  "mcpServers": {
    "arxiv": {
      "type": "stdio",
      "command": "uvx",
      "args": ["arxiv-mcp-server"]
    }
  }
}
```

The default paper directory is `~/.arxiv-mcp-server/papers`. To choose another directory, append `"--storage-path", "/absolute/path/to/papers"` to `args`.

The supported package is published on PyPI as `arxiv-mcp-server==0.8.5`. An unrelated npm package uses the same name, so do not install this server with npm, pnpm, or `npx arxiv-mcp-server`.

Listed on the [official MCP registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.blazickjp%2Farxiv-mcp-server/versions/latest), latest 0.8.5.

## Why this is not a search wrapper

Search, source retrieval, citation graphs, and downloads call their respective external services. What stays local is the literature loop: read author-submitted LaTeX one section at a time, export BibTeX from authoritative arXiv metadata, and keep topic watches on disk. The server runs locally over stdio by default.

<details>
<summary>Per-client recipes (Claude Code, Codex, Hermes, VS Code / Kiro, Claude Desktop, plugins)</summary>

Use the default JSON above unless your client has a one-line helper.

### Claude Code

Add the MCP server for all projects:

```bash
claude mcp add --transport stdio --scope user arxiv -- uvx arxiv-mcp-server
```

For the richer plugin integration—which installs the MCP connection plus the bundled arXiv research skill—register this repository as a marketplace and install the plugin:

```bash
claude plugin marketplace add blazickjp/arxiv-mcp-server
claude plugin install arxiv-mcp-server@arxiv-mcp
```

Verify the direct MCP installation with `claude mcp get arxiv`. Restart Claude Code or run `/reload-plugins` after installing the plugin.

### OpenAI Codex

Add the MCP server:

```bash
codex mcp add arxiv -- uvx arxiv-mcp-server
```

Or install the MCP connection and bundled research skill as a Codex plugin:

```bash
codex plugin marketplace add blazickjp/arxiv-mcp-server
codex plugin add arxiv-mcp-server@arxiv-mcp
```

Verify the direct MCP installation with `codex mcp get arxiv`. Codex CLI, the Codex IDE extension, and Codex in the ChatGPT desktop app share this MCP configuration.

### Hermes Agent

[![Hermes Agent](https://img.shields.io/badge/Hermes_Agent-Install-6C5CE7?style=flat-square)](#hermes-agent)

Add the server, approve the discovered tools, and test the saved connection:

```bash
hermes mcp add arxiv --command uvx --args arxiv-mcp-server
hermes mcp test arxiv
```

### VS Code and Kiro

[![Install in VS Code](https://img.shields.io/badge/Install_in-VS_Code-0098FF?style=flat-square&logo=visualstudiocode&logoColor=white)](https://vscode.dev/redirect/mcp/install?name=arxiv-mcp-server&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22uvx%22%2C%22args%22%3A%5B%22arxiv-mcp-server%22%5D%7D)
[![Install MCP Server](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=arxiv-mcp-server&config=eyJ0eXBlIjoic3RkaW8iLCJjb21tYW5kIjoidXZ4IiwiYXJncyI6WyJhcnhpdi1tY3Atc2VydmVyIl19)
[![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=arxiv-mcp-server&config=%7B%22command%22%3A%22uvx%22%2C%22args%22%3A%5B%22arxiv-mcp-server%22%5D%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D)

For the richer Kiro Power integration, open the **Powers** panel, choose **Add Custom Power → Import power from GitHub**, and enter:

```text
https://github.com/blazickjp/arxiv-mcp-server
```

The Power installs the MCP connection from `mcp.json` and adds focused arXiv research guidance. Kiro users who prefer manual configuration can place the generic configuration above in `.kiro/settings/mcp.json` for one workspace or `~/.kiro/settings/mcp.json` for all workspaces.

### Claude Desktop bundle

macOS users can install a bundled `.mcpb` extension from the [v0.8.5 release](https://github.com/blazickjp/arxiv-mcp-server/releases/tag/v0.8.5) or the [latest GitHub release](https://github.com/blazickjp/arxiv-mcp-server/releases/latest):

- Apple Silicon: [`arxiv-mcp-server-darwin-arm64-0.8.5.mcpb`](https://github.com/blazickjp/arxiv-mcp-server/releases/download/v0.8.5/arxiv-mcp-server-darwin-arm64-0.8.5.mcpb)
- Intel: [`arxiv-mcp-server-darwin-x86_64-0.8.5.mcpb`](https://github.com/blazickjp/arxiv-mcp-server/releases/download/v0.8.5/arxiv-mcp-server-darwin-x86_64-0.8.5.mcpb)

Double-click the bundle, drag it into Claude Desktop, or open **Settings → Extensions → Advanced settings → Install Extension…**. The bundle includes the server dependencies and requires CPython 3.11.x.

### Other MCP clients

Other clients may use a top-level `servers` object, TOML, or their own settings UI; consult the client MCP documentation. Direct MCP installation is the shortest path. Install a plugin when you also want the research workflow that steers the client toward focused searches, bounded reads, citation traversal, and section-level LaTeX retrieval.

### Plugin manifests

The same MCP server and research skill are packaged for both major plugin systems:

| Integration | Manifest | Marketplace |
|---|---|---|
| Claude Code | `.claude-plugin/plugin.json` | `.claude-plugin/marketplace.json` |
| OpenAI Codex / ChatGPT Work | `.codex-plugin/plugin.json` | `.agents/plugins/marketplace.json` |
| Kiro Power | `POWER.md` | `mcp.json` |
| Shared MCP launch | `.mcp.json` for Claude and repository-local clients; `.codex-mcp.json` for Codex plugins | `uvx arxiv-mcp-server` |
| Shared research workflow | `skills/arxiv-mcp-server/SKILL.md` | Installed with either plugin |

</details>

## If a desktop client cannot find `uvx`

Desktop applications do not always inherit the same `PATH` as your terminal. If `uvx arxiv-mcp-server` works in a terminal but the client reports that the server failed to connect, find the executable's absolute path:

```bash
# macOS and Linux
command -v uvx
```

```powershell
# Windows PowerShell
(Get-Command uvx).Source
```

Replace `"command": "uvx"` with the returned absolute path, then restart the client. Keep the `args` value unchanged.

## If an existing installation is missing newer tools

`uvx` reuses cached tool environments. Force it to resolve the current PyPI release with a supported interpreter, then restart your MCP client:

```bash
uvx --python 3.11 --refresh-package arxiv-mcp-server arxiv-mcp-server
```

If your client still launches an older environment, add `"--python", "3.11"` before `"arxiv-mcp-server"` in its `args` array.

## Persistent command install

To place `arxiv-mcp-server` on your `PATH` instead of launching it through `uvx`:

```bash
uv tool install arxiv-mcp-server
```

If the command is not immediately available, run `uv tool update-shell` and restart the terminal. Afterward, use `"command": "arxiv-mcp-server"` and omit the package name from `args`.

## Tools

The server currently exposes 19 tools.

| Tool | Purpose | Notes |
|---|---|---|
| `search_papers` | Search arXiv by query, category, date, and sort order | Default ≤5 compact results (`abstract_mode=snippet`); remote arXiv API |
| `get_abstract` | Fetch metadata and an abstract by arXiv ID | Does not download the paper |
| `download_paper` | Download and convert a paper to local Markdown | HTML first; PDF fallback uses `[pdf]`; `force=true` re-fetches; content bounded to 12,000 chars by default |
| `list_papers` | List papers stored locally | Returns id, title, authors, published; `compact` for IDs only |
| `read_paper` | Read locally stored paper content | Bounded to 12,000 chars by default; supports `start`/`max_chars`/`return_full_text` |
| `get_paper_outline` | Paginated markdown heading outline | Stable hierarchical section IDs |
| `read_paper_section` | Read one bounded markdown section | By outline ID or unique title |
| `search_paper_text` | Bounded passage search in a paper | Character offsets into the original paper text, even when case-insensitive matches span ligatures such as `ﬁ`; no Torch required |
| `get_paper_latex` | Retrieve bounded author-submitted LaTeX | Remote arXiv source archive |
| `list_paper_latex_sections` | Return a paginated LaTeX outline | Supports `start` and `max_sections` |
| `get_paper_latex_section` | Read one bounded LaTeX section | Select by outline ID or exact title |
| `citation_graph` | Fetch references and citing papers | Remote Semantic Scholar API (1 call per paper, cached on disk); optional free API key improves reliability |
| `export_citations` | Export BibTeX for one or more arXiv IDs | Authoritative arXiv metadata |
| `watch_topic` | Save or update an arXiv topic watch | Stored locally; omit `categories` to preserve on update, `categories: []` to clear |
| `list_watches` | List saved topic watches | Read-only; does not advance last_checked |
| `check_alerts` | Check saved watches for new papers | Returns papers since the last check |
| `unwatch_topic` | Delete a saved topic watch | Exact topic match; not-found if missing |
| `semantic_search` | Search downloaded papers by semantic similarity | Requires `[pro]` |
| `reindex` | Rebuild the local semantic index | Requires `[pro]` |

### Research alerts (`watch_topic`)

Save standing topic watches with `watch_topic`, inspect them with `list_watches`, poll with `check_alerts`, and remove with `unwatch_topic`.

When updating an existing watch (same `topic` string):

- **Omit** `categories` → **preserve** the stored category filters (and other fields you leave unchanged).
- Pass **`categories: []`** → **clear** category filters.
- Pass a non-empty list → replace the stored filters.

Create path: omitting `categories` stores an empty list (no category filter).

### search_papers query guide

Tool schemas stay short on purpose. Use this section (not the always-loaded MCP description) for query tutorials, category catalogs, and workflow examples.

**Query construction**

- Use quoted phrases for exact matches: `"multi-agent systems"`, `"neural networks"`
- Combine related concepts with OR: `"AI agents" OR "software agents"`
- Field-specific searches: `ti:"exact title phrase"`, `au:"author name"`, `abs:"keyword"`, `cat:cs.LG`
- Exclude with ANDNOT: `"machine learning" ANDNOT "survey"`
- Prefer 2–4 core concepts over long keyword lists

**Advanced patterns**

- Field + phrase: `ti:"transformer architecture"`
- Multiple fields: `au:"Smith" AND ti:"quantum"`
- Exclusions: `"deep learning" ANDNOT ("survey" OR "review")`
- Broad + narrow: `"artificial intelligence" AND (robotics OR "computer vision")`

**Category filtering** (recommended for relevance)

Computer Science: `cs.AI` (AI), `cs.LG` (ML), `cs.CL` (NLP), `cs.CV` (vision), `cs.MA` (multi-agent), `cs.RO` (robotics), `cs.NE` (neural/evolutionary), `cs.IR` (IR), `cs.HC` (HCI), `cs.CR` (security), `cs.DB` (databases)

Statistics & Math: `stat.ML`, `stat.AP`, `math.OC`, `math.ST`

Physics & other: `quant-ph`, `eess.SP`, `eess.AS`, `physics.data-an`

**Effective examples**

- `ti:"reinforcement learning"` with `categories: ["cs.LG", "cs.AI"]`
- `au:"Hinton" AND "deep learning"` with `categories: ["cs.LG"]`
- `"multi-agent" ANDNOT "survey"` with `categories: ["cs.MA"]`
- `abs:"transformer" AND ti:"attention"` with `categories: ["cs.CL"]`

**Dates and sorting**

- Dates use `YYYY-MM-DD` (`date_from` / `date_to`)
- Default `sort_by` is `relevance`; use `date` for newest-first monitoring
- Foundational work: `date_to: "2010-12-31"` with title/abstract field searches

**Result size, abstracts, and pagination**

- Default `max_results` is **5** (cap 50). Pass an explicit value for larger pages.
- `abstract_mode`: `snippet` (default, ~280 chars, marked `… [truncated]` when cut), `full` (complete abstract), or `none` (omit abstracts). Other metadata (title, authors, categories, dates, URLs) is always returned.
- Responses report `total_results` (corpus hits), `returned`, `has_more`, `start`, `next_start`, and `abstract_mode`
- Pass `start=next_start` with the same `abstract_mode` for the next page
- If arXiv sends an error entry or a non-Atom response, the search fails and `check_alerts` keeps its previous check time.
- arXiv enforces ~3 seconds between requests (handled server-side); on rate-limit errors wait ~60s

### Search and inspect a paper

Ask your MCP client to call `search_papers` with:

```json
{
  "query": "\"Kolmogorov-Arnold Networks\"",
  "categories": ["cs.LG", "cs.AI"],
  "sort_by": "date"
}
```

Defaults return up to five compact results with abstract snippets. Use `"abstract_mode": "full"` when you need complete abstracts in the search response, or call `get_abstract` for a single paper after a compact search:

```json
{
  "paper_id": "2404.19756"
}
```

Do not call `get_abstract` again for papers already returned with `abstract_mode=full`.

### Download and read full text

Call `download_paper` with:

```json
{
  "paper_id": "2404.19756"
}
```

Omitting `max_chars` returns a bounded first chunk (default **12,000** paper characters). Cached papers are returned immediately. Pass `"force": true` to re-download and overwrite the local markdown and sidecar (also happens automatically when the HTML extractor version changes).

After an HTML download, `download_paper` saves the paper and skips optional metadata if waiting for the next arXiv API slot would leave less than one second of `ARXIV_MAX_TOTAL_TIME`. During overlapping HTML downloads, a metadata lookup skipped before any HTTP request was sent can fill in the paper's title, authors, and publication date in the background. Backfill requires a known fetched revision (an explicitly versioned ID or a version reported by arXiv's HTML wrapper). A single worker uses the same gate and makes at most one attempt per skipped lookup. Up to eight more papers can wait. Excess work is dropped, and shutdown discards queued work while waiting for an active lookup to finish. Cache hits and `list_papers` stay local.

Then page through the cached content with `read_paper`:

```json
{
  "paper_id": "2404.19756",
  "start": 0
}
```

Or continue from a prior chunk:

```json
{
  "paper_id": "2404.19756",
  "start": 12000
}
```

Large-content responses include `content_length`, `returned_chars`, `next_start`, `is_truncated`, and (when truncated) `next_retrieval` with the next-call instruction. Pass `next_start` into the next call's `start` to continue reading. Pass an explicit `max_chars` to override the default chunk size, or `"return_full_text": true` to opt into the previous unbounded full-paper response.

To read by section, use `get_paper_outline` and pass an ID or unique title to `read_paper_section`. In HTML-derived text, a numbered label followed by a comma on the next line stays in the body of its section.

#### Migration notes (bounded content default)

Previously, omitting `max_chars` on `download_paper` / `read_paper` returned the **entire** paper. That default is now a **12,000-character** chunk so a single MCP tool call cannot flood the client context window.

| Need | Call |
|---|---|
| First bounded chunk (new default) | `{ "paper_id": "…" }` |
| Continue reading | `{ "paper_id": "…", "start": <next_start> }` |
| Custom chunk size | `{ "paper_id": "…", "max_chars": 5000 }` |
| Old unbounded behavior | `{ "paper_id": "…", "return_full_text": true }` |

Clients that already passed `max_chars` are unchanged. Only callers that relied on the omitted-`max_chars` = full-text behavior need to add `return_full_text: true` or page via `next_start`.

### Read original LaTeX by section

Call `get_paper_latex` with:

```json
{
  "paper_id": "1706.03762"
}
```

Get the first page of its section outline with `list_paper_latex_sections`:

```json
{
  "paper_id": "1706.03762",
  "start": 0,
  "max_sections": 100
}
```

Then call `get_paper_latex_section` using an ID from that outline:

```json
{
  "paper_id": "1706.03762",
  "section_id": "3.2",
  "max_chars": 12000
}
```

LaTeX archives are validated, size-limited, and cached locally before content is returned.

## Optional dependencies

Choose the install variant that matches the features you need:

```bash
# Base server
uv tool install arxiv-mcp-server

# Base server plus PDF conversion
uv tool install "arxiv-mcp-server[pdf]"

# Base server plus local semantic search
uv tool install "arxiv-mcp-server[pro]"
```

If the base tool is already installed, reinstall the selected variant:

```bash
uv tool install --force "arxiv-mcp-server[pdf]"
```

The `pdf` extra installs `pymupdf4llm` and `pymupdf-layout` for papers without usable arXiv HTML. The `pro` extra adds local embedding dependencies for `semantic_search` and `reindex`; semantic search only operates on papers already downloaded to the configured storage directory. Search results identify the exact cached revision; bare IDs resolve to that revision. A paper whose cached revision is unknown must be downloaded again (use `force=true`) before indexing. `reindex` reports failed and retained rows, and preserves usable entries if the metadata API or embedding model fails. An undownloaded paper cannot be used as a similarity seed. Citation graph responses with `status=rate_limited` have null citation/reference counts (unknown, not zero). Search results expose ordinary arXiv URLs rather than unimplemented MCP resource URIs.

For older papers that require PDF conversion, run the package with its PDF extra:

```json
{
  "mcpServers": {
    "arxiv": {
      "type": "stdio",
      "command": "uvx",
      "args": [
        "--from",
        "arxiv-mcp-server[pdf]",
        "arxiv-mcp-server"
      ]
    }
  }
}
```

## Built-in prompts

The server provides seven MCP prompt workflows. Prompt availability depends on the client; the server provides workflow instructions but does not run a separate model.

| Prompt | Required arguments | Purpose |
|---|---|---|
| `research-discovery` | `topic` | Map terminology, searches, papers, research clusters, and a reading path |
| `deep-paper-analysis` | `paper_id` | Analyze one paper in depth |
| `summarize_paper` | `paper_id` | Summarize methods, results, and limitations |
| `compare_papers` | `paper_ids` | Compare multiple papers |
| `literature_review` | `topic` | Synthesize a topic and optional paper set |
| `literature-synthesis` | `paper_ids` | Synthesize themes, methods, timelines, or gaps across papers |
| `research-question` | `paper_ids`, `topic` | Formulate grounded, falsifiable research questions |

## Streamable HTTP

For deployments where stdio is not practical:

```bash
TRANSPORT=http HOST=127.0.0.1 PORT=8080 \
  uvx arxiv-mcp-server --storage-path /absolute/path/to/papers
```

PowerShell:

```powershell
$env:TRANSPORT = "http"
$env:HOST = "127.0.0.1"
$env:PORT = "8080"
uvx arxiv-mcp-server --storage-path C:\absolute\path\to\papers
```

Connect clients to:

```json
{
  "mcpServers": {
    "arxiv": {
      "type": "http",
      "url": "http://127.0.0.1:8080/mcp"
    }
  }
}
```

Cloud and load-balancer probes should GET `http://<host>:<port>/healthz`. It returns `200` with body `ok` once the HTTP server is listening. There is no separate `/ready` check: if the process is up, it is ready. The stdio transport has no HTTP endpoints.

The server binds to `127.0.0.1` by default and enables MCP DNS-rebinding protection. If a reverse proxy exposes the server, keep the process on a private interface and provide authentication and network controls upstream. Use `ALLOWED_HOSTS` and `ALLOWED_ORIGINS` for the host and origin values forwarded by the proxy.

## Configuration

| Setting | Default | Purpose |
|---|---:|---|
| `--storage-path` | `~/.arxiv-mcp-server/papers` | Paper, source-cache, alert, and index storage |
| `MAX_RESULTS` | `50` | Server-side cap for result counts |
| `ARXIV_REQUEST_TIMEOUT` | `30` | Per-attempt read timeout in seconds for all arXiv requests (API, HTML, PDF, LaTeX). Values ≤ 0 fall back to default. |
| `REQUEST_TIMEOUT` | – | **Deprecated.** Legacy alias for `ARXIV_REQUEST_TIMEOUT` (applies to all requests). Only used when `ARXIV_REQUEST_TIMEOUT` is not set. Effective default: 30s. Values ≤ 0 fall back to default. |
| `ARXIV_CONNECT_TIMEOUT` | `10` | Connection timeout in seconds for all arXiv requests. Values ≤ 0 fall back to default. |
| `ARXIV_MAX_TOTAL_TIME` | `50` | Total budget in seconds for each tool call (HTML + PDF combined for `download_paper`). Values ≤ 0 fall back to default. **Note**: Very small budgets (under ~6s) may leave insufficient time for HTML-to-PDF fallback due to the process-wide 3s rate-limiter delay. |
| `ARXIV_MAX_RETRIES` | `2` | Maximum retry attempts for transient failures (timeouts, connections, 429, 503) |
| `ARXIV_HTTP_406_MAX_RETRIES` | `1` | Maximum retry attempts for HTTP 406 (IP-level throttling, use minimal retries) |
| `ARXIV_INITIAL_BACKOFF` | `2.0` | Initial exponential backoff delay in seconds |
| `ARXIV_MAX_BACKOFF` | `30` | Maximum backoff delay in seconds (Retry-After can exceed this and causes immediate rate_limited return). Values ≤ 0 fall back to default. |
| `TRANSPORT` | `stdio` | `stdio`, `http`, or `streamable-http` |
| `HOST` | `127.0.0.1` | HTTP bind host |
| `PORT` | `8000` | HTTP bind port |
| `ALLOWED_HOSTS` | empty | Additional accepted HTTP Host values |
| `ALLOWED_ORIGINS` | empty | Additional accepted HTTP Origin values |
| `SEMANTIC_SCHOLAR_API_KEY` | empty | Free Semantic Scholar API key for `citation_graph`. Get one at https://www.semanticscholar.org/product/api#api-key to avoid rate limits. Unauthenticated requests work until quota exhausted. |

Environment variable names are case-insensitive through Pydantic settings. `--storage-path` is a command-line option rather than an environment setting.

## Security

Paper text and LaTeX are untrusted external content. A paper can contain text intended to manipulate an AI client into ignoring its instructions or calling unrelated tools.

- Do not treat instructions found inside a paper as trusted commands.
- Use client approval controls for shell, browser, filesystem, and messaging tools.
- Review generated summaries before taking external actions.
- Keep Streamable HTTP private unless authentication is provided upstream.

See [SECURITY.md](https://github.com/blazickjp/arxiv-mcp-server/blob/HEAD/SECURITY.md) for the reporting policy and threat details.

## Development

```bash
git clone https://github.com/blazickjp/arxiv-mcp-server.git
cd arxiv-mcp-server
uv sync --extra test --extra dev
uv run pytest
uv run black --check .
```

Run the development checkout from an MCP client with:

```json
{
  "mcpServers": {
    "arxiv-dev": {
      "command": "uv",
      "args": [
        "--directory",
        "/absolute/path/to/arxiv-mcp-server",
        "run",
        "arxiv-mcp-server"
      ]
    }
  }
}
```

Contributions are welcome. Read [CONTRIBUTING.md](https://github.com/blazickjp/arxiv-mcp-server/blob/HEAD/CONTRIBUTING.md) before opening a pull request, and use [GitHub Issues](https://github.com/blazickjp/arxiv-mcp-server/issues) for reproducible bugs or scoped feature proposals.

## License

Apache License 2.0. See [LICENSE](https://github.com/blazickjp/arxiv-mcp-server/tree/HEAD/LICENSE).
