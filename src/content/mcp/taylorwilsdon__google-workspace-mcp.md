---
name: "google_workspace_mcp"
description: "Comprehensive Google Workspace MCP server with full support for Google Calendar, Drive, Gmail, and Docs, Forms, Chats, Slides and Sheets over stdio, Streamable HTTP and SSE transports."
description_tr: "Google Workspace için kapsamlı MCP sunucusu, Google Calendar, Drive, Gmail, Docs, Forms, Chats, Slides ve Sheets desteğiyle stdio, Streamable HTTP ve SSE taşımaları üzerinde çalışır."
category: "Workplace & Productivity"
repo: "taylorwilsdon/google_workspace_mcp"
stars: 3715
url: "https://github.com/taylorwilsdon/google_workspace_mcp"
body_length: 38582
license: "MIT"
language: "Python"
homepage: "https://workspacemcp.com"
body_tr: |-
  <!-- mcp-name: io.github.taylorwilsdon/workspace-mcp -->
  
  <div align="center">
  
  # <span style="color:#cad8d9">Google Workspace MCP Sunucusu</span> 
  
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  [![Python 3.10+](https://img.shields.io/badge/Python-3.10%2B-blue.svg)](https://www.python.org/downloads/)
  [![PyPI](https://img.shields.io/pypi/v/workspace-mcp.svg)](https://pypi.org/project/workspace-mcp/)
  [![PyPI Downloads](https://static.pepy.tech/personalized-badge/workspace-mcp?period=total&units=INTERNATIONAL_SYSTEM&left_color=GREY&right_color=BLUE&left_text=pypi+downloads)](https://pepy.tech/projects/workspace-mcp)
  [![Website](https://img.shields.io/badge/Website-workspacemcp.com-green.svg)](https://workspacemcp.com)
  
  *Google Calendar, Drive, Gmail, Docs, Sheets, Slides, Forms, Tasks, Contacts ve Chat üzerinde tüm MCP istemcileri, AI asistanları ve geliştirici araçları aracılığıyla doğal dil kontrolü.*
  
  *Tüm MCP istemcileri, Claude Code ve Codex gibi araçlarla kullanım için eksiksiz özellikli CLI ve Kod Modu içerir!*
  
  **En özellik açısından eksiksiz Google Workspace MCP sunucusu**, Google'ın kendi araçlarının ve Claude ve ChatGPT ile yerleşik entegrasyonların yapamadığı şeyleri yapabilir. Uzaktan OAuth 2.1 çok kullanıcılı desteği, detaylı düzenleme araçları ve varolan herhangi bir Google Workspace aracının en kapsamlı kapsamı ile Workspace MCP ayrı bir sınıftadır. Yerel OAuth 2.1, durumsuz mod ve harici auth sunucusu desteği sunan, merkezi olarak ve güvenli bir şekilde tüm kuruluşunuz için barındırabileceğiniz tek Workspace MCP'dir!
  
  ###### Tüm ücretsiz Google hesapları ve Google Workspace planları (Starter, Standard, Plus, Enterprise, Non Profit) için destek, Chat ve Spaces gibi genişletilmiş uygulama seçenekleriyle. <br/><br /> Özel, yönetilen bulut örneğine ilgi duyuyor musunuz? [Bu düzenlenebilir.](https://workspacemcp.com/workspace-mcp-cloud)
  
  
  </div>
  
  <p align="center">
    <a href="https://workspacemcp.com/docs">
      
    </a><br /><a href="https://workspacemcp.com/quick-start">
      
    </a>
  </p>
  
  <div align="center">
  <a href="https://www.pulsemcp.com/servers/taylorwilsdon-google-workspace">
  
  </a>
  </div>
  
  ---
  
  <div align="center">
  <table>
  <tr>
  <td align="center">
  <b>⚡ Başlangıç</b><br>
  <sub>
  <a href="#hızlı-başlangıç">Hızlı Başlangıç</a> · <a href="#ön-koşullar">Ön Koşullar</a><br>
  <a href="#yapılandırma">Google Cloud</a> · <a href="#-kimlik-doğrulama-yapılandırması">Kimlik Bilgileri</a>
  </sub>
  </td>
  <td align="center">
  <b>🧰 Araçlar</b><br>
  <sub>
  <a href="#-mevcut-araçlar">Tüm Araçlar</a> · <a href="#araç-katmanları">Araç Katmanları</a><br>
  <a href="#cli">CLI</a> · <a href="#sunucuyu-başlat">Sunucuyu Başlat</a>
  </sub>
  </td>
  <td align="center">
  <b>🔌 Bağlan</b><br>
  <sub>
  <a href="#hızlı-başlangıç--claude-yi-google-workspace-ye-bağla">Hızlı Başlangıç</a> · <a href="#claude-desktop-ye-bağlan">Claude Desktop</a><br>
  <a href="#claude-code-mcp-istemci-desteği">Claude Code</a> · <a href="#vs-code-mcp-istemci-desteği">VS Code</a> · <a href="#lm-studio-ye-bağlan">LM Studio</a>
  </sub>
  </td>
  <td align="center">
  <b>🚀 Dağıt</b><br>
  <sub>
  <a href="#oauth-21-desteği-çok-kullanıcılı-taşıyıcı-belirteç-kimlik-doğrulaması">OAuth 2.1</a> · <a href="#durumsuz-mod-konteyner-dostu">Durumsuz</a><br>
  <a href="#harici-oauth-21-sağlayıcısı-modu">Harici OAuth</a> · <a href="#ters-proxy-kurulumu">Ters Proxy</a>
  </sub>
  </td>
  <td align="center">
  <b>📐 Geliştir</b><br>
  <sub>
  <a href="#-geliştirme">Mimari</a> · <a href="#yerel-geliştirme-kurulumu">Geliş Kurulu</a><br>
  <a href="#-güvenlik">Güvenlik</a> · <a href="#-lisans">Lisans</a>
  </sub>
  </td>
  </tr>
  </table>
  </div>
  
  **Uygulamada görmek:**
  <div align="center">
    <video width="400" src="https://github.com/user-attachments/assets/a342ebb4-1319-4060-a974-39d202329710"></video>
  </div>
  
  ---
  
  ## <span style="color:#adbcbc">Genel Bakış</span>
  
  Workspace MCP, tek en eksiksiz MCP sunucusu, tüm büyük Google Workspace hizmetlerini AI asistanları ve tüm ajan platformlarıyla entegre eden tek sunucudur. Tüm araç seti, yerel ve uzaktan örnekleri destekleyen CLI kullanımı için mevcuttur.
  
  ## <span style="color:#adbcbc">Özellikler</span>
  
  > **12 hizmet** &ensp;—&ensp; Gmail · Drive · Calendar · Docs · Sheets · Slides · Forms · Chat · Apps Script · Tasks · Contacts · Arama
  
  <table>
  <tr>
  <td valign="top" width="50%">
  
  **📧 Gmail** — Eksiksiz e-posta yönetimi, uçtan uca kapsam<br>
  **📁 Drive** — Dosya işlemleri, paylaşım, izinler, Office dosyaları, PDF'ler ve görseller<br>
  **📅 Calendar** — Gelişmiş özellikler içeren eksiksiz etkinlik yönetimi<br>
  **📝 Docs** — Derin, detaylı düzenleme, biçimlendirme ve yorumlar<br>
  **📊 Sheets** — Esnek hücre yönetimi, biçimlendirme ve koşullu kurallar<br>
  **🖼️ Slides** — Sunum oluşturma, güncellemeler ve içerik manipülasyonu<br>
  **📋 Forms** — Oluşturma, yayın ayarları ve yanıt yönetimi<br>
  **💬 Chat** — Alan yönetimi, mesajlaşma ve tepkiler
  
  </td>
  <td valign="top" width="50%">
  
  **⚡ Apps Script** — Uygulamalar arası iş akışı otomasyonu<br>
  <sub>&ensp;Projeler · dağıtımlar · sürümler · yürütme · hata ayıklama</sub>
  
  **✅ Tasks** — Hiyerarşi ile görev ve liste yönetimi<br>
  **👤 Contacts** — People API'si, gruplar ve toplu işlemler<br>
  **🔍 Özel Arama** — Programlanabilir Arama Motoru entegrasyonu
  
  ---
  
  **🔐 Kimlik Doğrulama ve Güvenlik**<br>
  <sub>OAuth 2.0 & 2.1 · otomatik belirteç yenileme · çok kullanıcılı taşıyıcı belirteçler · taşıma-farkında geri çağrılar · CORS proxy</sub>
  
  </td>
  </tr>
  </table>
  
  ---
  
  ## <span style="color:#adbcbc">Güvenlik ve Uyum</span>
  
  <table>
  <tr>
  <td valign="top" width="50%">
  
  **Güvenlik Ekipleri İçin**
  
  Bu sunucu, kimliği doğrulanmış kullanıcı adına kendi OAuth istemci kimlik bilgilerinizi kullanarak, hiçbir yere veri göndermez, Google API'lerine göndermez. Telemetri yoktur, kullanım raporu yoktur, analitik yoktur, lisans sunucusu yoktur ve SaaS bağımlılığı yoktur. Tüm veri yolu: altyapınız → Google API'leri.
  
  - **Tamamen açık kaynak** — her satır bu depoda denetlenebilir
  - **Sizin OAuth istemciniz, sizin GCP projeniz** — kimlik bilgileri ortamınızı terk etmez
  - **Kapsamları kontrol et** — salt okunur, granüler hizmet başına izinler veya tam erişim
  - **Ağı kontrol et** — ters proxy'nin arkasında, VPC'niz içinde, kendi şartlarınızda dağıt
  - **Üçüncü taraf hizmetleri yok** — ara sunucusu yok, belirteç geçişleri yok, barındırılan arka uç yok
  - **Durumsuz mod** — kilitli konteyner ortamları için sıfır disk yazma
  - **Hassas yol engelleme** — yerel dosya okumalar yönetilen ek dosyaları dizinine varsayılan olarak alınır ve `.env*` dosyaları artı `~/.ssh/` ve `~/.aws/` gibi yaygın ev dizini kimlik bilgisi depolarını bloklayan `validate_file_path()` hatta `ALLOWED_FILE_DIRS` genişletilse bile engeller
  
  `pyproject.toml` içinde tam bağımlılık ağacı, `uv.lock` içinde sabitlenmiş.
  
  </td>
  <td valign="top" width="50%">
  
  **Yasal ve Satın Alma İçin**
  
  Bu proje [MIT lisanslı](https://github.com/taylorwilsdon/google_workspace_mcp/tree/HEAD/LICENSE) — "açık çekirdek" değil, "kaynak mevcut" değil, "CLA ile ücretsiz" değil. Çift lisanslama, ticari katman özellik kapısı ve katkı lisans sözleşmesi yoktur.
  
  - **Kısıtlama olmaksızın ticari kullanım** — ürünler yapabilir, hizmetler satabilir, dahili olarak dağıtabilir
  - **Çatal, yerleştir, dağıt et** — MIT yalnızca atfetme gerektirir
  - **CLA yok** — katkılar MIT altında kalır
  - **Açıklamak için telemetri yok** — gizlilik incelemesinde bayrak koymak için hiçbir şey yok
  - **Ağ etkileri yok** — sunucu yapılandırmadığınız hiçbir uç noktaya asla bağlanmaz
  - **Standart bağımlılık lisansları** — MIT, Apache 2.0 ve BSD bağımlılık zinciri boyunca; copyleft yok, AGPL yok
  
  Lisans 21 satırdır ve ne anlama geldiğini söyler.
  
  </td>
  </tr>
  </table>
  
  ---
  
  ## Hızlı Başlangıç
  
  > Kimlik bilgilerini ayarla → bir başlatma komutu seç → istemcinizi bağla
  
  <div align="center">
  
  > 💡 **Workspace MCP'de yeni misiniz?** **[İnteraktif Hızlı Başlangıç Rehberini →](https://workspacemcp.com/quick-start)** adım adım kurulum, ekran görüntüleri ve sorun giderme ipuçlarıyla kontrol edin!
  
  </div>
  
  <table>
  <tr>
  <td valign="top" width="50%">
  
  **Gizli İstemci Hızlı Başlangıçı**
  
  ```bash
  # 1. Kimlik Bilgileri
  export GOOGLE_OAUTH_CLIENT_ID="..."
  export GOOGLE_OAUTH_CLIENT_SECRET="..."
  
  # 2. Başlat — bir katman seç
  uvx workspace-mcp --tool-tier core       # temel araçlar
  uvx workspace-mcp --tool-tier extended   # çekirdek + yönetim işlemleri
  uvx workspace-mcp --tool-tier complete   # her şey
  
  # Veya hizmetleri manuel olarak seç
  uv run main.py --tools gmail drive calendar
  ```
  
  </td>
  <td valign="top" width="50%">
  
  **Secretless / Genel OAuth 2.1 (PKCE) Hızlı Başlangıçı**
  
  ```bash
  # 1. Kimlik Bilgileri
  export MCP_ENABLE_OAUTH21=true
  export GOOGLE_OAUTH_CLIENT_ID="..."
  export WORKSPACE_MCP_PORT=8000
  export GOOGLE_OAUTH_REDIRECT_URI="http://localhost:${WORKSPACE_MCP_PORT}/oauth2callback"
  export OAUTHLIB_INSECURE_TRANSPORT=1
  # Genel PKCE istemcileri için GOOGLE_OAUTH_CLIENT_SECRET ayarlamayın
  export FASTMCP_SERVER_AUTH_GOOGLE_JWT_SIGNING_KEY="$(openssl rand -hex 32)"
  
  # 2. Başlat — OAuth 2.1 HTTP taşıması gerektirir
  uvx workspace-mcp --transport streamable-http --tool-tier core
  uvx workspace-mcp --transport streamable-http --tool-tier extended
  uvx workspace-mcp --transport streamable-http --tool-tier complete
  
  # Veya hizmetleri manuel olarak seç
  uv run main.py --transport streamable-http --tools gmail drive calendar
  ```
  
  </td>
  </tr>
  </table>
  
  <sub>[Kimlik bilgisi kurulumu →](#-kimlik-doğrulama-yapılandırması) · [Tüm başlatma seçenekleri →](#sunucuyu-başlat) · [Katman ayrıntıları →](#araç-katmanları)</sub>
  
  <details open>
  <summary><b>Ortam Değişkeni Başvurusu</b></summary>
  <sub>
  
  | Değişken | | Amaç |
  |----------|:---:|---------|
  | **🔐 Kimlik Doğrulama** | | |
  | `GOOGLE_OAUTH_CLIENT_ID` | **gerekli** | Google Cloud'dan OAuth istemci kimliği |
  | `GOOGLE_OAUTH_CLIENT_SECRET` | | Gizli istemciler için OAuth istemci parolası; genel OAuth 2.1 PKCE istemcileri için isteğe bağlı |
  | `OAUTHLIB_INSECURE_TRANSPORT` | **gerekli**&ast; | Geliştirme için `1` olarak ayarla — `http://` yönlendirmesine izin ver |
  | `USER_GOOGLE_EMAIL` | | Tek kullanıcılı auth için varsayılan e-posta |
  | `GOOGLE_CLIENT_SECRET_PATH` | | `client_secret.json` özel yolu |
  | `GOOGLE_MCP_CREDENTIALS_DIR` | | Kimlik bilgisi dizini — varsayılan `~/.google_workspace_mcp/credentials` |
  | **🖥️ Sunucu** | | |
  | `WORKSPACE_MCP_BASE_URI` | | Temel sunucu URI'si (port yok) — varsayılan `http://localhost` |
  | `WORKSPACE_MCP_PORT` | | Dinleme portu — varsayılan `8000`. OAuth geri çağrısı portunu da kontrol eder. `PORT` env değişkeni ayarlanırsa öncelik alır. |
  | `WORKSPACE_MCP_HOST` | | Bağlama ana bilgisayarı — varsayılan `0.0.0.0` |
  | `WORKSPACE_MCP_TRANSPORT` | | `stdio` veya `streamable-http`; `--transport` iletilmediğinde kullanılır |
  | `WORKSPACE_MCP_HTTP_PORT` | | Gelişmiş eski stdio yardımcı `/mcp` portu yerel `workspace-cli` erişimi için. Boş olduğunda devre dışı. Yalnızca `127.0.0.1` ile bağlanır ve yerel işlemlere erişilebilir. |
  | `WORKSPACE_EXTERNAL_URL` | | Ters proxy kurulumları için harici URL |
  | `WORKSPACE_ATTACHMENT_DIR` | | İndirilen ekler dizini ve varsayılan güvenilir yerel ek dizini — varsayılan `~/.workspace-mcp/attachments/` |
  | `WORKSPACE_MCP_URL` | | CLI için uzaktan MCP uç noktası URL'si |
  | `ALLOWED_FILE_DIRS` | | Yerel dosya okumaları için iki nokta üstü üste ayrılmış beyaz liste |
  | **🧰 Araç Seçimi** | | |
  | `WORKSPACE_MCP_TOOLS` | | Virgülle ayrılmış hizmetler, örn. `gmail,drive,calendar`; boş tüm hizmetleri ifade eder |
  | `WORKSPACE_MCP_TOOL_TIER` | | `core`, `extended` veya `complete`; boş tüm araçları ifade eder |
  | `WORKSPACE_MCP_READ_ONLY` | | Salt okunur kapsamları talep etmek ve yazma araçlarını filtrelemek için `true`, `1` veya `yes` |
  | `WORKSPACE_MCP_PERMISSIONS` | | Alan ayrılmış `service:level` girdileri, örn. `gmail:send drive:full`; araçlar ve salt okunur ile karşılıklı olarak münhasır |
  | **🔑 OAuth 2.1 ve Çok Kullanıcılı** | | |
  | `MCP_ENABLE_OAUTH21` | | OAuth 2.1 çok kullanıcılı desteğini etkinleştirmek için `true` |
  | `EXTERNAL_OAUTH21_PROVIDER` | | Taşıyıcı belirteçleri ile harici OAuth akışı için `true` |
  | `WORKSPACE_MCP_STATELESS_MODE` | | Durumsuz konteyner dostu işletim için `true` |
  | `GOOGLE_OAUTH_REDIRECT_URI` | | OAuth geri çağrısı URL'sini geçersiz kıl — varsayılan otomatik oluşturma |
  | `OAUTH_CUSTOM_REDIRECT_URIS` | | Virgülle ayrılmış ek yönlendirme URI'leri |
  | `OAUTH_ALLOWED_ORIGINS` | | Virgülle ayrılmış ek CORS kaynakları |
  | `WORKSPACE_MCP_OAUTH_PROXY_STORAGE_BACKEND` | | `memory`, `disk` veya `valkey` — [depolama arka uçlarına](#oauth-proxy-depolama-arka-uçları) bakın |
  | `FASTMCP_SERVER_AUTH_GOOGLE_JWT_SIGNING_KEY` | | OAuth proxy depolama için özel şifreleme anahtarı; genel OAuth 2.1 istemcileri için `GOOGLE_OAUTH_CLIENT_SECRET` atlanırken gerekli |
  | `WORKSPACE_MCP_ALLOWED_CLIENT_REDIRECT_URIS` | | Dinamik olarak kayıtlı OAuth istemcilerinin kullanabileceği yönlendirme URI'lerinin virgülle ayrılmış beyaz listesi. Varsayılan ayarlanmamıştır (DCR başına herhangi bir URI izin verilir). FastMCP'nin glob desenlerini destekler (`*`, `*.example.com`) |
  | **🗄️ Kimlik Bilgisi Deposu** | | |
  | `WORKSPACE_MCP_CREDENTIAL_STORE_BACKEND` | | `local_directory` (varsayılan) veya `gcs` — [kimlik bilgisi deposu sistemine](#kimlik-bilgisi-deposu-sistemi) bakın |
  | `WORKSPACE_MCP_CREDENTIALS_DIR` | | `local_directory` arka ucu için dizin |
  | `GOOGLE_MCP_CREDENTIALS_DIR` | | `WORKSPACE_MCP_CREDENTIALS_DIR` için geri uyumlu takma ad |
  | `WORKSPACE_MCP_GCS_BUCKET` | | **Arka uç `gcs` olduğunda gerekli** — GCS demet adı |
  | `WORKSPACE_MCP_GCS_PREFIX` | | `gcs` arka ucu için isteğe bağlı nesne adı ön eki |
  | `WORKSPACE_MCP_GCS_REQUIRE_CMEK` | | Başlangıçta bir demet varsayılan KMS anahtarını gerektirmek için `true` (ayarlanmamışsa hızlı başarısız) |
  | **🔧 Hizmet Hesabı** | | |
  | `GOOGLE_SERVICE_ACCOUNT_KEY_FILE` | | Hizmet hesabı JSON anahtar dosyasının yolu (etki alanı genelinde delegasyon) |
  | `GOOGLE_SERVICE_ACCOUNT_KEY_JSON` | | Satır içi hizmet hesabı JSON anahtarı (dosyaya alternatif) |
  | `DWD_ALLOWED_DOMAINS` | | İstek başına kimliğe bürünme için virgülle ayrılmış etki alanı beyaz listesi (isteğe bağlı) |
  | **🔍 Özel Arama** | | |
  | `GOOGLE_PSE_API_KEY` | | Programlanabilir Arama Motoru için API anahtarı |
  | `GOOGLE_PSE_ENGINE_ID` | | PSE için Arama Motoru Kimliği |
  
  &ast;Yalnızca geliştirme için gerekli. Claude Desktop, kimlik bilgilerini OS anahtarlığında güvenli bir şekilde depolar — bunları uzantı panelinde bir kez ayarla.
  
  </sub>
  </details>
  
  ---
  
  ### Hızlı Başlangıç — Claude'u Google Workspace'e Bağla
  
  Önerilen kurulum, bir örneği çalıştırmak ve Claude'u buna bir **Bağlayıcı** aracılığıyla bağlamaktır. Tam talimatlar **[workspacemcp.com/quick-start](https://workspacemcp.com/quick-start)** adresindedir.
  
  <div align="center">
    <video width="832" src="https://github.com/user-attachments/assets/83cca4b3-5e94-448b-acb3-6e3a27341d3a"></video>
  </div>
  
  ---
  
  ### Ön Koşullar
  
  **Python 3.10+** · **[uv/uvx](https://github.com/astral-sh/uv)** · **OAuth 2.0 kimlik bilgileri olan Google Cloud Projesi**
  
  GCS kimlik bilgisi deposu arka ucunu istiyorsanız, önce isteğe bağlı bağımlılığı yükleyin:
  
  ```bash
  uv sync --extra gcs
  # veya
  pip install "workspace-mcp[gcs]"
  ```
  
  ### Yapılandırma
  
  <details open>
  <summary><b>Google Cloud Kurulumu</b></summary>
  
  1. **Proje Oluştur** — [Konsolu Aç →](https://console.cloud.google.com/) → Yeni proje oluştur
  2. **OAuth Kimlik Bilgileri Oluştur** — API'ler ve Hizmetler → Kimlik Bilgileri → Kimlik Bilgileri Oluştur → OAuth İstemci Kimliği
     - Genel PKCE istemcisi (hiçbir yönlendirme URI'si gerekmez) için **Masaüstü Uygulaması** veya gizli istemci için **Web Uygulaması** seç
     - İstemci Kimliğini ve yapılandırıldıysa İstemci Parolasını indir ve not et
  3. **API'leri Etkinleştir** — API'ler ve Hizmetler → Kitaplık, ardından her hizmeti etkinleştir:
  
     | | | | |
     |:--|:--|:--|:--|
     | [Calendar](https://console.cloud.google.com/flows/enableapi?apiid=calendar-json.googleapis.com) | [Drive](https://console.cloud.google.com/flows/enableapi?apiid=drive.googleapis.com) | [Gmail](https://console.cloud.google.com/flows/enableapi?apiid=gmail.googleapis.com) | [Docs](https://console.cloud.google.com/flows/enableapi?apiid=docs.googleapis.com) |
     | [Sheets](https://console.cloud.google.com/flows/enableapi?apiid=sheets.googleapis.com) | [Slides](https://console.cloud.google.com/flows/enableapi?apiid=slides.googleapis.com) | [Forms](https://console.cloud.google.com/flows/enableapi?apiid=forms.googleapis.com) | [Tasks](https://console.cloud.google.com/flows/enableapi?apiid=tasks.googleapis.com) |
     | [Chat](https://console.cloud.google.com/flows/enableapi?apiid=chat.googleapis.com) | [People](https://console.cloud.google.com/flows/enableapi?apiid=people.googleapis.com) | [Özel Arama](https://console.cloud.google.com/flows/enableapi?apiid=customsearch.googleapis.com) | [Apps Script](https://console.cloud.google.com/flows/enableapi?apiid=script.googleapis.com) |
  
  4. **Kimlik Bilgilerini Ayarla** — yukarıdaki [Ortam Değişkeni Başvurusuna](#hızlı-başlangıç) bakın veya:
     ```bash
     export GOOGLE_OAUTH_CLIENT_ID="sizin-istemci-kimliğiniz"
     export GOOGLE_OAUTH_CLIENT_SECRET="sizin-parolanız"
     ```
     Genel OAuth 2.1 PKCE istemcileri için `GOOGLE_OAUTH_CLIENT_SECRET` atlanır ve bunun yerine `FASTMCP_SERVER_AUTH_GOOGLE_JWT_SIGNING_KEY` ayarlanır.
  
  <sub>[Tam OAuth belgeleri →](https://developers.google.com/workspace/guides/auth-overview) · [Kimlik bilgisi kurulum ayrıntıları →](#-kimlik-doğrulama-yapılandırması)</sub>
  
  </details>
  
  ### Google Özel Arama Kurulumu
  
  <details open>
  <summary>◆ <b>Özel Arama Yapılandırması</b> <sub><sup>← Web arama yeteneklerini etkinleştir</sup></sub></summary>
  
  <table>
  <tr>
  <td width="33%" align="center">
  
  **1. Arama Motoru Oluştur**
  ```text
  programmablesearchengine.google.com
  /controlpanel/create
  
  → Siteleri veya tüm ağı yapılandır
  → Motoru Kimliğini not et (cx)
  ```
  <sub>[Kontrol Panelini Aç →](https://programmablesearchengine.google.com/controlpanel/create)</sub>
  
  </td>
  <td width="33%" align="center">
  
  **2. API Anahtarını Al**
  ```text
  developers.google.com
  /custom-search/v1/overview
  
  → Proje oluştur/seç
  → Özel Arama API'sini etkinleştir
  → Kimlik bilgisi oluştur (API Anahtarı)
  ```
  <sub>[API Anahtarı Al →](https://developers.google.com/custom-search/v1/overview)</sub>
  
  </td>
  <td width="34%" align="center">
  
  **3. Değişkenleri Ayarla**
  ```bash
  export GOOGLE_PSE_API_KEY=\
    "sizin-api-anahtarınız"
  export GOOGLE_PSE_ENGINE_ID=\
    "sizin-motor-kimliğiniz"
  ```
  <sub>Ortamda yapılandır</sub>
  
  </td>
  </tr>
  <tr>
  <td colspan="3">
  
  <details open>
  <summary>≡ <b>Hızlı Kurulum Kılavuzu</b> <sub><sup>← Adım adım talimatlar</sup></sub></summary>
  
  **Tam Kurulum Süreci:**
  
  1. **Arama Motoru Oluştur** - [Kontrol Panelini](https://programmablesearchengine.google.com/controlpanel/create) ziy
---

<!-- mcp-name: io.github.taylorwilsdon/workspace-mcp -->

<div align="center">

# <span style="color:#cad8d9">Google Workspace MCP Server</span> 

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.11+](https://img.shields.io/badge/Python-3.11%2B-blue.svg)](https://www.python.org/downloads/)
[![PyPI](https://img.shields.io/pypi/v/workspace-mcp.svg)](https://pypi.org/project/workspace-mcp/)
[![PyPI Downloads](https://static.pepy.tech/personalized-badge/workspace-mcp?period=total&units=NONE&left_color=GREY&right_color=BLUE&left_text=pypi+downloads)](https://pepy.tech/projects/workspace-mcp)
[![MCP Toplist](https://img.shields.io/badge/MCP%20Toplist-Top%200.01%25-059669?labelColor=27272a)](https://mcptoplist.com/server/glama%2Ftaylorwilsdon%2Fgoogle_workspace_mcp)
[![Website](https://img.shields.io/badge/Website-workspacemcp.com-green.svg)](https://workspacemcp.com/?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=badge-website)

*Full natural language control over Google Calendar, Drive, Gmail, Docs, Sheets, Slides, Forms, Tasks, Contacts, and Chat through all MCP clients, AI assistants and developer tools.*
*Includes a full featured CLI & Code Mode for use with tools like Claude Code and Codex!*

**The fastest, most feature-complete Google Workspace MCP server** is in a class of it's own, and can do things that Google's own tooling and the built-in integrations in Claude and ChatGPT can't come close to with multi-user support, rich fine-grained editing tools and the most extensive coverage of any Workspace AI integration in existence.

By leveraging native OAuth 2.1, stateless deployment capability and external auth server & gateway passthrough auth support, it's also the only way to self-host secure, telemetry-free Workspace access for yourself or your whole company, for use with any AI client or tool! Supports all free Google accounts & Google Workspace plans with expanded app options like Chat & Spaces.

Want to skip Google Cloud & OAuth setup with a managed cloud instance? [**That can be arranged!**](https://workspacemcp.com/workspace-mcp-cloud?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=hero-cloud) (starting at $5/mo).

</div>

<p align="center">
  <a href="https://workspacemcp.com/docs?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=hero-docs">
    
  </a><a href="https://workspacemcp.com/quick-start?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=hero-quickstart">
    
  </a>
</p>

<div align="center">
<a href="https://www.pulsemcp.com/servers/taylorwilsdon-google-workspace">

</a>
</div>

---

**See it in action:**
<div align="center">
  <video width="400" src="https://github.com/user-attachments/assets/a342ebb4-1319-4060-a974-39d202329710"></video>
</div>

---

## What It Does

Workspace MCP connects AI assistants to all twelve major Google Workspace services - 120+ tools behind a single MCP server, with OAuth 2.1 multi-user auth, three progressive tool tiers, read-only mode, a full CLI, and stateless container deployment. It runs locally over stdio for legacy clients and remotely over streamable HTTP with full implementation of the latest MCP spec.

The README covers just enough to get you running, with extensive documentation on the website:

| Where to go | What you'll find |
|:---|:---|
| **[Quick&nbsp;Start](https://workspacemcp.com/quick-start?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=nav-quickstart)** | Google Cloud setup, credentials, and client connection with screenshots |
| **[Full&nbsp;Documentation](https://workspacemcp.com/docs?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=nav-docs)** | Every tool, parameter, and auth mode |
| **[Advanced&nbsp;Deployment](https://workspacemcp.com/docs/deployment?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=nav-deployment)** | Reverse proxy & nginx config, origin validation, credential store backends (GCS/CMEK), [trusted-gateway identity](https://workspacemcp.com/docs/deployment/gateway-identity?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=nav-gateway-identity), and the complete environment variable reference |
| **[Client&nbsp;Setup&nbsp;Guides](https://workspacemcp.com/guides?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=nav-guides)** | Claude Desktop/web Connectors, ChatGPT Developer Mode, and more |
| **[FAQ&nbsp;&&nbsp;Troubleshooting](https://workspacemcp.com/welcome/faq?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=nav-faq)** | Enabling Google APIs, OAuth errors, redirect URIs, Google Chat setup, client quirks |

## <span style="color:#adbcbc">Security & Compliance</span>

<table>
<tr>
<td valign="top" width="50%">

**For Security Teams**

By default, this server sends no data anywhere except Google's APIs, on behalf of the authenticated user, using your own OAuth client credentials. There is no usage reporting, analytics, license server, or SaaS dependency outside optional OTel support for your own usage.

- **Fully open source** — every line is auditable in this repo
- **Your OAuth client, your GCP project** — credentials never leave your environment & you control scopes
- **You control the network** — deploy behind your reverse proxy, in your VPC, on your own terms
- **Stateless mode** — zero disk writes for locked-down container environments
- **Sensitive path blocking** — local file reads default to the managed attachment directory, and `validate_file_path()` also blocks `.env` and `.env.*` files, the server's own credentials directory, and common credential stores such as `~/.ssh/` and `~/.aws/` as a best-effort backstop if `ALLOWED_FILE_DIRS` is broadened

Full dependency tree in `pyproject.toml`, pinned in `uv.lock`.

</td>
<td valign="top" width="50%">

**For Legal & Procurement**

This project is [MIT licensed](https://github.com/taylorwilsdon/google_workspace_mcp/tree/HEAD/LICENSE) — 

- **Use commercially without restriction** — build products, sell services, deploy internally
- **Fork, embed, redistribute** — MIT requires only attribution
- **No CLA** — contributions remain under MIT
- **No built-in telemetry to disclose** — optional tracing is off unless you configure it
- **No network effects** — the server never contacts any endpoint you didn't configure
- **Standard dependency licenses** — MIT, Apache 2.0, and BSD throughout the dependency chain; no copyleft, no AGPL
</td>
</tr>
</table>

## Services

<table width="100%" align="center">
<tr>
<td align="center" width="25%">
<h3>📧</h3><a href="https://workspacemcp.com/gmail?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=services-gmail"><b>Gmail</b></a><br>
<sub>15 tools - search, send, draft,<br>labels, filters, attachments</sub>
</td>
<td align="center" width="25%">
<h3>📁</h3><a href="https://workspacemcp.com/google-drive?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=services-google-drive"><b>Drive</b></a><br>
<sub>16 tools - search, create, share,<br>import Office files</sub>
</td>
<td align="center" width="25%">
<h3>📅</h3><a href="https://workspacemcp.com/google-calendar?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=services-google-calendar"><b>Calendar</b></a><br>
<sub>7 tools - events, sharing, free/busy,<br>Out of Office, Focus Time</sub>
</td>
<td align="center" width="25%">
<h3>📝</h3><a href="https://workspacemcp.com/google-docs?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=services-google-docs"><b>Docs</b></a><br>
<sub>19 tools - edit, style, tables,<br>tabs, comments, export</sub>
</td>
</tr>
<tr>
<td align="center" width="25%">
<h3>📊</h3><a href="https://workspacemcp.com/google-sheets?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=services-google-sheets"><b>Sheets</b></a><br>
<sub>14 tools - ranges, tables,<br>formatting, conditional rules</sub>
</td>
<td align="center" width="25%">
<h3>🖼️</h3><a href="https://workspacemcp.com/google-slides?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=services-google-slides"><b>Slides</b></a><br>
<sub>6 tools - create, read, batch update,<br>slide images, comments</sub>
</td>
<td align="center" width="25%">
<h3>📋</h3><a href="https://workspacemcp.com/google-forms?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=services-google-forms"><b>Forms</b></a><br>
<sub>6 tools - build forms, publish,<br>read responses</sub>
</td>
<td align="center" width="25%">
<h3>✅</h3><a href="https://workspacemcp.com/google-tasks?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=services-google-tasks"><b>Tasks</b></a><br>
<sub>6 tools - tasks & lists<br>with hierarchy</sub>
</td>
</tr>
<tr>
<td align="center" width="25%">
<h3>👤</h3><a href="https://workspacemcp.com/google-contacts?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=services-google-contacts"><b>Contacts</b></a><br>
<sub>8 tools - people, groups,<br>batch operations</sub>
</td>
<td align="center" width="25%">
<h3>💬</h3><a href="https://workspacemcp.com/google-chat?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=services-google-chat"><b>Chat</b></a><br>
<sub>6 tools - spaces, messages,<br>search, reactions</sub>
</td>
<td align="center" width="25%">
<h3>🔍</h3><a href="https://workspacemcp.com/google-search?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=services-google-search"><b>Custom Search</b></a><br>
<sub>2 tools - programmable<br>web search</sub>
</td>
<td align="center" width="25%">
<h3>⚡</h3><a href="https://workspacemcp.com/google-apps-script?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=services-google-apps-script"><b>Apps Script</b></a><br>
<sub>15 tools - write, deploy,<br>run & debug scripts</sub>
</td>
</tr>
</table>

Each page lists every tool with its tier, parameters, required scopes, and example prompts. The [complete reference](https://workspacemcp.com/docs?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=services-docs-all) covers all twelve in one place.

> 💬 **Google Chat** needs a one-time Chat app configuration and a Workspace account - see the [Chat setup FAQ](https://workspacemcp.com/welcome/faq?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=services-chat-faq).

## Quick Start

> Set credentials → pick a launch command → connect your client. Full walkthrough with screenshots: **[workspacemcp.com/quick-start](https://workspacemcp.com/quick-start?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=quickstart-hero)**

You'll need an OAuth client from [Google Cloud Console](https://console.cloud.google.com/) in a project with the Google APIs enabled for the services you plan to use. The docs have [one-click enable links for every API](https://workspacemcp.com/docs?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=quickstart-enable-apis#authentication) plus a single `gcloud services enable` command that covers them all, and the [quick start guide](https://workspacemcp.com/quick-start?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=quickstart-inline) walks through the whole setup in about five minutes.

> Want to skip GCP/OAuth setup altogether? **[Workspace MCP Cloud](https://workspacemcp.com/workspace-mcp-cloud?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=quickstart-cloud)** gives you a private managed instance starting at $5/mo.

<details>
<summary><b>Let your coding agent do the setup</b> - paste this prompt into Claude Code or any agent with shell access</summary>

<br>

The agent runs every `gcloud` step and checks its own work. Google has no CLI or API for the consent screen or a standard OAuth client, so it hands you two short console steps and gives you the exact links. The prompt tells it never to read or repeat your client secret.

```text
Set up the Google Workspace MCP server (https://github.com/taylorwilsdon/google_workspace_mcp) on this machine. Use the gcloud CLI for everything it supports, check each step, and stop and ask me when something fails or needs a decision.

Ask me first, all at once:
1. A new Google Cloud project or an existing one (list mine with `gcloud projects list`).
2. Which services: gmail, drive, calendar, docs, sheets, slides, forms, tasks, contacts, chat, search, appscript (default: gmail drive calendar docs sheets).
3. Which tool tier (core, extended, complete) and whether to run read-only.
4. Which MCP client to connect (default: this one).

Safety rules for the whole run:
- Show me every command that creates or changes something before you run it. Read-only commands are fine.
- Never print, echo, log or paste the OAuth client secret, and never ask me to paste it into chat. Don't open the client secret file with a file-reading tool; only use the commands below that print the client ID and client type.
- Change only the project I picked. Don't touch billing, IAM roles, org policies or service accounts, and don't create keys.
- Don't put credentials in any git repository or in a file another process can read.

Steps:
1. Check that `gcloud` and `uv` are installed and that `gcloud auth list` shows an active account. If I need to log in, tell me to run `! gcloud auth login` myself, since it opens a browser.
2. Create the project if I picked a new one (`gcloud projects create <PROJECT_ID>`). Pass `--project <PROJECT_ID>` to every gcloud command from here on instead of running `gcloud config set project`, so my default project stays unchanged.
3. Enable the APIs for my services in a single `gcloud services enable --project <PROJECT_ID>` call: gmail.googleapis.com, drive.googleapis.com (drive, docs, sheets, slides, appscript), calendar-json.googleapis.com, docs.googleapis.com, sheets.googleapis.com, slides.googleapis.com, forms.googleapis.com, tasks.googleapis.com, people.googleapis.com (contacts, chat), chat.googleapis.com, customsearch.googleapis.com (search), script.googleapis.com (appscript). Confirm with `gcloud services list --enabled --project <PROJECT_ID>`. If I chose appscript, also tell me to open https://script.google.com/home/usersettings and turn on "Google Apps Script API". Warn me first that the switch is per user but applies to every app I authorize, not just this server, and that gcloud can't set it.
4. Console step: send me to https://console.cloud.google.com/auth/overview?project=<PROJECT_ID> to set up the consent screen. Audience is Internal if my account belongs to a Google Workspace organization, otherwise External, with my email added as a test user under Audience. Tell me that External apps in Testing status get refresh tokens that expire after 7 days. If I chose chat, also point me to the one-time Chat app configuration in https://workspacemcp.com/welcome/faq. Wait until I say it's done.
5. Console step: send me to https://console.cloud.google.com/auth/clients/create?project=<PROJECT_ID> to create a client with application type "Desktop app", download its JSON, and tell you the downloaded file's path. Wait for the path.
6. Run `mkdir -p ~/.config/workspace-mcp && chmod 700 ~/.config/workspace-mcp`, move the file to ~/.config/workspace-mcp/client_secret.json (ask me before replacing one that is already there), and `chmod 600` it. Check it without showing the secret: `python3 -c 'import json,sys; d=json.load(open(sys.argv[1])); k=next(iter(d)); print(k, d[k]["client_id"])' ~/.config/workspace-mcp/client_secret.json`. The type should be "installed" and the client ID should end in .apps.googleusercontent.com.
7. Start the server over streamable HTTP with OAuth 2.1. Check that nothing is listening on port 8000, then give me this command to run in a separate terminal that I leave open: `env -u GOOGLE_OAUTH_CLIENT_ID -u GOOGLE_OAUTH_CLIENT_SECRET PORT=8000 MCP_ENABLE_OAUTH21=true WORKSPACE_MCP_HOST=127.0.0.1 GOOGLE_CLIENT_SECRET_PATH=~/.config/workspace-mcp/client_secret.json uvx workspace-mcp --transport streamable-http --tool-tier <tier> --tools <services>`, plus `--read-only` if I chose it. If I chose search, first tell me that Google has closed the Custom Search JSON API to new customers and discontinues it on January 1, 2027 (https://developers.google.com/custom-search/v1/overview), and ask whether to drop search. If I keep it, tell me to create the API key and Programmable Search Engine myself, run `read -rs GOOGLE_PSE_API_KEY && export GOOGLE_PSE_API_KEY` (fish: `read -gsx GOOGLE_PSE_API_KEY`) in the terminal that will run the server, before the launch command, so the key stays out of shell history, and add `GOOGLE_PSE_ENGINE_ID=<id>` before `uvx`; never ask me for the key. Don't start it as your own background job, since it would stop when this session ends, and don't install a launchd or systemd service unless I ask. When I say it's running, check that `curl -s http://localhost:8000/health` reports "healthy", then register it with my MCP client. For Claude Code: `claude mcp add --scope user --transport http workspace-mcp http://localhost:8000/mcp`. For other clients, follow https://workspacemcp.com/guides.
8. Verify: have me restart or reconnect the client and sign in with Google in the browser (in Claude Code, run `/mcp` and choose workspace-mcp). Then call one read-only tool, such as listing my calendars or searching my Drive.

Finish with a short report: project ID, APIs enabled, where the credentials file is, the command that starts the server (it must be running whenever I use the tools), the client config you changed, the tool call that proved it works, and anything I still need to do.
```

</details>

> **Agentic OAuth clients:** this server only calls Google's REST APIs, so your OAuth client does not need Google's "Use this client for an AI-powered agent" setting. If your organization wants agent traffic labeled for admin controls, create a separate client with that setting enabled; it can't be changed on an existing client after November 12, 2026.

<table>
<tr>
<td valign="top" width="50%">

**Confidential Client**

```bash
# 1. Credentials
export GOOGLE_OAUTH_CLIENT_ID="..."
export GOOGLE_OAUTH_CLIENT_SECRET="..."

# 2. Launch - pick a tier
uvx workspace-mcp --tool-tier core       # essential tools
uvx workspace-mcp --tool-tier extended   # core + management ops
uvx workspace-mcp --tool-tier complete   # everything

# Or cherry-pick services
uvx workspace-mcp --tools gmail drive calendar
```

</td>
<td valign="top" width="50%">

**OAuth 2.1 (PKCE)**

```bash
# 1. Credentials - MCP clients connect with PKCE and no
#    secret, but Google still requires one server-side
export MCP_ENABLE_OAUTH21=true
export GOOGLE_OAUTH_CLIENT_ID="..."
export GOOGLE_OAUTH_CLIENT_SECRET="..."
#    Alternatively, point GOOGLE_CLIENT_SECRET_PATH at a client_secret.json
#    that contains the client id and secret (env vars take precedence).
export WORKSPACE_MCP_PORT=8000
export GOOGLE_OAUTH_REDIRECT_URI="http://localhost:${WORKSPACE_MCP_PORT}/oauth2callback"
export OAUTHLIB_INSECURE_TRANSPORT=1

# 2. Launch - OAuth 2.1 requires HTTP transport
uvx workspace-mcp --transport streamable-http --tool-tier core
```

</td>
</tr>
</table>

**Tool tiers** keep context windows lean: `core` is the essential set, `extended` adds management operations, `complete` loads everything. Combine with `--tools <service> ...`, `--read-only`, or per-service `--permissions`, and subtract individual tools with `--disabled-tools <name> ...` - details in the [server modes docs](https://workspacemcp.com/docs?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=tiers-server-modes#server-modes).

**Per-request toolsets** let HTTP clients sharing one server see different tools, using the same headers as the GitHub MCP server. `X-MCP-Toolsets` takes comma-separated service names (the `--tools` names, e.g. `gmail,drive`) and `X-MCP-Tools` takes comma-separated tool names (e.g. `search_gmail_messages`); when both are sent the request gets the union. Names ignore case and whitespace, unknown names match nothing, and a blank or missing header leaves the tool list unchanged. Headers only narrow what the server already loaded: a tool removed by the tier, `--tools`, `--read-only`, `--permissions` or `--disabled-tools` stays unavailable, and calls to tools outside the request's selection fail as unknown tools.

## Connect Your Client

**Claude Desktop, web & mobile** - run the server in HTTP mode and add it as a **Connector** (Settings → Connectors → Add custom connector). This is the recommended path; the [Connector guide](https://workspacemcp.com/guides/claude-connectors?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=clients-connectors) has step-by-step screenshots. Legacy stdio configuration remains available for clients without Connector support - see the [FAQ](https://workspacemcp.com/welcome/faq?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=clients-connectors-faq).

**Claude Code**

```bash
# Start the server in HTTP mode, then:
claude mcp add --transport http workspace-mcp http://localhost:8000/mcp

# Optional: install the bundled skill for better Workspace tool routing
ln -s "$(pwd)/skills/managing-google-workspace" ~/.claude/skills/managing-google-workspace
```

**ChatGPT** - connect via Developer Mode with the [ChatGPT guide](https://workspacemcp.com/guides/chatgpt-developer-mode?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=clients-chatgpt).

**Antigravity & Gemini CLI** - install straight from this repo. Both ask for your Google OAuth client ID and secret, then run the server over stdio with `uvx workspace-mcp`. Antigravity installs the plugin switched off: turn it on from `/plugin` or Customizations to enter the credentials.

```bash
agy plugin install https://github.com/taylorwilsdon/google_workspace_mcp
gemini extensions install https://github.com/taylorwilsdon/google_workspace_mcp
```

**VS Code, LM Studio, Open WebUI, and everything else** - any MCP client works over streamable HTTP (recommended) or stdio. Client-specific walkthroughs live in the [guides](https://workspacemcp.com/guides?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=clients-guides) and [FAQ](https://workspacemcp.com/welcome/faq?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=clients-guides-faq).

## CLI

`workspace-cli` lists and calls tools against a running server with encrypted, disk-backed OAuth token caching - authenticate once, script forever:

```bash
uv run workspace-cli list
uv run workspace-cli call search_gmail_messages query="is:unread" max_results=5
```

Install globally with `uv tool install .` from this repo. ⚠️ Don't use `uvx workspace-cli` - an abandoned PyPI package squats that name.

## Deployment & Advanced Configuration

Everything you need to run this in production lives in two places. The [documentation](https://workspacemcp.com/docs?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-docs) covers auth modes and server configuration:

- **[OAuth 2.1 multi-user auth](https://workspacemcp.com/docs?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-oauth21#authentication)** - bearer tokens, required for remote or shared HTTP endpoints
- **[Stateless container mode](https://workspacemcp.com/docs?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-stateless#authentication)** - zero disk writes for locked-down deployments
- **[OAuth proxy storage backends](https://workspacemcp.com/docs?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-proxy-storage#authentication)** - memory, disk, or Valkey/Redis for distributed setups
- **[External OAuth provider mode](https://workspacemcp.com/docs?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-external-oauth#authentication)** - bring your own auth server, validate bearer tokens only
- **[Service accounts with domain-wide delegation](https://workspacemcp.com/docs?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-service-accounts#authentication)** - per-request user impersonation with an optional domain allowlist
- **[Trusted-gateway identity](https://workspacemcp.com/docs/deployment/gateway-identity?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-gateway-identity)** - proxy-verified per-user isolation with Pomerium, Cloudflare Access, oauth2-proxy, or any JWKS-verifiable gateway
- **[OpenTelemetry tracing](https://workspacemcp.com/docs?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-otel#server-modes)** - optional, off unless you configure an OTLP endpoint
- **Docker** - `docker build -t workspace-mcp . && docker run -p 8000:8000 workspace-mcp`

The **[Advanced Deployment guide](https://workspacemcp.com/docs/deployment?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-advanced)** covers self-hosting specifics: reverse proxy setup with `WORKSPACE_EXTERNAL_URL` (including the nginx `Origin: null` consent workaround, the `WORKSPACE_MCP_ALLOW_NULL_ORIGIN_CONSENT` escape hatch, and the `Referrer-Policy` pitfall), origin validation and VS Code webview allowlisting, credential store backends (local directory or GCS with CMEK enforcement), and the **[complete environment variable reference](https://workspacemcp.com/docs/deployment?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-env-vars#environment-variables)**.

Production tuning is all environment variables; the names below link to their reference entries.

- **Google API requests:** [`WORKSPACE_MCP_GOOGLE_API_WORKERS`](https://workspacemcp.com/docs/deployment?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-env-vars#WORKSPACE_MCP_GOOGLE_API_WORKERS), [`WORKSPACE_MCP_GOOGLE_API_TIMEOUT_SECONDS`](https://workspacemcp.com/docs/deployment?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-env-vars#WORKSPACE_MCP_GOOGLE_API_TIMEOUT_SECONDS)
- **External OAuth token validation:** [`WORKSPACE_MCP_TOKEN_VALIDATION_WORKERS`](https://workspacemcp.com/docs/deployment?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-env-vars#WORKSPACE_MCP_TOKEN_VALIDATION_WORKERS), [`WORKSPACE_MCP_TOKEN_VALIDATION_CACHE_TTL`](https://workspacemcp.com/docs/deployment?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-env-vars#WORKSPACE_MCP_TOKEN_VALIDATION_CACHE_TTL)
- **Memory ceilings:** [`WORKSPACE_MCP_MAX_FILE_BYTES`](https://workspacemcp.com/docs/deployment?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-env-vars#WORKSPACE_MCP_MAX_FILE_BYTES), [`WORKSPACE_MCP_STATELESS_INLINE_MAX_BYTES`](https://workspacemcp.com/docs/deployment?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-env-vars#WORKSPACE_MCP_STATELESS_INLINE_MAX_BYTES), [`WORKSPACE_MCP_MAX_OFFICE_XML_BYTES`](https://workspacemcp.com/docs/deployment?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-env-vars#WORKSPACE_MCP_MAX_OFFICE_XML_BYTES)
- **Resident memory on Linux:** the Docker image sets glibc's `MALLOC_MMAP_THRESHOLD_=131072`, so memory freed after a large response goes back to the OS and a long-running container stays near its startup size. Set the same variable when running outside the image on a glibc system; override it with `docker run -e` to choose another threshold.
- **Text returned per call:** `get_drive_file_content` returns long content a page at a time by default, so a long file does not fill the model's context. `WORKSPACE_MCP_MAX_CONTENT_CHARS` sets the page size (default `40000`; `0` returns whole content by default). Each page ends with a note giving the `offset` to read on from. This is only the default: a client can always pass `full_content=true` to get the whole file in one call. Text being read page by page is kept in memory for ten minutes so later pages are not downloaded again, within `WORKSPACE_MCP_PAGED_CONTENT_CACHE_BYTES` per process (default `33554432`, 32 MiB; `0` keeps nothing).
- **Calendar notification cap:** `WORKSPACE_MCP_CALENDAR_MAX_SEND_UPDATES` (`none`, `externalOnly` or `all`) caps the emails Google sends to attendees when `manage_event` creates, updates, deletes, moves or RSVPs. A requested or default level above the cap is lowered to it; a stricter one is kept. It does not cover email reminders, calendar sharing or auto-declines, and Google may still send some emails at `none`. Unset, there is no cap; an invalid value fails startup.
- **Gmail quoted and forwarded times:** `WORKSPACE_MCP_GMAIL_TIMEZONE`, an IANA zone such as `Europe/London`, shows the time in a reply's "On <date>, X wrote:" line and a forward's `Date:` line in that zone, as Gmail web shows the reader's own. It applies to every account on the server, and replies with attachments keep the raw `Date` header. Unset, the sender's own offset is kept; an invalid zone fails startup.
- **Sessions and health probes:** [`WORKSPACE_MCP_SESSION_IDLE_TIMEOUT`](https://workspacemcp.com/docs/deployment?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-env-vars#WORKSPACE_MCP_SESSION_IDLE_TIMEOUT), [`WORKSPACE_MCP_READINESS_TIMEOUT_SECONDS`](https://workspacemcp.com/docs/deployment?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-env-vars#WORKSPACE_MCP_READINESS_TIMEOUT_SECONDS)
- **Several instances behind a load balancer:** `WORKSPACE_MCP_STATELESS_HTTP=true` serves streamable HTTP without MCP sessions, so any instance can answer any request, including from clients on the older session-based protocol. Unlike `WORKSPACE_MCP_STATELESS_MODE`, it keeps the configured auth mode and persistence; state that must survive between requests (OAuth proxy storage, for example) needs a shared backend such as Valkey. `WORKSPACE_MCP_SESSION_IDLE_TIMEOUT` has no effect with it on.
- **DNS-rebinding protection:** `WORKSPACE_MCP_ALLOWED_HOSTS`, a comma-separated list of hostnames without ports (for example `workspace-mcp,10.0.0.5`). When set, requests whose `Host` is not loopback, listed, or the host of `WORKSPACE_EXTERNAL_URL` or an allowed origin get `403`, so include every name clients and health probes use. Unset, any `Host` is accepted.
- **Outbound recipient allowlist:** `WORKSPACE_MCP_ALLOWED_RECIPIENTS`, a comma-separated list of exact addresses and `*@domain` wildcards (for example `*@mycompany.com,accountant@example.org`). When set, Gmail sends, forwards and draft sends, filter forwarding targets, Calendar attendees, RSVP comments and calendar sharing, members added to a new Chat space, and Drive grants and ownership transfers are refused unless every address matches. Domain matching is exact, so `*@mycompany.com` does not cover `user@mail.mycompany.com`. `*` allows every address and an empty value refuses every recipient. While it is set, even to `*`, domain and public sharing are refused unless `WORKSPACE_MCP_ALLOW_PUBLIC_SHARING=true`. Unset, nothing is checked. A malformed entry fails startup. Not covered: messages to existing Chat spaces, comments on Docs, Sheets and Slides, files or events placed in folders or calendars that are already shared, Drive role changes for people who already have access, notifications to existing guests when an event is deleted or moved, a series is ended, or they are removed, auto-decline messages, saving a draft (sending it is checked), and anything an Apps Script does. Disable those tools if you need a hard boundary.
- **Hosted servers without access to the caller's disk:** [`WORKSPACE_MCP_DISABLE_LOCAL_FILES`](https://workspacemcp.com/docs/deployment?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=deploy-env-vars#WORKSPACE_MCP_DISABLE_LOCAL_FILES)
  With local files disabled, `create_drive_file`, `update_drive_file` and the import tools offer `return_upload_url`: the caller PUTs the bytes to the returned URL. If the file sits in a cloud-mirrored folder (Drive for desktop), copy it to a local directory first, since mirrored paths can stall mid-upload.
- **OAuth 2.1 token refresh and lifetimes:** see [`.env.oauth21`](https://github.com/taylorwilsdon/google_workspace_mcp/blob/HEAD/.env.oauth21)
- **OAuth 2.1 consent screen:** `WORKSPACE_MCP_OAUTH_PROXY_REQUIRE_CONSENT=remember` shows the OAuth proxy's consent screen once per browser for each MCP client instead of on every authorization; cross-site navigations are still prompted. The default, `always`, prompts every time. Any other value fails startup.
- **OAuth 2.1 Google account choice:** `WORKSPACE_MCP_OAUTH_PROXY_GOOGLE_PROMPT` sets the `prompt` the OAuth proxy sends to Google's authorization endpoint (default `consent`); external provider mode ignores it. `select_account consent` shows Google's account chooser, so a user signed in to Google with another account can pick the right one, and still returns a refresh token. The only other accepted value is `consent`; anything else fails startup.

**Server instructions:** `WORKSPACE_MCP_SERVER_INSTRUCTIONS` sets the `instructions` text the server returns when a client connects. Clients that defer tools behind a search step, such as Claude Code with tool search, see only tool names and these instructions until they search, so say what the server covers and when to use it, for example `This server is the user's Google Workspace (Gmail, Calendar, Drive). Use these tools for any email, calendar, or file request.` Put the most important sentence first, since clients may truncate (Claude Code keeps the first 2,048 characters). In single-user mode, the `USER_GOOGLE_EMAIL` account context follows this text.

**Upfront tools:** `WORKSPACE_MCP_ALWAYS_LOAD_TOOLS` takes comma-separated tool names (for example `search_gmail_messages,get_events`) and sets `_meta["anthropic/alwaysLoad"]: true` on them in `tools/list`, so Claude Code always loads them instead of deferring them behind tool search; other clients ignore the key. Each one costs context on every turn, so keep the list short. Unset, no tool is marked. A malformed entry fails startup; a name that matches no registered tool is logged and skipped.

For downloads, horizontally scaled or scale-to-zero HTTP deployments (Cloud Run, Kubernetes) can stage attachments in Google Cloud Storage instead of instance-local disk, whose `/attachments/{id}` URL may reach a different instance. Install the `gcs` extra and set `WORKSPACE_MCP_FILES_GCS_BUCKET` to a bucket name; objects are written under `WORKSPACE_MCP_FILES_GCS_PREFIX` (default `attachments`) and handed out as V4 signed URLs valid for one hour, which the client fetches straight from GCS. This also lets stateless mode return download URLs instead of inline files. stdio ignores the setting, since its client reads the local file path directly. The runtime service account needs object read and write access on the bucket — `roles/storage.objectUser`, or `roles/storage.objectCreator` plus `roles/storage.objectViewer` — and, without an exported private key, `roles/iam.serviceAccountTokenCreator` on itself so URLs can be signed through IAM. Read access is not optional: a signed URL carries the signer's authority, so without `storage.objects.get` the upload and the signing both succeed while the client's download fails with `403`. Objects are not deleted by the server, so add a bucket lifecycle rule that removes them after a few hours.

## Security Best Practices

By default this server sends no data anywhere except Google's APIs, using your own OAuth client credentials - no usage reporting, analytics, license server, or SaaS dependency. MIT licensed with no CLA, no dual licensing, and no copyleft in the dependency chain. The full security posture - scope minimization, sensitive-path blocking, stateless mode - is documented at [workspacemcp.com](https://workspacemcp.com/privacy?utm_source=github.com&utm_medium=referral&utm_campaign=readme&utm_content=security-privacy).

A few things worth internalizing before you connect an LLM to your email:

- **Prompt injection is real.** Emails, docs, and events can contain hidden instructions. Only connect trusted data to an LLM, and be deliberate about which write tools you enable.
- **Never commit** `.env`, `client_secret.json`, or `.credentials/` to source control.
- **Local file reads are sandboxed** to the managed attachment directory. Broaden with `ALLOWED_FILE_DIRS` only if you trust the client and its data sources, and keep it as narrow as possible. `.env`, `.env.*`, `~/.ssh/`, `~/.aws/`, the server's credentials directory, and similar paths are blocked as a backstop, but no blocklist can cover every secret on every machine: configure the server for your environment, set `WORKSPACE_MCP_DISABLE_LOCAL_FILES=true` if you don't need local reads, and ideally run it in a sandbox (a container or dedicated user) with nothing sensitive on disk.
- **Production** deployments should use HTTPS and OAuth 2.1.

## Development

```bash
uv sync --group dev    # install deps
uv run ruff check .    # lint
uv run pytest          # test
```

Single-file service modules live in `g<service>/`, tools are registered with `@server.tool` decorators, and tiers are defined in `core/tool_tiers.yaml`. PRs welcome.

## License

MIT - see [`LICENSE`](https://github.com/taylorwilsdon/google_workspace_mcp/tree/HEAD/LICENSE). The license is 21 lines and says what it means.

_Workspace MCP is an independent open-source project and is not affiliated with, endorsed by, or sponsored by Google LLC. Google and Google Workspace are trademarks of Google LLC._

---

Validations:
[![MCP Badge](https://lobehub.com/badge/mcp/taylorwilsdon-google_workspace_mcp)](https://lobehub.com/mcp/taylorwilsdon-google_workspace_mcp)
