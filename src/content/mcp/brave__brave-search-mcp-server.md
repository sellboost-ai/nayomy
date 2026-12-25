---
name: "brave-search-mcp-server"
description: "Web search capabilities using Brave's Search API"
description_tr: "Brave Search API kullanarak web arama yetenekleri"
category: "Search & Data Extraction"
repo: "brave/brave-search-mcp-server"
stars: 1662
url: "https://github.com/brave/brave-search-mcp-server"
body_length: 26510
license: "MIT"
language: "TypeScript"
body_tr: |-
  # Brave Search MCP Server
  
  Brave Search API'sini entegre eden bir MCP server uygulaması. Web arama, yerel işletme arama, mekan arama, görsel arama, video arama, haber arama, LLM bağlamı ve yapay zeka destekli özet oluşturma dahil olmak üzere kapsamlı arama yetenekleri sağlar. Bu proje STDIO ve HTTP taşımaları destekler, varsayılan mod olarak STDIO'yu kullanır.
  
  [![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/brave/brave-search-mcp-server)
  
  ## Geçiş
  
  ### 1.x'ten 2.x'e
  
  #### Varsayılan taşıma artık STDIO
  
  Yerleşik MCP konvansiyonlarını takip etmek için, server artık STDIO'ya varsayılan olarak ayarlanmıştır. HTTP kullanmaya devam etmek isterseniz, `BRAVE_MCP_TRANSPORT` ortam değişkenini `http` olarak ayarlamanız veya server başlatırken `--transport http` runtime argümanını sağlamanız gerekir.
  
  #### `brave_image_search` yanıt yapısı
  
  MCP server'ın 1.x sürümü, resim URL'leriyle birlikte base64 kodlanmış görsel verilerini döndürürdü. Bu, yanıt hızını önemli ölçüde yavaşlattı ve oturumdaki bağlamı gereksiz yere tüketmekteydi. 2.x sürümü base64 kodlanmış verileri kaldırır ve orijinal Brave Search API yanıtını daha yakından yansıtan bir yanıt nesnesi döndürür. Güncellenmiş çıktı şeması [`src/tools/images/schemas/output.ts`](https://github.com/brave/brave-search-mcp-server/blob/main/src/tools/images/schemas/output.ts) içinde tanımlanmıştır.
  
  ## Araçlar
  
  ### Web Arama (`brave_web_search`)
  Zengin sonuç türleri ve gelişmiş filtreleme seçenekleriyle kapsamlı web aramaları gerçekleştirir.
  
  **Parametreler:**
  - `query` (string, gerekli): Arama terimleri (maks 400 karakter, 50 kelime)
  - `country` (string, opsiyonel): Ülke kodu (varsayılan: "US")
  - `search_lang` (string, opsiyonel): Arama dili (varsayılan: "en")
  - `ui_lang` (string, opsiyonel): Kullanıcı arayüzü dili (varsayılan: "en-US")
  - `count` (number, opsiyonel): Sayfa başına sonuç sayısı (1-20, varsayılan: 10)
  - `offset` (number, opsiyonel): Sayfalandırma ofseti (maks 9, varsayılan: 0)
  - `safesearch` (string, opsiyonel): İçerik filtreleme ("off", "moderate", "strict", varsayılan: "moderate")
  - `freshness` (string, opsiyonel): Zaman filtresi ("pd", "pw", "pm", "py", ya da tarih aralığı)
  - `text_decorations` (boolean, opsiyonel): Vurgulama işaretçileri ekle (varsayılan: true)
  - `spellcheck` (boolean, opsiyonel): Yazım denetimini etkinleştir (varsayılan: true)
  - `result_filter` (array, opsiyonel): Sonuç türlerini filtrele (varsayılan: ["web", "query"])
  - `goggles` (array, opsiyonel): Özel yeniden sıralama tanımları
  - `units` (string, opsiyonel): Ölçü birimleri ("metric" veya "imperial")
  - `extra_snippets` (boolean, opsiyonel): Ek alıntı al (Yalnızca Pro planlar)
  - `summary` (boolean, opsiyonel): Yapay zeka özeti oluşturması için özet anahtar üretimini etkinleştir
  
  ### Yerel Arama (`brave_local_search`)
  Derecelendirmeler, çalışma saatleri ve yapay zeka tarafından oluşturulan açıklamalar dahil olmak üzere detaylı bilgiler içeren yerel işletmeleri ve mekanları arar.
  
  **Parametreler:**
  - `brave_web_search` ile aynı, otomatik konum filtrelemesi ile
  - Otomatik olarak result_filter içinde "web" ve "locations" dahil
  
  **Not:** Tam yerel arama yetenekleri için Pro plan gereklidir. Aksi halde web aramasına geri döner.
  
  ### Video Arama (`brave_video_search`)
  Kapsamlı metadata ve thumbnail bilgileri içeren videoları arar.
  
  **Parametreler:**
  - `query` (string, gerekli): Arama terimleri (maks 400 karakter, 50 kelime)
  - `country` (string, opsiyonel): Ülke kodu (varsayılan: "US")
  - `search_lang` (string, opsiyonel): Arama dili (varsayılan: "en")
  - `ui_lang` (string, opsiyonel): Kullanıcı arayüzü dili (varsayılan: "en-US")
  - `count` (number, opsiyonel): Sayfa başına sonuç sayısı (1-50, varsayılan: 20)
  - `offset` (number, opsiyonel): Sayfalandırma ofseti (maks 9, varsayılan: 0)
  - `spellcheck` (boolean, opsiyonel): Yazım denetimini etkinleştir (varsayılan: true)
  - `safesearch` (string, opsiyonel): İçerik filtreleme ("off", "moderate", "strict", varsayılan: "moderate")
  - `freshness` (string, opsiyonel): Zaman filtresi ("pd", "pw", "pm", "py", ya da tarih aralığı)
  
  ### Görsel Arama (`brave_image_search`)
  Doğrudan görüntüleme için otomatik getirme ve base64 kodlamayı içeren görselleri arar.
  
  **Parametreler:**
  - `query` (string, gerekli): Arama terimleri (maks 400 karakter, 50 kelime)
  - `country` (string, opsiyonel): Ülke kodu (varsayılan: "US")
  - `search_lang` (string, opsiyonel): Arama dili (varsayılan: "en")
  - `count` (number, opsiyonel): Sayfa başına sonuç sayısı (1-200, varsayılan: 50)
  - `safesearch` (string, opsiyonel): İçerik filtreleme ("off", "strict", varsayılan: "strict")
  - `spellcheck` (boolean, opsiyonel): Yazım denetimini etkinleştir (varsayılan: true)
  
  ### Haber Arama (`brave_news_search`)
  Tazelik kontrolleri ve son dakika haberi göstergeleri ile güncel haber makalelerini arar.
  
  **Parametreler:**
  - `query` (string, gerekli): Arama terimleri (maks 400 karakter, 50 kelime)
  - `country` (string, opsiyonel): Ülke kodu (varsayılan: "US")
  - `search_lang` (string, opsiyonel): Arama dili (varsayılan: "en")
  - `ui_lang` (string, opsiyonel): Kullanıcı arayüzü dili (varsayılan: "en-US")
  - `count` (number, opsiyonel): Sayfa başına sonuç sayısı (1-50, varsayılan: 20)
  - `offset` (number, opsiyonel): Sayfalandırma ofseti (maks 9, varsayılan: 0)
  - `spellcheck` (boolean, opsiyonel): Yazım denetimini etkinleştir (varsayılan: true)
  - `safesearch` (string, opsiyonel): İçerik filtreleme ("off", "moderate", "strict", varsayılan: "moderate")
  - `freshness` (string, opsiyonel): Zaman filtresi (varsayılan: "pd" son 24 saat için)
  - `extra_snippets` (boolean, opsiyonel): Ek alıntı al (Yalnızca Pro planlar)
  - `goggles` (array, opsiyonel): Özel yeniden sıralama tanımları
  
  ### Özet Oluşturucu Arama (`brave_summarizer`)
  Brave'in özet oluşturma API'sini kullanarak web arama sonuçlarından yapay zeka destekli özetler oluşturur.
  
  **Parametreler:**
  - `key` (string, gerekli): Web arama sonuçlarından özet anahtarı (web aramasında `summary: true` kullanın)
  - `entity_info` (boolean, opsiyonel): Varlık bilgisini ekle (varsayılan: false)
  - `inline_references` (boolean, opsiyonel): Kaynak URL referansları ekle (varsayılan: false)
  
  **Kullanım:** Önce `summary: true` ile bir web arama gerçekleştirin, ardından döndürülen özet anahtarını bu araçla kullanın.
  
  ### Mekan Arama (`brave_place_search`)
  Brave'in Place Search API'sini kullanarak belirtilen coğrafi alanda ilgi noktaları (POI) arar. Ad, adres, açılış saatleri, iletişim bilgisi, derecelendirmeler, fotoğraflar, kategoriler ve saat dilimi dahil olmak üzere zengin, yapılandırılmış mekan verisi döndürür.
  
  **Parametreler:**
  - `query` (string, opsiyonel): POI aramasını rafine etmek için kullanılan sorgu dizesi (maks 400 karakter, 50 kelime). Atlanırsa, sağlanan alandaki genel ilgi noktalarını döndürür.
  - `latitude` (number, opsiyonel): Arama merkezinin enlem değeri (-90 ile 90). Tipik olarak `longitude` ile birlikte kullanılır.
  - `longitude` (number, opsiyonel): Arama merkezinin boylam değeri (-180 ile 180). Tipik olarak `latitude` ile birlikte kullanılır.
  - `location` (string, opsiyonel): `latitude`/`longitude` yerine alternatif olarak kullanılan konum dizesi. ABD konumları için `<şehir> <eyalet> <ülke adı>` formunu tercih edin (örn. `san francisco ca united states`); ABD dışı konumlar için `<şehir> <ülke adı>` kullanın (örn. `tokyo japan`).
  - `radius` (number, opsiyonel): Sağlanan koordinatların etrafındaki arama yarıçapı, metre cinsinden. Atlanırsa, arama global olarak gerçekleştirilir.
  - `count` (number, opsiyonel): Döndürülecek sonuç sayısı (1-50, varsayılan 20).
  - `country` (string, opsiyonel): İki harfli ülke kodu (varsayılan `US`).
  - `search_lang` (string, opsiyonel): Arama dili (varsayılan `en`).
  - `ui_lang` (string, opsiyonel): Kullanıcı arayüzü dili (varsayılan `en-US`).
  - `units` (string, opsiyonel): Mesafe birimleri (`metric` veya `imperial`, varsayılan `metric`).
  - `safesearch` (string, opsiyonel): Güvenli arama seviyesi (`off`, `moderate`, `strict`, varsayılan `strict`).
  - `spellcheck` (boolean, opsiyonel): Sorguyu yazım denetiminden geçirip geçirmeyeceği (varsayılan `true`).
  - `geoloc` (string, opsiyonel): Sonuçları rafine etmek için kullanılan opsiyonel coğrafi konum jetonu.
  
  **Opsiyonel istek başlıkları:**
  - `api-version` (string, opsiyonel): Brave API sürümü (`YYYY-MM-DD`)
  - `accept` (string, opsiyonel): Yanıt medya türü (`application/json` veya `*/*`)
  - `cache-control` (string, opsiyonel): Taze içerik talep etmek için `no-cache` kullanın
  - `user-agent` (string, opsiyonel): İsteğe kaynak olan user agent
  
  ### LLM Bağlamı (`brave_llm_context`)
  Yapay zeka ajanları, LLM temellendirilmesi ve RAG pipeline'ları için optimize edilmiş önceden çıkarılmış web içeriğini alır.
  
  **Parametreler:**
  - `query` (string, gerekli): Arama sorgusu (maks 400 karakter, 50 kelime)
  - `country` (string, opsiyonel): Arama ülke kodu
  - `search_lang` (string, opsiyonel): Arama dili kodu
  - `count` (number, opsiyonel): Dikkate alınacak maksimum arama sonuç sayısı (1-50)
  - `spellcheck` (boolean, opsiyonel): Yazım denetimini etkinleştir
  - `maximum_number_of_urls` (number, opsiyonel): Dahil edilecek maksimum URL sayısı (1-50)
  - `maximum_number_of_tokens` (number, opsiyonel): Yaklaşık maksimum bağlam token sayısı (1024-32768)
  - `maximum_number_of_snippets` (number, opsiyonel): Dahil edilecek maksimum snippet sayısı (1-256)
  - `context_threshold_mode` (string, opsiyonel): Eşik modu ("disabled", "strict", "lenient", "balanced")
  - `maximum_number_of_tokens_per_url` (number, opsiyonel): URL başına maksimum token sayısı (512-8192)
  - `maximum_number_of_snippets_per_url` (number, opsiyonel): URL başına maksimum snippet sayısı (1-100)
  - `goggles` (string veya array, opsiyonel): Özel yeniden sıralama için Goggle URL'si veya tanımı
  - `freshness` (string, opsiyonel): Zaman filtresi ("pd", "pw", "pm", "py", ya da tarih aralığı)
  - `enable_local` (boolean, opsiyonel): Yerel geri çağırmayı etkinleştir
  - `enable_source_metadata` (boolean, opsiyonel): Kaynak metadata zenginleştirmesi ekle
  
  **Opsiyonel istek başlıkları:**
  - `x-loc-lat` (number, opsiyonel): İstemci enlem değeri (-90 ile 90)
  - `x-loc-long` (number, opsiyonel): İstemci boylam değeri (-180 ile 180)
  - `x-loc-city` (string, opsiyonel): İstemci şehir adı
  - `x-loc-state` (string, opsiyonel): İstemci eyalet veya bölge kodu
  - `x-loc-state-name` (string, opsiyonel): İstemci eyalet veya bölge adı
  - `x-loc-country` (string, opsiyonel): İstemci ülke kodu
  - `x-loc-postal-code` (string, opsiyonel): İstemci posta kodu
  - `api-version` (string, opsiyonel): Brave API sürümü (`YYYY-MM-DD`)
  - `accept` (string, opsiyonel): Yanıt medya türü ("application/json" veya "*/*")
  - `cache-control` (string, opsiyonel): Taze içerik talep etmek için `no-cache` kullanın
  - `user-agent` (string, opsiyonel): İsteğe kaynak olan user agent
  
  ## Yapılandırma
  
  ### API Anahtarı Alma
  
  1. [Brave Search API hesabına kaydolun](https://brave.com/search/api/)
  2. Bir plan seçin:
      - **Search**: Chatbot'larınız ve ajanlarınızın cevaplar üretmesi için gereken gerçek zamanlı arama verileri. Tamamlanmış arama sonuçları (URL'ler, metin, haberler, görseller ve daha fazlası), yapay zeka için optimize edilmiş ek LLM bağlamı ile.
      - **Answers**: Herhangi bir soruya ilişkin özetlenmiş, tamamlanmış cevaplar. Daha yüksek doğruluk ve azalan halüsinasyonlar için tek bir arama veya birden çok aramalara dayalı cevaplar.
  3. [Developer panosundan](https://api-dashboard.search.brave.com/app/keys) API anahtarınızı oluşturun
  
  ### Ortam Değişkenleri
  
  Server aşağıdaki ortam değişkenlerini destekler:
  
  - `BRAVE_API_KEY`: Brave Search API anahtarınız (gerekli)
  - `BRAVE_MCP_TRANSPORT`: Taşıma modu ("http" veya "stdio", varsayılan: "stdio")
  - `BRAVE_MCP_PORT`: HTTP server portu (varsayılan: 8000)
  - `BRAVE_MCP_HOST`: HTTP server host'u (varsayılan: "0.0.0.0")
  - `BRAVE_MCP_LOG_LEVEL`: İstenen logging seviyesi ("debug", "info", "notice", "warning", "error", "critical", "alert" veya "emergency", varsayılan: "info")
  - `BRAVE_MCP_ENABLED_TOOLS`: Kullanıldığında, desteklenen araçlar için boşluk ayrılmış bir whitelist belirtir
  - `BRAVE_MCP_DISABLED_TOOLS`: Kullanıldığında, desteklenen araçlar için boşluk ayrılmış bir blacklist belirtir
  - `BRAVE_MCP_STATELESS`: HTTP stateless modu (varsayılan: "true"). Amazon Bedrock Agentcore'da çalıştırırken "true" olarak ayarlayın.
  
  ### Komut Satırı Seçenekleri
  
  ```bash
  node dist/index.js [options]
  
  Options:
    --brave-api-key <string>    Brave API key
    --transport <stdio|http>    Transport type (default: stdio)
    --port <number>             HTTP server port (default: 8080)
    --host <string>             HTTP server host (default: 0.0.0.0)
    --logging-level <string>    Desired logging level (one of _debug_, _info_, _notice_, _warning_, _error_, _critical_, _alert_, or _emergency_)
    --enabled-tools             Tools whitelist (only the specified tools will be enabled)
    --disabled-tools            Tools blacklist (included tools will be disabled)
    --stateless  <boolean>      HTTP Stateless flag
  ```
  
  ## Kurulum
  
  ### Claude Desktop ile Kullanım
  
  Bunu `claude_desktop_config.json` dosyanıza ekleyin:
  
  #### Docker
  
  ```json
  {
    "mcpServers": {
      "brave-search": {
        "command": "docker",
        "args": ["run", "-i", "--rm", "-e", "BRAVE_API_KEY", "docker.io/mcp/brave-search"],
        "env": {
          "BRAVE_API_KEY": "YOUR_API_KEY_HERE"
        }
      }
    }
  }
  ```
  
  #### NPX
  
  ```json
  {
    "mcpServers": {
      "brave-search": {
        "command": "npx",
        "args": ["-y", "@brave/brave-search-mcp-server", "--transport", "http"],
        "env": {
          "BRAVE_API_KEY": "YOUR_API_KEY_HERE"
        }
      }
    }
  }
  ```
  
  ### VS Code ile Kullanım
  
  Hızlı kurulum için aşağıdaki tek tıklamalı kurulum düğmelerini kullanın:
  
  [![Install with NPX in VS Code](https://img.shields.io/badge/VS_Code-NPM-0098FF?style=flat-square&logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=brave-search&inputs=%5B%7B%22password%22%3Atrue%2C%22id%22%3A%22brave-api-key%22%2C%22type%22%3A%22promptString%22%2C%22description%22%3A%22Brave+Search+API+Key%22%7D%5D&config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22%40brave%2Fbrave-search-mcp-server%22%2C%22--transport%22%2C%22stdio%22%5D%2C%22env%22%3A%7B%22BRAVE_API_KEY%22%3A%22%24%7Binput%3Abrave-api-key%7D%22%7D%7D) [![Install with NPX in VS Code Insiders](https://img.shields.io/badge/VS_Code_Insiders-NPM-24bfa5?style=flat-square&logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=brave-search&inputs=%5B%7B%22password%22%3Atrue%2C%22id%22%3A%22brave-api-key%22%2C%22type%22%3A%22promptString%22%2C%22description%22%3A%22Brave+Search+API+Key%22%7D%5D&config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22%40brave%2Fbrave-search-mcp-server%22%2C%22--transport%22%2C%22stdio%22%5D%2C%22env%22%3A%7B%22BRAVE_API_KEY%22%3A%22%24%7Binput%3Abrave-api-key%7D%22%7D%7D&quality=insiders)  
  [![Install with Docker in VS Code](https://img.shields.io/badge/VS_Code-Docker-0098FF?style=flat-square&logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=brave-search&inputs=%5B%7B%22password%22%3Atrue%2C%22id%22%3A%22brave-api-key%22%2C%22type%22%3A%22promptString%22%2C%22description%22%3A%22Brave+Search+API+Key%22%7D%5D&config=%7B%22command%22%3A%22docker%22%2C%22args%22%3A%5B%22run%22%2C%22-i%22%2C%22--rm%22%2C%22-e%22%2C%22BRAVE_API_KEY%22%2C%22mcp%2Fbrave-search%22%5D%2C%22env%22%3A%7B%22BRAVE_API_KEY%22%3A%22%24%7Binput%3Abrave-api-key%7D%22%7D%7D) [![Install with Docker in VS Code Insiders](https://img.shields.io/badge/VS_Code_Insiders-Docker-24bfa5?style=flat-square&logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=brave-search&inputs=%5B%7B%22password%22%3Atrue%2C%22id%22%3A%22brave-api-key%22%2C%22type%22%3A%22promptString%22%2C%22description%22%3A%22Brave+Search+API+Key%22%7D%5D&config=%7B%22command%22%3A%22docker%22%2C%22args%22%3A%5B%22run%22%2C%22-i%22%2C%22--rm%22%2C%22-e%22%2C%22BRAVE_API_KEY%22%2C%22mcp%2Fbrave-search%22%5D%2C%22env%22%3A%7B%22BRAVE_API_KEY%22%3A%22%24%7Binput%3Abrave-api-key%7D%22%7D%7D&quality=insiders)
  
  Manuel kurulum için, User Settings (JSON) veya `.vscode/mcp.json` dosyanıza şunları ekleyin:
  
  #### Docker
  
  ```json
  {
    "inputs": [
      {
        "password": true,
        "id": "brave-api-key",
        "type": "promptString",
        "description": "Brave Search API Key",
      }
    ],
    "servers": {
      "brave-search": {
        "command": "docker",
        "args": ["run", "-i", "--rm", "-e", "BRAVE_API_KEY", "mcp/brave-search"],
        "env": {
          "BRAVE_API_KEY": "${input:brave-api-key}"
        }
      }
    }
  }
  ```
  
  #### NPX
  
  ```json
  {
    "inputs": [
      {
        "password": true,
        "id": "brave-api-key",
        "type": "promptString",
        "description": "Brave Search API Key",
      }
    ],
    "servers": {
      "brave-search-mcp-server": {
        "command": "npx",
        "args": ["-y", "@brave/brave-search-mcp-server", "--transport", "stdio"],
        "env": {
          "BRAVE_API_KEY": "${input:brave-api-key}"
        }
      }
    }
  }
  ```
  
  ## Derleme
  
  ### Docker
  
  ```bash
  docker build -t mcp/brave-search:latest .
  ```
  
  ### Yerel Derleme
  
  ```bash
  npm install
  npm run build
  ```
  
  ## Geliştirme
  
  ### Ön Koşullar
  
  - Node.js 22.x veya daha yüksek
  - npm
  - Brave Search API anahtarı
  
  ### Kurulum
  
  1. Depoyu klonlayın:
  ```bash
  git clone https://github.com/brave/brave-search-mcp-server.git
  cd brave-search-mcp-server
  ```
  
  2. Bağımlılıkları yükleyin:
  ```bash
  npm install
  ```
  
  3. Projeyi derleyin:
  ```bash
  npm run build
  ```
  
  ### Claude Desktop aracılığıyla Test
  
  Yerel derlemenize bir referans `claude_desktop_config.json` dosyanıza ekleyin:
  
  ```json
  {
    "mcpServers": {
      "brave-search-dev": {
        "command": "node",
        "args": ["C:\\GitHub\\brave-search-mcp-server\\dist\\index.js"], // Verify your path
        "env": {
          "BRAVE_API_KEY": "YOUR_API_KEY_HERE"
        }
      }
    }
  }
  ```
  
  ### MCP Inspector aracılığıyla Test
  
  1. Server'ı derleyin ve başlatın:
  ```bash
  npm run build
  node dist/index.js
  ```
  
  2. Başka bir terminalde, MCP Inspector'ı başlatın:
  ```bash
  npx @modelcontextprotocol/inspector node dist/index.js
  ```
  
  STDIO varsayılan moddur. HTTP modu testi için Inspector UI'da argümanlara `--transport http` ekleyin.
  
  ### Mevcut Scripts
  
  - `npm run build`: TypeScript projesini derle
  - `npm run watch`: Değişiklikleri izle ve yeniden derle
  - `npm run format`: Prettier ile kodu biçimlendir
  - `npm run format:check`: Kod biçimlendirmesini kontrol et
  - `npm run prepare`: Biçimlendir ve derle (npm install'da otomatik olarak çalışır)
  
  - `npm run inspector`: MCP Inspector örneğini başlat
  - `npm run inspector:stdio`: STDIO için yapılandırılmış MCP Inspector örneğini başlat
  
  ### Docker Compose
  
  Yerel geliştirme için Docker ile:
  
  ```bash
  docker-compose up --build
  ```
  
  ## Lisans
  
  Bu MCP server MIT Lisansı altında lisanslanmıştır. Bu, MIT Lisansının hüküm ve koşullarına tabi olarak yazılımı kullanmakta, değiştirmekte ve dağıtmakta özgürsünüz. Daha fazla ayrıntı için proje deposundaki LICENSE dosyasına bakın.
---

# Brave Search MCP Server

An MCP server implementation that integrates the Brave Search API, providing comprehensive search capabilities including web search, local business search, place search, image search, video search, news search, LLM context, grounded Answers, and legacy AI summarization. This project supports both STDIO and HTTP transports, with STDIO as the default mode.

[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/brave/brave-search-mcp-server)

## Migration

### 1.x to 2.x

#### Default transport now STDIO

To follow established MCP conventions, the server now defaults to STDIO. If you would like to continue using HTTP, you will need to set the `BRAVE_MCP_TRANSPORT` environment variable to `http`, or provide the runtime argument `--transport http` when launching the server.

#### Response structure of `brave_image_search`

Version 1.x of the MCP server would return base64-encoded image data along with image URLs. This dramatically slowed down the response, as well as consumed unnecessarily context in the session. Version 2.x removes the base64-encoded data, and returns a response object that more closely reflects the original Brave Search API response. The updated output schema is defined in [`src/tools/images/schemas/output.ts`](https://github.com/brave/brave-search-mcp-server/blob/main/src/tools/images/schemas/output.ts).

### Summarizer to Answers

`brave_summarizer` is **deprecated**. It remains available for existing Pro AI subscribers, but new integrations should use [`brave_answers`](#answers-brave_answers) instead.

**Why migrate to Answers:**

- Single request — no `brave_web_search` + summary key + `brave_summarizer` polling workflow
- Optional inline citations (`enable_citations`) and multi-search research mode (`enable_research`)
- Returns a finished, web-grounded answer rather than raw search results to summarize

**Before (2 calls):**

1. `brave_web_search({ query: "...", summary: true })` — extract the summarizer key from the response
2. `brave_summarizer({ key: "..." })`

**After (1 call):**

```json
{
  "query": "...",
  "enable_citations": true
}
```

**Parameter mapping:**

| Summarizer | Answers |
|---|---|
| `inline_references: true` | `enable_citations: true` |

**Subscription note:** Summarizer requires a **Pro AI** plan. Answers requires an [**Answers plan**](https://api-dashboard.search.brave.com/app/subscriptions/subscribe).

## Tools

### Web Search (`brave_web_search`)
Performs comprehensive web searches with rich result types and advanced filtering options.

**Parameters:**
- `query` (string, required): Search terms (max 400 chars, 50 words)
- `country` (string, optional): Country code (default: "US")
- `search_lang` (string, optional): Search language (default: "en")
- `ui_lang` (string, optional): UI language (default: "en-US")
- `count` (number, optional): Results per page (1-20, default: 10)
- `offset` (number, optional): Pagination offset (max 9, default: 0)
- `safesearch` (string, optional): Content filtering ("off", "moderate", "strict", default: "moderate")
- `freshness` (string, optional): Time filter ("pd", "pw", "pm", "py", or date range)
- `text_decorations` (boolean, optional): Include highlighting markers (default: true)
- `spellcheck` (boolean, optional): Enable spell checking (default: true)
- `result_filter` (array, optional): Filter result types (default: ["web", "query"])
- `goggles` (array, optional): Custom re-ranking definitions
- `units` (string, optional): Measurement units ("metric" or "imperial")
- `extra_snippets` (boolean, optional): Get additional excerpts (Pro plans only)
- `summary` (boolean, optional): Enable summary key generation for the deprecated `brave_summarizer` workflow; prefer `brave_answers` for new integrations

### Local Search (`brave_local_search`)
Searches for local businesses and places with detailed information including ratings, hours, and AI-generated descriptions.

**Parameters:**
- Same as `brave_web_search` with automatic location filtering
- Automatically includes "web" and "locations" in result_filter

**Note:** Requires Pro plan for full local search capabilities. Falls back to web search otherwise.

### Video Search (`brave_video_search`)
Searches for videos with comprehensive metadata and thumbnail information.

**Parameters:**
- `query` (string, required): Search terms (max 400 chars, 50 words)
- `country` (string, optional): Country code (default: "US")
- `search_lang` (string, optional): Search language (default: "en")
- `ui_lang` (string, optional): UI language (default: "en-US")
- `count` (number, optional): Results per page (1-50, default: 20)
- `offset` (number, optional): Pagination offset (max 9, default: 0)
- `spellcheck` (boolean, optional): Enable spell checking (default: true)
- `safesearch` (string, optional): Content filtering ("off", "moderate", "strict", default: "moderate")
- `freshness` (string, optional): Time filter ("pd", "pw", "pm", "py", or date range)

### Image Search (`brave_image_search`)
Searches for images with metadata including URLs, dimensions, and confidence scores.

**Parameters:**
- `query` (string, required): Search terms (max 400 chars, 50 words)
- `country` (string, optional): Country code (default: "US")
- `search_lang` (string, optional): Search language (default: "en")
- `count` (number, optional): Results per page (1-200, default: 50)
- `safesearch` (string, optional): Content filtering ("off", "strict", default: "strict")
- `spellcheck` (boolean, optional): Enable spell checking (default: true)

### News Search (`brave_news_search`)
Searches for current news articles with freshness controls and breaking news indicators.

**Parameters:**
- `query` (string, required): Search terms (max 400 chars, 50 words)
- `country` (string, optional): Country code (default: "US")
- `search_lang` (string, optional): Search language (default: "en")
- `ui_lang` (string, optional): UI language (default: "en-US")
- `count` (number, optional): Results per page (1-50, default: 20)
- `offset` (number, optional): Pagination offset (max 9, default: 0)
- `spellcheck` (boolean, optional): Enable spell checking (default: true)
- `safesearch` (string, optional): Content filtering ("off", "moderate", "strict", default: "moderate")
- `freshness` (string, optional): Time filter (default: "pd" for last 24 hours)
- `extra_snippets` (boolean, optional): Get additional excerpts (Pro plans only)
- `goggles` (array, optional): Custom re-ranking definitions

### Answers (`brave_answers`)
Generates AI-grounded answers backed by real-time Brave Search using the [Answers API](https://api-dashboard.search.brave.com/api-reference/ai/answers) (`POST /res/v1/chat/completions`). Returns a finished answer as markdown rather than raw search results. **Preferred replacement for the deprecated `brave_summarizer` tool** — see [Summarizer to Answers](#summarizer-to-answers).

**Parameters:** See the [Answers API reference](https://api-dashboard.search.brave.com/api-reference/ai/answers). Key fields include:
- `query` (string, required): The question to answer. Sent to the API as the single user message
- `model` (string, optional): Answers model (`brave` or `brave-pro`; omit to use the API default)
- `country` (string, optional): Search country (2-letter code or `ALL`)
- `language` (string, optional): Response language code (e.g. `en`)
- `safesearch` (string, optional): `off`, `moderate`, or `strict`
- `max_completion_tokens` (integer, optional): Upper bound on completion tokens. An answer cut off at this limit ends with a note saying so
- `enable_citations` (boolean, optional): Inline citations, returned as markdown footnotes (not supported in research mode)
- `enable_entities` (boolean, optional): Requests inline entity tags (not supported in research mode). The API has not been observed to return any, so this may have no effect
- `enable_research` (boolean, optional): Multi-search research mode
- `web_search_options` (object, optional): OpenAI-compatible options such as `search_context_size` (`low`, `medium`, `high`) and `user_location`

**Research tuning** (when `enable_research=true`):
- `research_maximum_number_of_tokens_per_query` (integer, optional, range: 1024-16384)
- `research_maximum_number_of_queries` (integer, optional, range: 1-50)
- `research_maximum_number_of_iterations` (integer, optional, range: 1-5)
- `research_maximum_number_of_seconds` (integer, optional, range: 1-300)
- `research_maximum_number_of_results_per_query` (integer, optional, range: 1-60)

**Notes:**
- Requires an Answers plan subscription.
- The tool always requests a streamed (Server-Sent Events) response and returns the completed answer once the stream signals it is done. A stream that ends early or sends an error event is reported as an error. Unsupported option combinations are reported by the API as errors.
- Research can take minutes. The tool sends MCP progress notifications while it waits, but clients that cap total request time (for example around 60 seconds) may need a lower `research_maximum_number_of_seconds`.

### Summarizer Search (`brave_summarizer`) — Deprecated

> **Deprecated:** Prefer [`brave_answers`](#answers-brave_answers) for new integrations. See [Summarizer to Answers](#summarizer-to-answers). This tool remains available for existing Pro AI subscribers.

Generates AI-powered summaries from web search results using Brave's summarization API.

**Parameters:**
- `key` (string, required): Summary key from web search results (use `summary: true` in web search)
- `entity_info` (boolean, optional): Include entity information (default: false)
- `inline_references` (boolean, optional): Add source references, rendered as markdown footnotes (default: false)

**Usage:** First perform a web search with `summary: true`, then use the returned summary key with this tool.

### Place Search (`brave_place_search`)
Searches for points of interest (POIs) in a specified geographic area using Brave's Place Search API. Returns rich, structured place data including name, address, opening hours, contact info, ratings, photos, categories, and timezone.

**Parameters:**
- `query` (string, optional): Query string used to refine the POI search (max 400 chars, 50 words). When omitted, returns general points of interest in the supplied area.
- `latitude` (number, optional): Latitude of the search center (-90 to 90). Typically paired with `longitude`.
- `longitude` (number, optional): Longitude of the search center (-180 to 180). Typically paired with `latitude`.
- `location` (string, optional): Location string used as an alternative to `latitude`/`longitude`. For US locations prefer the form `<city> <state> <country name>` (e.g., `san francisco ca united states`); for non-US locations use `<city> <country name>` (e.g., `tokyo japan`).
- `radius` (number, optional): Search radius around the supplied coordinates, in meters. If omitted, the search is performed globally.
- `count` (number, optional): Number of results to return (1-50, default 20).
- `country` (string, optional): Two-letter country code (default `US`).
- `search_lang` (string, optional): Search language (default `en`).
- `ui_lang` (string, optional): UI language (default `en-US`).
- `units` (string, optional): Distance units (`metric` or `imperial`, default `metric`).
- `safesearch` (string, optional): Safe search level (`off`, `moderate`, `strict`, default `strict`).
- `spellcheck` (boolean, optional): Whether to spellcheck the query (default `true`).
- `geoloc` (string, optional): Optional geolocation token used to refine results.

**Optional request headers:**
- `api-version` (string, optional): Brave API version (`YYYY-MM-DD`)
- `accept` (string, optional): Response media type (`application/json` or `*/*`)
- `cache-control` (string, optional): Use `no-cache` to request fresh content
- `user-agent` (string, optional): User agent originating the request

### LLM Context (`brave_llm_context`)
Retrieves pre-extracted web content optimized for AI agents, LLM grounding, and RAG pipelines.

**Parameters:**
- `query` (string, required): Search query (max 400 chars, 50 words)
- `country` (string, optional): Search country code
- `search_lang` (string, optional): Search language code
- `count` (number, optional): Maximum number of search results considered (1-50)
- `spellcheck` (boolean, optional): Enable spell checking
- `maximum_number_of_urls` (number, optional): Maximum number of URLs to include (1-50)
- `maximum_number_of_tokens` (number, optional): Approximate maximum number of context tokens (1024-32768)
- `maximum_number_of_snippets` (number, optional): Maximum number of snippets to include (1-256)
- `context_threshold_mode` (string, optional): Threshold mode ("disabled", "strict", "lenient", "balanced")
- `maximum_number_of_tokens_per_url` (number, optional): Maximum tokens per URL (512-8192)
- `maximum_number_of_snippets_per_url` (number, optional): Maximum snippets per URL (1-100)
- `goggles` (string or array, optional): Goggle URL or definition for custom re-ranking
- `freshness` (string, optional): Time filter ("pd", "pw", "pm", "py", or date range)
- `enable_local` (boolean, optional): Enable local recall
- `enable_source_metadata` (boolean, optional): Include source metadata enrichment

**Optional request headers:**
- `x-loc-lat` (number, optional): Client latitude (-90 to 90)
- `x-loc-long` (number, optional): Client longitude (-180 to 180)
- `x-loc-city` (string, optional): Client city name
- `x-loc-state` (string, optional): Client state or region code
- `x-loc-state-name` (string, optional): Client state or region name
- `x-loc-country` (string, optional): Client country code
- `x-loc-postal-code` (string, optional): Client postal code
- `api-version` (string, optional): Brave API version (`YYYY-MM-DD`)
- `accept` (string, optional): Response media type ("application/json" or "*/*")
- `cache-control` (string, optional): Use `no-cache` to request fresh content
- `user-agent` (string, optional): User agent originating the request

## Configuration

### Getting an API Key

1. Sign up for a [Brave Search API account](https://brave.com/search/api/)
2. Choose a plan:
    - **Search**: The real-time search data your chatbots & agents need to generate answers. Complete search results (URLs, text, news, images, and more), with additional LLM context optimized for AI.
    - **Answers**: Summarized, completed answers to any question. Answers grounded on a single search or multiple searches for better accuracy & reduced hallucinations.
3. Generate your API key from the [developer dashboard](https://api-dashboard.search.brave.com/app/keys)

### Environment Variables

The server supports the following environment variables:

- `BRAVE_API_KEY`: Your Brave Search API key (required unless `BRAVE_API_KEY_FILE` is set)
- `BRAVE_API_KEY_FILE`: Path to a file containing your Brave Search API key. When set, this takes precedence over `BRAVE_API_KEY`. Useful for Docker secrets and similar mounted-secret setups.
- `BRAVE_MCP_TRANSPORT`: Transport mode ("http" or "stdio", default: "stdio")
- `BRAVE_MCP_PORT`: HTTP server port (default: 8080)
- `BRAVE_MCP_HOST`: HTTP server host (default: "127.0.0.1"). Binds to loopback only by default; set to "0.0.0.0" to expose the server on all interfaces (required inside containers and on Amazon Bedrock AgentCore). Only do this on a trusted network, since the HTTP endpoint is unauthenticated.
- `BRAVE_MCP_ALLOWED_ORIGINS`: Space- or comma-separated list of additional `Origin` header values permitted for the HTTP transport. Loopback origins are always allowed; browser requests carrying any other `Origin` are rejected with HTTP 403 to guard against DNS rebinding. Set this when a browser-based client on a real domain needs access.
- `BRAVE_MCP_ALLOWED_HOSTS`: Space- or comma-separated list of hostnames permitted in the `Host` header of the HTTP transport. Matching is on the hostname only and is case-insensitive; a numeric port in an entry (e.g. `mcp.example.com:8080`) is accepted but ignored for matching. Optional, opt-in defense-in-depth: when unset (default) the `Host` header is not validated, so reverse-proxy and custom-domain deployments are unaffected. When set, only loopback hosts and the listed hostnames are accepted; any other `Host` (including malformed/non-numeric ports) is rejected with HTTP 403.
- `BRAVE_MCP_LOG_LEVEL`: Desired logging level("debug", "info", "notice", "warning", "error", "critical", "alert", or "emergency", default: "info")
- `BRAVE_MCP_ENABLED_TOOLS`: When used, specifies a space-separated whitelist for supported tools
- `BRAVE_MCP_DISABLED_TOOLS`: When used, specifies a space-separated blacklist for supported tools
- `BRAVE_MCP_STATELESS`: HTTP stateless mode (default: "false"). Must be "true" on Amazon Bedrock AgentCore, which sends its own `Mcp-Session-Id` with every request.

In stateful HTTP mode, sessions expire after 30 minutes idle, checked once per minute. A session is idle only when it has no open HTTP responses, including SSE streams. A request using an expired session ID gets HTTP `404`; the client can then initialize a new session.

### Command Line Options

```bash
node dist/index.js [options]

Options:
  --brave-api-key <string>        Brave API key
  --brave-api-key-file <string>   Path to file containing Brave API key
  --transport <stdio|http>    Transport type (default: stdio)
  --port <number>             HTTP server port (default: 8080)
  --host <string>             HTTP server host (default: 127.0.0.1)
  --allowed-origins <origins...>  Allowed Origin header values for HTTP transport (DNS rebinding protection)
  --allowed-hosts <hosts...>  Allowed Host header values for HTTP transport (opt-in DNS rebinding protection)
  --logging-level <string>    Desired logging level (one of _debug_, _info_, _notice_, _warning_, _error_, _critical_, _alert_, or _emergency_)
  --enabled-tools             Tools whitelist (only the specified tools will be enabled)
  --disabled-tools            Tools blacklist (included tools will be disabled)
  --stateless  <boolean>      HTTP Stateless flag
```

## Installation

### Usage with Claude Desktop

Add this to your `claude_desktop_config.json`:

#### Docker

```json
{
  "mcpServers": {
    "brave-search": {
      "command": "docker",
      "args": ["run", "-i", "--rm", "-e", "BRAVE_API_KEY", "docker.io/mcp/brave-search"],
      "env": {
        "BRAVE_API_KEY": "YOUR_API_KEY_HERE"
      }
    }
  }
}
```

#### NPX

```json
{
  "mcpServers": {
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@brave/brave-search-mcp-server", "--transport", "stdio"],
      "env": {
        "BRAVE_API_KEY": "YOUR_API_KEY_HERE"
      }
    }
  }
}
```

### Usage with VS Code

For quick installation, use the one-click installation buttons below:

[![Install with NPX in VS Code](https://img.shields.io/badge/VS_Code-NPM-0098FF?style=flat-square&logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=brave-search&inputs=%5B%7B%22password%22%3Atrue%2C%22id%22%3A%22brave-api-key%22%2C%22type%22%3A%22promptString%22%2C%22description%22%3A%22Brave+Search+API+Key%22%7D%5D&config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22%40brave%2Fbrave-search-mcp-server%22%2C%22--transport%22%2C%22stdio%22%5D%2C%22env%22%3A%7B%22BRAVE_API_KEY%22%3A%22%24%7Binput%3Abrave-api-key%7D%22%7D%7D) [![Install with NPX in VS Code Insiders](https://img.shields.io/badge/VS_Code_Insiders-NPM-24bfa5?style=flat-square&logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=brave-search&inputs=%5B%7B%22password%22%3Atrue%2C%22id%22%3A%22brave-api-key%22%2C%22type%22%3A%22promptString%22%2C%22description%22%3A%22Brave+Search+API+Key%22%7D%5D&config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22%40brave%2Fbrave-search-mcp-server%22%2C%22--transport%22%2C%22stdio%22%5D%2C%22env%22%3A%7B%22BRAVE_API_KEY%22%3A%22%24%7Binput%3Abrave-api-key%7D%22%7D%7D&quality=insiders)  
[![Install with Docker in VS Code](https://img.shields.io/badge/VS_Code-Docker-0098FF?style=flat-square&logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=brave-search&inputs=%5B%7B%22password%22%3Atrue%2C%22id%22%3A%22brave-api-key%22%2C%22type%22%3A%22promptString%22%2C%22description%22%3A%22Brave+Search+API+Key%22%7D%5D&config=%7B%22command%22%3A%22docker%22%2C%22args%22%3A%5B%22run%22%2C%22-i%22%2C%22--rm%22%2C%22-e%22%2C%22BRAVE_API_KEY%22%2C%22mcp%2Fbrave-search%22%5D%2C%22env%22%3A%7B%22BRAVE_API_KEY%22%3A%22%24%7Binput%3Abrave-api-key%7D%22%7D%7D) [![Install with Docker in VS Code Insiders](https://img.shields.io/badge/VS_Code_Insiders-Docker-24bfa5?style=flat-square&logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=brave-search&inputs=%5B%7B%22password%22%3Atrue%2C%22id%22%3A%22brave-api-key%22%2C%22type%22%3A%22promptString%22%2C%22description%22%3A%22Brave+Search+API+Key%22%7D%5D&config=%7B%22command%22%3A%22docker%22%2C%22args%22%3A%5B%22run%22%2C%22-i%22%2C%22--rm%22%2C%22-e%22%2C%22BRAVE_API_KEY%22%2C%22mcp%2Fbrave-search%22%5D%2C%22env%22%3A%7B%22BRAVE_API_KEY%22%3A%22%24%7Binput%3Abrave-api-key%7D%22%7D%7D&quality=insiders)

For manual installation, add the following to your User Settings (JSON) or `.vscode/mcp.json`:

#### Docker

```json
{
  "inputs": [
    {
      "password": true,
      "id": "brave-api-key",
      "type": "promptString",
      "description": "Brave Search API Key",
    }
  ],
  "servers": {
    "brave-search": {
      "command": "docker",
      "args": ["run", "-i", "--rm", "-e", "BRAVE_API_KEY", "mcp/brave-search"],
      "env": {
        "BRAVE_API_KEY": "${input:brave-api-key}"
      }
    }
  }
}
```

#### NPX

```json
{
  "inputs": [
    {
      "password": true,
      "id": "brave-api-key",
      "type": "promptString",
      "description": "Brave Search API Key",
    }
  ],
  "servers": {
    "brave-search-mcp-server": {
      "command": "npx",
      "args": ["-y", "@brave/brave-search-mcp-server", "--transport", "stdio"],
      "env": {
        "BRAVE_API_KEY": "${input:brave-api-key}"
      }
    }
  }
}
```

### Usage with fx

Add this to your `~/.fx/mcp.json`, creating the file if it does not exist:

#### Docker

```json
{
  "mcp": {
    "brave-search": {
      "command": "docker",
      "args": ["run", "-i", "--rm", "-e", "BRAVE_API_KEY", "docker.io/mcp/brave-search"],
      "env": {
        "BRAVE_API_KEY": "YOUR_API_KEY_HERE"
      }
    }
  }
}
```

#### NPX

```json
{
  "mcp": {
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@brave/brave-search-mcp-server", "--transport", "stdio"],
      "env": {
        "BRAVE_API_KEY": "YOUR_API_KEY_HERE"
      }
    }
  }
}
```

Start fx, or type `/mcp reload` if it is already running. To verify the connection, type `/mcp list`.

## Build

### Docker

```bash
docker build -t mcp/brave-search:latest .
```

### Local Build

```bash
npm install
npm run build
```

## Development

### Prerequisites

- Node.js 22.x or higher
- npm
- Brave Search API key

### Setup

1. Clone the repository:
```bash
git clone https://github.com/brave/brave-search-mcp-server.git
cd brave-search-mcp-server
```

2. Install dependencies:
```bash
npm install
```

3. Build the project:
```bash
npm run build
```

### Testing via Claude Desktop

Add a reference to your local build in `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "brave-search-dev": {
      "command": "node",
      "args": ["C:\\GitHub\\brave-search-mcp-server\\dist\\index.js"], // Verify your path
      "env": {
        "BRAVE_API_KEY": "YOUR_API_KEY_HERE"
      }
    }
  }
}
```

### Testing via MCP Inspector

The Inspector requires Node 22.19 or newer.

**STDIO** — the Inspector launches the server itself, so one terminal is enough:

```bash
npm run build
npx @modelcontextprotocol/inspector node dist/index.js
```

**HTTP** — the Inspector connects to a URL, so the server must already be listening:

```bash
# terminal 1
npm run serve:http

# terminal 2
npm run inspector:http
```

`serve:http` builds, binds `127.0.0.1:8080`, and reads `BRAVE_API_KEY` from `.env`.

### Available Scripts

- `npm run build`: Build the TypeScript project
- `npm run watch`: Watch for changes and rebuild
- `npm test`: Run the test suite
- `npm run test:docker`: Build the Docker image and test it the way it is deployed: stdio (Docker MCP Catalog, Claude Desktop), HTTP (Docker Hub, compose, ECS), and Amazon Bedrock AgentCore. Requires Docker. To test an existing image instead, run `node --import tsx --test src/docker.e2e.ts` with `BRAVE_MCP_TEST_IMAGE` set.
- `npm run format`: Format code with Prettier
- `npm run format:check`: Check code formatting
- `npm run prepare`: Format and build (runs automatically on npm install)

- `npm run serve:http`: Build, then serve over HTTP at `http://127.0.0.1:8080/mcp`
- `npm run inspector`: Launch an instance of MCP Inspector
- `npm run inspector:http`: Launch MCP Inspector against `http://127.0.0.1:8080/mcp`

### Docker Compose

For local development with Docker:

```bash
docker-compose up --build
```

Set `BRAVE_API_KEY` (or `BRAVE_API_KEY_FILE`) in your shell or a `.env` file before starting the stack. The default `docker-compose.yml` also accepts `BRAVE_API_KEY_FILE` when the path is valid inside the container (for example, from a bind mount or Docker secret).

#### Docker Compose secrets (optional)

To avoid putting the API key in an environment variable, you can use [Docker Compose secrets](https://docs.docker.com/compose/how-tos/use-secrets/). The server reads the key from the path in `BRAVE_API_KEY_FILE`, which must exist inside the container.

1. Copy the example secret file and add your key:

```bash
cp secrets/brave_api_key.txt.example secrets/brave_api_key.txt
```

2. Start the stack with the optional secrets override:

```bash
docker compose -f docker-compose.yml -f docker-compose.secrets.example.yml up --build
```

The override mounts the secret at `/run/secrets/brave_api_key` and sets `BRAVE_API_KEY_FILE` accordingly. See `docker-compose.secrets.example.yml` for the full configuration.

## License

This MCP server is licensed under the MIT License. This means you are free to use, modify, and distribute the software, subject to the terms and conditions of the MIT License. For more details, please see the LICENSE file in the project repository.
