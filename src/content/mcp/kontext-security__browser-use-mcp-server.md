---
name: "kontext-security/browser-use-mcp-server"
description: "browser-use packaged as an MCP server with SSE transport. includes a dockerfile to run chromium in docker + a vnc server."
description_tr: "browser-use'ı MCP server olarak paketlenmiş hali; SSE transport ile çalışır. Chromium'u Docker'da çalıştırmak için Dockerfile ve bir VNC sunucusu içerir."
category: "Browser Automation"
repo: "kontext-security/browser-use-mcp-server"
stars: 850
url: "https://github.com/kontext-security/browser-use-mcp-server"
body_length: 6281
license: "MIT"
language: "Python"
homepage: "https://kontext.security"
body_tr: |-
  # browser-use-mcp-server
  
  <div align="center">
  
  [![Twitter URL](https://img.shields.io/twitter/url/https/twitter.com/cobrowser.svg?style=social&label=Follow%20%40cobrowser)](https://x.com/cobrowser)
  [![Discord](https://img.shields.io/discord/1351569878116470928?logo=discord&logoColor=white&label=discord&color=white)](https://discord.gg/gw9UpFUhyY)
  [![PyPI version](https://badge.fury.io/py/browser-use-mcp-server.svg)](https://badge.fury.io/py/browser-use-mcp-server)
  
  **AI ajanlarının [browser-use](https://github.com/browser-use/browser-use) kullanarak web tarayıcılarını kontrol etmesini sağlayan bir MCP sunucusu.**
  
  > **🌐 Web'de Vibe ile Gezinmek mi İstiyorsunuz?** Açık kaynaklı yapay zeka destekli web tarayıcı - [**Vibe Browser**](https://github.com/co-browser/vibe).
  >
  > **🔗 Birden fazla MCP sunucusunu yönetmek mi istiyorsunuz?** Geliştirme iş akışınızı [agent-browser](https://github.com/co-browser/agent-browser) ile basitleştirin
  
  </div>
  
  ## Ön Koşullar
  
  - [uv](https://github.com/astral-sh/uv) - Hızlı Python paket yöneticisi
  - [Playwright](https://playwright.dev/) - Tarayıcı otomasyonu
  - [mcp-proxy](https://github.com/sparfenyuk/mcp-proxy) - stdio modu için gerekli
  
  ```bash
  # Ön koşulları yükleyin
  curl -LsSf https://astral.sh/uv/install.sh | sh
  uv tool install mcp-proxy
  uv tool update-shell
  ```
  
  ## Ortam Değişkenleri
  
  `.env` dosyası oluşturun:
  
  ```bash
  OPENAI_API_KEY=your-api-key
  CHROME_PATH=optional/path/to/chrome
  PATIENT=false  # API çağrıları görev tamamlanmasını beklemelidir ayarını true yapın
  ```
  
  ## Kurulum
  
  ```bash
  # Bağımlılıkları yükleyin
  uv sync
  uv pip install playwright
  uv run playwright install --with-deps --no-shell chromium
  ```
  
  ## Kullanım
  
  ### SSE Modu
  
  ```bash
  # Kaynaktan doğrudan çalıştırın
  uv run server --port 8000
  ```
  
  ### stdio Modu
  
  ```bash
  # 1. Oluşturun ve genel olarak yükleyin
  uv build
  uv tool uninstall browser-use-mcp-server 2>/dev/null || true
  uv tool install dist/browser_use_mcp_server-*.whl
  
  # 2. stdio aktarımı ile çalıştırın
  browser-use-mcp-server run server --port 8000 --stdio --proxy-port 9000
  ```
  
  ## İstemci Yapılandırması
  
  ### SSE Modu İstemci Yapılandırması
  
  ```json
  {
    "mcpServers": {
      "browser-use-mcp-server": {
        "url": "http://localhost:8000/sse"
      }
    }
  }
  ```
  
  ### stdio Modu İstemci Yapılandırması
  
  ```json
  {
    "mcpServers": {
      "browser-server": {
        "command": "browser-use-mcp-server",
        "args": [
          "run",
          "server",
          "--port",
          "8000",
          "--stdio",
          "--proxy-port",
          "9000"
        ],
        "env": {
          "OPENAI_API_KEY": "your-api-key"
        }
      }
    }
  }
  ```
  
  ### Yapılandırma Konumları
  
  | İstemci          | Yapılandırma Yolu                                                 |
  | ---------------- | ----------------------------------------------------------------- |
  | Cursor           | `./.cursor/mcp.json`                                              |
  | Windsurf         | `~/.codeium/windsurf/mcp_config.json`                             |
  | Claude (Mac)     | `~/Library/Application Support/Claude/claude_desktop_config.json` |
  | Claude (Windows) | `%APPDATA%\Claude\claude_desktop_config.json`                     |
  
  ## Özellikler
  
  - [x] **Tarayıcı Otomasyonu**: AI ajanları aracılığıyla tarayıcıları kontrol etme
  - [x] **Çift Aktarım**: SSE ve stdio protokollerinin her ikisini de destekleme
  - [x] **VNC Akışı**: Tarayıcı otomasyonunu gerçek zamanlı izleme
  - [x] **Async Görevler**: Tarayıcı işlemlerini asenkron olarak yürütme
  
  ## Yerel Geliştirme
  
  Paketi yerel olarak geliştirmek ve test etmek için:
  
  1. Dağıtılabilir bir wheel oluşturun:
  
     ```bash
     # Proje kök dizininden
     uv build
     ```
  
  2. Bunu genel bir araç olarak yükleyin:
  
     ```bash
     uv tool uninstall browser-use-mcp-server 2>/dev/null || true
     uv tool install dist/browser_use_mcp_server-*.whl
     ```
  
  3. Herhangi bir dizinden çalıştırın:
  
     ```bash
     # Geçerli oturum için OpenAI API anahtarınızı ayarlayın
     export OPENAI_API_KEY=your-api-key-here
  
     # Veya tek seferlik bir çalıştırma için satır içi sağlayın
     OPENAI_API_KEY=your-api-key-here browser-use-mcp-server run server --port 8000 --stdio --proxy-port 9000
     ```
  
  4. Değişiklik yaptıktan sonra, yeniden oluşturun ve yeniden yükleyin:
     ```bash
     uv build
     uv tool uninstall browser-use-mcp-server
     uv tool install dist/browser_use_mcp_server-*.whl
     ```
  
  ## Docker
  
  Docker kullanmak, sunucuyu çalıştırmak için tutarlı ve izole bir ortam sağlar.
  
  ```bash
  # Docker imajını oluşturun
  docker build -t browser-use-mcp-server .
  
  # Konteyner'i varsayılan VNC şifresi ("browser-use") ile çalıştırın
  # --rm, konteyner durdurulduğunda otomatik olarak kaldırılmasını sağlar
  # -p 8000:8000 sunucu portunu eşler
  # -p 5900:5900 VNC portunu eşler
  docker run --rm -p8000:8000 -p5900:5900 browser-use-mcp-server
  
  # Dosyadan okunan özel bir VNC şifresi ile çalıştırın
  # Dosya oluşturun (ör. vnc_password.txt) sadece istediğiniz şifreyi içeren
  echo "your-secure-password" > vnc_password.txt
  # Şifre dosyasını konteyner içinde gizli olarak bağlayın
  docker run --rm -p8000:8000 -p5900:5900 \
    -v $(pwd)/vnc_password.txt:/run/secrets/vnc_password:ro \
    browser-use-mcp-server
  ```
  
  *Not: Birim bağlantısında (`./-v`) `:ro` bayrağı, arttırılmış güvenlik için şifre dosyasını konteyner içinde salt okunur yapar.*
  
  ### VNC Viewer
  
  ```bash
  # Tarayıcı tabanlı viewer
  git clone https://github.com/novnc/noVNC
  cd noVNC
  ./utils/novnc_proxy --vnc localhost:5900
  ```
  
  Varsayılan şifre: `browser-use` (özel şifre yöntemi kullanılarak geçersiz kılınmadığı sürece)
  
  <div align="center">
    
    <br><br>
    
  </div>
  
  ## Örnek
  
  AI'dan şu şekilde talep edin:
  
  ```text
  https://news.ycombinator.com adresini aç ve en yüksek dereceli makaleyi döndür
  ```
  
  ## Destek
  
  Sorunlar veya sorularınız için: [cobrowser.xyz](https://cobrowser.xyz)
  
  ## Star Geçmişi
  
  <div align="center">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=co-browser/browser-use-mcp-server&type=Date&theme=dark" />
      <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=co-browser/browser-use-mcp-server&type=Date" />
      
    </picture>
  </div>
---

# browser-use-mcp-server

<div align="center">

[![Twitter URL](https://img.shields.io/twitter/url/https/twitter.com/cobrowser.svg?style=social&label=Follow%20%40cobrowser)](https://x.com/cobrowser)
[![Discord](https://img.shields.io/discord/1351569878116470928?logo=discord&logoColor=white&label=discord&color=white)](https://discord.gg/gw9UpFUhyY)
[![PyPI version](https://badge.fury.io/py/browser-use-mcp-server.svg)](https://badge.fury.io/py/browser-use-mcp-server)

**An MCP server that enables AI agents to control web browsers using
[browser-use](https://github.com/browser-use/browser-use).**

> **🌐 Want to Vibe Browse the Web?** Open-source AI-powered web browser - [**Vibe Browser**](https://github.com/co-browser/vibe).
>
> **🔗 Managing multiple MCP servers?** Simplify your development workflow with [agent-browser](https://github.com/co-browser/agent-browser)

</div>

## Prerequisites

- [uv](https://github.com/astral-sh/uv) - Fast Python package manager
- [Playwright](https://playwright.dev/) - Browser automation
- [mcp-proxy](https://github.com/sparfenyuk/mcp-proxy) - Required for stdio mode

```bash
# Install prerequisites
curl -LsSf https://astral.sh/uv/install.sh | sh
uv tool install mcp-proxy
uv tool update-shell
```

## Environment

Create a `.env` file:

```bash
OPENAI_API_KEY=your-api-key
CHROME_PATH=optional/path/to/chrome
PATIENT=false  # Set to true if API calls should wait for task completion
```

## Installation

```bash
# Install dependencies
uv sync
uv pip install playwright
uv run playwright install --with-deps --no-shell chromium
```

## Usage

### SSE Mode

```bash
# Run directly from source
uv run server --port 8000
```

### stdio Mode

```bash
# 1. Build and install globally
uv build
uv tool uninstall browser-use-mcp-server 2>/dev/null || true
uv tool install dist/browser_use_mcp_server-*.whl

# 2. Run with stdio transport
browser-use-mcp-server run server --port 8000 --stdio --proxy-port 9000
```

## Client Configuration

### SSE Mode Client Configuration

```json
{
  "mcpServers": {
    "browser-use-mcp-server": {
      "url": "http://localhost:8000/sse"
    }
  }
}
```

### stdio Mode Client Configuration

```json
{
  "mcpServers": {
    "browser-server": {
      "command": "browser-use-mcp-server",
      "args": [
        "run",
        "server",
        "--port",
        "8000",
        "--stdio",
        "--proxy-port",
        "9000"
      ],
      "env": {
        "OPENAI_API_KEY": "your-api-key"
      }
    }
  }
}
```

### Config Locations

| Client           | Configuration Path                                                |
| ---------------- | ----------------------------------------------------------------- |
| Cursor           | `./.cursor/mcp.json`                                              |
| Windsurf         | `~/.codeium/windsurf/mcp_config.json`                             |
| Claude (Mac)     | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| Claude (Windows) | `%APPDATA%\Claude\claude_desktop_config.json`                     |

## Features

- [x] **Browser Automation**: Control browsers through AI agents
- [x] **Dual Transport**: Support for both SSE and stdio protocols
- [x] **VNC Streaming**: Watch browser automation in real-time
- [x] **Async Tasks**: Execute browser operations asynchronously

## Local Development

To develop and test the package locally:

1. Build a distributable wheel:

   ```bash
   # From the project root directory
   uv build
   ```

2. Install it as a global tool:

   ```bash
   uv tool uninstall browser-use-mcp-server 2>/dev/null || true
   uv tool install dist/browser_use_mcp_server-*.whl
   ```

3. Run from any directory:

   ```bash
   # Set your OpenAI API key for the current session
   export OPENAI_API_KEY=your-api-key-here

   # Or provide it inline for a one-time run
   OPENAI_API_KEY=your-api-key-here browser-use-mcp-server run server --port 8000 --stdio --proxy-port 9000
   ```

4. After making changes, rebuild and reinstall:
   ```bash
   uv build
   uv tool uninstall browser-use-mcp-server
   uv tool install dist/browser_use_mcp_server-*.whl
   ```

## Docker

Using Docker provides a consistent and isolated environment for running the server.

```bash
# Build the Docker image
docker build -t browser-use-mcp-server .

# Run the container with the default VNC password ("browser-use")
# --rm ensures the container is automatically removed when it stops
# -p 8000:8000 maps the server port
# -p 5900:5900 maps the VNC port
docker run --rm -p8000:8000 -p5900:5900 browser-use-mcp-server

# Run with a custom VNC password read from a file
# Create a file (e.g., vnc_password.txt) containing only your desired password
echo "your-secure-password" > vnc_password.txt
# Mount the password file as a secret inside the container
docker run --rm -p8000:8000 -p5900:5900 \
  -v $(pwd)/vnc_password.txt:/run/secrets/vnc_password:ro \
  browser-use-mcp-server
```

*Note: The `:ro` flag in the volume mount (`-v`) makes the password file read-only inside the container for added security.*

### VNC Viewer

```bash
# Browser-based viewer
git clone https://github.com/novnc/noVNC
cd noVNC
./utils/novnc_proxy --vnc localhost:5900
```

Default password: `browser-use` (unless overridden using the custom password method)

<div align="center">
  
  <br><br>
  
</div>

## Example

Try asking your AI:

```text
open https://news.ycombinator.com and return the top ranked article
```

## Support

For issues or inquiries: [cobrowser.xyz](https://cobrowser.xyz)

## Star History

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=co-browser/browser-use-mcp-server&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=co-browser/browser-use-mcp-server&type=Date" />
    
  </picture>
</div>
