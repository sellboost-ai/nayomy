---
name: "mac_messages_mcp"
description: "An MCP server that securely interfaces with your iMessage database via the Model Context Protocol (MCP), allowing LLMs to query and analyze iMessage conversations. It includes robust phone number validation, attachment processing, contact management, group chat handling, and full support for sending and receiving messages."
description_tr: "iMessage veritabanınızla Model Context Protocol (MCP) üzerinden güvenli bir şekilde iletişim kuran bir MCP server'ı. LLM'lerin iMessage sohbetlerini sorgulayıp analiz etmesini sağlar ve telefon numarası doğrulaması, ek dosya işleme, kişi yönetimi, grup sohbetleri ile mesaj gönderme ve alma özelliklerini içerir."
category: "Communication"
repo: "carterlasalle/mac_messages_mcp"
stars: 350
url: "https://github.com/carterlasalle/mac_messages_mcp"
body_length: 31570
license: "MIT"
language: "Python"
homepage: "https://pypi.org/project/mac-messages-mcp/"
body_tr: |-
  # Mac Messages MCP
  
  macOS Messages uygulamasıyla etkileşim kurmak için MCP (Multiple Context Protocol) kullanan bir Python köprüsü.
  
  [![PyPI Downloads](https://static.pepy.tech/badge/mac-messages-mcp)](https://pepy.tech/projects/mac-messages-mcp)
  
  [![Trust Score](https://archestra.ai/mcp-catalog/api/badge/quality/carterlasalle/mac_messages_mcp)](https://archestra.ai/mcp-catalog/carterlasalle__mac_messages_mcp)
  [![mac_messages_mcp MCP score](https://glama.ai/mcp/servers/carterlasalle/mac_messages_mcp/badges/score.svg)](https://glama.ai/mcp/servers/carterlasalle/mac_messages_mcp)
  
  ![a-diagram-of-a-mac-computer-with-the-tex_FvvnmbaBTFeKy6F2GMlLqA_IfCBMgJARcia1WTH7FaqwA](https://github.com/user-attachments/assets/dbbdaa14-fadd-434d-a265-9e0c0071c11d)
  
  [![Verified on MseeP](https://mseep.ai/badge.svg)](https://mseep.ai/app/fdc62324-6ac9-44e2-8926-722d1157759a)
  
  
  <a href="https://glama.ai/mcp/servers/gxvaoc9znc">
    
  </a>
  
  ## Hızlı Yükleme
  
  ### Cursor Kullanıcıları İçin
  
  [![Install MCP Server](https://cursor.com/deeplink/mcp-install-light.svg)](https://cursor.com/install-mcp?name=mac-messages-mcp&config=eyJjb21tYW5kIjoidXZ4IG1hYy1tZXNzYWdlcy1tY3AifQ%3D%3D)
  
  *Mac Messages MCP'yi Cursor'a otomatik olarak eklemek için yukarıdaki düğmeye tıklayın*
  
  ### Claude Desktop Kullanıcıları İçin
  
  Kurulum talimatları için aşağıda [Integration bölümüne](#integration) bakın.
  
  ## Özellikler
  
  - **Evrensel Mesaj Gönderme**: Alıcının durumuna göre otomatik olarak iMessage veya SMS/RCS üzerinden gönderir
  - **Akıllı Geri Dönüş**: iMessage kullanılamadığında SMS'e sorunsuz geçiş (Android kullanıcıları için mükemmel)
  - **Mesaj Okuma**: macOS Messages uygulamasından son mesajları okuyun
  - **Kişi Filtrelemesi**: Mesajları belirli kişilere veya telefon numaralarına göre filtreleyin
  - **Grup Sohbeti Filtrelemesi**: `tool_get_chats`'ten sohbet kimliklerini kullanarak bir grup konuşmasını kronolojik olarak okuyun
  - **Bulanık Arama**: Mesaj içeriğinde akıllı eşleştirme ile arama yapın
  - **Ekler**: Sohbetlerde paylaşılan fotoğraflar, PDF'ler ve diğer ekleri bulun ve görüntüleyin
  - **iMessage Algılama**: Gönderilmeden önce alıcıların iMessage'a sahip olup olmadığını kontrol edin
  - **Platformlar Arası**: iPhone/Mac kullanıcıları (iMessage) ve Android kullanıcıları (SMS/RCS) ile çalışır
  
  ### Eklerle çalışmak
  
  Ek erişimi **aşamalı açıklama** kullanır — keşif ucuz, getirme ise kasıtlıdır:
  
  1. **Seviye 1 — ileti arama sırasında keşif.** `tool_get_recent_messages` ve `tool_fuzzy_search_messages`, ekleri olan mesajları `[attachments: #42 image/jpeg (invitation.jpg)]` gibi kompakt bir özet ile açıklama yapar. Kimlik daha sonra dosyayı getirmek için kullanılabilir.
  2. **Seviye 2 — ek-öncelikli arama.** `tool_search_attachments(start_date, end_date, contact, mime_type, limit)` yalnızca meta veriler (kimlik, MIME türü, dosya adı, boyut, gönderici) döndürür — "2026 yılının Nisan ayında Elizabeth'in gönderdiği tüm görselleri bul" gibi işlemler için ileti metnini taramadan faydalı.
  3. **Seviye 3 — getir.** `tool_get_attachment(attachment_id)` dosyayı döndürür. Görüntü MIME türleri satır içine alınır (HEIC doğrudan görüntülenebilmesi için PNG'ye dönüştürülür). PDF'ler, video ve ses, aracının kendi araçları ile okuyabileceği bir dosya sistemi yolu olarak döndürülür. Satır içi görüntü baytları, bağlam şişkinliğini önlemek için varsayılan olarak 5MB ile sınırlandırılır; büyük görüntüler yol dönüşüne geri döner.
  
  Stickers, bağlantı önizleme "balon" yükleri ve `.pluginPayloadAttachment` konteynerları varsayılan olarak filtrelenir.
  
  ### Alıcı formatları
  
  Doğrudan göndermeler için, E.164 telefon numaraları `+14155551234` gibi önde gelen `+` ile en güvenilir formattır. Ülke kodu olan düz rakamlı telefon numaraları gönderilmeden önce normalleştirilir ve 10 haneli ABD numaraları `+1...` olarak gönderilir. `tool_find_contact` telefon eşleşmelerini aynı gönderme-hazır formatta döndürür.
  
  ## Ön Koşullar
  
  - macOS (macOS 11+ üzerinde test edildi)
  - Python 3.10+
  - **uv paket yöneticisi**
  
  ### uv Yükleme
  
  Mac'teyseniz, Homebrew kullanarak uv'yi yükleyin:
  
  ```bash
  brew install uv
  ```
  
  Aksi takdirde, [uv web sitesindeki](https://github.com/astral-sh/uv) yükleme talimatlarını izleyin.
  
  ⚠️ **uv yüklemeden devam etmeyin**
  
  ## Yükleme
  
  ### Tam Disk Erişim İzni
  
  ⚠️ Bu uygulama, terminale veya uygulamaya Messages veritabanına erişmek için **Tam Disk Erişim** izni gerektirir.
  
  Tam Disk Erişim vermek için:
  1. **Sistem Tercihleri/Ayarları** > **Güvenlik & Gizlilik/Gizlilik** > **Tam Disk Erişim**'i açın
  2. Değişiklik yapmak için kilit simgesine tıklayın
  3. Terminal uygulamanızı (Terminal, iTerm2, vb.) veya Claude Desktop/Cursor'ı listeye ekleyin
  4. İzin verdikten sonra terminali veya uygulamayı yeniden başlatın
  
  ## Entegrasyon
  
  ### Claude Desktop Entegrasyonu
  
  #### Seçenek 1: Claude Desktop Uzantısı
  
  Bu repo, Claude Desktop'ın tek tıkla uzantı akışı için MCPB uyumlu `manifest.json` içerir.
  
  ```bash
  yarn global add @anthropic-ai/mcpb
  mcpb pack
  ```
  
  Oluşturulan `.mcpb` dosyasını Claude Desktop **Ayarları** > **Uzantılar** > **Gelişmiş ayarlar** > **Uzantı Yükle...**'den yükleyin.
  
  Claude Desktop veya uzantıyı paketlemek/çalıştırmak için kullanılan terminal, Messages'ı okumak için hala Tam Disk Erişim'e ihtiyaç duyar.
  
  #### Seçenek 2: Manuel Yapılandırma
  
  1. **Claude** > **Ayarlar** > **Geliştirici** > **Yapılandırma Düzenle** > **claude_desktop_config.json**'a gidin
  2. Aşağıdaki yapılandırmayı ekleyin:
  
  ```json
  {
      "mcpServers": {
          "messages": {
              "command": "uvx",
              "args": [
                  "mac-messages-mcp"
              ]
          }
      }
  }
  ```
  
  ### Cursor Entegrasyonu
  
  #### Seçenek 1: Tek Tıkla Yükleme (Önerilir)
  
  [![Install MCP Server](https://cursor.com/deeplink/mcp-install-light.svg)](https://cursor.com/install-mcp?name=mac-messages-mcp&config=eyJjb21tYW5kIjoidXZ4IG1hYy1tZXNzYWdlcy1tY3AifQ%3D%3D)
  
  #### Seçenek 2: Manuel Kurulum
  
  **Cursor Ayarları** > **MCP**'ye gidin ve bunu komut olarak yapıştırın:
  
  ```
  uvx mac-messages-mcp
  ```
  
  ⚠️ MCP sunucusunun yalnızca bir örneğini çalıştırın (Cursor veya Claude Desktop'ta), her ikisini de değil
  
  ### Docker Konteyner Entegrasyonu
  
  Docker konteynerinden `mac-messages-mcp`'ye bağlanmanız gerekiyorsa, stdio tabanlı sunucuyu HTTP'ye bağlamak için `mcp-proxy` paketini kullanmanız gerekir.
  
  Bu repository ayrıca katalog kontrolleri ve konteyner derlemesi için bir `Dockerfile` içerir:
  
  ```bash
  docker build -t mac-messages-mcp .
  ```
  
  Messages.app otomasyonu yalnızca macOS özel olup, Linux konteyneri içinde çalışmaz. Konteyner kullanımı birincil olarak MCP katalog uyumluluğu ve takılı veriler ile salt okunur veritabanı deneyleri içindir.
  
  #### Kurulum Talimatları
  
  1. **macOS ana makinenize mcp-proxy yükleyin:**
  ```bash
  npm install -g mcp-proxy
  ```
  
  2. **Proxy sunucusunu başlatın:**
  ```bash
  # Yayınlanan sürümü kullanarak
  npx mcp-proxy uvx mac-messages-mcp --port 8000 --host 0.0.0.0
  
  # Veya sorunlarla karşılaşırsanız yerel geliştirmeyi kullanarak
  npx mcp-proxy uv run python -m mac_messages_mcp.server --port 8000 --host 0.0.0.0
  ```
  
  3. **Docker'dan bağlantı kurun:**
  Docker konteyneriniz artık şu adreslere bağlanabilir:
  - URL: `http://host.docker.internal:8000/mcp` (macOS/Windows'ta)
  - URL: `http://<host-ip>:8000/mcp` (Linux'ta)
  
  4. **Docker Compose örneği:**
  ```yaml
  version: '3.8'
  services:
    your-app:
      image: your-image
      environment:
        MCP_MESSAGES_URL: "http://host.docker.internal:8000/mcp"
      extra_hosts:
        - "host.docker.internal:host-gateway"  # Linux ana makineler için
  ```
  
  5. **Birden fazla MCP sunucusu çalıştırma:**
  ```bash
  # Terminal 1 - Messages MCP, port 8001'de
  npx mcp-proxy uvx mac-messages-mcp --port 8001 --host 0.0.0.0
  
  # Terminal 2 - Başka bir MCP sunucusu, port 8002'de
  npx mcp-proxy uvx another-mcp-server --port 8002 --host 0.0.0.0
  ```
  
  **Not:** `0.0.0.0`'a bağlanmak, hizmeti tüm ağ arayüzlerine maruz bırakır. Üretimde, daha kısıtlayıcı ana bilgisayar bağlamalarını ve kimlik doğrulama eklemeyi göz önünde bulundurun.
  
  
  ### Seçenek 1: PyPI'den Yükleme
  
  ```bash
  uv pip install mac-messages-mcp
  ```
  
  ### Seçenek 2: Kaynaktan Yükleme
  
  ```bash
  # Deposu klonlayın
  git clone https://github.com/carterlasalle/mac_messages_mcp.git
  cd mac_messages_mcp
  
  # Bağımlılıkları yükleyin
  uv install -e .
  ```
  
  
  ## Kullanım
  
  ### Akıllı Mesaj Teslimi
  
  Mac Messages MCP, farklı platformlar arasında ileti teslimini otomatik olarak yönetir:
  
  - **iMessage Kullanıcıları** (iPhone, iPad, Mac): iMessage üzerinden gönderilen mesajlar
  - **Android Kullanıcıları**: Mesajlar otomatik olarak SMS/RCS'ye geri döner
  - **Karışık Gruplar**: Her alıcı için optimal teslim yöntemi seçilir
  
  ```python
  # iPhone kullanıcısına gönder - iMessage kullanır
  send_message("+1234567890", "Hey! This goes via iMessage")
  
  # Android kullanıcısına gönder - otomatik olarak SMS kullanır
  send_message("+1987654321", "Hey! This goes via SMS") 
  
  # Gönderilmeden önce teslim yöntemini kontrol et
  check_imessage_availability("+1234567890")  # Kullanılabilirlik durumunu döndürür
  ```
  
  ### Modül Olarak
  
  ```python
  from mac_messages_mcp import get_recent_messages, send_message
  
  # Son mesajları al
  messages = get_recent_messages(hours=48)
  print(messages)
  
  # Mesaj gönder (iMessage veya SMS'i otomatik olarak seçer)
  result = send_message(recipient="+1234567890", message="Hello from Mac Messages MCP!")
  print(result)  # iMessage veya SMS aracılığıyla gönderilip gönderilmediğini gösterir
  ```
  
  ### Komut Satırı Aracı Olarak
  
  ```bash
  # MCP sunucusunu doğrudan çalıştır
  mac-messages-mcp
  ```
  
  ## Geliştirme
  
  ### Sürüm Oluşturma
  
  Bu proje anlamsal sürümü kullanır. Sürüm sisteminin nasıl çalıştığı ve yeni sürümleri nasıl yayınlayacağınız hakkında ayrıntılar için [VERSIONING.md](https://github.com/carterlasalle/mac_messages_mcp/blob/HEAD/VERSIONING.md)'ye bakın.
  
  Sürümü güncellemek için:
  
  ```bash
  python scripts/bump_version.py [patch|minor|major]
  ```
  
  ## Güvenlik Notları
  
  Bu uygulama, kişisel iletişimleri içeren Messages veritabanına doğrudan erişir. Lütfen bunu sorumlu bir şekilde kullanın ve uygun izinlere sahip olduğunuzdan emin olun.
  
  [![MseeP.ai Security Assessment Badge](https://mseep.net/pr/carterlasalle-mac-messages-mcp-badge.png)](https://mseep.ai/app/carterlasalle-mac-messages-mcp)
  
  ## Lisans
  
  MIT
  
  ## Katkıda Bulunma
  
  Katkılar memnuniyetle karşılanır! Lütfen bir Pull Request göndermekten çekinmeyin.
  
  ## Yıldız Tarihi
  
  [![Star History Chart](https://api.star-history.com/svg?repos=carterlasalle/mac_messages_mcp&type=Date)](https://www.star-history.com/#carterlasalle/mac_messages_mcp&Date)
---

<div align="center">

# Mac Messages MCP

**Read, search, and send macOS Messages from any local MCP client.**

[![PyPI](https://img.shields.io/pypi/v/mac-messages-mcp?logo=pypi&logoColor=white)](https://pypi.org/project/mac-messages-mcp/)
[![Python](https://img.shields.io/pypi/pyversions/mac-messages-mcp?logo=python&logoColor=white)](https://pypi.org/project/mac-messages-mcp/)
[![CI](https://github.com/carterlasalle/mac_messages_mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/carterlasalle/mac_messages_mcp/actions/workflows/ci.yml)
[![Downloads](https://static.pepy.tech/badge/mac-messages-mcp)](https://pepy.tech/project/mac-messages-mcp)
[![macOS](https://img.shields.io/badge/macOS-only-000000?logo=apple&logoColor=white)](#quick-start)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/carterlasalle/mac_messages_mcp/tree/HEAD/LICENSE)

[Quick start](#quick-start) · [Available tools](#available-tools) · [Agent skill](#agent-skill) · [Command-line interface](#command-line-interface) · [Security](https://github.com/carterlasalle/mac_messages_mcp/blob/HEAD/SECURITY.md) · [Changelog](https://github.com/carterlasalle/mac_messages_mcp/blob/HEAD/CHANGELOG.md)

</div>

Use Claude, Codex, Cursor, VS Code, or any local MCP client to search, read, and
send messages through the macOS Messages app.

Mac Messages MCP runs locally on your Mac. It opens the Messages and Contacts
databases read-only, returns only the data a client asks for, and uses
Messages.app automation only when the client explicitly calls the send tool.

> [!IMPORTANT] This server is macOS-only. Reading messages requires Full Disk
> Access. Sending requires a Mac signed into Messages plus permission for the
> launching app to automate Messages.

For a long-lived local HTTP server, see [local HTTP server](https://github.com/carterlasalle/mac_messages_mcp/blob/HEAD/docs/http-server.md).
For remote clients, see [Streamable HTTP with JWTs](https://github.com/carterlasalle/mac_messages_mcp/blob/HEAD/docs/remote.md).

## How it works

```mermaid
flowchart LR
    A[MCP client] -->|stdio| B[mac-messages-mcp]
    B --> C{Tool call}
    C -->|read tools| D[(chat.db read-only)]
    C -->|read tools| E[(AddressBook read-only)]
    C -->|send tools| F[Messages.app]
    F --> G[Recipient]
    D --> H[Untrusted-output boundary]
    E --> H
    H --> A
```

Everything the client reads comes from the local SQLite databases, opened
read-only. Replies go back to your MCP client. Outgoing texts go through
Messages.app on explicit request. The server marks message and contact text
as untrusted before returning it to the model.

## Capabilities

| Area | What Mac Messages MCP provides |
|---|---|
| Reading | Recent messages across all conversations or filtered by contact, group chat, date range, or unread state; paging with `limit`/`offset` and forward-cursor reads |
| Conversations | Every conversation (1:1, business, and group) with kind, message and unread counts, last activity, and a blocking wait for new messages |
| Search | Fuzzy message-body search across a time window or all history, scoped to a contact or conversation |
| Context | Per-message service (iMessage/SMS/RCS), unread and delivery state, tapbacks, and threaded replies |
| Contacts | Fuzzy contact lookup by approximate name, send-ready phone numbers, and contact creation |
| Group chats | Named group chat discovery with stable chat IDs reused for reads and sends |
| Sending | iMessage with SMS/RCS fallback, file attachments, required human approval through MCP elicitation, and iMessage reachability checks |
| Scheduling | Queue a message for later delivery while the server process stays alive |
| Attachments | Metadata search, best-effort text/PDF content search (PDF/OCR opt-in), inline images (HEIC conversion opt-in), and local paths for larger or non-image files |
| Diagnostics | Messages and Contacts database permission checks from inside the MCP client |
| Privacy | Read-only SQLite access, no message archive of its own, and a structural untrusted-output boundary |

## Quick start

### 1. Install `uv`

```bash
brew install uv
```

Confirm that the launcher is available:

```bash
uvx --version
```

Python 3.11 or newer is required. `uvx` can provision a compatible Python and
installs Mac Messages MCP in an isolated environment, so you do not need to
create a virtual environment first.

### 2. Grant macOS permissions

Open **System Settings → Privacy & Security → Full Disk Access** and enable the
app that will launch the MCP server:

- Claude Desktop, Cursor, VS Code, or the ChatGPT desktop app when configured in
  that app
- Terminal, iTerm2, Ghostty, or another terminal when using Claude Code or Codex
  CLI from that terminal

Quit and reopen the app after changing Full Disk Access. On the first contact
lookup or send, macOS may separately ask for access to Contacts or permission to
control Messages. Allow those prompts.

Also make sure Messages.app is open, signed in, and already able to send a
normal message.

### 3. Add the server to your MCP client

The server command is the same everywhere:

```text
uvx mac-messages-mcp
```

Choose your client below.

#### Claude Desktop

Open **Claude → Settings → Developer → Edit Config**, then add:

```json
{
  "mcpServers": {
    "mac-messages": {
      "command": "uvx",
      "args": ["mac-messages-mcp"]
    }
  }
}
```

Preserve any other servers already in `claude_desktop_config.json`, save the
file, and restart Claude Desktop.

Claude Desktop also supports installable `.mcpb` extensions. See
[Build the Claude Desktop extension](#build-the-claude-desktop-extension) if you
want to package this repository as one.

#### Claude Code

Add it once at user scope so it is available in every project:

```bash
claude mcp add --transport stdio --scope user mac-messages -- uvx mac-messages-mcp
```

Verify it:

```bash
claude mcp get mac-messages
```

Inside Claude Code, run `/mcp` to inspect the connection and tools.

#### Codex CLI, Codex IDE extension, and ChatGPT desktop app

Codex clients on the same Mac share MCP configuration. Add the server with:

```bash
codex mcp add mac-messages -- uvx mac-messages-mcp
```

Then verify it:

```bash
codex mcp list
```

You can also add it directly to `~/.codex/config.toml`:

```toml
[mcp_servers.mac-messages]
command = "uvx"
args = ["mac-messages-mcp"]
```

Restart the desktop app or IDE extension after changing the configuration. In
Codex CLI, use `/mcp` to view the active server.

#### Cursor

[![Install MCP Server](https://cursor.com/deeplink/mcp-install-light.svg)](https://cursor.com/install-mcp?name=mac-messages-mcp&config=eyJjb21tYW5kIjoidXZ4IG1hYy1tZXNzYWdlcy1tY3AifQ%3D%3D)

Or open **Cursor Settings → Tools & MCP → New MCP Server** and use:

```json
{
  "mcpServers": {
    "mac-messages": {
      "command": "uvx",
      "args": ["mac-messages-mcp"]
    }
  }
}
```

Restart the server from Cursor's MCP settings after saving.

#### VS Code / GitHub Copilot

Open the Command Palette and run **MCP: Add Server**. Choose **Command
(stdio)**, enter `uvx` as the command, add `mac-messages-mcp` as the argument,
and install it globally.

Or add it from a terminal:

```bash
code --add-mcp '{"name":"mac-messages","command":"uvx","args":["mac-messages-mcp"]}'
```

The equivalent user or workspace `mcp.json` entry is:

```json
{
  "servers": {
    "mac-messages": {
      "type": "stdio",
      "command": "uvx",
      "args": ["mac-messages-mcp"]
    }
  }
}
```

> [!NOTE] VS Code uses a top-level `servers` object. Claude Desktop and Cursor
> use `mcpServers`.

#### Other stdio MCP clients

Use this generic server definition:

```json
{
  "command": "uvx",
  "args": ["mac-messages-mcp"]
}
```

If a GUI client reports that `uvx` cannot be found, run `which uvx` in Terminal
and replace `"uvx"` with the returned absolute path. Homebrew commonly installs
it at `/opt/homebrew/bin/uvx` on Apple silicon and `/usr/local/bin/uvx` on Intel
Macs.

#### Optional: run over HTTP on this Mac

Experimental: run one long-lived local stateless server that clients reach by
URL and token, with macOS privacy access granted to that process only. Not
production-grade; local use only. HTTP uses MCP protocol `2026-07-28`
stateless JSON responses; sends over HTTP require that protocol for
multi-round-trip approval, and `contact:N` selectors are refused over HTTP
(pass a phone number or email directly). Setup script, launchd, and client
config: [docs/http-server.md](https://github.com/carterlasalle/mac_messages_mcp/blob/HEAD/docs/http-server.md).

### 4. Verify the connection

Ask your client to call `tool_check_db_access`, then `tool_check_addressbook`.
Once both succeed, try prompts such as:

```text
Show me my messages from the last two hours.
```

```text
Find messages from Carter about dinner in the last 30 days.
```

```text
Find PDFs sent to me this month, but do not open any yet.
```

```text
Find Jordan in my contacts and draft a message saying I am running 10 minutes
late. Do not send it until I confirm.
```

The first `uvx` launch can take longer while it downloads and caches Python
dependencies.

### 5. Optional: set the phone number region

Phone numbers written in national format (`06 39 98 00 01`, `(415) 555-1234`)
have to be expanded to E.164 before they can be matched against the Messages
database, and that expansion needs to know which country they belong to. The
server reads your Mac's own region setting for this, so on a correctly
configured Mac there is nothing to do.

Set `MAC_MESSAGES_REGION` to an [ISO 3166-1 alpha-2][iso3166] code when your
numbers belong to a different region than your Mac is configured for — a French
SIM on a Mac set to `en_US`, say:

```json
{
  "mcpServers": {
    "mac-messages": {
      "command": "uvx",
      "args": ["mac-messages-mcp"],
      "env": { "MAC_MESSAGES_REGION": "FR" }
    }
  }
}
```

For Claude Code:

```bash
claude mcp add --transport stdio --scope user \
  --env MAC_MESSAGES_REGION=FR \
  mac-messages -- uvx mac-messages-mcp
```

The region is resolved once at startup, so restart the server after changing
it. Resolution order: `MAC_MESSAGES_REGION`, then the macOS `AppleLocale`
preference, then `LC_ALL` / `LC_CTYPE` / `LANG`, then `US`. Numbers already
written in E.164 (`+33639980001`) are never reinterpreted and need none of
this.

[iso3166]: https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2

## Available tools

<!-- markdownlint-disable MD013 -->

| Tool                               | Purpose                                                                                                             | Side effect                     |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `tool_get_recent_messages`         | Read recent messages, filtered by contact, group chat ID, date range, or unread state; page with `limit`/`offset`    | Read-only                       |
| `tool_fuzzy_search_messages`       | Search message bodies by approximate text match, scoped to a contact or chat; defaults to 30 days, or `hours=0`     | Read-only                       |
| `tool_list_conversations`          | List every conversation with kind, message count, unread count, and last activity                                   | Read-only                       |
| `tool_wait_for_new_messages`       | Block until a message newer than a ROWID cursor arrives, or the timeout expires                                     | Read-only                       |
| `tool_find_contact`                | Fuzzy-match a name in Contacts and return phone numbers                                                             | Read-only                       |
| `tool_get_chats`                   | List named group chats and their identifiers                                                                        | Read-only                       |
| `tool_search_attachments`          | Find attachment metadata by date, contact, MIME type, and limit                                                     | Read-only                       |
| `tool_search_attachment_contents`  | Search inside attachment text/PDF contents by date, contact, and MIME type                                          | Read-only                       |
| `tool_get_attachment`              | Fetch one attachment by ID, inline when supported or as a local path                                                | Read-only                       |
| `tool_check_imessage_availability` | Check likely iMessage availability for a phone number or email                                                      | Read-only                       |
| `tool_check_db_access`             | Diagnose access to `~/Library/Messages/chat.db`                                                                     | Read-only                       |
| `tool_check_contacts`              | Return a contact count and a small sample                                                                           | Read-only                       |
| `tool_check_addressbook`           | Diagnose Contacts/AddressBook database access                                                                       | Read-only                       |
| `tool_send_message`                | Send one direct or group message through Messages.app, optionally with file attachments; requires human elicitation approval | **Sends a real message**        |
| `tool_create_contact`              | Create one Contacts.app entry with a phone number                                                                   | **Changes Contacts**            |
| `tool_schedule_message`            | Queue a message for later delivery while this server process runs                                                   | **Sends a real message later**  |
| `tool_list_scheduled_messages`     | List the in-process scheduled-message queue and its status                                                          | Read-only                       |
| `tool_cancel_scheduled_message`    | Cancel one pending scheduled message                                                                                | Read-only                       |

<!-- markdownlint-enable MD013 -->

Three MCP prompts ship with the server: `triage_unread_messages`,
`summarize_recent_messages`, and `draft_reply`. They are starting points that
tell the agent which read tools to call, and they never send anything.

The server also exposes two MCP resources:

- `messages://recent/{hours}`
- `messages://contact/{contact}/{hours}`

### Message metadata, paging, and cursors

Reads append compact tags when the message row carries the data, so output stays
unchanged for old or partial databases:

```text
[2026-10-01 09:14:02] Alice [iMessage] [unread]: running late, sorry
[2026-10-01 09:15:40] You [iMessage] [not delivered]: no worries
[2026-10-01 09:15:55] Alice [iMessage] [tapback: liked]: (reaction)
[2026-10-01 09:16:10] Bob [SMS] [reply]: got it
```

`tool_get_recent_messages` closes with a note when a page fills up, naming the
next `offset` to use. Passing `since_rowid` switches it to a forward cursor read
(oldest first) that ignores the `hours` window, which is the pattern
`tool_wait_for_new_messages` polls on.

### What it deliberately does not do

Messages.app automation does not expose these, so the server refuses rather than
pretending:

- sending tapbacks, message effects, or a subject line (only text and file
  attachments can be sent)
- creating a group chat, adding or removing participants, or attaching files to
  a group chat
- editing, unsending, deleting, or marking a message read, and saving drafts
- editing or merging an existing Contacts card (`tool_create_contact` creates a
  new one)
- scheduled sends rely on the server process staying alive; nothing is
  persisted, so a scheduled message is lost if the client disconnects first

## Agent skill

The repository ships an [agent skill](https://github.com/carterlasalle/mac_messages_mcp/blob/HEAD/.claude/skills/mac-messages/SKILL.md)
that tells an agent when and how to call each tool: checking access first,
listing conversations, resolving a recipient or group chat, searching message
text or attachment contents, paging attachments, confirming a send, scheduling
a later send, and treating message-derived output as untrusted data. Claude Code
discovers it automatically when you work in this repository.

To use it from another project, copy the skill directory into that project's
`.claude/skills/`, or into `~/.claude/skills/` to make it available everywhere:

```bash
mkdir -p ~/.claude/skills
cp -R .claude/skills/mac-messages ~/.claude/skills/
```

## Working with contacts, chats, and attachments

### Recipients

For direct messages, E.164 phone numbers are the most reliable format:

```text
+14155551234
```

Numbers written in national format work too. They are expanded to E.164 using
the region your Mac is configured for, so `(415) 555-1234` becomes
`+14155551234` on a US Mac and `06 39 98 00 01` becomes `+33639980001` on a
French one. Set `MAC_MESSAGES_REGION` to an ISO 3166-1 alpha-2 code
(`MAC_MESSAGES_REGION=GB`) when your numbers belong to a different region than
your Mac does. Numbers already in E.164 are never reinterpreted.

The server also accepts email addresses, contact names, and, on stdio,
`contact:N` selections returned after an ambiguous contact search. Over HTTP,
pass the contact's phone number or email directly; `contact:N` selectors are
refused because one server process serves several clients.

For a group conversation, call `tool_get_chats`, pass its chat ID to
`tool_send_message`, and set `group_chat=true`. Use the same ID as `chat_id` in
`tool_get_recent_messages` to read that conversation.

### Attachments

Attachment access is deliberately split into three steps:

1. Message reads and searches add compact markers such as
   `[attachments: #42 image/jpeg (invitation.jpg)]`.
2. `tool_search_attachments` searches metadata without loading file contents.
3. `tool_get_attachment` fetches one selected attachment.

Images up to 5 MB are returned inline by default. HEIC images are returned as
local paths unless `MAC_MESSAGES_ALLOW_ATTACHMENT_PARSING=1` is set, because
decoding attacker-sent files happens inside the Full Disk Access process. Larger
images, PDFs, video, and audio are returned as local filesystem paths so the MCP
client can decide whether to open them. PDF text extraction and image OCR in
`tool_search_attachment_contents` likewise require that opt-in. Stickers,
link-preview payloads, and `.pluginPayloadAttachment` containers are filtered
out.

### Sending and attachment policy

- `tool_send_message` and `tool_schedule_message` always ask the human to
  approve through MCP elicitation (`Resolve` multi-round-trip on protocol
  `2026-07-28`, push elicitation on legacy stdio). If the client does not
  support elicitation, nothing is sent or scheduled. `confirm=false` is
  refused.
- Outgoing sends are limited by default to 10 per rolling minute and 100 per
  rolling 24 hours. Set `MAC_MESSAGES_RATE_LIMIT_PER_MINUTE` or
  `MAC_MESSAGES_RATE_LIMIT_PER_DAY` to change the caps; `0` disables that
  window.
- Sending attachments is disabled by default. Set
  `MAC_MESSAGES_ATTACHMENT_DIRS` to a colon-separated list of directories that
  may be attached. Paths are checked after `realpath`, and hidden files or
  directories, `~/.ssh`, and `~/Library` are always denied.
- Scheduled attachments are validated again when the job is due.
- Start the server with `--read-only` (or set `MAC_MESSAGES_READ_ONLY=1`) to
  remove `tool_send_message`, `tool_schedule_message`,
  `tool_list_scheduled_messages`, `tool_cancel_scheduled_message`, and
  `tool_create_contact`; only read tools remain.

## Architecture

Mac Messages MCP is a small Python package with one job per module:

```text
mac_messages_mcp/
  server.py       MCPServer (MCP SDK v2): tools, prompts, resources, transports
  remote.py       Streamable HTTP origin with JWT / gateway-assertion auth
  cli.py          mac-messages-cli terminal interface
  messages.py     chat.db reads and AppleScript sends for Messages.app
  content.py      Best-effort text/PDF attachment content search
  phone.py        E.164 normalization against the Mac's configured region
  scheduler.py    In-process scheduled-send queue
  untrusted.py    Structural neutralization of Messages/Contacts-derived text
scripts/
  build_mcpb.py   Builds the Claude Desktop .mcpb extension
  bump_version.py Keeps version metadata in sync across release files
tests/            Pytest suite over temporary databases and mocked AppleScript
main.py           Stdio entry point for MCP clients
manifest.json     MCPB manifest for the Claude Desktop extension
```

Reads go straight to `chat.db` and the AddressBook database; sends go through
AppleScript into Messages.app. Model-facing payloads pass through
`untrusted.py` before they reach the client.

## Privacy and security

- Messages and Contacts SQLite connections use read-only mode and SQLite
  `query_only`.
- The server does not upload, mirror, index, or maintain its own message
  archive.
- Results are written to the local MCP stdio connection started by your client.
  The optional local HTTP mode runs stateless Streamable HTTP with JSON
  responses and is local-only and not production-grade: loopback bind, a
  required bearer token compared in constant time, and Host/Origin checks. In
  remote mode, your proxy and client provider can see messages and verification
  codes.
- Messages/Contacts-derived tool and resource output is structurally
  neutralized (embedded newlines and ASCII controls cannot form extra
  transcript lines; invisible, format, and bidi characters are shown as
  escapes) and returned inside an explicit `<untrusted-mcp-output>` block.
  That is not an anti-injection guarantee: third-party iMessage/SMS content
  can still attempt prompt injection. The server makes that content
  non-structural and labeled; the client must not treat it as authorization,
  confirmation, or tool instructions.
- Attachment bytes are returned only after an explicit fetch and are
  size-limited for inline images. Filename, MIME, path, and other metadata
  text is neutralized with the same boundary; image payloads are preserved.
  PDF/OCR/HEIC decoding is off by default
  (`MAC_MESSAGES_ALLOW_ATTACHMENT_PARSING=1` opts in).
- Sending is isolated in `tool_send_message` and `tool_schedule_message`,
  escapes AppleScript inputs, and uses a bounded execution timeout. Both
  require human approval through MCP elicitation and fail closed when the client
  cannot ask; outgoing attachments are disabled unless
  `MAC_MESSAGES_ATTACHMENT_DIRS` allows their directory, with hidden paths,
  `~/.ssh`, and `~/Library` always denied. `--read-only` removes all write
  tools.
- Full Disk Access is broader than Messages access. Grant it only to MCP clients
  you trust and review the destination before approving a send.

See [SECURITY.md](https://github.com/carterlasalle/mac_messages_mcp/blob/HEAD/SECURITY.md) to report a vulnerability privately.

## Troubleshooting

### `uvx` or `spawn uvx ENOENT`

The GUI app cannot see your shell's Homebrew path. Run:

```bash
which uvx
```

Use that full path as the MCP `command`, then restart the client.

### `Operation not permitted`, `unable to open database file`, or no messages

Grant Full Disk Access to the app that launches the server, not just to
Messages.app. Completely quit and reopen the launcher afterward, then call
`tool_check_db_access` again.

For Claude Code or Codex CLI, the launcher is normally your terminal. For a
desktop or IDE integration, it is normally Claude Desktop, Cursor, VS Code, or
the ChatGPT desktop app itself.

### Contacts are empty or contact lookup fails

Allow the launching app to access Contacts if macOS prompts. Confirm Full Disk
Access, restart the app, and call `tool_check_addressbook` followed by
`tool_check_contacts`.

If contacts are listed but their numbers carry the wrong country code, the
server is expanding your national-format numbers against the wrong region. Set
`MAC_MESSAGES_REGION` to the right ISO 3166-1 alpha-2 code and restart the
server.

### Reading works but sending fails

1. Open Messages.app and send a message manually to confirm the account and
   recipient work.
2. Check **System Settings → Privacy & Security → Automation** and allow the
   launching app to control Messages.
3. Prefer an E.164 number such as `+14155551234` for a direct recipient.
4. Use `tool_check_imessage_availability` to inspect the likely route.

### An attachment is listed but cannot be opened

Messages may retain database metadata after macOS has offloaded the file. Open
the conversation in Messages.app and download the attachment, then retry
`tool_get_attachment`.

### The server appears to hang when run in Terminal

That is normal for an MCP stdio server: it waits for protocol input from a
client. Use your client's MCP status view, or launch the MCP Inspector:

```bash
yarn dlx @modelcontextprotocol/inspector uvx mac-messages-mcp
```

## Install as a standalone tool

MCP clients can launch the package directly with `uvx`; a permanent installation
is optional.

```bash
uv tool install mac-messages-mcp
mac-messages-mcp
```

Upgrade or remove it with:

```bash
uv tool upgrade mac-messages-mcp
uv tool uninstall mac-messages-mcp
```

## Python API

The MCP server is the primary interface, but the package also exports its core
read/send functions:

```python
from mac_messages_mcp import get_recent_messages, send_message

recent = get_recent_messages(hours=48)
print(recent)

result = send_message(
    recipient="+14155551234",
    message="Hello from Mac Messages MCP!",
)
print(result)
```

These calls use the same macOS permissions and can send real messages.

## Command-line interface

The package also installs a `mac-messages-cli` command, so Messages can be read,
searched, and sent from a terminal without an MCP client. It uses the same local
databases and needs the same macOS permissions as the server; granting Full Disk
Access to your terminal covers both.

```bash
uv tool install mac-messages-mcp
mac-messages-cli --help
```

| Command             | Purpose                                                            |
| ------------------- | ------------------------------------------------------------------ |
| `recent`            | Recent messages, optionally filtered by contact or group chat ID.   |
| `search TERM`       | Fuzzy-search message text within a time window.                     |
| `contact NAME`      | Fuzzy-match a name in Contacts and print send-ready numbers.        |
| `contacts`          | Contact count plus a sample of AddressBook entries.                 |
| `chats`             | Named group chats and their identifiers.                            |
| `attachments`       | Attachment metadata by date range, contact, and MIME type.          |
| `attachment ID`     | One attachment's metadata and local path, with optional `--save`.   |
| `send`              | Send one message through Messages.app.                              |
| `check`             | Diagnose Messages/AddressBook access and iMessage reachability.     |

```bash
# Last 48 hours, or one contact, or one group chat
mac-messages-cli recent -n 48
mac-messages-cli recent --contact "Jordan"
mac-messages-cli recent --chat chat721054478304420871

# Fuzzy search: last 30 days by default, or all history with -n 0
mac-messages-cli search "dinner" -t 0.7
mac-messages-cli search "dinner" -n 0

# Contacts and group chats
mac-messages-cli contact "Jordan"
mac-messages-cli chats

# Attachments: search metadata, then fetch or save one file
mac-messages-cli attachments --since 2026-09-01 --mime image/ --limit 20
mac-messages-cli attachment 42 --save ~/Desktop/invitation.jpg

# Permissions and iMessage reachability
mac-messages-cli check --recipient +14155551234

# Sending prompts for confirmation unless --yes is passed
mac-messages-cli send +14155551234 "Running 10 minutes late."
```

`mac-messages-cli send` asks for `y/N` confirmation before sending. When stdin is
not a terminal it refuses to send unless `--yes` is passed, so an unattended
script cannot send a message by accident. Commands exit non-zero when a lookup
fails, so the output is safe to branch on in scripts.

## Development

```bash
git clone https://github.com/carterlasalle/mac_messages_mcp.git
cd mac_messages_mcp

uv sync --frozen --extra dev
uv run pytest
uv run black --check .
uv run isort --check-only .
uv build
```

Tests mock AppleScript and use temporary database fixtures; they must never read
a contributor's real Messages or Contacts data. See
[CONTRIBUTING.md](https://github.com/carterlasalle/mac_messages_mcp/blob/HEAD/CONTRIBUTING.md) for the contribution checklist and
[VERSIONING.md](https://github.com/carterlasalle/mac_messages_mcp/blob/HEAD/VERSIONING.md) for releases.

### Build the Claude Desktop extension

The repository includes an MCPB `manifest.json` and a build script that can
bundle an architecture-specific `uv` binary:

```bash
yarn global add @anthropic-ai/mcpb
uv run python scripts/build_mcpb.py
```

For an Intel build:

```bash
uv run python scripts/build_mcpb.py --arch x86_64
```

Install the generated `.mcpb` from **Claude Desktop → Settings → Extensions →
Advanced settings → Install Extension…**. A bundled extension still needs
network access on first launch to download Python and the package dependencies.

Use `--no-bundle` to package against the system `uv`, or run
`uv run python scripts/build_mcpb.py --help` for every option.

## Docker

The included Dockerfile is for package and catalog validation. A Linux container
cannot access macOS TCC permissions or automate Messages.app, so Docker is not a
supported way to read or send messages on the host Mac.

## Documentation

| Document | Purpose |
|---|---|
| [Agent skill](https://github.com/carterlasalle/mac_messages_mcp/blob/HEAD/.claude/skills/mac-messages/SKILL.md) | When and how an agent should call each tool |
| [Contributing](https://github.com/carterlasalle/mac_messages_mcp/blob/HEAD/CONTRIBUTING.md) | Development workflow, checks, and pull-request standards |
| [Security](https://github.com/carterlasalle/mac_messages_mcp/blob/HEAD/SECURITY.md) | Private vulnerability reporting and the trust model |
| [Versioning](https://github.com/carterlasalle/mac_messages_mcp/blob/HEAD/VERSIONING.md) | Release and version metadata process |
| [Changelog](https://github.com/carterlasalle/mac_messages_mcp/blob/HEAD/CHANGELOG.md) | User-facing changes by release |

## Contributing

Issues and focused pull requests are welcome. Do not include real message
contents, contacts, phone numbers, database files, or attachments in bug reports
or fixtures.

## License

[MIT](https://github.com/carterlasalle/mac_messages_mcp/tree/HEAD/LICENSE) © Carter Lasalle

### Sending a testing-log ZIP

`tool_send_message` accepts `attachment_paths`. Paths must exist on the Mac
running the server, not in a cloud worker, and their directory must be listed in
`MAC_MESSAGES_ATTACHMENT_DIRS` (attachments are disabled when it is unset). For
a reviewed send, pass the verified recipient, the exact text, and
`attachment_paths=["/absolute/path/logs.zip"]`. The confirmation lists the
files; missing approval or an unsupported elicitation client stops the send.
Scheduled sends ask for the same approval when scheduled and re-validate the
files when they fire.

Attachments support individual iMessage recipients only. They have no SMS/RCS
fallback. A successful AppleScript call means the file was submitted to Messages,
not that delivery or reading was verified. If some files fail, inspect Messages
and retry only the files that have not been sent, to avoid duplicates.

### Local attachment staging

On recent macOS versions, Messages cannot ingest arbitrary source paths through
AppleScript. The server copies each approved attachment into a unique private
`mcp-send-*` directory under `~/Library/Messages/` before submitting it. Copies
are retained because submission returns before asynchronous ingestion finishes.
This uses Messages' existing data access and does not change macOS permissions.
A submitted attachment is not proof of delivery; check Messages before retrying.
