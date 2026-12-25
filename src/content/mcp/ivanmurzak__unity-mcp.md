---
name: "Unity-MCP"
description: "MCP Server for Unity Editor and for a game made with Unity"
description_tr: "Unity Editor ve Unity ile yapılan oyunlar için MCP Server"
category: "Gaming"
repo: "IvanMurzak/Unity-MCP"
stars: 4894
url: "https://github.com/IvanMurzak/Unity-MCP"
body_length: 22254
license: "Apache-2.0"
language: "C#"
homepage: "https://ai-game.dev"
body_tr: |-
  <div align="center" width="100%">
    <h1>✨ AI Oyun Geliştirici — <i>Unity SKILLS, MCP</i></h1>
  
  [![MCP](https://badge.mcpx.dev 'MCP Server')](https://modelcontextprotocol.io/introduction)
  [![OpenUPM](https://img.shields.io/npm/v/com.ivanmurzak.unity.mcp?label=OpenUPM&registry_uri=https://package.openupm.com&labelColor=333A41 'OpenUPM package')](https://openupm.com/packages/com.ivanmurzak.unity.mcp/)
  [![Docker Image](https://img.shields.io/docker/image-size/ivanmurzakdev/unity-mcp-server/latest?label=Docker%20Image&logo=docker&labelColor=333A41 'Docker Image')](https://hub.docker.com/r/ivanmurzakdev/unity-mcp-server)
  [![Unity Editor](https://img.shields.io/badge/Editor-X?style=flat&logo=unity&labelColor=333A41&color=2A2A2A 'Unity Editor supported')](https://unity.com/releases/editor/archive)
  [![Unity Runtime](https://img.shields.io/badge/Runtime-X?style=flat&logo=unity&labelColor=333A41&color=2A2A2A 'Unity Runtime supported')](https://unity.com/releases/editor/archive)
  [![r](https://github.com/IvanMurzak/Unity-MCP/workflows/release/badge.svg 'Tests Passed')](https://github.com/IvanMurzak/Unity-MCP/actions/workflows/release.yml)</br>
  [![Discord](https://img.shields.io/badge/Discord-Join-7289da?logo=discord&logoColor=white&labelColor=333A41 'Join')](https://discord.gg/cfbdMZX99G)
  [![OpenUPM](https://img.shields.io/badge/dynamic/json?labelColor=333A41&label=Downloads&query=%24.downloads&suffix=%2Fmonth&url=https%3A%2F%2Fpackage.openupm.com%2Fdownloads%2Fpoint%2Flast-month%2Fcom.ivanmurzak.unity.mcp)](https://openupm.com/packages/com.ivanmurzak.unity.mcp/)
  [![Stars](https://img.shields.io/github/stars/IvanMurzak/Unity-MCP 'Stars')](https://github.com/IvanMurzak/Unity-MCP/stargazers)
  [![License](https://img.shields.io/github/license/IvanMurzak/Unity-MCP?label=License&labelColor=333A41)](https://github.com/IvanMurzak/Unity-MCP/blob/main/LICENSE)
  [![Stand With Ukraine](https://raw.githubusercontent.com/vshymanskyy/StandWithUkraine/main/badges/StandWithUkraine.svg)](https://stand-with-ukraine.pp.ua)
  
    
  
    <p>
      <a href="https://claude.ai/download"></a>&nbsp;&nbsp;
      <a href="https://openai.com/index/introducing-codex/"></a>&nbsp;&nbsp;
      <a href="https://www.cursor.com/"></a>&nbsp;&nbsp;
      <a href="https://code.visualstudio.com/docs/copilot/overview"></a>&nbsp;&nbsp;
      <a href="https://gemini.google.com/"></a>&nbsp;&nbsp;
      <a href="https://antigravity.google/"></a>&nbsp;&nbsp;
      <a href="https://code.visualstudio.com/"></a>&nbsp;&nbsp;
      <a href="https://www.jetbrains.com/rider/"></a>&nbsp;&nbsp;
      <a href="https://visualstudio.microsoft.com/"></a>&nbsp;&nbsp;
      <a href="https://github.com/anthropics/claude-code"></a>&nbsp;&nbsp;
      <a href="https://github.com/cline/cline"></a>&nbsp;&nbsp;
      <a href="https://github.com/Kilo-Org/kilocode"></a>
    </p>
  
    <b>[中文](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/README.zh-CN.md) | [日本語](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/README.ja.md) | [Español](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/README.es.md)</b>
  
  </div>
  
  `Unity MCP`, **Editor & Runtime** için yapay zeka destekli oyun geliştirme asistanıdır. **Claude**, **Cursor** ve **Windsurf**'u MCP aracılığıyla Unity'ye bağlayın. İş akışlarını otomatikleştirin, kod oluşturun ve **oyunlarınızda AI'ı etkinleştirin**.
  
  Diğer araçlardan farklı olarak, bu eklenti **derlenmiş oyununuzun içinde çalışır** ve gerçek zamanlı AI hata ayıklaması ile oyuncu-AI etkileşimine olanak tanır.
  
  > **[💬 Discord Sunucumuza Katılın](https://discord.gg/cfbdMZX99G)** - Soru sorun, çalışmalarınızı gösterin ve diğer geliştiricilerle bağlantı kurun!
  
  ## ![AI Oyun Geliştirici — Unity MCP](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/img/promo/hazzard-features.svg?raw=true)
  
  - ✔️ **AI aracıları** - **Anthropic**, **OpenAI**, **Microsoft** veya başka herhangi bir sağlayıcının en iyi aracılarını satıcı bağımlılığı olmaksızın kullanın
  - ✔️ **Tools** - Unity Editor'de çalışmak için çok çeşitli varsayılan [MCP Tools](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/default-mcp-tools.md)
  - ✔️ **Skills** - İşletim sistemine, Unity sürümüne, projedeki eklentilere dayalı olarak AI için skills oluşturun
  - ✔️ **Kod ve Testler** - Oyun mekaniklerini geliştirin ve AI aracıları ile test edin
  - ✔️ **Runtime (oyun içi)** - Dinamik NPC davranışı veya hata ayıklama için LLM'leri doğrudan derlenmiş oyununuzda kullanın
  - ✔️ **Hata ayıklama desteği** - AI'ın proje sorunlarını ayıklaması ve düzeltmesine izin verin
  - ✔️ **Doğal konuşma** - İnsan gibi AI ile sohbet edin
  - ✔️ **Esnek dağıtım** - Konfigürasyon aracılığıyla yerel (stdio) ve uzaktan (http) olarak çalışır
  - ✔️ **Genişletilebilir** - [Proje kodunuzda özel Tools oluşturun](#custom-tool-ekleme)
  
  [![INSTALLER İNDİR](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/img/button/button_download.svg?raw=true)](https://github.com/IvanMurzak/Unity-MCP/releases/latest/download/AI-Game-Dev-Installer.unitypackage)
  
  https://github.com/user-attachments/assets/228baf4d-4f00-4dce-939d-fb985ebdd8dd
  
  ### YA DA CLI'yi kullanın
  
  ```bash
  # 1. unity-mcp-cli'yi kur
  npm install -g unity-mcp-cli
  
  # 2. Unity projesine "AI Game Developer" kur
  unity-mcp-cli install-plugin ./MyUnityProject
  
  # 3. Bulut sunucusuna giriş yap
  unity-mcp-cli login ./MyUnityProject
  
  # 4. Unity projesini aç (otomatik olarak bağlanır ve skills oluşturur)
  unity-mcp-cli open ./MyUnityProject
  ```
  
  ![AI Oyun Geliştirici Windows](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/img/editor/ai-game-developer-windows.png?raw=true)
  
  ![AI Oyun Geliştirici — Unity SKILLS ve MCP](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/img/promo/hazzard-divider.svg?raw=true)
  
  # Hızlı Başlangıç
  
  Üç adımda başlayın:
  
  1. **[Eklentiyi kur](#adım-1-unity-mcp-eklentisini-kur)** — `.unitypackage` installer'ını indirin veya `openupm add com.ivanmurzak.unity.mcp` çalıştırın
     > **Alternatif:** `npx unity-mcp-cli install-plugin ./MyUnityProject` — [CLI belgelerine](https://github.com/IvanMurzak/Unity-MCP/blob/main/cli/README.md) bakın
  2. **[AI aracı seç](#adım-2-ai-aracısını-kur)** — Claude Code, Claude Desktop, GitHub Copilot, Cursor veya başkası
  3. **[AI aracısını konfigüre et](#adım-3-ai-aracısını-konfigüre-et)** — Unity'de `Window/AI Game Developer` açın ve **Auto-generate skills** tıklayın (önerilir) veya **Configure MCP** tıklayın
    ![Setup AI Skills](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/img/editor/setup-skills.jpg?raw=true)
     > **Alternatif:** `npx unity-mcp-cli setup-skills claude-code ./MyUnityProject` — [CLI belgelerine](https://github.com/IvanMurzak/Unity-MCP/blob/main/cli/README.md) bakın
  
  
  İşte bu kadar. AI'dan *"Yarıçapı 2 olan bir çemberin içinde 3 küp oluştur"* isteyin ve bunu olur görmüş olun. ✨
  
  ---
  
  # Skills ve Tools Referansı
  
  Eklenti, üç kategoriye yayılmış 100+ yerleşik tool ile gelir. Her tool, AI skill getirir. Tüm tools kurulumdan hemen sonra kullanılabilir — ek konfigürasyon gerekmez. Ayrıntılı açıklamalarla tam referans için [docs/default-mcp-tools.md](https://github.com/IvanMurzak/Unity-MCP/blob/HEAD/docs/default-mcp-tools.md) başvurun.
  
  <details>
    <summary>Proje & Varlıklar</summary>
  
  - `assets-copy` - Yoldaki varlığı kopyalar ve newPath'e saklar
  - `assets-create-folder` - Belirtilen ana klasörde yeni klasör oluşturur
  - `assets-delete` - Yollarındaki varlıkları projeden siler
  - `assets-find` - Arama filtresi stringini kullanarak asset database'de ara
  - `assets-find-built-in` - Unity Editor'ün yerleşik varlıklarında ara
  - `assets-get-data` - Varlık dosyasından tüm serialize edilebilir alanlar ve özellikleri içeren varlık verilerini al
  - `assets-material-create` - Varsayılan parametrelerle yeni material varlığı oluştur
  - `assets-modify` - Projede varlık dosyasını değiştir
  - `assets-move` - Projede yollarındaki varlıkları taşı (yeniden adlandırmak için de kullanılır)
  - `assets-prefab-close` - Şu anda açılan prefab'ı kapat
  - `assets-prefab-create` - Etkin sahnedeki GameObject'ten prefab oluştur
  - `assets-prefab-instantiate` - Etkin sahnede prefab'ı örnekle
  - `assets-prefab-open` - Belirli GameObject için prefab edit modunu aç
  - `assets-prefab-save` - Prefab edit modunda prefab'ı kaydet
  - `assets-refresh` - AssetDatabase'i yenile
  - `assets-shader-list-all` - Proje varlıklarında ve paketlerde tüm kullanılabilir shader'ları listele
  - `package-add` - Unity Package Manager kayıt defterinden, Git URL'sinden veya yerel yoldan paket kur
  - `package-list` - Unity projesinde yüklü tüm paketleri listele (UPM paketleri)
  - `package-remove` - Paketi Unity projesinden kaldır (kaldır)
  - `package-search` - Hem Unity Package Manager kayıt defteri hem de yüklü paketlerde paket ara
  
  </details>
  
  <details>
    <summary>Sahne & Hiyerarşi</summary>
  
  - `gameobject-component-add` - GameObject'e Component ekle
  - `gameobject-component-destroy` - Hedef GameObject'ten bir veya daha fazla component'i yok et
  - `gameobject-component-get` - GameObject'teki belirli bir Component hakkında ayrıntılı bilgi al
  - `gameobject-component-list-all` - UnityEngine.Component'ten genişletilen C# sınıf adlarını listele
  - `gameobject-component-modify` - GameObject'teki belirli bir Component'i değiştir
  - `gameobject-create` - Açılan Prefab'da veya Sahne'de yeni GameObject oluştur
  - `gameobject-destroy` - GameObject'i ve tüm iç içe GameObjects'i özyinelemeli olarak yok et
  - `gameobject-duplicate` - Açılan Prefab'da veya Sahne'de GameObjects'i çoğalt
  - `gameobject-find` - Sağlanan bilgilere göre belirli GameObject'i bul
  - `gameobject-modify` - GameObjects'i ve/veya ekli component'in alanlarını ve özelliklerini değiştir
  - `gameobject-set-parent` - Üst GameObject'i GameObjects listesine ayarla
  - `object-get-data` - Belirtilen Unity Object'in verilerini al
  - `object-modify` - Belirtilen Unity Object'i değiştir
  - `scene-create` - Proje varlıklarında yeni sahne oluştur
  - `scene-get-data` - Belirtilen sahnedeki kök GameObjects listesini al
  - `scene-list-opened` - Unity Editor'de şu anda açılan sahnelerin listesini döndür
  - `scene-open` - Proje asset dosyasından sahne aç
  - `scene-save` - Açılan sahneyi asset dosyasına kaydet
  - `scene-set-active` - Belirtilen açılan sahneyi etkin sahne olarak ayarla
  - `scene-unload` - Unity Editor'de açılan sahnelerden sahneyi kaldır
  - `screenshot-camera` - Bir kameradan ekran görüntüsü yakalar ve bunu resim olarak döndürür
  - `screenshot-game-view` - Unity Editor Game View'dan ekran görüntüsü yakalar
  - `screenshot-scene-view` - Unity Editor Scene View'dan ekran görüntüsü yakalar
  
  </details>
  
  <details>
    <summary>Scripting & Editor</summary>
  
  - `console-get-logs` - Filtreleme seçenekleriyle Unity Editor günlüklerini al
  - `editor-application-get-state` - Unity Editor uygulaması durumu hakkında bilgi döndür (playmode, duraklatıldı, derleme)
  - `editor-application-set-state` - Unity Editor uygulaması durumunu kontrol et (playmode'u başlat/durdur/duraklat)
  - `editor-selection-get` - Unity Editor'deki mevcut Seçim hakkında bilgi al
  - `editor-selection-set` - Unity Editor'deki mevcut Seçimi ayarla
  - `reflection-method-call` - Giriş parametreleriyle herhangi bir C# metodunu çağır ve sonuçları döndür
  - `reflection-method-find` - C# Reflection'ı kullanarak projede metodu bul (private metodlar bile)
  - `script-delete` - Script dosyasını/dosyalarını sil
  - `script-execute` - Roslyn kullanarak C# kodu dinamik olarak derle ve çalıştır
  - `script-read` - Script dosyasının içeriğini oku
  - `script-update-or-create` - Sağlanan C# koduyla script dosyasını güncelle veya oluştur
  - `tests-run` - Filtre ve ayrıntılı sonuçlarla Unity testlerini yürüt (EditMode/PlayMode)
  
  </details>
  
  ## Ek Skills ve Tools Kur
  
  Daha fazla tool gerektiğinde uzantı yükleyin veya [kendi tool'larınızı oluşturun](#custom-tool-ekleme).
  
  | Uzantı | Açıklama |
  | --- | --- |
  | **[AI Animation](https://github.com/IvanMurzak/Unity-AI-Animation/)** | Unity Animations için ek tool seti |
  | **[AI ParticleSystem](https://github.com/IvanMurzak/Unity-AI-ParticleSystem/)** | Unity Particle System için ek tool seti |
  | **[AI ProBuilder](https://github.com/IvanMurzak/Unity-AI-ProBuilder/)** | Unity ProBuilder için ek tool seti |
  
  ![AI Oyun Geliştirici — Unity SKILLS ve MCP](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/img/promo/hazzard-divider.svg?raw=true)
  
  # İçindekiler
  
  - [Hızlı Başlangıç](#hızlı-başlangıç)
  - [Skills ve Tools Referansı](#skills-ve-tools-referansı)
    - [Ek Skills ve Tools Kur](#ek-skills-ve-tools-kur)
  - [İçindekiler](#içindekiler)
    - [Daha Fazla Belge](#daha-fazla-belge)
  - [Kurulum](#kurulum)
    - [Adım 1: `Unity MCP Plugin` Kur](#adım-1-unity-mcp-plugin-kur)
      - [Seçenek 1 - Installer](#seçenek-1---installer)
      - [Seçenek 2 - CLI (önerilir)](#seçenek-2---cli-önerilir)
    - [Adım 2: `AI aracısı` Kur](#adım-2-ai-aracısı-kur)
    - [Adım 3: `AI aracısı` Konfigüre Et](#adım-3-ai-aracısı-konfigüre-et)
      - [Otomatik konfigürasyon](#otomatik-konfigürasyon)
      - [Manuel konfigürasyon](#manuel-konfigürasyon)
        - [Komut satırı konfigürasyonu](#komut-satırı-konfigürasyonu)
  - [AI İş Akışı Örnekleri](#ai-iş-akışı-örnekleri)
    - [LLM için Gelişmiş Özellikler](#llm-için-gelişmiş-özellikler)
      - [Temel Yetenekler](#temel-yetenekler)
      - [Reflection-Destekli Özellikler](#reflection-destekli-özellikler)
  - [Tools'u Özelleştir](#toolsu-özelleştir)
    - [Özel `Tool` Ekle](#custom-tool-ekleme)
    - [Özel `MCP Prompt` Ekle](#custom-mcp-prompt-ekleme)
  - [Runtime kullanımı (oyun içi)](#runtime-kullanımı-oyun-içi)
    - [Örnek: AI destekli Satranç oyunu botu](#örnek-ai-destekli-satranç-oyunu-botu)
    - [Runtime kullanımı neden gereklidir?](#runtime-kullanımı-neden-gereklidir)
  - [Unity `MCP Server` Kurulumu](#unity-mcp-server-kurulumu)
    - [Değişkenler](#değişkenler)
    - [Plugin Değişkenleri](#plugin-değişkenleri)
    - [Docker 📦](#docker-)
      - [`streamableHttp` Taşıması](#streamablehttp-taşıması)
      - [`stdio` Taşıması](#stdio-taşıması)
      - [Özel `port`](#özel-port)
    - [Binary executable](#binary-executable)
  - [Unity MCP Mimarisi Nasıl Çalışır?](#unity-mcp-mimarisi-nasıl-çalışır)
    - [`MCP` Nedir?](#mcp-nedir)
    - [`AI aracısı` Nedir?](#ai-aracısı-nedir)
    - [`MCP Server` Nedir?](#mcp-server-nedir)
    - [`MCP Tool` Nedir?](#mcp-tool-nedir)
      - [`Tool` Ne Zaman Kullanılır](#tool-ne-zaman-kullanılır)
    - [`MCP Resource` Nedir?](#mcp-resource-nedir)
      - [`MCP Resource` Ne Zaman Kullanılır](#mcp-resource-ne-zaman-kullanılır)
    - [`MCP Prompt` Nedir?](#mcp-prompt-nedir)
      - [`MCP Prompt` Ne Zaman Kullanılır](#mcp-prompt-ne-zaman-kullanılır)
  - [Katkı 💙💛](#katkı-)
  
  ## Daha Fazla Belge
  
  | Belge | Açıklama |
  | -------- | ----------- |
  | [Varsayılan MCP Tools](https://github.com/IvanMurzak/Unity-MCP/blob/HEAD/docs/default-mcp-tools.md) | Açıklamalarla tüm yerleşik tool'ların tam referansı |
  | [MCP Server Kurulumu](https://github.com/IvanMurzak/Unity-MCP/blob/HEAD/docs/mcp-server.md) | Sunucu konfigürasyonu, ortam değişkenleri, uzaktan barındırma |
  | [Docker Dağıtımı](https://github.com/IvanMurzak/Unity-MCP/blob/HEAD/docs/DOCKER_DEPLOYMENT.md) | Adım adım Docker dağıtım kılavuzu |
  | [Geliştirme Kılavuzu](https://github.com/IvanMurzak/Unity-MCP/blob/HEAD/docs/dev/Development.md) | Mimari, kod stili, CI/CD — katkıda bulunanlar için |
  | [Wiki](https://github.com/IvanMurzak/Unity-MCP/wiki) | Başlangıç, öğretici, API referansı, SSS |
  | [CLI Tool](https://github.com/IvanMurzak/Unity-MCP/blob/main/cli/README.md) | Eklenti yükle, konfigüre et ve komut satırı aracılığıyla bağlan |
  
  ![AI Oyun Geliştirici — Unity SKILLS ve MCP](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/img/promo/hazzard-divider.svg?raw=true)
  
  # Kurulum
  
  ## Adım 1: `Unity MCP Plugin` Kur
  
  <details>
    <summary><b>⚠️ Gereksinimler (tıkla)</b></summary>
  
  > [!IMPORTANT]
  > **Proje yolu boşluk içeremez**
  >
  > - ✅ `C:/MyProjects/MyProject`
  > - ❌ `C:/My Projects/MyProject`
  > - ❌ `C:/My Projects/My Project`
  > - ❌ `C:/MyProjects/My Project`
  
  </details>
  
  ### Seçenek 1 - Installer
  
  - **[⬇️ Installer'ı İndir](https://github.com/IvanMurzak/Unity-MCP/releases/latest/download/AI-Game-Dev-Installer.unitypackage)**
  - **📂 Installer'ı Unity projesine aktar**
    > - Dosyaya çift tıklayabilirsiniz - Unity otomatik olarak açılacaktır
    > - VEYA: Önce Unity Editor'ü açın, `Assets/Import Package/Custom Package` tıklayın ve dosyayı seçin
  
  ### Seçenek 2 - CLI (önerilir)
  
  Eklentiyi [`unity-mcp-cli`](https://github.com/IvanMurzak/Unity-MCP/blob/main/cli/README.md) aracılığıyla kur — Unity Editor'e ihtiyaç yok:
  
  ```bash
  # 1.1 unity-mcp-cli'yi kur                                #  ┌────────────────────┐
  npm install -g unity-mcp-cli                               #  │ Kullanılabilir AI  │
                                                             #  │ aracısı            │
  # 1.2 (İsteğe bağlı) Unity'yi Kur                         #  ├────────────────────┤
  unity-mcp-cli install-unity                                #  │ antigravity        │
                                                             #  │ claude-code        │
  # 1.3 (İsteğe bağlı) Unity projesi oluştur                #  │ claude-desktop     │
  unity-mcp-cli create-project ./MyUnityProject              #  │ cline              │
                                                             #  │ codex              │
  # 2. Unity projesine "AI Game Developer" kur              #  │ cursor             │
  unity-mcp-cli install-plugin ./MyUnityProject              #  │ gemini             │
                                                             #  │ github-copilot-cli │
  # 3. Bulut sunucusuna giriş yap                            #  │ kilo-code          │
  unity-mcp-cli login ./MyUnityProject                       #  │ open-code          │
                                                             #  │ rider-junie        │
  # 4. Unity projesini aç (otomatik bağlanır ve skill oluşturur) │ unity-ai           │
  unity-mcp-cli open ./MyUnityProject                        #  │ vs-copilot         │
                                                             #  │ vscode-copilot     │
  # 5. Unity Editor'ün hazır olmasını bekle                  #  └────────────────────┘
  unity-mcp-cli wait-for-ready ./MyUnityProject
  ```
  
  > Tüm kullanılabilir komutlar için [tam CLI belgelerine](https://github.com/IvanMurzak/Unity-MCP/blob/main/cli/README.md) bakın.
  
  ## Adım 2: `AI aracısı` Kur
  
  Tercih ettiğiniz tek bir `AI aracısı` seç - hepsini yüklemenize gerek yok. Bu, LLM'le iletişim kurmak için ana sohbet pencereniz olacak.
  
  - [Claude Code](https://github.com/anthropics/claude-code) **(önerilir)**
  - [Claude Desktop](https://claude.ai/download)
  - [VS Code'da GitHub Copilot](https://code.visualstudio.com/docs/copilot/overview)
  - [Antigravity](https://antigravity.google/)
  - [Cursor](https://www.cursor.com/)
  - [Windsurf](https://windsurf.com)
  - Desteklenen herhangi bir diğer
  
  > AI Game Developer oldukça evrenseldir, bu nedenle tercih ettiğiniz herhangi bir AI aracısını kullanabilirsiniz - diğer kadar sorunsuz çalışacaktır. Tek önemli gereklilik, AI aracısının Skills veya dinamik MCP Tool güncellemelerini desteklemesi gerekmesidir.
  
  ## Adım 3: `AI aracısı` Konfigüre Et
  
  ### Otomatik konfigürasyon
  
  - Unity projesini aç
  - `Window/AI Game Developer` açın
  - Seçenek 1: **Auto-generate** Skills'i tıklayın **(önerilir)**
  - Seçenek 2: Model Context Protocol (MCP) **Configure** tıklayın
  
  ![Unity_AI](https://github.com/IvanMurzak/Unity-MCP/raw/main/docs/img/ai-connector-window.gif)
  
  > MCP client'iniz listede yoksa, pencerenin gösterdiği ham JSON'u MCP client'inize enjekte etmek için kullanın. Bunu nasıl yapacağınızı öğrenmek için belirli MCP client'iniz için talimatları okuyun.
  
  ### Manuel konfigürasyon
  
  Herhangi bir nedenle otomatik konfigürasyon sizin için işe yaramazsa, `AI Game Developer (Unity-MCP)` penceresinden JSON'u kullanarak herhangi bir `MCP Client` manuel olarak konfigüre edin.
  
  #### Komut satırı konfigürasyonu
  
  <details>
    <summary><b>`command` Oluştur</b></summary>
  
  **1. Ortamınız için `<command>` seç**
  
  | Platform            | `<command>`                                                                                                 |
  | ------------------- | ----------------------------------------------------------------------------------------------------------- |
  | Windows x64         | `"<unityProjectPath>/Library/mcp-server/win-x64/unity-mcp-server.exe" port=<port> client-transport=stdio`   |
  | Windows x86         | `"<unityProjectPath>/Library/mcp-server/win-x86/unity-mcp-server.exe" port=<port
---

<div align="center" width="100%">

<p align="center"></p>

[![OpenUPM version](https://img.shields.io/npm/v/com.ivanmurzak.unity.mcp?label=OpenUPM&registry_uri=https://package.openupm.com&style=for-the-badge&labelColor=0F172A&logoColor=white&color=2F6F9F)](https://openupm.com/packages/com.ivanmurzak.unity.mcp/) [![OpenUPM downloads per month](https://img.shields.io/badge/dynamic/json?label=Downloads&query=%24.downloads&suffix=%2Fmonth&url=https%3A%2F%2Fpackage.openupm.com%2Fdownloads%2Fpoint%2Flast-month%2Fcom.ivanmurzak.unity.mcp&style=for-the-badge&labelColor=0F172A&logoColor=white&color=2F6F9F)](https://openupm.com/packages/com.ivanmurzak.unity.mcp/) [![unity-mcp-cli on npm](https://img.shields.io/npm/v/unity-mcp-cli?label=CLI&logo=npm&style=for-the-badge&labelColor=0F172A&logoColor=white&color=BE185D)](https://www.npmjs.com/package/unity-mcp-cli) [![Unity 2022.3 or newer](https://img.shields.io/badge/Unity-2022.3%2B-0E7490?logo=unity&style=for-the-badge&labelColor=0F172A&logoColor=white)](https://unity.com/releases/editor/archive)\
[![Release workflow status](https://img.shields.io/github/actions/workflow/status/IvanMurzak/Unity-MCP/release.yml?label=release&logo=github&color=15803D&style=for-the-badge&labelColor=0F172A&logoColor=white)](https://github.com/IvanMurzak/Unity-MCP/actions/workflows/release.yml) [![Discord](https://img.shields.io/badge/Discord-Join-5865F2?logo=discord&style=for-the-badge&labelColor=0F172A&logoColor=white)](https://discord.gg/cfbdMZX99G) [![License](https://img.shields.io/github/license/IvanMurzak/Unity-MCP?label=License&style=for-the-badge&labelColor=0F172A&logoColor=white&color=047857)](https://github.com/IvanMurzak/Unity-MCP/blob/main/LICENSE) [![Stand with Ukraine](https://raw.githubusercontent.com/IvanMurzak/IvanMurzak/main/images/ukraine/flag-badge.svg)](https://stand-with-ukraine.pp.ua)

  <p>
    <a href="https://claude.ai/download"></a>&nbsp;&nbsp;
    <a href="https://openai.com/index/introducing-codex/"></a>&nbsp;&nbsp;
    <a href="https://www.cursor.com/"></a>&nbsp;&nbsp;
    <a href="https://code.visualstudio.com/docs/copilot/overview"></a>&nbsp;&nbsp;
    <a href="https://gemini.google.com/"></a>&nbsp;&nbsp;
    <a href="https://antigravity.google/"></a>&nbsp;&nbsp;
    <a href="https://code.visualstudio.com/"></a>&nbsp;&nbsp;
    <a href="https://www.jetbrains.com/rider/"></a>&nbsp;&nbsp;
    <a href="https://visualstudio.microsoft.com/"></a>&nbsp;&nbsp;
    <a href="https://opencode.ai/"></a>&nbsp;&nbsp;
    <a href="https://github.com/cline/cline"></a>&nbsp;&nbsp;
    <a href="https://github.com/Kilo-Org/kilocode"></a>
  </p>

  <b>[中文](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/README.zh-CN.md) | [日本語](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/README.ja.md) | [Español](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/README.es.md) | [فارسی](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/README.fa.md) | [हिन्दी](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/README.hi.md) | [العربية](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/README.ar.md)</b>

</div>

**AI Game Developer** (Unity-MCP) connects your AI agent to Unity. Claude Code, Codex, Cursor, GitHub Copilot, Gemini or any other [MCP](https://modelcontextprotocol.io/) client can read and change scenes, prefabs, assets and C# code, run tests and take screenshots in the **Unity Editor**, and call tools you write **inside your compiled game**. It ships as a free Unity package (`com.ivanmurzak.unity.mcp`), a command-line tool (`unity-mcp-cli`) and optional extensions.

**Status:** [latest release](https://github.com/IvanMurzak/Unity-MCP/releases/latest) and [changelog](https://github.com/IvanMurzak/Unity-MCP/blob/main/Unity-MCP-Plugin/Packages/com.ivanmurzak.unity.mcp/CHANGELOG.md). The plugin and `unity-mcp-cli` share one version. Tested and supported on **Windows, macOS and Linux**. Requires Unity **2022.3** or newer; CI runs EditMode, PlayMode and standalone-build tests on Unity 2022.3, 6000.0, 6000.3, 6000.6 and 6000.7.

## How it works

<p align="center"></p>

The plugin registers its tools with an MCP server; your agent calls them through that server. Instead of MCP tools, the agent can also use generated **Skills**. You choose where the server runs:

| | **Local** (Custom mode, no account) | **Cloud** (default setting) |
| --- | --- | --- |
| Server | [GameDev-MCP-Server](https://github.com/IvanMurzak/GameDev-MCP-Server) started by the plugin on `127.0.0.1`, or one you host | `https://ai-game.dev/mcp` |
| Account | Not needed | Sign in to ai-game.dev |
| Your project data | In your project folder | The MCP relay forwards tool calls. Error logs may contain fragments of project content ([Privacy Policy](https://ai-game.dev/legal/privacy)) |
| Cost | Free | Free |

**Why Cloud is the default:** it needs no open ports and avoids port conflicts with other programs, and it is free. Local is an equal option for offline or air-gapped work. Details: [Security and privacy](#security-and-privacy).

## Features

✅ **Covers the Editor** — the agent can do virtually anything you can do in the Unity Editor\
✅ **Compact and efficient** — tools built for agents: fewer calls and fewer tokens, so the agent works faster and cheaper ([measured in the Unity Editor](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/benchmark.md))\
✅ **RQL** — read and change scenes, objects, assets and settings with one query language\
✅ **C# and tests** — compile and run C# with Roslyn; run EditMode and PlayMode tests\
✅ **Skills or MCP** — generate Skills in one click, or connect as an MCP client\
✅ **Any agent** — Claude Code, Codex, Cursor, Copilot, Gemini and other MCP clients\
✅ **Runtime** — the same tools inside your built game (opt-in: `UNITY_MCP_RUNTIME`): NPC logic, live debugging\
✅ **Your own tools** — any C# method becomes a tool with one `[AiTool]` attribute\
✅ **CLI** — install, open, query, compile and test from the terminal or CI\
✅ **Extensions** — optional tool packs, from Animation to Timeline

## Quick start

Requires **Unity 2022.3** or newer.

**1. Install the plugin** (recommended: the Installer, nothing else to install):

[![DOWNLOAD INSTALLER](https://raw.githubusercontent.com/IvanMurzak/Unity-MCP/main/docs/img/button/button_download.svg)](https://github.com/IvanMurzak/Unity-MCP/releases/latest/download/AI-Game-Dev-Installer.unitypackage)

Open the downloaded `.unitypackage` with your project open (double-click it, or **Assets ▸ Import Package ▸ Custom Package**).

<details>
<summary>Other ways to install: OpenUPM / Package Manager, or the CLI for scripting and CI</summary>

- **OpenUPM** — `openupm add com.ivanmurzak.unity.mcp`, or without any CLI: add a scoped registry in **Edit ▸ Project Settings ▸ Package Manager** (URL `https://package.openupm.com`, scopes `com.ivanmurzak` and `extensions.unity`), then **Window ▸ Package Manager ▸ + ▸ Add package by name** → `com.ivanmurzak.unity.mcp`.
- **unity-mcp-cli** (Node.js 22.14+) — for scripts and CI, no Editor needed:

  ```bash
  npm install -g unity-mcp-cli
  unity-mcp-cli install-plugin ./MyUnityProject   # add the plugin to Packages/manifest.json
  unity-mcp-cli open ./MyUnityProject             # open the project in Unity
  ```

  <p align="center"></p>

</details>

**2. Connect your agent** — pick one; both are fully supported:

| | **Local** (no account) | **Cloud** (default setting) |
| --- | --- | --- |
| In **Window ▸ AI Game Dev** | connection **Custom** | connection **Cloud**, then **Authorize** (browser sign-in) |
| Agent config | **Configure** for your agent | **Configure** for your agent |
| Same from the CLI | `unity-mcp-cli setup-mcp claude-code ./MyUnityProject --transport stdio` | `unity-mcp-cli login`, then `unity-mcp-cli setup-mcp claude-code ./MyUnityProject` |

**Auto-generate** Skills in the same window is the alternative to MCP. Other agents: [client setup](#client-setup).

**3. Local only: choose who may call your tools.** The local server starts with auth `none`: it listens only on `127.0.0.1` and rejects foreign browser origins, but any program on your machine can reach it. If other people or untrusted programs use the machine, switch to `token` in one step: **Window ▸ AI Game Dev** → **Authorization Token** → `token`. The server restarts with a generated secret; press **Configure** again so your agent sends it.

![AI Game Developer window](https://raw.githubusercontent.com/IvanMurzak/Unity-MCP/main/docs/img/editor/ai-game-developer-windows.png)

Ask your agent *"Create 3 cubes in a circle with radius 2"* and watch it happen. Full steps, manual MCP configuration and uninstall: **[Installation guide](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/installation.md)**.

https://github.com/user-attachments/assets/228baf4d-4f00-4dce-939d-fb985ebdd8dd

## Usage

**Talk to your agent.** Describe the result you want; the more precise, the better.

```text
Explain my scene hierarchy
Create metallic golden material and attach it to a new sphere
Find every enemy prefab without a Rigidbody and add one
```

**What your agent can do** (tools shown by default):

| Capability | Tool | Example prompt |
| --- | --- | --- |
| Scenes and GameObjects | `rql-query`, `rql-mutate` | *"List every disabled GameObject in the open scene"* |
| Assets and prefabs | `rql-query`, `rql-mutate` | *"Create a red material and assign it to all cubes"* |
| Console and Editor state | `rql-query` | *"What errors are in the console?"* |
| C# in the Editor | `csharp-exec` | *"Run C# that places 100 trees at random points on the terrain"* |
| Tests | `tests-run` | *"Run the EditMode tests and fix what fails"* |
| Screenshots | `screenshot-isolated` | *"Show me the Player model from the front"* |
| Packages and Asset Store | `package-*`, `assetstore-*` | *"Install Cinemachine"* |
| Tool list | `unity-tool-list` | *"Which tools can you use here?"* |

You do not learn RQL: the agent writes it and asks `rql-schema` for every source, type and call it needs. Measured in the Unity Editor: the same tasks took about 5× fewer prompt tokens and fewer tool calls than one-tool-per-action tools, at the same success rate ([benchmark](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/benchmark.md)). On a sandbox game world, with RQL an agent needs about 2–3 tool calls and 7–8k tokens per task at 100% success, versus 30–37 calls and 125–170k tokens at 67–91% success with plain reflection tools ([results](https://github.com/IvanMurzak/RQL/blob/main/RESULTS.md#33-rql-vs-conventional-reflection-tools)). More tools are installed but hidden until you show them. Full list: **[Default MCP tools](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/default-mcp-tools.md)** or [ai-game.dev/docs/tools](https://ai-game.dev/docs/tools).

**From the terminal** (starts a headless editor when none is running):

```bash
unity-mcp-cli rql 'objects | where name starts-with "Tree" | count'
unity-mcp-cli compile ./MyGame
unity-mcp-cli test ./MyGame --mode PlayMode
```

**Your own tool.** A class with `[AiToolType]` and a method with `[AiTool]` is all it takes:

```csharp
[AiToolType]
public class Tool_Score
{
    [AiTool("score-reset", Title = "Reset the score")]
    [Description("Sets the player's score to zero.")]
    public string Reset()
    {
        return MainThread.Instance.Run(() =>
        {
            ScoreManager.Instance.Score = 0;
            return "[Success] Score reset.";
        });
    }
}
```

Keep editor-only tools in an `Editor` folder; elsewhere wrap them in `#if UNITY_EDITOR || UNITY_MCP_RUNTIME ... #endif`, because player builds leave Unity-MCP out by default. Prompts, runtime (in-game) tools and a full example: **[Custom tools and runtime](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/custom-tools.md)**.

## Client setup

The **Configure** button in the AI Game Developer window, or `unity-mcp-cli setup-mcp <agent> ./MyUnityProject`, writes these files for you (Cloud by default, local with `--transport stdio`). By hand, for a local server: set the plugin to **Custom**, take `<port>` from the window, and use the binary for your platform from `<project>/Library/mcp-server/<rid>/` (`win-x64/gamedev-mcp-server.exe`, `osx-arm64/gamedev-mcp-server`, `linux-x64/gamedev-mcp-server`, …).

<details>
<summary><b>Claude Code</b> — <code>.mcp.json</code> in the project root</summary>

```json
{
  "mcpServers": {
    "ai-game-developer": {
      "command": "<project>/Library/mcp-server/win-x64/gamedev-mcp-server.exe",
      "args": ["port=<port>", "client-transport=stdio"]
    }
  }
}
```

</details>

<details>
<summary><b>Cursor</b> — <code>.cursor/mcp.json</code></summary>

```json
{
  "mcpServers": {
    "ai-game-developer": {
      "type": "stdio",
      "command": "<project>/Library/mcp-server/win-x64/gamedev-mcp-server.exe",
      "args": ["port=<port>", "client-transport=stdio"]
    }
  }
}
```

</details>

<details>
<summary><b>Codex</b> — <code>.codex/config.toml</code></summary>

```toml
[mcp_servers.ai-game-developer]
enabled = true
command = "<project>/Library/mcp-server/win-x64/gamedev-mcp-server.exe"
args = ["port=<port>", "client-transport=stdio"]
tool_timeout_sec = 300
```

</details>

Other agents and manual setup: [Installation guide](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/installation.md).

## Security and privacy

**Most private setup:** connection **Custom** (local server on `127.0.0.1`, no account, project data stays on your machine) with **Authorization Token** set to `token` in **Window ▸ AI Game Dev**, then **Configure** again so your agent sends the secret.

✅ **The plugin opens no port** — it connects out to the MCP server.\
✅ **Local server on loopback** — `gamedev-mcp-server` binds to `127.0.0.1` unless you set `MCP_BIND` for hosting.\
✅ **Origin checks** — browser requests with a non-allowed `Origin` are rejected (403) in every auth mode.\
✅ **Auth modes** — `none` (local default), `token` (one shared secret the agent and the plugin must both send), `oauth` (ai-game.dev account).\
✅ **Cloud relay** — The MCP relay forwards tool calls between your AI assistant and editor. We log technical events, and error details can include fragments of project content. The relay records MCP event metadata (event type, timing, status, session identifiers, the tool, prompt or resource name, error details), used within a rolling 90-day window ([Privacy Policy](https://ai-game.dev/legal/privacy)).\
⚠️ **Not protected** — in `none` mode any process on your machine that reaches the port can call tools, and tools run with Editor rights (`csharp-exec` runs C#). Use `token` mode on shared machines.

Server options and Docker: [MCP server and connection](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/mcp-server.md).

## Extensions

Extensions are optional UPM packages that add tools for specific Unity features.

```bash
unity-mcp-cli install-extension com.ivanmurzak.unity.mcp.cinemachine ./MyUnityProject
```

| Extension | Adds | Requires |
| --- | --- | --- |
| [Animation](https://github.com/IvanMurzak/Unity-MCP/blob/main/extensions/Animation/README.md) | AnimationClips and AnimatorControllers |  |
| [AssetLibrary](https://github.com/IvanMurzak/Unity-MCP/blob/main/extensions/AssetLibrary/README.md) | Ready-made assets: find, preview and import from Unity's Asset Library | Unity 6+, `com.unity.asset-library` 0.1.0-exp.1 |
| [Cinemachine](https://github.com/IvanMurzak/Unity-MCP/blob/main/extensions/Cinemachine/README.md) | Virtual cameras, targets and the camera pipeline | `com.unity.cinemachine` 3.1.6+ |
| [InputSystem](https://github.com/IvanMurzak/Unity-MCP/blob/main/extensions/InputSystem/README.md) | Input action assets, maps, actions and bindings | `com.unity.inputsystem` 1.8.2+ |
| [Navigation](https://github.com/IvanMurzak/Unity-MCP/blob/main/extensions/Navigation/README.md) | NavMesh surfaces, baking, agents and links | `com.unity.ai.navigation` 1.1.7+ |
| [ParticleSystem](https://github.com/IvanMurzak/Unity-MCP/blob/main/extensions/ParticleSystem/README.md) | ParticleSystem emission, shape, curves and gradients |  |
| [ProBuilder](https://github.com/IvanMurzak/Unity-MCP/blob/main/extensions/ProBuilder/README.md) | Editable meshes: shapes, extrude, bevel, materials | `com.unity.probuilder` 5.2.4+ |
| [Splines](https://github.com/IvanMurzak/Unity-MCP/blob/main/extensions/Splines/README.md) | Spline containers, knots and tangents | `com.unity.splines` 2.8.4+ |
| [Terrain](https://github.com/IvanMurzak/Unity-MCP/blob/main/extensions/Terrain/README.md) | Terrains: heightmaps, sculpting and sampling |  |
| [Tilemap](https://github.com/IvanMurzak/Unity-MCP/blob/main/extensions/Tilemap/README.md) | Grids and tilemaps: paint, fill and read tiles | `com.unity.2d.tilemap.extras` 3.1.3+ |
| [Timeline](https://github.com/IvanMurzak/Unity-MCP/blob/main/extensions/Timeline/README.md) | Timeline assets, tracks, clips and markers | `com.unity.timeline` 1.8.12+ |

Required Unity packages install with the extension. You can also install extensions from the **Extensions** section of the AI Game Developer window.

## Documentation

| Page | What is in it |
| --- | --- |
| [Installation guide](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/installation.md) | Install options, connecting an agent, manual MCP config, team settings, uninstall |
| [Benchmark](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/benchmark.md) | Unity Editor and sandbox measurements: tokens, tool calls and success with RQL tools |
| [Default MCP tools](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/default-mcp-tools.md) | Every built-in tool, RQL sources, tools removed in 1.0.0 and their RQL equivalents |
| [Custom tools and runtime](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/custom-tools.md) | Write tools and prompts; use MCP inside your game |
| [MCP server and connection](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/mcp-server.md) | Cloud and Custom modes, plugin environment variables, local server |
| [Docker deployment](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/DOCKER_DEPLOYMENT.md) | Run the MCP server in a container |
| [Disable in CI](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/ci-disable.md) | Keep the plugin out of ordinary CI test runs |
| [CLI reference](https://github.com/IvanMurzak/Unity-MCP/blob/main/cli/README.md) | Every `unity-mcp-cli` command and option |
| [Wiki](https://github.com/IvanMurzak/Unity-MCP/wiki) | Tutorials, guides and FAQ |
| [Development guide](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/dev/Development.md) | Repository layout, code style, tests and CI for contributors |

Related: [GameDev-MCP-Server](https://github.com/IvanMurzak/GameDev-MCP-Server) (the shared MCP server) · [ai-game.dev](https://ai-game.dev) · [Discord](https://discord.gg/cfbdMZX99G)

## Contributing

Ideas, bug reports and pull requests are welcome. Read the [Development guide](https://github.com/IvanMurzak/Unity-MCP/blob/main/docs/dev/Development.md), fork the repository, open `./Unity-MCP-Plugin` in Unity, and send a pull request to `main`. If the project helps you, please give it a star.

## License

**Free for game development, commercial games included.** The plugin is [Apache-2.0](https://github.com/IvanMurzak/Unity-MCP/blob/main/LICENSE). It uses [RQL](https://github.com/IvanMurzak/RQL) and [Code-Exec](https://github.com/IvanMurzak/Code-Exec), licensed under PolyForm Shield 1.0.0: that license restricts only companies that build competing AI tools for game development. Game developers can use everything freely.
