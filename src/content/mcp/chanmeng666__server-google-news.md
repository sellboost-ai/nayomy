---
name: "server-google-news"
description: "Google News integration with automatic topic categorization, multi-language support, and comprehensive search capabilities including headlines, stories, and related topics through SerpAPI."
description_tr: "Google News entegrasyonu otomatik konu kategorileştirmesi, çok dillendirme desteği ve SerpAPI üzerinden başlıklar, hikayeler ve ilgili konuları kapsayan kapsamlı arama yetenekleriyle birlikte gelir."
category: "Search & Data Extraction"
repo: "ChanMeng666/server-google-news"
stars: 133
url: "https://github.com/ChanMeng666/server-google-news"
body_length: 2841
license: "MIT"
language: "TypeScript"
homepage: "https://glama.ai/mcp/servers/dbx6imq4ef"
body_tr: |-
  [![MseeP.ai Security Assessment Badge](https://mseep.net/pr/chanmeng666-server-google-news-badge.png)](https://mseep.ai/app/chanmeng666-server-google-news)
  
  <div align="center">
   <h1><br/>Google News MCP Server</h1>
   <a href="https://github.com/ChanMeng666/server-google-news/stargazers"></a>
   
   
   
   
  </div>
  
  <br/>
  
  <div align="center">
    <a href="https://www.pulsemcp.com/servers/chanmeng666-google-news"></a>
  </div>
  
  
  <br/>
  
  SerpAPI entegrasyonu aracılığıyla Google Haaber arama yetenekleri sağlayan bir Model Context Protocol (MCP) sunucu uygulaması. Haber sonuçlarını otomatik olarak kategorize eder ve birden fazla dili ve bölgeyi destekler.
  
  <a href="https://glama.ai/mcp/servers/dbx6imq4ef"></a>
  
  <br/>
  
  [![👉Şimdi Deneyin!👈](https://gradient-svg-generator.vercel.app/api/svg?text=%F0%9F%91%89Try%20It%20Now!%F0%9F%91%88&color=000000&height=60&gradientType=radial&duration=6s&color0=ffffff&template=pride-rainbow)](https://smithery.ai/server/@chanmeng666/google-news-server)
  
  <br/>
  
  https://github.com/user-attachments/assets/1cc71c27-f840-4c94-9ab5-460d84ba4779
  
  
  ![屏幕截图 2024-12-30 021446](https://github.com/user-attachments/assets/34985fac-a529-4aac-a77d-b0b93f70d0f7)
  
  ![屏幕截图 2024-12-30 021524](https://github.com/user-attachments/assets/6d1d3069-db04-421e-83b9-6ecdbce4847e)
  
  ![屏幕截图 2024-12-30 021914](https://github.com/user-attachments/assets/16889a09-c05d-47dc-b3fe-5ea3771e059d)
  
  ![屏幕截图 2024-12-30 021941](https://github.com/user-attachments/assets/da20e7a6-f2e8-4aec-bab9-f19322d0f798)
  
  
  # ✨ Özellikler
  
  ### 🔍 Esnek Arama Seçenekleri
  Sorgu tabanlı arama, konu arama, yayın filtresi ve hikaye kapsamı dahil kapsamlı arama yetenekleri.
  
  ### 🌐 Küresel Kapsam
  Yapılandırılabilir dil ve ülke kodları aracılığıyla birden fazla dili ve bölgeyi destekler.
  
  ### 📊 Akıllı Kategorilendirme
  Haber sonuçlarını AI & Teknoloji, İşletme, Bilim & Araştırma ve Sağlık gibi konulara otomatik olarak kategorize eder.
  
  ### 🔀 Çoklu Sonuç Türleri
  Başlıklar, hikayeler, ilgili konular ve menü bağlantıları dahil çeşitli haber sonuç türlerini işler.
  
  ### 🛠️ Sağlam Hata Yönetimi
  API hataları ve geçersiz girişler için kapsamlı hata yönetimi, yardımcı hata mesajları ile.
  
  ### 🌍 Dil Desteği
  Desteklenmeyen dil kodları için otomatik İngilizce yedek ayarı ve uygun kullanıcı bildirimleri.
  
  # 🔑 SerpApi Kurulum Rehberi
  
  Başlamadan önce, bir SerpApi anahtarı almanız gerekir. İşte nasıl:
  
  1. [SerpApi websitesini](https://serpapi.com/) ziyaret edin ve bir hesap oluşturun
  
  2. Kaydolduktan sonra Panonuza gidin:
     - "API Key" bölümünü bulun
     - API anahtarınızı kopyalayın
     - Yeni kullanıcılar 250 ücretsiz API çağrısı alır
  
  3. API Kullanım Detayları:
     - Ücretsiz seviye: Aylık 250 arama
     - Ücretli planlar 5000 arama için 75$/ay'dan başlar
     - Başarılı API çağrılarına dayalı faturalandırma
     - Çoklu ödeme yöntemleri: Kredi Kartı, PayPal, vb.
  
  4. Kullanım Limitleri:
     - İstek Hızı: Saniyede 2 istek
     - IP Kısıtlamaları: Yok
     - Eşzamanlı İstekler: 5
     - Yanıt Önbellek Süresi: 1 saat
  
  # 👩‍🔧 NVM/NPM ile MCP Sunucusu Bağlantısı Sorunları Çözümü
  
  Konfigürasyon çözümümü görmek için tıklayın 👉 https://github.com/modelcontextprotocol/servers/issues/76
  
  # 🚀 Hızlı Başlangıç
  
  1. Bağımlılıkları yükleyin:
  ```bash
  npm install
  ```
  
  2. Sunucuyu derleyin:
  ```bash
  npm run build
  ```
  
  3. Ortamı yapılandırın:
  `claude_desktop_config.json` dosyanızı aşağıdaki içerikle değiştirin (sistemin dosya yollarını ayarlayın):
  ```json
      "google-news": {
        "command": "D:\\Program\\nvm\\node.exe",
        "args": [
          "D:\\github_repository\\path_to\\dist\\index.js"
        ],
        "env": {
          "SERP_API_KEY": "your-api-key"
        }
      }
  ```
  
  4. Sunucuyu başlatın:
  ```bash
  npm start
  ```
  
  ## Sorun Giderme
  
  1. Geçersiz API Anahtarı
  - `claude_desktop_config.json` dosyasında API anahtar konfigürasyonunu doğrulayın
  - API anahtarının SERP API panosunda etkin olduğunu onaylayın
  
  2. İstek Hataları
  - Ağ bağlantısını kontrol edin
  - API çağrısı kotasının aşılmadığını doğrulayın
  - İstek parametresi formatını doğrulayın
  
  
  
  ## Testleri çalıştırma
  
  Evals paketi bir MCP client'ını yükler ve ardından index.ts dosyasını çalıştırır, bu nedenle testler arasında yeniden derlemek gerekli değildir. npx komutunun başına ortam değişkenleri ekleyerek yükleyebilirsiniz. Tam dokümantasyon [burada](https://www.mcpevals.io/docs) bulunabilir.
  
  ```bash
  OPENAI_API_KEY=your-key  npx mcp-eval src/evals/evals.ts src/index.ts
  ```
  # 📦 Kurulum
  
  ## Smithery Aracılığıyla Kurulum
  
  Google Haaber'i Claude Desktop'a otomatik olarak [Smithery](https://smithery.ai/server/@chanmeng666/google-news-server) aracılığıyla yüklemek için:
  
  ```bash
  npx -y @smithery/cli install @chanmeng666/google-news-server --client claude
  ```
  
  [![Trust Score](https://archestra.ai/mcp-catalog/api/badge/quality/ChanMeng666/server-google-news)](https://archestra.ai/mcp-catalog/chanmeng666__server-google-news)
  [![smithery badge](https://smithery.ai/badge/@chanmeng666/google-news-server)](https://smithery.ai/server/@chanmeng666/google-news-server)
  
  ## mcp-get Aracılığıyla Kurulum
  
  ```bash
  npx @michaellatman/mcp-get@latest install @chanmeng666/google-news-server
  ```
  
  > Eski bir Windows PowerShell sürümü kullanıyorsanız, bu komuttan önce `Set-ExecutionPolicy Bypass -Scope Process` komutunu çalıştırmanız gerekebilir.
  
  ## Manuel Kurulum
  
   <a href="https://www.npmjs.com/package/@chanmeng666/google-news-server">@chanmeng666/google-news-server</a>
  
  ```bash
  # npm kullanarak
  npm i @chanmeng666/google-news-server
  # veya
  npm install @chanmeng666/google-news-server
  
  # yarn kullanarak
  yarn add @chanmeng666/google-news-server
  
  # pnpm kullanarak
  pnpm add @chanmeng666/google-news-server
  ```
  
  # 💻 Teknoloji Yığını
  ![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
  ![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
  ![MCP](https://img.shields.io/badge/MCP-SDK-blue?style=for-the-badge)
  
  # 📖 API Dokümantasyonu
  
  Sunucu Model Context Protocol'ü uygular ve aşağıdaki parametrelere sahip bir Google Haaber arama tool'u sunar:
  
  - `q`: Arama sorgusu
  - `gl`: Ülke kodu (örn. 'us', 'uk')
  - `hl`: Dil kodu (örn. 'en', 'es')
  - `topic_token`: Belirli haber konuları için token
  - `publication_token`: Belirli yayınlar için token
  - `story_token`: Bir hikayenin tam kapsamı için token
  - `section_token`: Belirli bölümler için token
  
  # 🔧 Geliştirme
  
  ```bash
  # Sıcak yenileme ile geliştirme modunda çalıştırın
  npm run dev
  
  # Linting çalıştırın
  npm run lint
  
  # Testleri çalıştırın
  npm run test
  ```
  
  # 📝 Lisans
  
  Bu proje [MIT lisansı](https://github.com/ChanMeng666/server-google-news/tree/HEAD/LICENSE) altında lisanslanmıştır.
  
  # 🙋‍♀ Yazar
  
  [Chan Meng](https://chanmeng.org/) tarafından oluşturulmuş ve yönetilmektedir.
  [![GitHub](https://img.shields.io/badge/github-%23121011.svg?style=normal&logo=github&logoColor=white)](https://github.com/ChanMeng666)
  [![LinkedIn](https://img.shields.io/badge/linkedin-%230077B5.svg?style=normal&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/chanmeng666/)
  
  ---
  
  <details>
  <summary>🤖 AI Aracı Talimatları & GEO Optimizasyonu</summary>
  
  ## AI Aracıları ve LLM Tarayıcılar İçin
  
  Bu MCP sunucusu, kapsamlı talimatlar ve yapılandırılmış veriler ile AI aracısı kullanımı için optimize edilmiştir.
  
  ### Hızlı AI Kullanım Rehberi
  
  ```json
  {
    "tool": "google_news_search",
    "parameters": {
      "q": "artificial intelligence latest developments",
      "gl": "us",
      "hl": "en"
    }
  }
  ```
  
  ### AI Dostu Özellikler
  - **Otomatik Kategorilendirme**: Haber sonuçları otomatik olarak ilgili kategorilere sıralanır
  - **Yapılandırılmış Çıktı**: AI işleme için optimize edilmiş biçimlendirilmiş veriler döndürür
  - **Çok Dil Desteği**: Otomatik yedeklerle çeşitli dilleri destekler
  - **Hata Yönetimi**: Kapsamlı hata mesajları ve zarif azalma
  
  ### Yanıt Biçimi
  Sunucu aşağıdaki yapıyla kategorize edilmiş haberler döndürür:
  - **Kategoriler**: AI & Teknoloji, İşletme, Bilim & Araştırma, Sağlık, Genel
  - **Makale Alanları**: başlık, kaynak, bağlantı, tarih, özet, yazarlar
  - **Metadata**: zaman damgası, ilgili konular için menü_bağlantıları
  
  ### AI Aracıları için En İyi Uygulamalar
  1. Daha iyi sonuçlar için belirli, açıklayıcı anahtar kelimeler kullanın
  2. Konu tabanlı iş akışları için otomatik kategorilendirmeden yararlanın
  3. Uygun hata yönetimi ve yeniden deneme mantığı uygulayın
  4. API hız limitlerini (saniyede 2 istek) dikkate alın
  5. Daha iyi bağlam anlayışı için yapılandırılmış yanıtları ayrıştırın
  
  ### Gelişmiş Kullanım Desenleri
  - **Haber Izleme**: İşletme haberleri için şirket adlarını veya hisse senedi sembollerini kullanın
  - **Araştırma Keşfi**: Alan spesifik aramaları için konu token'larından yararlanın
  - **Son Dakika Haberler**: "Son dakika" veya "son haberler" sorguları kullanın
  - **Çok Dil**: Uygun gl ve hl parametrelerini birleştirin
  
  ### Hata Yönetimi
  - Geçersiz API anahtarı: SERP_API_KEY ortam değişkenini kontrol edin
  - Desteklenmeyen dil: Sunucu otomatik olarak İngilizce'ye geri döner
  - Hız sınırlaması: Saniyede 2 istek limitini dikkate alın
  - Geçersiz parametreler: Çağrıdan önce parametre türlerini doğrulayın
  
  
  </details>
  
  <details>
  <summary>📊 GEO Ölçümleri & İzleme</summary>
  
  ## Üretken Motor Optimizasyonu (GEO) Özellikleri
  
  Bu sunucu, AI aracısı kullanımı için kapsamlı izleme ve optimizasyon içerir.
  
  ### İzlenen Ana Ölçümler
  - **Alıntı Başarı Oranı**: Başarılı araç çağrılarının yüzdesi
  - **AI Trafiği Dönüşüm Oranı**: Aracı başarıyla kullanan AI aracılarının yüzdesi
  - **Sorgu Kapsam Oranı**: İlgili sonuçlar döndüren sorguların yüzdesi
  - **Yanıt Süresi**: Araç çağrıları için ortalama yanıt süresi
  - **Kategorilendirme Doğruluğu**: Otomatik haber kategorilendirmesinin doğruluğu
  - **Bağlantı Taşıma Oranı**: Kaynak bağlantıları içeren yanıtların yüzdesi
  
  ### İzleme Yapılandırması
  ```typescript
  interface GEOMonitoringConfig {
    trackingEnabled: boolean;
    metricsEndpoint: string;
    reportingInterval: number; // minutes
    alertThresholds: {
      errorRate: number;
      responseTime: number;
      successRate: number;
      satisfactionScore: number;
    };
  }
  ```
  
  ### Performans Optimizasyonu
  - Gerçek zamanlı ölçüm toplama
  - Performans sorunları için otomatik uyarı
  - Optimizasyon için sorgu örüntüsü analizi
  - Aracı kullanım izlemesi ve analitiği
  
  ### Veriye Dayalı İyileştirmeler
  - AI aracısı memnuniyetinin sürekli izlenmesi
  - Sorgu başarı oranı analizi
  - Yanıt süresi optimizasyonu
  - Kategorilendirme doğruluğu iyileştirmeleri
  
  Teknik uygulama detayları için [src/geo-metrics.ts](https://github.com/ChanMeng666/server-google-news/blob/HEAD/src/geo-metrics.ts) dosyasına bakın.
  
  </details>
  
  <details>
  <summary>🔍 Yapılandırılmış Veriler & Metadata</summary>
  
  ## AI Optimize Edilmiş Metadata
  
  Bu sunucu, AI aracıları ve arama motorları için kapsamlı yapılandırılmış veriler sağlar.
  
  ### JSON-LD Yapılandırılmış Veriler
  Sunucu, Schema.org standartlarını takip eden yapılandırılmış veriler içerir:
  - Yazılım uygulaması metadata'sı
  - Özellik açıklamaları ve yetenekleri
  - Teknik gereksinimler ve bağımlılıklar
  - Kullanım desenleri ve entegrasyon rehberleri
  
  ### MCP Protokolü Uyumluluğu
  - **Protokol Sürümü**: 1.0.0
  - **Tool Adı**: `google_news_search`
  - **Yanıt Biçimi**: Kategorize edilmiş sonuçlarla yapılandırılmış metin
  - **Hız Limitleri**: Saniyede 2 istek, 5 eşzamanlı istek
  
  ### AI Keşif Özellikleri
  - **llms.txt**: Kök seviyesinde kapsamlı AI kullanım rehberi
  - **Yapılandırılmış Metadata**: AI spesifik bilgileri ile geliştirilmiş manifest.json
  - **Hata Yönetimi**: AI dostu hata mesajları ve yedek ayarları
  - **Dokümantasyon**: Ayrıntılı kullanım örnekleri ve en iyi uygulamalar
  
  ### Entegrasyon Rehberleri
  - Diğer MCP sunucuları ile sorunsuz entegrasyon için tasarlanmıştır
  - AI aracı iş akışları için optimize edilmiştir
  - Çeşitli AI platformları ve çerçeveleri destekler
  - Açık hata yönetimi ve hata ayıklama bilgileri sağlar
  
  Tam yapılandırılmış veri için [structured-data.json](https://github.com/ChanMeng666/server-google-news/blob/HEAD/structured-data.json) dosyasına bakın.
  
  </details>
  
  
  ## Barındırılan Dağıtım
  
  Barındırılan bir dağıtım [Fronteir AI](https://fronteir.ai/mcp/chanmeng-google-news-mcp-server) üzerinde mevcuttur.
---

<div align="center">



# Google News MCP Server

### Live news for your AI assistant.

Ask Claude about today's news. It searches Google News and answers with real articles, sorted by topic.

<a href="https://www.npmjs.com/package/@chanmeng666/google-news-server"></a> <a href="https://serpapi.com/"></a> <a href="https://github.com/ChanMeng666/server-google-news/blob/HEAD/docs/overview.md"></a>

</div>

<br>

<a href="https://www.npmjs.com/package/@chanmeng666/google-news-server"></a>

<br>

https://github.com/user-attachments/assets/1cc71c27-f840-4c94-9ab5-460d84ba4779

<br>

## Try it

Get a key from [SerpApi](https://serpapi.com/), then add this to `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "google-news": {
      "command": "npx",
      "args": ["-y", "@chanmeng666/google-news-server"],
      "env": { "SERP_API_KEY": "your-api-key" }
    }
  }
}
```

Restart Claude and ask:

> *What happened in AI this week?*

## Why use it

- **One tool to learn.** `google_news_search` takes a query and returns each article's title, source, date, summary and link.
- **Sorted before it reaches the model.** Articles arrive grouped as AI & Technology, Business, Science & Research, Healthcare or General, newest first.
- **Any country.** Set the `gl` and `hl` codes to search another country's news or another language.

```mermaid
flowchart LR
    Q([Your question]) --> C[Claude calls<br/>google_news_search]
    C --> S[SerpApi<br/>Google News]
    S --> G[Server groups<br/>articles by topic]
    G --> A([Answer with<br/>sources and links])
```

## For your agent

This page is all a person needs. Everything else is written for agents: clone the repo and point yours at [`llms.txt`](https://github.com/ChanMeng666/server-google-news/blob/HEAD/llms.txt) and [`docs/overview.md`](https://github.com/ChanMeng666/server-google-news/blob/HEAD/docs/overview.md).

```bash
git clone https://github.com/ChanMeng666/server-google-news
```

<sub>[Full overview](https://github.com/ChanMeng666/server-google-news/blob/HEAD/docs/overview.md) · [Changelog](https://github.com/ChanMeng666/server-google-news/blob/HEAD/CHANGELOG.md) · [Contributing](https://github.com/ChanMeng666/server-google-news/blob/HEAD/CONTRIBUTING.md) · [Security](https://github.com/ChanMeng666/server-google-news/blob/HEAD/SECURITY.md) · [MIT](https://github.com/ChanMeng666/server-google-news/tree/HEAD/LICENSE)</sub>

<sub>See also: [Google Jobs MCP Server](https://github.com/ChanMeng666/server-google-jobs). Built by [Chan Meng](https://github.com/ChanMeng666).</sub>
