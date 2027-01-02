---
name: "MeiGen-AI-Design-MCP"
description: "AI image generation & editing MCP server with 1,500+ curated prompt library, smart prompt enhancement, and multi-provider routing (local ComfyUI, MeiGen Cloud, OpenAI-compatible APIs)."
description_tr: "AI görsel oluşturma ve düzenleme MCP sunucusu, 1.500+ küratörlü prompt kütüphanesi, akıllı prompt geliştirme ve multi-provider routing (yerel ComfyUI, MeiGen Cloud, OpenAI-uyumlu API'ler) ile gelir."
category: "Art & Culture"
repo: "jau123/MeiGen-AI-Design-MCP"
stars: 1840
url: "https://github.com/jau123/MeiGen-AI-Design-MCP"
body_length: 10292
license: "MIT"
language: "JavaScript"
homepage: "https://www.meigen.ai"
body_tr: |-
  <h1 align="center">
    MeiGen AI Design MCP <a href="https://github.com/punkpeye/awesome-mcp-servers"></a> <a href="https://github.com/wshobson/agents/tree/main/plugins/meigen-ai-design"></a>
  </h1>
  
  <p align="center">
    <strong>Yapay zeka görüntü ve video üretimi için açık kaynak MCP sunucusu — tüm büyük yapay zeka kodlama araçlarıyla uyumlu</strong><br><sub>9 önde gelen model (GPT Image 2 · Nanobanana 2 · Seedream 5.0 · Midjourney V8.1 · Flux 2 Klein · Seedance 2.0 · Happyhorse 1.0 · Veo 3.1 · yerel ComfyUI) · 1.446 seçilmiş prompt · paralel alt-agent orkestrasyonu · bağımsız CLI modu. Claude Code, Cursor, Codex, Windsurf, Roo Code, OpenClaw, Hermes Agent ve diğer tüm MCP uyumlu hostlarda çalışır.</sub>
  </p>
  
  <p align="center">
    <a href="https://www.npmjs.com/package/meigen"></a>
    <a href="https://www.npmjs.com/package/meigen"></a>
    
    
    <a href="https://github.com/jau123/MeiGen-AI-Design-MCP/tree/HEAD/LICENSE"></a>
    <a href="https://discord.gg/uX6rnersUx"></a>
  </p>
  
  <p align="center">
    <a href="#quick-start">Hızlı Başlangıç</a> &bull;
    <a href="#see-it-in-action">Demo</a> &bull;
    <a href="#features">Özellikler</a> &bull;
    <a href="#providers">Sağlayıcılar</a> &bull;
    <a href="#slash-commands">Komutlar</a>
  </p>
  
  <p align="center">
    <strong>English</strong> | <a href="https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/README.zh-CN.md">中文</a>
  </p>
  
  ---
  
  ## Bu Nedir?
  
  Herhangi bir yapay zeka kodlama aracını profesyonel bir tasarım asistanına dönüştüren bir MCP sunucusu. **8 araç** + seçilmiş 1.446 prompt kütüphanesi, logoları tasarlamak, ürün çekimlerini işlemek, stilleri videoya animasyon yapmak ve paralel toplu varyasyonları orkestrasyonlaştırmak için kullanılabilir. **Claude Code**, **Cursor**, **Codex**, **Windsurf**, **Roo Code**, **OpenClaw**, **Hermes Agent** ve herhangi bir MCP uyumlu host'ta çalışır — backend olarak **MeiGen platformu**, herhangi bir **OpenAI uyumlu API** veya **yerel ComfyUI** ile.
  
  - Üç backend modu: **MeiGen bulut** (9 görüntü ve video modeli), **OpenAI uyumlu** (kendi anahtarınızı ve endpoint'inizi getirin) veya **yerel ComfyUI** (çevrimdışı, kendi GPU'nuz)
  - [nanobanana-trending-prompts](https://github.com/jau123/nanobanana-trending-prompts) kaynağından seçilmiş 1.446 prompt şablonu artı stil farkında prompt geliştirme
  - Ana konteksti temiz tutmak için alt-agenlar aracılığıyla paralel toplu üretim — ayrıca kabuk betikleri ve CI için bağımsız CLI
  
  ---
  
  ## Aksiyonda Görmek
  
  <p align="center">
    <a href="https://youtu.be/JQ3DZ1DXqvs">
      
    </a>
    <br>
    <b><a href="https://youtu.be/JQ3DZ1DXqvs">▶ YouTube'da demo izle</a></b>
  </p>
  
  ### Ürün Fotoğrafı — 4 Yön Paralel
  
  > *"Bu parfüm için 4 ürün görüntüsü oluştur, bunlardan biri model içersin."*
  
  **Süreç** — AI referans görüntüyü yükler, 4 farklı prompt hazırlar, ardından hepsini paralel olarak oluşturur:
  
  <p align="center">
    
  </p>
  
  **Sonuç** — 4 yaratıcı yön 2 dakikadan kısa sürede sunulur:
  
  <p align="center">
    
  </p>
  
  **Oluşturulan görüntüler:**
  
  <p align="center">
    
    
    
    
  </p>
  
  ---
  
  ## Hızlı Başlangıç
  
  ### Claude Code Eklentisi (Önerilir)
  
  ```bash
  # Eklenti marketplace'ini ekle
  /plugin marketplace add jau123/MeiGen-AI-Design-MCP
  
  # Kur
  /plugin install meigen@meigen-marketplace
  ```
  
  **Claude Code'u yeniden başlat** (kapat ve tekrar aç veya yeni terminal sekmesi aç).
  
  **Alternatif marketplace** — [wshobson/agents](https://github.com/wshobson/agents) aracılığıyla da mevcuttur (30k+ yıldız):
  
  ```bash
  /plugin marketplace add wshobson/agents
  /plugin install meigen-ai-design@claude-code-workflows
  ```
  
  > Bu marketplace MCP sunucusu config'ini içermez. Kurduktan sonra, projenizin `.mcp.json` dosyasına ekleyin:
  > ```json
  > { "mcpServers": { "meigen": { "command": "npx", "args": ["-y", "meigen@1.3.2"] } } }
  > ```
  
  #### İlk Kurulum
  
  Ücretsiz özellikler yeniden başlatmadan sonra hemen çalışır — deneyin:
  
  > "Biraz yaratıcı ilham ara"
  
  Görüntü üretemesini açmak için kurulum sihirbazını çalıştırın:
  
  ```
  /meigen:setup
  ```
  
  Sihirbaz sizi şu adımlarda rehber eder:
  1. **Sağlayıcı seçin** — yerel ComfyUI, MeiGen Cloud veya herhangi bir OpenAI uyumlu API (kendi anahtarınız ve endpoint'inizi getirin)
  2. **Kimlik bilgilerini girin** — ComfyUI URL'si, API token'ı veya anahtar
  3. **Bitti** — Claude Code'u bir kez daha yeniden başlatın, ardından oluşturmaya başlayın
  
  ### Cursor / VS Code / Windsurf / Roo Code
  
  Desteklenen herhangi bir yapay zeka kodlama aracı için MeiGen'i kurmak için tek bir komut:
  
  ```bash
  npx meigen init cursor      # Cursor
  npx meigen init vscode      # VS Code / GitHub Copilot
  npx meigen init windsurf    # Windsurf
  npx meigen init roo         # Roo Code
  npx meigen init claude      # Claude Code (proje seviyesi)
  ```
  
  Bu, aracınız için doğru MCP config dosyasını doğru biçim ve yolla yazar. Eğer bir config dosyası zaten varsa, MeiGen diğer sunucularınızı üzerine yazmadan birleştirilir.
  
  ### OpenClaw
  
  [ClawHub](https://clawhub.ai/plugins/meigen-ai-design) eklentisini kurun (komut, beceriler ve MCP sunucusu içerir):
  
  ```bash
  openclaw bundles install clawhub:meigen-ai-design
  ```
  
  Veya sadece beceriyi kurun (komut/agent yok):
  
  ```bash
  npx clawhub@latest install creative-toolkit
  ```
  
  ### CLI olarak kullanın (MCP host gerekmez)
  
  Kabuk betikleri, CI pipeline'ları veya MCP host'u olmayan yapay zeka görüntü üretimi isteyenler için, MeiGen aynı npm paketinde tek seferlik `gen` komutunu içerir.
  
  ```bash
  # Token'ınızı bir kez ayarlayın (https://www.meigen.ai → Settings → API Keys adresinden alın)
  export MEIGEN_API_TOKEN=meigen_sk_...
  
  # Oluştur
  npx meigen gen --prompt "a calico cat in a sunlit kitchen"
  
  # Belirli bir model + en boy oranı ile
  npx meigen gen -p "tech logo" -m midjourney-v8.1 -r 1:1
  
  # Referans görüntüyle (yerel dosya otomatik yüklenir)
  npx meigen gen -p "product hero shot" --ref ~/Desktop/bottle.jpg
  
  # Sadece gönder — generationId'yi yoklamadan yazdır (CI için iyi)
  npx meigen gen -p "..." --no-wait
  
  # Makine tarafından okunabilir çıktı (jq pipes için iyi)
  npx meigen gen -p "..." --json | jq -r '.imageUrls[0]'
  ```
  
  Görüntü `~/Pictures/meigen/` adresine kaydedilir (`MEIGEN_OUTPUT_DIR` ile geçersiz kılın).
  
  `meigen gen --help` tüm bayrakları listeler.
  
  ### Diğer MCP Uyumlu Hostlar
  
  MCP config'inize ekleyin (örneğin `.mcp.json`, `claude_desktop_config.json`):
  
  ```json
  {
    "mcpServers": {
      "meigen": {
        "command": "npx",
        "args": ["-y", "meigen@1.3.2"],
        "env": {
          "MEIGEN_API_TOKEN": "meigen_sk_..."
        }
      }
    }
  }
  ```
  
  > Ücretsiz özellikler (ilham araması, prompt geliştirme, model listeleme) herhangi bir API anahtarı olmadan çalışır.
  
  ### Hermes Agent (NousResearch)
  
  [Hermes Agent](https://github.com/NousResearch/hermes-agent) birinci sınıf MCP istemcisidir — MeiGen'i `~/.hermes/config.yaml` dosyasına ekleyin:
  
  ```yaml
  mcp_servers:
    meigen:
      command: "npx"
      args: ["-y", "meigen@1.3.2"]
      env:
        MEIGEN_API_TOKEN: "meigen_sk_..."
      timeout: 600          # generate_video 5–10 dakika sürebilir — varsayılan 120s yeterli değildir
      connect_timeout: 120  # ilk npx indirme bir dakika sürebilir
  ```
  
  > `timeout: 600` ve `connect_timeout: 120` geçersiz kılmalar önemlidir — Hermes varsayılanları (120s / 60s) kısa çalışan araçlara ayarlanmıştır ve video üretimi veya ilk çalıştırma npx indirmelerinde zaman aşımına uğrayacaktır.
  
  ---
  
  <h2 id="features">Özellikler</h2>
  
  ### MCP Araçları
  
  | Araç | Ücretsiz | Açıklama |
  |------|------|-------------|
  | `search_gallery` | Evet | 1.446 seçilmiş trend prompi'i görsel önizlemelerle arayın ([nanobanana-trending-prompts](https://github.com/jau123/nanobanana-trending-prompts) tarafından desteklenen) |
  | `get_inspiration` | Evet | Herhangi bir galeri girişi için tam prompt, tüm görüntüler ve metaveriler alın |
  | `enhance_prompt` | Evet | Kısa bir fikri profesyonel bir görüntü promptu'na dönüştürün |
  | `list_models` | Evet | Tüm yapılandırılmış sağlayıcılar arasında mevcut modellleri listeleyin |
  | `comfyui_workflow` | Evet | ComfyUI workflow şablonlarını yönetin: listele, görüntüle, içeri aktar, değiştir, sil |
  | `manage_preferences` | Evet | Tercih edilen stilinizi, en boy oranınızı, modelinizi ve favori promptlarınızı hatırlayın |
  | `generate_image` | Anahtar | Görüntü oluştur — otomatik olarak en iyi kullanılabilir sağlayıcıya yönlendir. Yerel referans görüntüleri otomatik olarak sıkıştırılır ve yüklenir. |
  | `generate_video` | Anahtar | MeiGen platformu aracılığıyla video oluştur — Seedance 2.0 (hızlı/pro), Happyhorse 1.0 veya Veo 3.1. Metin-video ve ilk kare görüntü-video destekler; yerel dosyalar otomatik yüklenir. MP4'ü `~/Movies/meigen/` adresine kaydeder. |
  
  ### Slash Komutları
  
  | Komut | Açıklama |
  |---------|-------------|
  | `/meigen:gen <prompt>` | Hızlı oluştur — konuşmayı atla, doğru görüntüye geç |
  | `/meigen:find <keywords>` | İlham için 1.446 seçilmiş promptta arayın |
  | `/meigen:models` | Bu oturum için yapay zeka modellerine göz atın ve değiştirin |
  | `/meigen:setup` | Etkileşimli sağlayıcı konfigürasyonu sihirbazı |
  
  ### Bağımsız CLI Modu
  
  MCP host'u çalıştırmayan kabuk betikleri, CI pipeline'ları ve terminal kullanıcıları için:
  
  ```bash
  export MEIGEN_API_TOKEN=meigen_sk_...
  npx meigen gen --prompt "a calico cat in a sunlit kitchen"
  npx meigen gen -p "logo design" -m midjourney-v8.1 -r 1:1 --json
  ```
  
  Tam bayrak listesi için [CLI olarak kullanın (MCP host gerekmez)](#cli-olarak-kullanın-mcp-host-gerekmez) bölümüne bakın.
  
  ### Akıllı Agenlar
  
  MeiGen verimli paralel yürütme için özel alt-agenlar kullanır:
  
  | Agent | Amaç |
  |-------|---------|
  | `image-generator` | `generate_image` işletilir izole kontekste — gerçek paralel üretimi etkinleştirir |
  | `prompt-crafter` | Toplu üretim için birden fazla farklı prompt yazar (maliyet verimliliği için Haiku'da çalışır) |
  | `gallery-researcher` | Ana konuşmayı karmaşık hale getirmeden derin galeri keşfi (Haiku'da çalışır) |
  
  ### Çıktı Stilleri
  
  `/output-style` ile yaratıcı modlar arasında geçiş yapın:
  
  - **Creative Director** — Görsel hikaye anlatımı, mood board'ları ve tasarım düşüncesi ile sanat yönlendirmesi modu
  - **Minimal** — Sadece görüntüler ve dosya yolları, yorum yok. Toplu iş akışları için ideal
  
  ### Otomasyon Kancaları
  
  - **Config Kontrolü** — Oturum başlangıcında sağlayıcı yapılandırmasını doğrular, eksikse kuruluma rehber eder
  - **Otomatik Açma** — Oluşturulan görüntüler otomatik olarak Preview'da açılır (macOS)
  
  ---
  
  <h2 id="providers">Sağlayıcılar</h2>
  
  MeiGen MCP üç görüntü üretimi backend'ini destekler. Birini veya birden fazlasını yapılandırın — sistem otomatik olarak en iyi olanı seçer.
  
  ### ComfyUI — Yerel ve Ücretsiz
  
  Üretimi kendi GPU'nuzda model'ler, samplers ve workflow parametreleri üzerinde tam kontrolle çalıştırın. Herhangi bir ComfyUI API biçimi workflow'ünü içeri aktarın — MeiGen otomatik olarak KSampler, CLIPTextEncode, EmptyLatentImage ve LoadImage node'larını algılar.
  
  ```json
  {
    "comfyuiUrl": "http://localhost:8188",
    "comfyuiDefaultWorkflow": "txt2img"
  }
  ```
  
  > Flux, SDXL veya yerel olarak çalıştırdığınız herhangi bir model için ideal. Görüntüleriniz asla makinenizi terk etmez.
  
  ### MeiGen Cloud
  
  Birden fazla model içeren bulut API'si: GPT Image 2.0, Nanobanana 2, Seedream 5.0 ve daha fazlası. GPU gerekmez.
  
  **API token'ınızı alın:**
  1. [meigen.ai](https://www.meigen.ai) adresinde oturum açın
  2. Avatar'ınıza tıklayın → **Settings** → **API Keys**
  3. Yeni anahtar oluşturun (`meigen_sk_` ile başlar)
  
  ```json
  { "meigenApiToken": "meigen_sk_..." }
  ```
  
  **GPT Image 2.0 çözünürlük ve kalite** — varsayılan model iki isteğe bağlı `generate_image` parametresini kabul eder:
  
  - `resolution`: örneğin `"1K"` / `"2K"` / `"4K"` — posterler, baskılar, duvar kağıtları için yükselt
  - `quality`: örneğin `"low"` / `"medium"` / `"high"` — hızlı taslaklar ve küçük resimler için `"low"` kullanın
  
  Her model kendi desteklenen çözünürlükleri ve kalite katmanlarını ortaya çıkarır — mevcut olanları görmek için `list_models` çalıştırın. Tüm modeller arasında güncel fiyatlandırma için [meigen.ai/model-comparison](https://www.meigen.ai/model-comparison) adresine bakın.
  
  ### Kendi API'nizi Getirin (OpenAI Uyumlu)
  
  OpenAI biçimini takip eden **herhangi** bir görüntü üretimi API'sine bağlanın — Together AI, Fireworks AI, DeepInfra, SiliconFlow veya kendi endpoint'iniz. Sadece anahtarınızı, temel URL'nizi ve model adını sağlayın:
  
  ```json
  {
    "openaiApiKey": "sk-...",
    "openaiBaseUrl": "https://api.together.xyz/v1",
    "openaiModel": "black-forest-labs/FLUX.1-schnell"
  }
  ```
  
  > Üç sağlayıcının tümü **referans görüntülerini** destekler. MeiGen ve OpenAI uyumlu API'ler URL'leri doğrudan kabul eder; ComfyUI yerel dosya yollarını ve URL'leri kabul eder, bunları workflow'ünüzdeki LoadImage node'larına enjekte eder.
  
  ---
  
  ## Konfigürasyon
  
  ### Etkileşimli Kurulum (Önerilir)
  
  ```
  /meigen:setup
  ```
  
  Sihirbaz sizi sağlayıcı seçimi, API anahtarı girişi ve ComfyUI workflow'ü içeri aktarma aşamasında rehber eder. Ayrıca API sağlayıcınızın belgelerinden bir `curl` komutunu yapıştırabilirsiniz — otomatik olarak anahtarı, URL'yi ve modeli çıkarır.
  
  ### Config Dosyası
  
  Konfigürasyon `~/.config/meigen/config.json` adresinde depolanır. ComfyUI workflow'ları `~/.config/meigen/workflows/` adresinde depolanır.
  
  ### Ortam Değişkenleri
  
  Ortam değişkenleri config dosyasından önce gelir.
  
  | Değişken | Açıklama |
  |----------|-------------|
  | `MEIGEN_API_TOKEN` | MeiGen platformu token'ı |
  | `OPENAI_API_KEY` | API anahtarınız (herhangi bir OpenAI uyumlu sağlayıcı) |
  | `OPENAI_BASE_URL` | API temel URL'si — Together AI, Fireworks AI, vb. kullanmak için bunu değiştirin |
  | `OPENAI_MODEL` | Endpoint'iniz tarafından desteklenen model kimliği |
  | `COMFYUI_URL` | ComfyUI sunucusu URL'si (varsayılan: `http://localhost:8188`) |
  | `MEIGEN_OUTPUT_DIR` | Oluşturulan görüntüler için yerel kaydetme dizinini geçersiz kılın (varsayılan: `~/Pictures/meigen`). Sandbox'ı olan hostlar için faydalı (örn. OpenClaw) burada varsayılan yol ulaşılamaz. |
  | `MEIGEN_VIDEO_OUTPUT_DIR` | Oluşturulan videolar için yerel kaydetme dizinini geçersiz kılın (varsayılan: `~/Movies/meigen`). |
  | `XDG_PICTURES_DIR` | Sadece Linux — `MEIGEN_OUTPUT_DIR` ayarlanmadığında, bu env değişkeni ayarlanmışsa (örn. masaüstü ortamınız tarafından) görüntüler `$XDG_PICTURES_DIR/meigen` adresine kaydedilir. `~/Pictures/meigen` adresine geri döner. |
  | `XDG_VIDEOS_DIR` | Sadece Linux — `XDG_PICTURES_DIR` ile aynı mantık ancak videolar için. `~/Movies/meigen` adresine geri döner. |
  
  ---
  
  ## Gizlilik
  
  MeiGen MCP gizliliğinize saygı duyar. Verilerinize ne olur işte:
  
  - **ComfyUI (yerel)** — Tüm işlem makinenizde kalır. Harici olarak veri gönderilmez.
  - **MeiGen Cloud** — Promptlar ve referans görüntüler üretim için `api.meigen.ai` adresine gönderilir. Oluşturulan görüntüler geçici olarak Cloudflare R2'de depolanır. [meigen.ai/privacy](https://www.meigen.ai/privacy) adresine bakın.
  - **OpenAI uyumlu** — Promptlar ve referans görüntüler yapılandırılmış API endpoint'ine gönderilir. Sağlayıcınızın gizlilik ilkesine bakın.
  - **Referans görüntüsü yükleme** — Görüntüler yerel olarak sıkıştırılır (maksimum 2MB) ve `gen.meigen.ai` aracılığıyla Cloudflare R2'ye yüklenir. Yüklenen görüntüler **24 saat** sonra otomatik olarak sona erer. Kimlik doğrulaması gerekmez. ComfyUI kullanıcıları yerel dosya yollarını doğrudan geçirerek yüklemeyi tamamen atlayabilir.
  - **Galeri araması ve prompt geliştirme** — Paketlenmiş verilere karşı yerel olarak çalışır. Harici API çağrısı yok.
  
  Hiçbir telemetri, analitik veya izleme yok.
  
  ### Özel Depolama Backend'i
  
  Referans görüntüsü yükleme için kendi S3/R2 bucket'ınızı kullanmayı tercih ederseniz, `UPLOAD_GATEWAY_URL` ortam değişkenini veya `~/.config/meigen/config.json` dosyasındaki `uploadGatewayUrl` değişkenini kendi presign endpoint'inize işaret etmek için ayarlayın. Endpoint'in şunları uygulaması gerekir:
  
  ```
  POST /upload/presign
  Content-Type: application/json
  
  İstek:  { "filename": "photo.jpg", "contentType": "image/jpeg", "size": 123456 }
  Yanıt: { "success": true, "presignedUrl": "https://...", "publicUrl": "https://..." }
  ```
  
  `presignedUrl` bir `PUT` yüklemesi için kullanılır ve `publicUrl` kullanıcıya döndürülen herkese açık URL'dir.
  
  ---
  
  ## Lisans
  
  [MIT](https://github.com/jau123/MeiGen-AI-Design-MCP/tree/HEAD/LICENSE) — kişisel ve ticari kullanım için ücretsiz.
---

<h1 align="center">MeiGen AI Design MCP</h1>

<p align="center">
  <a href="https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/SETUP.md"></a>
  <br><sub>Interactive interface available in MCP Apps-compatible clients. Interface support varies by client.</sub>
</p>

<p align="center">
  Discover inspiration. Create images and videos with the latest AI models.<br>
  Open-source MCP tools for ChatGPT, Claude, Cursor, OpenClaw and other AI assistants.
</p>

<p align="center">
  <a href="https://chatgpt.com/plugins/plugin_asdk_app_6ab66d24f56481919361b6c33f7c1928"></a>
  <a href="#remote-mcp"></a>
  <a href="#remote-mcp"></a>
  <a href="#openclaw"></a>
  <a href="#other-clients"></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/meigen"></a>
  <a href="https://github.com/jau123/MeiGen-AI-Design-MCP/tree/HEAD/LICENSE"></a>
  <a href="https://discord.gg/uX6rnersUx"></a>
</p>

<p align="center">
  <strong>English</strong> · <a href="https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/README.zh-CN.md">中文</a><br>
  <a href="#quick-start">Quick start</a> · <a href="#skills">Capabilities</a> · <a href="#other-clients">Manual setup</a> · <a href="#documentation">Documentation</a>
</p>

## Quick start

<a id="chatgpt-web"></a>
<a id="codex"></a>

Bring MeiGen into the AI tool you already use:

| Client | Get started |
|---|---|
| **ChatGPT** | [Install from the official ChatGPT store](https://chatgpt.com/plugins/plugin_asdk_app_6ab66d24f56481919361b6c33f7c1928), then sign in to MeiGen. |
| **Claude** | [Connect remote MCP](#remote-mcp) and sign in; no dedicated Claude plugin is needed. |
| **Grok Bot** | [Add a custom connector](https://docs.meigen.ai/en/mcp/remote#grok-bot) using Remote HTTPS and sign in. |
| **Muse** | [Add MeiGen Create in chat](https://docs.meigen.ai/en/mcp/remote#muse) and approve creation access with OAuth. |
| **Cursor / VS Code / Codex** | [Add the remote MCP URL](#remote-mcp) and sign in. [Client setup →](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/SETUP.md) |
| **OpenClaw** | [Install from ClawHub](#openclaw) and connect your MeiGen account. |
| **Other MCP clients** | Use [remote MCP](#remote-mcp), or the [npm bridge](#npm-bridge) if your client requires stdio. |

**Try it with inspiration first:**

> Use MeiGen to find minimalist product photography inspiration. Show me the reference images and prompts.

Then refine a direction, bring in your own references, or create something new. [Explore MeiGen →](https://www.meigen.ai)

Search and model/Skill lookups do not spend generation credits. Generation uses **purchased credits only**, not daily free credits; your assistant should check current prices before creating.

<a id="features"></a>
<a id="skills"></a>

## What you can do

| Capability | Try asking |
|---|---|
| **Find inspiration** | “Find cinematic portraits and show me their prompts.” |
| **Create images & videos** | “Create a product photo, then animate it into a short video.” |
| **Use reference media** | “Use this image, clip or audio to guide a compatible model.” |
| **Reuse characters** | “List my MeiGen characters and use this one in the video.” |
| **Bring your library** | “Find my saved references or the prompt from a previous creation.” |
| **Make product visuals** | “Make a hero shot, a close-up and a lifestyle image for this product.” |
| **Design marketing posters** | “Design a poster for our weekend coffee tasting.” |
| **Edit backgrounds & upscale** | “Remove this background,” “Try a studio setting,” or “Enhance this photo.” |

Provide a source image when needed. Your assistant checks live models, inputs and options before generating. [Explore the five visual Skills →](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/SKILLS_API.md)

### Optional creative Agent Skills

Keep your existing MeiGen connection. If your client discovers these guides through MCP `skills/list`, use them there. Otherwise copy any complete folder from [skills/](https://github.com/jau123/MeiGen-AI-Design-MCP/tree/HEAD/skills/) into your agent’s skills directory, including `references/`. This also works alongside a connected OpenClaw guide. Install each guide once. The npm bridge and your credentials stay unchanged.

| Guide | Try asking |
|---|---|
| [Create with MeiGen](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/skills/create-with-meigen/SKILL.md) | “Show me three ideas and estimate the cost of making one image. Wait for my pick.” |
| [Remix](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/skills/meigen-remix/SKILL.md) | “Keep my bag and buckle, borrow the light from the second idea. Just give me the prompt.” |
| [Series](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/skills/meigen-series/SKILL.md) | “Make six related travel stills. Show me the first one before continuing.” |
| [Director](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/skills/meigen-director/SKILL.md) | “Plan a six-second reveal from this first frame. No video yet.” |
| [Marketing](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/skills/meigen-marketing/SKILL.md) | “Price one white lead image and three listing images for this lamp.” |
| [Motion](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/skills/meigen-motion/SKILL.md) | “Time the title at three seconds and hold the end card for two seconds.” |

These guides help the agent plan, select tools and review results. `list_skills` still lists the five priced image workflows. A supported image model can generate a short GIF. Frame-accurate editing and video export need a capable host. In chat you can still plan the timing.

### Pick up where you left off

Explore ideas on MeiGen, save them to boards, and continue in your AI conversation. With OAuth, you can browse favorites and past creations, read original prompts, save selected results, and manage references or characters with the relevant permissions.

Compatible MCP Apps hosts can show an interactive home, inspiration gallery, favorites, and generation cards with model-specific time estimates. Other hosts use text and media results; presentation depends on the client.

<a id="other-clients"></a>

## Connect MeiGen

<a id="remote-mcp"></a>

### Remote MCP — recommended

Add this **Streamable HTTP** URL in your client's MCP settings, then connect and sign in to MeiGen:

```text
https://www.meigen.ai/api/mcp
```

No Node.js installation or new API key is needed. Keep one MeiGen connection per client. Verify with “List MeiGen's available models and Skills”; account features request their own OAuth permissions. [Setup and troubleshooting →](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/SETUP.md)

<a id="npm-bridge"></a>

<details>
<summary><strong>npm bridge — for clients that require stdio</strong></summary>

[meigen@4.0.1](https://www.npmjs.com/package/meigen/v/4.0.1) connects to the same hosted service and includes the [`init` security fix](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/RELEASE_NOTES_4.0.1.md). Requires **Node.js 22.19+**. Node.js 24 is recommended.

```json
{
  "mcpServers": {
    "meigen": {
      "command": "npx",
      "args": ["-y", "meigen@4.0.1"]
    }
  }
}
```

New connections use browser OAuth. Existing MeiGen API keys remain supported for their compatible tools; private-library and character tools require OAuth. The bridge cannot read local file paths—use supported uploads or accessible image URLs.

Routine model and tool updates now arrive from the remote service. Refresh your tool list or reconnect; security or transport updates may still require a bridge update.

</details>

<a id="claude-code"></a>

The dedicated Claude plugin is retired. Existing users can [migrate to remote MCP](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/plugin/README.md), preserving their configuration and avoiding duplicate connections.

<a id="openclaw"></a>

<details>
<summary><strong>OpenClaw — install from ClawHub</strong></summary>

Install [MeiGen from ClawHub](https://clawhub.ai/plugins/meigen-ai-design), then use OpenClaw's MCP connection settings to sign in:

```bash
openclaw plugins install clawhub:meigen-ai-design
```

The plugin contains the remote connection and one short usage guide. Its ClawHub version is independent of npm; the standalone `creative-toolkit` Skill is not needed alongside it. [Connection guide →](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/SETUP.md)

</details>

<a id="install-with-ai"></a>

<details>
<summary><strong>Let your coding assistant set it up</strong></summary>

```text
Set up MeiGen using https://github.com/jau123/MeiGen-AI-Design-MCP#quick-start.
Detect my client, preserve other servers, and reuse any existing MeiGen connection.
Prefer remote HTTP with OAuth; let me sign in through the host, not through chat.
Verify with list_models and list_skills, without uploading or generating.
```

</details>

<a id="upgrading"></a>

### Upgrading from 3.x?

**4.0 is a remote bridge.** BYOK, local file processing/downloads, local preferences, prompt enhancement and `meigen gen` remain in [3.4.0](https://github.com/jau123/MeiGen-AI-Design-MCP/tree/v3.4.0). Keep that version if you need these features. Existing version pins do not auto-upgrade. [Migration and rollback →](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/MIGRATION.md)

## Documentation

- [Client setup & troubleshooting](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/SETUP.md) · [4.0.1 release notes](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/RELEASE_NOTES_4.0.1.md)
- [Visual Skills guide & examples](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/SKILLS_API.md) · [Compose image/video workflows](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/COMPOSABLE_WORKFLOWS.md)
- [Retired Claude plugin migration](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/plugin/README.md) · [Maintainer release guide](https://github.com/jau123/MeiGen-AI-Design-MCP/blob/HEAD/RELEASING.md)

If a generation is interrupted, ask to check the original task before starting another paid request. Keep the original request ID and download results you want to retain.

## Community & license

[Discord](https://discord.gg/uX6rnersUx) · [Issues](https://github.com/jau123/MeiGen-AI-Design-MCP/issues) · [MeiGen](https://www.meigen.ai) · [Privacy policy](https://www.meigen.ai/privacy-policy)

MCP community: [Awesome MCP Servers](https://github.com/punkpeye/awesome-mcp-servers).

[MIT](https://github.com/jau123/MeiGen-AI-Design-MCP/tree/HEAD/LICENSE) licensed client bridge and creative guides. Hosted service implementation is separate; cloud generation uses paid credits.
