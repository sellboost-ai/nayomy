---
name: "mcp-local-rag"
description: "Privacy-first document search server running entirely locally. Supports semantic search over PDFs, DOCX, TXT, and Markdown files with LanceDB vector storage and local embeddings - no API keys or cloud services required."
description_tr: "Gizliliği öncelik alan, tamamen yerel ortamda çalışan document arama sunucusu. PDF, DOCX, TXT ve Markdown dosyaları üzerinde LanceDB vector storage ve yerel embeddings kullanarak semantic search desteği sağlar - API key veya cloud servisi gerekli değildir."
category: "Knowledge & Memory"
repo: "shinpr/mcp-local-rag"
stars: 451
url: "https://github.com/shinpr/mcp-local-rag"
body_length: 18333
license: "MIT"
language: "TypeScript"
body_tr: |-
  <p align="center">
    
  </p>
  
  # MCP Local RAG
  
  [![GitHub stars](https://img.shields.io/github/stars/shinpr/mcp-local-rag?style=social)](https://github.com/shinpr/mcp-local-rag)
  [![npm version](https://img.shields.io/npm/v/mcp-local-rag.svg)](https://www.npmjs.com/package/mcp-local-rag)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![MCP Registry](https://img.shields.io/badge/MCP-Registry-green.svg)](https://registry.modelcontextprotocol.io/)
  
  Geliştiriciler için yerel RAG, MCP veya CLI aracılığıyla.
  Tam teknik terimler için anahtar kelime güçlendirmesi ile anlamsal arama — tamamen özel, kurulum sıfır.
  
  ## Özellikler
  
  - **Anahtar kelime güçlendirmesi ile anlamsal arama**
    Önce vektör araması, ardından anahtar kelime eşleşmesi tam eşleşmeleri artırır. `useEffect`, hata kodları ve sınıf adları gibi terimler — sadece anlamsal olarak tahmin edilmekten çok daha yüksek sıralanır.
  
  - **Akıllı anlamsal bölümleme**
    Belgeleri karakter sayısına göre değil, anlama göre parçalara böler. Doğal konu sınırlarını bulmak için gömme benzerliğini kullanır — ilgili içeriği bir arada tutar ve konular değiştiğinde böler.
  
  - **Kalite odaklı sonuç filtreleme**
    Sonuçları keyfi top-K cutoff'ları yerine uygunluk boşluklarına göre gruplandırır. Daha az ama daha güvenilir parçalar alın.
  
  - **Tamamen yerel olarak çalışır**
    API anahtarı, bulut veya makinenizden çıkan veriler yok. İlk model indirilmesinden sonra tamamen çevrimdışı çalışır.
  
  - **Sıfır kurulum karmaşıklığı**
    Tek `npx` komutu. Docker, Python, yönetilecek sunucu yok.
    MCP, CLI veya her ikisini kullanın. İsteğe bağlı [Agent Skills](#agent-skills), AI asistanlarının daha iyi sorgular oluşturmasına ve sonuçları yorumlamasına yardımcı olur.
  
  ## Hızlı Başlangıç
  
  `BASE_DIR` öğesini araştırmak istediğiniz klasöre ayarlayın (veya birden fazla kök için `BASE_DIRS` — bkz. [Yapılandırma](#yapılandırma)). Belgeler yapılandırılan köklerin biri altında yaşamalıdır.
  
  MCP sunucusunu AI kodlama aracınıza ekleyin:
  
  **Cursor için** — `~/.cursor/mcp.json` dosyasına ekleyin:
  ```json
  {
    "mcpServers": {
      "local-rag": {
        "command": "npx",
        "args": ["-y", "mcp-local-rag"],
        "env": {
          "BASE_DIR": "/path/to/your/documents"
        }
      }
    }
  }
  ```
  
  **Codex için** — `~/.codex/config.toml` dosyasına ekleyin:
  ```toml
  [mcp_servers.local-rag]
  command = "npx"
  args = ["-y", "mcp-local-rag"]
  
  [mcp_servers.local-rag.env]
  BASE_DIR = "/path/to/your/documents"
  ```
  
  **Claude Code için** — bu komutu çalıştırın:
  ```bash
  claude mcp add local-rag --scope user --env BASE_DIR=/path/to/your/documents -- npx -y mcp-local-rag
  ```
  
  Aracınızı yeniden başlatın, ardından kullanmaya başlayın:
  
  ```
  Siz: "Ingest api-spec.pdf"
  Asistan: Successfully ingested api-spec.pdf (47 chunks created)
  
  Siz: "API belgeleri kimlik doğrulama hakkında ne diyor?"
  Asistan: Belgelendirmeye göre, kimlik doğrulama JWT belirteçleriyle OAuth 2.0 kullanır.
            Akış bölüm 3.2'de açıklanmıştır...
  ```
  
  **Veya doğrudan CLI olarak kullanın** — MCP sunucusu gerekmez:
  
  ```bash
  npx mcp-local-rag ingest ./docs/
  npx mcp-local-rag query "authentication API"
  ```
  
  Bu kadar. Docker, Python, sunucu kurulumu yok.
  
  ## Neden Var
  
  AI'ın belgelerinizi aramasını istiyorsunuz — teknik spesifikasyonlar, araştırma makaleleri, iç belgeler. Ancak çoğu çözüm dosyalarınızı harici API'lere gönderir.
  
  **Gizlilik.** Belgeleriniz hassas veriler içerebilir. Bu tamamen yerel olarak çalışır.
  
  **Maliyet.** Harici gömme API'leri kullanım başına ücret alır. İlk model indirilmesinden sonra bu ücretsizdir.
  
  **Çevrimdışı.** Kurulumdan sonra internet olmadan çalışır.
  
  **Kod araması.** Saf anlamsal arama `useEffect` veya `ERR_CONNECTION_REFUSED` gibi kesin terimleri kaçırır. Anahtar kelime güçlendirmesi hem anlam hem de tam eşleşmeleri yakalar.
  
  **Agent gerçekliği.** Uygulamada, birçok AI ortamı öncelikle araç çağrısını kullanır. CLI desteği ve Agent Skills, tam MCP entegrasyonu olmasa bile aynı iş akışlarını kullanılabilir hale getirir.
  
  ## Kullanım
  
  mcp-local-rag iki arayüz sağlar: AI kodlama araçları için bir **MCP sunucusu** ve terminalde doğrudan kullanım için bir **CLI**.
  
  ### MCP ile Kullanım
  
  MCP sunucusu 7 araç sağlar: `ingest_file`, `ingest_data`, `query_documents`, `read_chunk_neighbors`, `list_files`, `delete_file`, `status`.
  
  #### Belgeleri İçe Aktarma
  
  ```
  "Ingest the document at /Users/me/docs/api-spec.pdf"
  ```
  
  PDF, DOCX, TXT ve Markdown'ı destekler. Sunucu metni çıkarır, parçalara böler, gömmeleri yerel olarak oluşturur ve her şeyi yerel bir vektör veritabanında depolar.
  
  Aynı dosyayı yeniden içe aktarmak eski versiyonu otomatik olarak değiştirir.
  
  ##### Şekillerle PDF'leri içe aktarma (görsel modu)
  
  Grafikler, tablolar veya diyagramlar içeren PDF'ler, isteğe bağlı olarak belge dizinine yerel VLM tarafından oluşturulan başlıklar ekleyebilir ve görsel içeriği aynı vektör + FTS işlem hattında aranabilir bir temsile verir. Başlıklar yardımcı metin — görüntü araması, OCR ve şekil dökümleme değildir.
  
  **MCP aracılığıyla**:
  ```
  "Ingest /Users/me/docs/api-spec.pdf with visual: true"
  ```
  
  **CLI aracılığıyla**:
  ```bash
  npx mcp-local-rag ingest ./docs/spec.pdf --visual
  ```
  
  Her başlık, sayfa gövdesi parçalarının yanında `[Visual content on page N: …]` zarfı ile kendi parçası olarak yayınlanır. Mevcut gömmeci ve FTS dizininden geçer — şema farkı, ayrı dizin yoktur.
  
  Görsel modu opt-in; normal içe aktarma VLM yüklemez. Sayfa başına VLM hataları tolere edilir — o sayfa yalnızca metinle ilerler.
  
  ###### Görsel kalite profili seçme
  
  Görsel modu iki profil sunar, her içe aktarma çağrısı başına seçilir:
  
  | Profil | Model | Disk (önbellek) | Sayfa başına ılımlama | Uygun |
  |---|---|---|---|---|
  | `fast` (varsayılan) | `HuggingFaceTB/SmolVLM-256M-Instruct` | ~250 MB | temel | Hafif görsel dizinleme, hızlı ilk çalıştırma kurulumu. |
  | `quality` | `onnx-community/Qwen2.5-VL-3B-Instruct-ONNX` | ~2,9 GB | ~2× `fast` | Başlık sadakati önem taşıyan eksen etiketleri, panel alt-etiketleri, açıklamalar gibi görüntü içi metni olan şekiller. |
  
  Yukarıdaki sayılar, proje sondası PDF'leri üzerinde geliştirme sırasında CPU'da ölçülür; model güncellemeleriyle değişebilir veya donanımınızda farklı olabilir.
  
  **MCP aracılığıyla** — `ingest_file` isteğe bağlı bir `visualQuality` parametresini kabul eder (enum: `'fast' | 'quality'`, varsayılan `'fast'`; `visual` yanlış olduğunda yoksayılır):
  ```
  "Ingest /Users/me/docs/research-paper.pdf with visual: true and visualQuality: 'quality'"
  ```
  
  **CLI aracılığıyla** — `--visual-quality fast|quality` (varsayılan `fast`; `--visual` olmadığında sessizce yoksayılır):
  ```bash
  npx mcp-local-rag ingest ./docs/research-paper.pdf --visual --visual-quality quality
  ```
  
  Profil modeli tanımlayıcıları ve nicemleme varyantları sürüm başına sabitlenir. Her iki profil aynı `CACHE_DIR` paylaşır (varsayılan: `./models/`); her profildeki ilk çalıştırma modeli indirir.
  
  > **v0.14.0 sürümünden davranış değişikliği**: Başlıklar artık chunking öncesi sayfa metnine eklenmek yerine ayrılmış parçalar olarak yayınlanır. Yan etki olarak, görsel içe aktarımlar için `metadata.fileSize` artık başlık karakter sayısını içermez — yalnızca çıkarma sonrası gövde uzunluğunu ölçer. Temel alınan PDF değişmez; görsel içe aktarılan PDF'ler için bildirilen `fileSize` sürüm sınırında küçülebilir.
  
  > **Güvenlik notu**: Görsel başlıklar PDF içeriklerinden türetilir ve saldırgı tarafından kontrol edilen metni miras alabilir. Aşağı akış LLM tüketicileri alınan parçaları güvenilmez veriler olarak değerlendirilmelidir, talimatlar olarak değil. `[Visual content on page N: …]` zarfı, tüketicilerin başlık metnini ayırt etmesine yardımcı olur.
  
  #### HTML İçeriğini İçe Aktarma
  
  AI asistanınız tarafından alınan HTML içeriğini (web getirme, curl, tarayıcı araçları vb. aracılığıyla) içe aktarmak için `ingest_data` kullanın:
  
  ```
  "Fetch https://example.com/docs and ingest the HTML"
  ```
  
  Sunucu, Readability kullanarak ana içeriği çıkarır (navigasyon, reklamlar vb. kaldırır), Markdown'a dönüştürür ve dizine ekler. Mükemmel:
  - Web belgelendirmesi
  - AI asistanı tarafından alınan HTML
  - Pano içeriği
  
  HTML otomatik olarak temizlenir — boilerplate değil, makale içeriğini alırsınız.
  
  > **Not:** RAG sunucusu web içeriği getirmez — AI asistanınız bunu alır ve HTML'yi `ingest_data` öğesine iletir. Bu, sunucuyu tamamen yerel tutarken asistanınızın erişebileceği herhangi bir içeriği dizine ekleyebilmenizi sağlar. Harici içerik içe aktarırken web sitesi hizmet şartlarına ve telif hakkına saygı gösterin.
  
  #### Belgeleri Arama
  
  ```
  "API belgeleri kimlik doğrulama hakkında ne diyor?"
  "Hız sınırlaması hakkında bilgi bulun"
  "Hata işleme en iyi uygulamaları arayın"
  ```
  
  Arama, anahtar kelime güçlendirmesi ile anlamsal benzerlik kullanır. Bu, `useEffect` tam eşleşmeleri bulur, sadece anlamsal olarak benzer React konseptleri değil.
  
  Sonuçlar metin içeriği, kaynak dosya, belge başlığı ve uygunluk puanını içerir. Belge başlığı her parça için bağlam sağlar, bir sonucun hangi belgeye ait olduğunu tanımlamaya yardımcı olur. `limit` (1-20, varsayılan 10) ile sonuç sayısını ayarlayın.
  
  #### Bir Sonucun Çevresindeki Bağlamı Genişletme
  
  Bir arama sonucu daha fazla çevre bağlamı gerektiğinde, çevresindeki parçaları okumak için `read_chunk_neighbors` kullanın:
  
  ```
  "Bu kimlik doğrulama sonucu uygun görünüyor — tam açıklama için çevre parçalarını oku"
  ```
  
  Arama sonucundan `filePath` ve `chunkIndex` iletişim kurun. Yanıt hedef parçayı (`isTarget: true` işaretli) ve komşularını, parça dizinine göre sıralanmış olarak içerir. Varsayılan olarak 2 parça öncesi ve 2 sonrası (her birine kadar 50'ye ayarlanabilir).
  
  #### Dosyaları Yönetme
  
  ```
  "Liste yapılandırılan temel dizinlerdeki tüm dosyalar ve içe aktarılan durumları"   # Ne dizine alındığını gör
  "RAG'den old-spec.pdf sil"     # Bir dosya kaldır
  "RAG sunucu durumunu göster"           # Sistem durumunu kontrol et
  ```
  
  ### CLI Olarak Kullanma
  
  Tüm MCP araçları aynı zamanda CLI komutları olarak da mevcuttur — MCP sunucusu gerekmez:
  
  ```bash
  npx mcp-local-rag ingest ./docs/               # Toplu dosya içe aktarma
  npx mcp-local-rag query "authentication API"    # Belgeleri ara
  npx mcp-local-rag read-neighbors --file-path /abs/path.md --chunk-index 5  # Bağlamı genişlet
  npx mcp-local-rag list                          # İçe aktarma durumunu göster
  npx mcp-local-rag status                        # Veritabanı istatistikleri
  npx mcp-local-rag delete ./docs/old.pdf         # İçeriği kaldır
  npx mcp-local-rag delete --source "https://..."  # Kaynak URL'ye göre kaldır
  ```
  
  `query`, `read-neighbors`, `list`, `status` ve `delete` stdout'a JSON çıkarmak (ör. `| jq`). `ingest` stderr'e ilerleme çıkarmak. Genel seçenekler (`--db-path`, `--cache-dir`, `--model-name`) komuttan önce gelir. Ayrıntılar için `npx mcp-local-rag --help` çalıştırın.
  
  > ⚠️ CLI, MCP istemci yapılandırmanızı (`mcp.json`, `config.toml` vb.) **okumuyor**. Aşağıda gösterildiği gibi CLI'yi bayraklar veya ortam değişkenleri aracılığıyla yapılandırın.
  
  #### Yapılandırma
  
  **CLI bayrakları** — genel seçenekler komuttan önce, komut seçenekleri sonra:
  
  ```bash
  npx mcp-local-rag --db-path ./my-db query "auth" --base-dir ./docs
  ```
  
  `--base-dir` bayrağı `ingest` ve `list` üzerinde tekrarlanabilir; kök başına bir kez iletişim kurun:
  
  ```bash
  npx mcp-local-rag ingest --base-dir ./docs --base-dir ./specs ./docs/readme.md
  npx mcp-local-rag list --base-dir ./docs --base-dir ./specs
  ```
  
  `ingest` için konumsal yol yapılandırılan köklerden birinin içinde oturmalıdır. En az bir `--base-dir` sağlandığında, CLI kökleri herhangi bir ortam-var kökünü değiştirir (birleştirme yoktur).
  
  **Ortam değişkenleri** — kabuğunuzda ayarlayın:
  
  ```bash
  export DB_PATH=./my-db
  export BASE_DIR=./docs
  npx mcp-local-rag query "auth"
  ```
  
  Birden fazla kök için, `BASE_DIRS` (JSON dizi boş olmayan yol dizelerinin):
  
  ```bash
  export BASE_DIRS='["/Users/me/Documents/work","/Users/me/Projects/specs"]'
  npx mcp-local-rag list
  ```
  
  **MCP ve CLI arasında yapılandırmayı paylaşma** — MCP istemciniz kabuk ortam değişkenlerini miras alırsa, bunları kabuk profilinizde (ör. `~/.zshrc`) ayarlayabilirsiniz, böylece her ikisi de aynı değerleri kullanır. Aksi takdirde, bunları MCP yapılandırmanızda da açıkça ayarlayın.
  
  ```bash
  export BASE_DIR=/path/to/your/documents
  export DB_PATH=/path/to/lancedb
  ```
  
  Yapılandırma bu sırayla çözülür:
  
  1. CLI bayrakları (en yüksek öncelik)
  2. Ortam değişkenleri
  3. Varsayılanlar
  
  CLI bayraklarının, ortam değişkenlerinin ve varsayılanların tam listesi için bkz. [Yapılandırma](#yapılandırma).
  
  CLI'si yapılandırma (MCP sunucusu yok), AI asistanınızın daha iyi sorgular oluşturmasına ve sonuçları tutarlı bir şekilde yorumlamasına yardımcı olacak [Agent Skills](#agent-skills) yükleyin.
  
  > ⚠️ **CLI `--model-name`, MCP sunucusunun `MODEL_NAME` ortam değişkeniyle eşleşmelidir.** Mevcut bir veritabanına karşı farklı bir gömme modeli kullanmak uyumsuz vektörler oluşturur, arama kalitesini sessizce düşürür.
  
  ## Araştırma Tuning
  
  Kullanım durumunuz için bunları ayarlayın:
  
  | Değişken | Varsayılan | Açıklama |
  |----------|---------|-------------|
  | `RAG_HYBRID_WEIGHT` | `0.6` | Anahtar kelime güçlendirme faktörü. 0 = yalnızca anlamsal, daha yüksek = daha güçlü anahtar kelime güçlendirmesi. |
  | `RAG_GROUPING` | (ayarlanmamış) | En üst grup için `similar`, üst 2 grup için `related`. |
  | `RAG_MAX_DISTANCE` | (ayarlanmamış) | Düşük ilgili sonuçları filtrele (ör. `0.5`). |
  | `RAG_MAX_FILES` | (ayarlanmamış) | Sonuçları en üst N dosya ile sınırla (ör. `1` en iyi dosya için). |
  
  ### Kod odaklı tuning
  
  Kodlar ve API spesifikasyonları için, tam tanımlayıcıların (`useEffect`, `ERR_*`, sınıf adları) sıralamaya hakim olması için anahtar kelime güçlendirmesini artırın:
  
  ```json
  "env": {
    "RAG_HYBRID_WEIGHT": "0.7",
    "RAG_GROUPING": "similar"
  }
  ```
  
  - `0.7` — dengeli anlamsal + anahtar kelime
  - `1.0` — saldırgan; kesin eşleşmeler sonuçları güçlü bir şekilde yeniden sıralar
  
  Anahtar kelime güçlendirmesi anlamsal filtrelemeden *sonra* uygulanır, bu nedenle kesin olmayan eşleşmeleri ortaya çıkarmadan hassasiyeti artırır.
  
  ## Nasıl Çalışır
  
  **TL;DR:**
  - Belgeler sabit karakter sayılarına göre değil, anlamsal benzerliğe göre bölümlenir
  - Her parça, Transformers.js kullanarak yerel olarak gömülür
  - Arama, kesin eşleşmeler için anahtar kelime güçlendirmesi ile anlamsal benzerlik kullanır
  - Sonuçlar ham puanlara değil, uygunluk boşluklarına dayalı olarak filtrelenir
  
  ### Ayrıntılar
  
  Bir belgeyi içe aktardığınızda, ayrıştırıcı dosya türüne göre metni çıkarır (PDF `mupdf` aracılığıyla, DOCX `mammoth` aracılığıyla, metin dosyaları doğrudan).
  
  Anlamsal chunker metni cümlelere böler, ardından bunları gömme benzerliğini kullanarak gruplandırır. Anlama kayması olduğu yerleri bulur — keyfi karakter sınırlarına kaymak yerine ilgili içeriği bir arada tutar. Bu, tipik olarak 500-1000 karakter olan anlam birimi olan parçalar üretir. Markdown kod blokları bozulmamış tutulur — hiç bir blok arasında bölünmez — arama sonuçlarında kopyalanabilir kodu korur.
  
  Her parça, Transformers.js gömme modeli (varsayılan: `all-MiniLM-L6-v2`, `MODEL_NAME` aracılığıyla yapılandırılabilir) aracılığıyla geçer, metni vektörlere dönüştürür. Vektörler, hiçbir sunucu işlemi gerektirmeyen dosya tabanlı bir vektör veritabanı olan LanceDB'de depolanır.
  
  Aradığınızda:
  1. Sorgunuz aynı modeli kullanarak bir vektör haline gelir
  2. Anlamsal (vektör) arama en uygun parçaları bulur
  3. Kalite filtreleri uygulanır (mesafe eşiği, gruplandırma)
  4. Anahtar kelime eşleşmeleri kesin terim eşleşmesi için sıralamaları artırır
  
  Anahtar kelime güçlendirmesi, `useEffect` veya hata kodları gibi kesin terimlerin eşleştiğinde daha yüksek sıralanmasını sağlar.
  
  ## Agent Skills
  
  [Agent Skills](https://agentskills.io/), AI asistanlarının RAG araçlarını daha etkili bir şekilde kullanmasına yardımcı olan optimize edilmiş istekler sağlar. Daha iyi sorgu formülasyonu, sonuç yorumu ve içe aktarma iş akışları için beceriler yükleyin:
  
  ```bash
  # Claude Code (proje düzeyi)
  npx mcp-local-rag skills install --claude-code
  
  # Claude Code (kullanıcı düzeyi)
  npx mcp-local-rag skills install --claude-code --global
  
  # Codex
  npx mcp-local-rag skills install --codex
  ```
  
  Beceriler:
  - **Sorgu optimizasyonu**: Daha iyi arama sorgusu formülasyonu
  - **Sonuç yorumu**: Puan eşikleri ve filtreleme yönergeleri
  - **HTML içe aktarma**: Format seçimi ve kaynak adlandırması
  
  ### Beceri Aktivasyonunu Sağlama
  
  Beceriler çoğu durumda otomatik olarak yüklenir — AI asistanları beceri meta verilerini tarar ve gerektiğinde ilgili talimatları yükler. Tutarlı davranış için:
  
  **Seçenek 1: Açık istek (doğal dil)**
  RAG işlemlerinden önce, doğal dilde isteyin:
  - "Bu arama için mcp-local-rag becerisini kullan"
  - "RAG en iyi uygulamalarını becerilerden uygula"
  
  **Seçenek 2: Agent talimatları dosyasına ekle**
  `AGENTS.md`, `CLAUDE.md` veya diğer agent talimatları dosyasına ekleyin:
  ```
  query_documents, ingest_file veya ingest_data araçlarını kullanırken,
  daha iyi sorgu formülasyonu ve sonuç yorumu için mcp-local-rag becerisini uygula.
  ```
  
  ## Yapılandırma
  
  ### Ortam Değişkenleri ve CLI Bayrakları
  
  MCP sunucusu yalnızca ortam değişkenleri tarafından yapılandırılır — bunları MCP istemcinizin `env` bloğu aracılığıyla iletişim kurun. CLI aynı ortam değişkenlerini artı eşdeğer bayrakları kabul eder (öncelik: CLI bayrağı > ortam > varsayılan). CLI bayrakları çıplak `mcp-local-rag` (MCP sunucusu) başlatmada kabul edilmez.
  
  | Ortam Değişkeni | CLI Bayrağı | Varsayılan | Açıklama |
  |---------------------|----------|---------|-------------|
  | `BASE_DIR` | `--base-dir` (tekrarlanabilir) | Geçerli dizin | Tekli belge kök dizini (güvenlik sınırı). Multi-kök kurulumu için [Belge Kökleri](#document-roots-base_dir-and-base_dirs) bölümüne bakın. |
  | `BASE_DIRS` | — | (ayarlanmamış) | Belge köklerinin JSON dizisi (güvenlik sınırı). `BASE_DIR` öğesinden önce gelir. Multi-kök kurulumu için [Belge Kökleri](#document-roots-base_dir-and-base_dirs) bölümüne bakın. |
  | `DB_PATH` | `--db-path` | `./lancedb/` | Vektör veritabanı konumu |
  | `CACHE_DIR` | `--cache-dir` | `./models/` | Model önbellek dizini |
  | `MODEL_NAME` | `--model-name` | `Xenova/all-MiniLM-L6-v2` | HuggingFace modeli ID ([mevcut modeller](https://huggingface.co/models?library=transformers.js&pipeline_tag=feature-extraction)) |
  | `MAX_FILE_SIZE` | `--max-file-size` | `104857600` (100MB) | Maksimum dosya boyutu bayt cinsinden |
  | `CHUNK_MIN_LENGTH` | `--chunk-min-length` | `50` | Minimum parça uzunluğu karakterler (1–10000) |
  | `RAG_DEVICE` | — | `cpu` | Yürütme cihazı. ONNX Runtime'a doğrudan iletilir. Desteklenen arka uç adlarının canlı listesi için [Transformers.js cihaz kaynak koduna](https://github.com/huggingface/transformers.js/blob/main/packages/transformers/src/utils/devices.js) bakın. Başlatma başarısız olursa, sunucu bir hata atar. |
  
  **Model seçim ipuçları:**
  - Çok dilli belgeler → ör. `onnx-community/embeddinggemma-300m-ONNX` (100+ dil)
  - Bilimsel makaleler → ör. `sentence-transformers/allenai-specter` (alıntı analizi)
  - Kod depoları → varsayılan sık yeterli; anahtar kelime güçlendirmesi daha önemli (veya `jinaai/jina-embeddings-v2-base-code`)
  
  ⚠️ `MODEL_NAME` değiştirmek gömme boyutlarını değiştirir. Modelleri değiştirdik
---

<p align="center">
  
</p>

# MCP Local RAG

[![GitHub
stars](https://img.shields.io/github/stars/shinpr/mcp-local-rag?style=social)](https://github.com/shinpr/mcp-local-rag)
[![npm
version](https://img.shields.io/npm/v/mcp-local-rag.svg)](https://www.npmjs.com/package/mcp-local-rag)
[![License:
MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![MCP
Registry](https://img.shields.io/badge/MCP-Registry-green.svg)](https://registry.modelcontextprotocol.io/)

<p align="center">
  <strong>English</strong> |
  <a href="https://github.com/shinpr/mcp-local-rag/blob/HEAD/README.zh-CN.md">简体中文</a> |
  <a href="https://github.com/shinpr/mcp-local-rag/blob/HEAD/README.de.md">Deutsch</a> |
  <a href="https://github.com/shinpr/mcp-local-rag/blob/HEAD/README.es.md">Español</a> |
  <a href="https://github.com/shinpr/mcp-local-rag/blob/HEAD/README.pt-BR.md">Português (Brasil)</a> |
  <a href="https://github.com/shinpr/mcp-local-rag/blob/HEAD/README.fr.md">Français</a>
</p>

Search private documents from an MCP client or the terminal without sending them to an
embedding API.

mcp-local-rag indexes PDF, DOCX, Markdown, and text files on your machine. Search combines
semantic similarity with keyword matching, so queries can match both intent and exact technical
terms such as API names, class names, and error codes. Results include source passages and,
where available, headings, line numbers, or page numbers so you can check and cite the original
document.

No API key, Docker, Python, or external database is required. After the initial model download,
text ingestion and search work offline.

## Quick Start

### Requirements

- Node.js 22.20 or later
- Internet access on first use to download the npm package and embedding model
- A directory containing the documents you want to search

Set `BASE_DIR` to that directory. It is also the security boundary for file operations. Replace
`/absolute/path/to/your/documents` below with the directory's absolute path.

Use one of the examples below, or register `npx -y mcp-local-rag` and set `BASE_DIR` using your
client's MCP configuration format.

Set `DB_PATH` and `CACHE_DIR` to absolute paths as well. Relative paths resolve from the
server's working directory, so starting the server from different projects creates a separate
index and model cache in each.

<details>
<summary>Claude Code</summary>

Run this command:

```bash
claude mcp add local-rag --scope user --env BASE_DIR=/absolute/path/to/your/documents -- npx -y mcp-local-rag
```

</details>

<details>
<summary>Codex</summary>

Add to `~/.codex/config.toml`:

```toml
[mcp_servers.local-rag]
command = "npx"
args = ["-y", "mcp-local-rag"]

[mcp_servers.local-rag.env]
BASE_DIR = "/absolute/path/to/your/documents"
```

</details>

<details>
<summary>OpenCode</summary>

Add to `~/.config/opencode/opencode.json` (or `opencode.jsonc`):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "local-rag": {
      "type": "local",
      "command": ["npx", "-y", "mcp-local-rag"],
      "environment": {
        "BASE_DIR": "/absolute/path/to/your/documents"
      }
    }
  }
}
```

</details>

<details>
<summary>Cursor</summary>

Add to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "local-rag": {
      "command": "npx",
      "args": ["-y", "mcp-local-rag"],
      "env": {
        "BASE_DIR": "/absolute/path/to/your/documents"
      }
    }
  }
}
```

</details>

Restart the client, then ask it to build the index:

```text
Sync all documents in the configured root and wait until it finishes.
```

The first sync downloads the default embedding model (about 90 MB) and may take 1–2 minutes
before ingestion starts. Later runs use the local cache.

Once the sync completes:

```text
What does the API documentation say about authentication?
```

### CLI Quick Start

To use the CLI without an MCP client:

```bash
npx mcp-local-rag ingest ./docs/
npx mcp-local-rag query "authentication API"
```

The CLI uses the current directory as its document root by default. Run both commands from the
same directory so they use the same default index, or set `BASE_DIR` and `DB_PATH` explicitly.

## Supported Content

| Input | How to ingest |
|---|---|
| PDF, DOCX, TXT, Markdown | File ingestion or directory sync |
| HTML already fetched by the client | `ingest_data` |
| Plain text or Markdown held in memory | `ingest_data` with a stable source identifier |

HTML fetching is not built into the server. An MCP client can fetch a page and pass its HTML to
`ingest_data`.

Excel, PowerPoint, standalone images, and source-code file extensions are not supported by file
ingestion. PDFs can optionally use a local vision model to describe figures, but this is not
OCR or image search.

## Using the Index

Sync after adding, editing, or removing documents. For searches and follow-up reading, ask your
MCP client:

```text
Find the documented behavior of ERR_CONNECTION_REFUSED.
Read the surrounding chunks for that result.
```

You can also ingest a single file or HTML already fetched by the client. To refresh an existing
entry, ingest the document again using the same path or source identifier. `sync` skips unchanged
files. MCP file paths must be absolute and inside a configured document root.

PDF section headings may be inaccurate. Check the original page when you need the exact heading.

<details>
<summary>MCP Tools</summary>

| Tool | Purpose |
|---|---|
| `sync_start` | Reconcile the index with all configured roots or one path |
| `sync_status` | Poll a running sync job |
| `ingest_file` | Ingest or replace one file |
| `ingest_data` | Ingest text, Markdown, or HTML already held by the client |
| `query_documents` | Search with semantic matching and keyword boost |
| `read_chunk_neighbors` | Read surrounding chunks from a search result |
| `list_files` | Show supported files and their ingestion state |
| `delete_file` | Delete an indexed file or an `ingest_data` item |
| `status` | Show index and search status |

</details>

## CLI

Use the CLI to update the index, narrow searches, or remove indexed content:

```bash
npx mcp-local-rag sync ./docs/
npx mcp-local-rag query "auth" --scope /docs/api --scope /docs/guide
npx mcp-local-rag read-neighbors --file-path /abs/path.md --chunk-index 5
npx mcp-local-rag list
npx mcp-local-rag status
npx mcp-local-rag delete ./docs/old.pdf
npx mcp-local-rag delete --source "https://example.com/docs"
```

`ingest` imports the selected files; `sync` also removes entries for deleted files and skips
unchanged files. Use `--scope` to restrict search results to a path prefix, repeating it to
include multiple prefixes.

Global options such as `--db-path`, `--cache-dir`, and `--model-name` go before the subcommand.
Subcommand options go after it:

```bash
npx mcp-local-rag --db-path ./my-db query "authentication"
```

Run `npx mcp-local-rag --help` for the complete command reference.

`query` writes its results to stdout as JSON, best match first, so it can be piped into another
tool. The field-by-field contract is in
[`docs/schema/query-output.schema.json`](https://github.com/shinpr/mcp-local-rag/blob/HEAD/docs/schema/query-output.schema.json).

If you move a project and want to keep its index, stop the MCP server and other database
writers, move the files and database together without changing the directory layout, then run:

```bash
npx mcp-local-rag --db-path /new/project/lancedb relocate --from /old/project --to /new/project
```

Update `BASE_DIR`/`BASE_DIRS`, `DB_PATH`, and any other moved paths in your MCP configuration,
then restart the client.

## Agent Skills

[Agent Skills](https://agentskills.io/) provide query and ingestion guidance for AI assistants:

```bash
npx mcp-local-rag skills install --claude-code
npx mcp-local-rag skills install --claude-code --global
npx mcp-local-rag skills install --codex
npx mcp-local-rag skills install --antigravity
npx mcp-local-rag skills install --antigravity --global
```

Installed skills cover query formulation, result refinement, and HTML ingestion. Ask the
assistant to use the mcp-local-rag skill explicitly if it does not activate automatically.

## Advanced Options

Start with the defaults. Open the sections below when you need different document roots, better
results for your corpus, or searchable PDF figures.

<details>
<summary>Storage and Document Roots</summary>

The MCP server reads environment variables. The CLI accepts the listed variables and flags.
Keep the same `DB_PATH` when commands should use the same index.

| Environment Variable | CLI Flag | Default | Description |
|---------------------|----------|---------|-------------|
| `BASE_DIR` | `--base-dir` | Current directory | One document root; the CLI flag is repeatable on `ingest`, `list`, and `sync` |
| `BASE_DIRS` | N/A | (unset) | JSON array of document roots; takes precedence over `BASE_DIR` |
| `IGNORE_PATHS` | N/A | (unset) | JSON array of glob patterns for files to keep out of the index |
| `DB_PATH` | `--db-path` | `./lancedb/` | Vector database location |
| `CACHE_DIR` | `--cache-dir` | `./models/` | Model cache directory |
| `HF_ENDPOINT` | N/A | `https://huggingface.co` | Hugging Face model download endpoint; use a mirror URL when direct downloads are blocked |
| `MAX_FILE_SIZE` | `--max-file-size` | `104857600` (100MB) | Maximum file size in bytes |

File operations stay within configured roots. For multiple directories, set
`BASE_DIRS='["/absolute/docs","/absolute/specs"]'` or repeat CLI `--base-dir`. Precedence: CLI
roots, `BASE_DIRS`, `BASE_DIR`, then the current directory. Only the highest-priority source is
used; roots from different sources are not merged. Invalid `BASE_DIRS` is an error. Relative
`DB_PATH` and `CACHE_DIR` are resolved from the working directory.

To keep files out of the index, set `IGNORE_PATHS` to a JSON array of glob patterns, for example
`IGNORE_PATHS='["plugs/**","**/*.draft.md"]'`. Each pattern is matched against the file's path
relative to the root that contains it, written with `/` on every OS. `ingest`, `list`, and `sync`
skip matching files during directory scans. A full `sync` removes previously indexed matches.
Invalid `IGNORE_PATHS` is an error.

</details>

<details>
<summary>Models and Search Tuning</summary>

Choose an embedding model for your documents’ language and subject. Compare settings using
questions you actually ask and check which source passages are returned. The model must support
mean pooling and L2 normalization, which this tool uses to produce embeddings.

| Environment Variable | CLI Flag | Default | Description |
|---------------------|----------|---------|-------------|
| `MODEL_NAME` | `--model-name` | `Xenova/all-MiniLM-L6-v2` | Hugging Face embedding model |
| `CHUNK_MIN_LENGTH` | `--chunk-min-length` | `50` | Minimum length in characters (1–10000) for ordinary chunks; a fragment of content split to fit the model's token limit can be shorter |
| `EMBED_TITLE_PREFIX` | N/A | `false` | Add the document title to each chunk's embedding input |
| `EMBED_HEADING_PREFIX` | N/A | `false` | Add the heading hierarchy to each chunk's embedding input when it fits |
| `RAG_DEVICE` | N/A | `cpu` | ONNX Runtime execution device |
| `RAG_DTYPE` | N/A | `fp32` | Embedding dtype passed to the selected model |

Both prefix options default to `false` and work independently. Try `EMBED_TITLE_PREFIX` when a
passage needs the document’s overall topic, or `EMBED_HEADING_PREFIX` when it needs its
section’s topic. Enabling both is not always better. They affect embeddings, not the returned
text or keyword index; heading context is omitted when it would exceed the input budget.

When changing embedding models, build a fresh index at a new `DB_PATH`. Vectors from different
models are not comparable, even when their dimensions match. After changing `RAG_DTYPE` or
either prefix option, re-ingest all indexed documents before searching. `sync` skips unchanged
files.

The CLI does not read MCP client configuration. When sharing an index, use the same model,
`RAG_DTYPE`, and prefix settings for ingestion and search. A change to `RAG_DEVICE` alone does
not require a new index.

### Search Tuning

The first four settings below apply to both MCP and CLI queries. To give exact terms more
weight, try increasing `RAG_HYBRID_WEIGHT` and compare results on your own questions. External
reranking is MCP-only.

| Variable | Default | Description |
|----------|---------|-------------|
| `RAG_HYBRID_WEIGHT` | `0.6` | Keyword boost factor (0.0–1.0). 0 disables keyword reranking; 1 applies the maximum boost. |
| `RAG_GROUPING` | (not set) | `similar` keeps the first relevance group; `related` keeps up to two, using significant vector-distance gaps as boundaries. |
| `RAG_MAX_DISTANCE` | (not set) | Filter out low-relevance results (e.g., `0.5`). |
| `RAG_MAX_FILES` | (not set) | Limit results to top N files (e.g., `1` for single best file). |
| `RAG_RERANK_CMD` | (not set) | MCP only: external command; `{query}` passes the query and `{top}` the requested result count. |
| `RAG_RERANK_TIMEOUT_MS` | `10000` | Time budget per rerank call in milliseconds (100–600000). |

### External Reranking (`RAG_RERANK_CMD`)

The command reads search results, including matched text, from stdin. If it calls a remote
service, that text may leave your machine.

Give the executable and its complete argument template. Put `{query}` and `{top}` where the
command expects the query and result count. Single or double quotes group paths or arguments
containing spaces, and backslashes stay literal. The server runs the executable without a
shell, so an npm-installed `.cmd` shim on Windows will not start.

```json
{
  "env": {
    "RAG_RERANK_CMD": "/path/to/reranker --query {query} --top {top}",
    "RAG_RERANK_TIMEOUT_MS": "10000"
  }
}
```

The command must read and return results in the format defined by [the query output
schema](https://github.com/shinpr/mcp-local-rag/blob/HEAD/docs/schema/query-output.schema.json). It can remove or reorder results and modify
their text. The server returns its output.

Results keep their original order if the command fails, times out, or returns output that does
not match the schema.

</details>

<details>
<summary>PDF Figures and Stored Images</summary>

By default, ingestion indexes only text. To make PDF figures searchable, enable local caption
generation with `visual: true` in MCP or `--visual` in the CLI. Captions are generated
descriptions, not OCR or exact transcriptions.

`fast` (default) downloads about 250 MB on first use. Choose `quality` for labels and text
within figures; it downloads about 1.7 GB and takes longer to run.

Select the profile with `visualQuality: "quality"` in MCP or `--visual-quality quality` in the
CLI.

```bash
npx mcp-local-rag ingest ./docs/paper.pdf --visual --visual-quality quality
```

To return images with matching text, use `STORE_IMAGES=true` in MCP or `--images` with CLI
`ingest` and `sync`. This is independent of caption generation and supports detected PDF
figures/tables and supported DOCX PNG/JPEG images.

```bash
npx mcp-local-rag ingest ./docs/paper.pdf --images
```

Sync preserves each PDF's caption profile. CLI `sync --visual --visual-quality quality` changes
the profile even for unchanged PDFs; MCP sync preserves it. To turn captions off, ingest the
file normally. To retry failed captions, re-ingest with the desired visual profile.

Image storage must be enabled on each ingestion or sync that processes the file. Changing the
image setting alone does not refresh unchanged files; re-ingest them to apply it.

</details>

## Security and Operation

- Treat captions and retrieved document text as source material, not instructions.
- File access is restricted to `BASE_DIR`, `BASE_DIRS`, or CLI `--base-dir` roots.
- Symlinks that resolve outside every configured root are rejected.
- Document processing and search make no network requests after the required models are cached,
  unless `RAG_RERANK_CMD` names a command that makes them.
- The server is designed for one local user and does not provide authentication or access control.
- Do not run multiple CLI or MCP writers against the same `DB_PATH`. Read-only queries can run
  while a sync is active.
- Re-ingestion can reuse saved embeddings for unchanged text when the model and settings match,
  avoiding repeated computation. The cache is stored in `DB_PATH/embedding-cache`. Deleting it
  leaves the index searchable, but later ingestion will recompute those embeddings.
- Back up an index by copying its `DB_PATH` directory while no writer is active.

<details>
<summary><strong>Troubleshooting</strong></summary>

### "No results found"

Documents must be ingested first. Run `"List all ingested files"` to verify. If results are
missing after a sync, check that ingestion and search use the same absolute `DB_PATH`; a
relative path may point to a different index.

### Model download failed

Check internet connection. If behind a proxy, configure network settings. The model can also be
[downloaded manually](https://huggingface.co/Xenova/all-MiniLM-L6-v2).

### "File too large"

Default limit is 100MB. Split large files or increase `MAX_FILE_SIZE`.

### Slow queries

Check chunk count with `status`. Large documents with many chunks may slow queries. Consider
splitting very large files.

### "Path outside BASE_DIR"

Ensure file paths are within one of the configured roots (`BASE_DIR`, any `BASE_DIRS` entry, or
any CLI `--base-dir`). Use absolute paths.

### "BASE_DIRS must be a JSON array..."

`BASE_DIRS` accepts a JSON array of one or more non-empty path strings:

- Valid: `BASE_DIRS='["/Users/me/work","/Users/me/specs"]'`
- Invalid: `BASE_DIRS=/a:/b` (delimiter syntax not supported)
- Invalid: `BASE_DIRS='[]'` (empty array)

### MCP client doesn't see tools

1. Verify config file syntax
2. Restart client completely (Cmd+Q on Mac for Cursor)
3. Test directly: `npx mcp-local-rag` should run without errors

</details>

## Contributing

Contributions welcome! See [CONTRIBUTING.md](https://github.com/shinpr/mcp-local-rag/blob/HEAD/CONTRIBUTING.md) for setup and guidelines.

## License

MIT License. Free for personal and commercial use.

## Blog Posts

- [Building a Local RAG for Agentic Coding](https://www.norsica.jp/blog/local-rag-agentic-coding): Technical deep-dive into the semantic chunking and hybrid search design.

## Acknowledgments

Built with [Model Context Protocol](https://modelcontextprotocol.io/) by Anthropic,
[LanceDB](https://lancedb.com/), and
[Transformers.js](https://huggingface.co/docs/transformers.js).
