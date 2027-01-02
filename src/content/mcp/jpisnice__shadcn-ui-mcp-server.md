---
name: "shadcn-ui-mcp-server"
description: "MCP server that gives AI assistants seamless access to shadcn/ui v4 components, blocks, demos, and metadata."
description_tr: "shadcn/ui v4 bileşenlerine, blokları, demoları ve metadatalarına yapay zeka asistanlarının sorunsuzca erişmesini sağlayan MCP server."
category: "Developer Tools"
repo: "Jpisnice/shadcn-ui-mcp-server"
stars: 3141
url: "https://github.com/Jpisnice/shadcn-ui-mcp-server"
body_length: 12405
license: "MIT"
language: "TypeScript"
body_tr: |-
  # Shadcn UI v4 MCP Server
  
  [![npm version](https://badge.fury.io/js/@jpisnice%2Fshadcn-ui-mcp-server.svg)](https://badge.fury.io/js/@jpisnice%2Fshadcn-ui-mcp-server)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  
  [![Trust Score](https://archestra.ai/mcp-catalog/api/badge/quality/Jpisnice/shadcn-ui-mcp-server)](https://archestra.ai/mcp-catalog/jpisnice__shadcn-ui-mcp-server)
  
  > **🚀 shadcn/ui komponentlerini AI iş akışınıza entegre etmenin en hızlı yolu**
  
  Yapay zeka asistanlarına [shadcn/ui v4](https://ui.shadcn.com/) komponentleri, blokları, demoları ve metadatalarına kapsamlı erişim sağlayan bir Model Context Protocol (MCP) sunucusu. AI destekli geliştirme iş akışınız için React, Svelte, Vue ve React Native uygulamalarını sorunsuzca alın.
  
  ## ✨ Temel Özellikler
  
  - **🎯 Çoklu Framework Desteği** - React, Svelte, Vue ve React Native uygulamaları
  - **📦 Component Kaynak Kodu** - En son shadcn/ui v4 TypeScript kaynağı
  - **🎨 Component Demoları** - Örnek uygulamalar ve kullanım desenleri
  - **🏗️ Blocks Desteği** - Tam blok uygulamaları (panolar, takvimler, formlar)
  - **📋 Metadata Erişimi** - Bağımlılıklar, açıklamalar ve yapılandırma detayları
  - **🔍 Dizin Taraması** - Repository yapılarını keşfetme
  - **⚡ Akıllı Caching** - Rate limit yönetimiyle etkili GitHub API entegrasyonu
  - **🌐 SSE Transport** - Çok istemcili dağıtımlar için Server-Sent Events desteği
  - **🐳 Docker Ready** - Docker Compose ile üretime hazır konteynerizasyon
  
  ## 🚀 Hızlı Başlangıç
  
  ```bash
  # Temel kullanım (saatte 60 istek)
  npx @jpisnice/shadcn-ui-mcp-server
  
  # GitHub token ile (saatte 5000 istek) - Önerilen
  npx @jpisnice/shadcn-ui-mcp-server --github-api-key ghp_your_token_here
  
  # Framework değiştir
  npx @jpisnice/shadcn-ui-mcp-server --framework svelte
  npx @jpisnice/shadcn-ui-mcp-server --framework vue
  npx @jpisnice/shadcn-ui-mcp-server --framework react-native
  
  # Radix yerine Base UI kullan (yalnızca React)
  npx @jpisnice/shadcn-ui-mcp-server --ui-library base
  ```
  
  **🎯 GitHub tokeninizi 2 dakikada alın**: [docs/getting-started/github-token.md](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/docs/getting-started/github-token.md)
  
  ## 📦 Tek Tıkla Kurulum (Claude Desktop)
  
  Anında kurulum için `.mcpb` dosyasını indirip çift tıklayın:
  
  1. [Releases](https://github.com/Jpisnice/shadcn-ui-mcp-server/releases) sayfasından `shadcn-ui-mcp-server.mcpb` dosyasını indirin
  2. Dosyaya çift tıklayın - Claude Desktop otomatik olarak açılır
  3. GitHub tokeninizi girin (isteğe bağlı, daha yüksek rate limitler için)
  4. Kur'u tıklayın - araçlar hemen kullanılabilir hale gelir
  
  **Manuel kurulum:** Claude Desktop → Ayarlar → MCP → Sunucu Ekle → Gözat → `.mcpb` dosyasını seçin
  
  > **Referanslar:** [Anthropic Desktop Extensions](https://www.anthropic.com/engineering/desktop-extensions) | [MCPB Oluşturma](https://support.claude.com/en/articles/12922929-building-desktop-extensions-with-mcpb)
  
  ## 🌐 SSE Transport ve Docker Dağıtımı
  
  Çok istemcili destek ve ürün dağıtımları için sunucuyu **Server-Sent Events (SSE)** transport ile çalıştırın:
  
  ### SSE ile Hızlı Başlangıç
  ```bash
  # SSE modu (birden fazla eşzamanlı bağlantıyı destekler)
  node build/index.js --mode sse --port 7423
  
  # Docker Compose (üretime hazır)
  docker-compose up -d
  
  # Claude Code ile bağlan
  claude mcp add --scope user --transport sse shadcn-mcp-server http://localhost:7423/sse
  ```
  
  ### Transport Modları
  - **`stdio`** (varsayılan) - CLI kullanımı için standart giriş/çıkış
  - **`sse`** - HTTP tabanlı bağlantılar için Server-Sent Events
  - **`dual`** - Stdio ve SSE aynı anda
  
  ### Docker Örnekleri
  ```bash
  # Temel konteyner
  docker run -p 7423:7423 shadcn-ui-mcp-server
  
  # GitHub API token ile
  docker run -p 7423:7423 -e GITHUB_PERSONAL_ACCESS_TOKEN=ghp_your_token shadcn-ui-mcp-server
  
  # Docker Compose (önerilen)
  docker-compose up -d
  curl http://localhost:7423/health
  ```
  
  ### Ortam Değişkenleri
  - `MCP_TRANSPORT_MODE` - Transport modu (stdio|sse|dual)
  - `MCP_PORT` - SSE sunucu portu (varsayılan: 7423 - SHADCN on keypad!)
  - `MCP_HOST` - Ana bilgisayar bağlantısı (varsayılan: 0.0.0.0)
  - `MCP_CORS_ORIGINS` - CORS kaynakları (virgülle ayrılmış)
  - `GITHUB_PERSONAL_ACCESS_TOKEN` - GitHub API token
  - `UI_LIBRARY` - UI primitive kütüphanesi: `radix` (varsayılan) veya `base` (yalnızca React)
  
  ## 📚 Dokümantasyon
  
  | Bölüm | Açıklama |
  |-------|----------|
  | [🚀 Başlangıç](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/getting-started/) | Kurulum, ayarlama ve ilk adımlar |
  | [⚙️ Yapılandırma](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/configuration/) | Framework seçimi, tokenler ve seçenekler |
  | [🔌 Entegrasyon](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/integration/) | Editör ve araç entegrasyonları |
  | [📖 Kullanım](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/usage/) | Örnekler, öğreticiler ve kullanım senaryoları |
  | [🎨 Frameworkler](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/frameworks/) | Framework özel dokümantasyon |
  | [🐛 Sorun Giderme](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/troubleshooting/) | Yaygın sorunlar ve çözümler |
  | [🔧 API Referansı](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/api/) | Araç referansı ve teknik detaylar |
  
  ## 🎨 Framework Desteği
  
  Bu MCP sunucusu dört popüler shadcn uygulamasını destekler:
  
  | Framework | Repository | Bakıcı | Açıklama |
  |-----------|------------|--------|----------|
  | **React** (varsayılan) | [shadcn/ui](https://ui.shadcn.com/) | [shadcn](https://github.com/shadcn) | shadcn/ui v4 React komponentleri |
  | **Svelte** | [shadcn-svelte](https://www.shadcn-svelte.com/) | [huntabyte](https://github.com/huntabyte) | shadcn-svelte Svelte komponentleri |
  | **Vue** | [shadcn-vue](https://www.shadcn-vue.com/) | [unovue](https://github.com/unovue) | shadcn-vue Vue komponentleri |
  | **React Native** | [react-native-reusables](https://github.com/founded-labs/react-native-reusables) | [Founded Labs](https://github.com/founded-labs) | react-native-reusables React Native komponentleri |
  
  ### UI Kütüphanesi (yalnızca React)
  
  shadcn/ui v4, React için iki primitive kütüphanesi destekler: **Radix UI** (varsayılan) ve **Base UI**.
  
  ```bash
  # Radix UI (varsayılan)
  npx @jpisnice/shadcn-ui-mcp-server --framework react --ui-library radix
  
  # Base UI
  npx @jpisnice/shadcn-ui-mcp-server --framework react --ui-library base
  
  # Veya ortam değişkeni aracılığıyla
  UI_LIBRARY=base npx @jpisnice/shadcn-ui-mcp-server
  ```
  
  Claude Desktop config örneği:
  ```json
  {
    "args": ["--framework", "react", "--ui-library", "base"]
  }
  ```
  
  ## 🛠️ Gerekli Kurulum
  
  ### 1. GitHub Token Alın (Önerilen)
  ```bash
  # Ziyaret edin: https://github.com/settings/tokens
  # Hiçbir kapsam gerekli olmadan token oluşturun
  export GITHUB_PERSONAL_ACCESS_TOKEN=ghp_your_token_here
  ```
  
  ### 2. Sunucuyu Çalıştırın
  ```bash
  # React (varsayılan)
  npx @jpisnice/shadcn-ui-mcp-server
  
  # Svelte
  npx @jpisnice/shadcn-ui-mcp-server --framework svelte
  
  # Vue
  npx @jpisnice/shadcn-ui-mcp-server --framework vue
  
  # React Native
  npx @jpisnice/shadcn-ui-mcp-server --framework react-native
  ```
  
  ### 3. Editörünüzle Entegre Edin
  - **Claude Code**: Aşağıdaki [Claude Code Entegrasyonu](#-claude-code-entegrasyonu) bölümüne bakın
  - **VS Code**: [docs/integration/vscode.md](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/docs/integration/vscode.md)
  - **Cursor**: [docs/integration/cursor.md](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/docs/integration/cursor.md)
  - **Claude Desktop**: [docs/integration/claude-desktop.md](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/docs/integration/claude-desktop.md)
  - **Continue.dev**: [docs/integration/continue.md](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/docs/integration/continue.md)
  
  ## 💻 Claude Code Entegrasyonu
  
  ### Hızlı Ekleme (CLI)
  
  ```bash
  # shadcn-ui MCP sunucusunu ekle
  claude mcp add shadcn -- bunx -y @jpisnice/shadcn-ui-mcp-server --github-api-key YOUR_TOKEN
  ```
  
  ### SSE Transport
  
  Ürün dağıtımları için SSE transport ile:
  
  ```bash
  # Sunucuyu SSE modunda başlat
  node build/index.js --mode sse --port 7423
  
  # Claude Code ile bağlan
  claude mcp add --scope user --transport sse shadcn-mcp-server http://localhost:7423/sse
  ```
  
  ### Framework Özel Komutlar
  
  Framework özel komutlar (React, Svelte, Vue, React Native) için [Claude Code Entegrasyon Rehberi](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/docs/integration/claude-code.md) sayfasına bakın.
  
  > **Referans:** [Claude Code MCP Dokümantasyonu](https://code.claude.com/docs/en/mcp)
  
  ## 🎯 Kullanım Senaryoları
  
  - **AI Destekli Geliştirme** - AI asistanlarının shadcn/ui ile UI'lar oluşturmasını sağlayın
  - **Çok İstemcili Dağıtımlar** - SSE transport birden fazla eşzamanlı bağlantıyı destekler
  - **Ürün Ortamları** - Sağlık kontrolleri ve izlemeyle Docker Compose hazır
  - **Component Keşfi** - Kullanılabilir komponentleri ve kullanımlarını keşfedin
  - **Çoklu Framework Öğrenme** - React, Svelte, Vue ve React Native uygulamalarını karşılaştırın
  - **Hızlı Prototipleme** - Panolar, formlar vb. için tam blok uygulamaları alın
  - **Kod Oluşturma** - Uygun bağımlılıklarla component kodu oluşturun
  
  ## 📦 Kurulum
  
  ```bash
  # Global kurulum (isteğe bağlı)
  npm install -g @jpisnice/shadcn-ui-mcp-server
  
  # Veya npx kullanın (önerilen)
  npx @jpisnice/shadcn-ui-mcp-server
  ```
  
  ## 🔨 Kaynaktan Derleme
  
  ### Ön Gereksinimler
  
  - Node.js >= 18.0.0
  - npm veya pnpm
  
  ### Derleme Adımları
  
  ```bash
  # Repository'yi klonlayın
  git clone https://github.com/Jpisnice/shadcn-ui-mcp-server.git
  cd shadcn-ui-mcp-server
  
  # Bağımlılıkları yükleyin
  npm install
  
  # Projeyi derleyin
  npm run build
  
  # Sunucuyu çalıştırın
  node build/index.js --github-api-key YOUR_TOKEN
  ```
  
  ### Yerel Olarak Çalıştırın
  
  ```bash
  # Derlendikten sonra seçenekler ile çalıştırın
  node build/index.js --github-api-key YOUR_TOKEN
  node build/index.js --framework svelte
  ```
  
  ### MCPB Paketi Oluşturma
  
  Proje, [MCPB specifikasyonuna](https://github.com/modelcontextprotocol/mcpb) uyan bir `manifest.json` içerir. `.mcpb` dosyası, sunucuyu, bağımlılıkları ve yapılandırmayı içeren bir ZIP arşividir.
  
  Ayrıntılı paketleme talimatları için [CONTRIBUTING.md](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/CONTRIBUTING.md) sayfasına bakın.
  
  > **Referans:** [MCPB ile Desktop Extensions Oluşturma](https://support.claude.com/en/articles/12922929-building-desktop-extensions-with-mcpb)
  
  ## 🔗 Hızlı Bağlantılar
  
  - 📖 [Tam Dokümantasyon](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/)
  - 🚀 [Başlangıç Rehberi](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/getting-started/)
  - 🌐 [SSE Transport ve Docker Rehberi](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/SSE_IMPLEMENTATION.md)
  - 🎨 [Framework Karşılaştırması](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/frameworks/)
  - 🔧 [API Referansı](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/api/)
  - 🐛 [Sorun Giderme](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/troubleshooting/)
  - 💬 [İssues ve Tartışmalar](https://github.com/Jpisnice/shadcn-ui-mcp-server)
  
  ## 📄 Lisans
  
  MIT Lisansı - detaylar için [LICENSE](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/LICENSE) dosyasına bakın.
  
  ## 🙏 Teşekkürler
  
  - **[shadcn](https://github.com/shadcn)** - Harika React UI component kütüphanesi için
  - **[huntabyte](https://github.com/huntabyte)** - Mükemmel Svelte uygulaması için
  - **[unovue](https://github.com/unovue)** - Kapsamlı Vue uygulaması için
  - **[Founded Labs](https://github.com/founded-labs)** - React Native uygulaması için
  - **[Anthropic](https://anthropic.com)** - Model Context Protocol spesifikasyonu için
  
  ---
  
  **[Janardhan Polle](https://github.com/Jpisnice) tarafından ❤️ ile yapılmıştır**
  
  **Bu repo'yu yararlı bulursanız yıldız ⭐ verin!**
---

# Shadcn UI v4 MCP Server

[![npm version](https://badge.fury.io/js/@jpisnice%2Fshadcn-ui-mcp-server.svg)](https://badge.fury.io/js/@jpisnice%2Fshadcn-ui-mcp-server)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![MCP spec 2026-07-28](https://img.shields.io/badge/MCP_spec-2026--07--28-blue)](https://modelcontextprotocol.io/specification/2026-07-28)

[![Trust Score](https://archestra.ai/mcp-catalog/api/badge/quality/Jpisnice/shadcn-ui-mcp-server)](https://archestra.ai/mcp-catalog/jpisnice__shadcn-ui-mcp-server)

> **🚀 The fastest way to integrate shadcn/ui components into your AI workflow**

A Model Context Protocol (MCP) server that provides AI assistants with comprehensive access to [shadcn/ui v4](https://ui.shadcn.com/) components, blocks, demos, and metadata. Seamlessly retrieve React, Svelte, Vue, and React Native implementations for your AI-powered development workflow.

## ✨ Key Features

- **🎯 Multi-Framework Support** - React, Svelte, Vue, and React Native implementations
- **📦 Component Source Code** - Latest shadcn/ui v4 TypeScript source
- **🎨 Component Demos** - Example implementations and usage patterns  
- **🏗️ Blocks Support** - Complete block implementations (dashboards, calendars, forms)
- **📋 Metadata Access** - Dependencies, descriptions, and configuration details
- **🔍 Directory Browsing** - Explore repository structures
- **⚡ Smart Caching** - Efficient GitHub API integration with rate limit handling, plus protocol cache hints (`ttlMs`/`cacheScope`) on list and read results
- **⌨️ Argument Completion** - Autocomplete for prompt and resource-template arguments (component names, package managers, build tools, and more)
- **🌐 Streamable HTTP Transport** - Stateless `/mcp` endpoint for multi-client deployments (MCP spec 2026-07-28)
- **🐳 Docker Ready** - Production-ready containerization with Docker Compose

## 🚀 Quick Start

```bash
# Basic usage (60 requests/hour)
npx @jpisnice/shadcn-ui-mcp-server

# With GitHub token (5000 requests/hour) - Recommended
npx @jpisnice/shadcn-ui-mcp-server --github-api-key ghp_your_token_here

# Switch frameworks
npx @jpisnice/shadcn-ui-mcp-server --framework svelte
npx @jpisnice/shadcn-ui-mcp-server --framework vue
npx @jpisnice/shadcn-ui-mcp-server --framework react-native

# Use Base UI instead of Radix (React only)
npx @jpisnice/shadcn-ui-mcp-server --ui-library base
```

**🎯 Get your GitHub token in 2 minutes**: [docs/getting-started/github-token.md](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/docs/getting-started/github-token.md)

## 📦 One-Click Installation (Claude Desktop)

Download and double-click the `.mcpb` file for instant installation:

1. Download `shadcn-ui-mcp-server.mcpb` from [Releases](https://github.com/Jpisnice/shadcn-ui-mcp-server/releases)
2. Double-click the file - Claude Desktop opens automatically
3. Enter your GitHub token (optional, for higher rate limits)
4. Click Install - tools are available immediately

**Manual install:** Claude Desktop → Settings → MCP → Add Server → Browse → Select `.mcpb` file

> **References:** [Anthropic Desktop Extensions](https://www.anthropic.com/engineering/desktop-extensions) | [Building MCPB](https://support.claude.com/en/articles/12922929-building-desktop-extensions-with-mcpb)

## 🌐 HTTP Transport & Docker Deployment

The server implements the **2026-07-28 MCP specification** (via MCP TypeScript SDK v2) and stays compatible with 2025-era clients. To make your client use the modern protocol, or to require it, see the [Modern Protocol Guide](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/docs/getting-started/modern-protocol.md). Besides stdio, it can serve **Streamable HTTP** at a single stateless `/mcp` endpoint for multi-client and production deployments:

### Quick Start with HTTP
```bash
# HTTP mode (stateless, supports many concurrent clients)
node build/index.js --mode http --port 7423

# Docker Compose (production ready)
docker-compose up -d

# Connect with Claude Code
claude mcp add --scope user --transport http shadcn-mcp-server http://localhost:7423/mcp
```

### Transport Modes
- **`stdio`** (default) - Standard input/output for CLI usage
- **`http`** - Streamable HTTP at `/mcp`
- **`dual`** - Both stdio and HTTP simultaneously

> The legacy SSE transport (`/sse` + `/message`) was removed. `--mode sse` is still accepted as a deprecated alias for `http`.

### Docker Examples
```bash
# Basic container
docker run -p 7423:7423 shadcn-ui-mcp-server

# With GitHub API token
docker run -p 7423:7423 -e GITHUB_PERSONAL_ACCESS_TOKEN=ghp_your_token shadcn-ui-mcp-server

# Docker Compose (recommended)
docker-compose up -d
curl http://localhost:7423/health
```

### Environment Variables
- `MCP_TRANSPORT_MODE` - Transport mode (stdio|http|dual)
- `MCP_PORT` - HTTP server port (default: 7423 - SHADCN on keypad!)
- `MCP_HOST` - Host binding (default: 0.0.0.0)
- `MCP_CORS_ORIGINS` - CORS origins (comma-separated)
- `MCP_PROTOCOL` - Protocol eras to accept: `any` (default; 2026-07-28 plus 2025-era fallback) or `modern` (2026-07-28 only). CLI: `--protocol`
- `GITHUB_PERSONAL_ACCESS_TOKEN` - GitHub API token
- `UI_LIBRARY` - UI primitive library: `radix` (default) or `base` (React only)

## 📚 Documentation

| Section | Description |
|---------|-------------|
| [🚀 Getting Started](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/getting-started/) | Installation, setup, and first steps |
| [⚙️ Configuration](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/configuration/) | Framework selection, tokens, and options |
| [🔌 Integration](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/integration/) | Editor and tool integrations |
| [📖 Usage](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/usage/) | Examples, tutorials, and use cases |
| [🎨 Frameworks](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/frameworks/) | Framework-specific documentation |
| [🐛 Troubleshooting](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/troubleshooting/) | Common issues and solutions |
| [🔧 API Reference](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/api/) | Tool reference and technical details |

## 🎨 Framework Support

This MCP server supports four popular shadcn implementations:

| Framework | Repository | Maintainer | Description |
|-----------|------------|------------|-------------|
| **React** (default) | [shadcn/ui](https://ui.shadcn.com/) | [shadcn](https://github.com/shadcn) | React components from shadcn/ui v4 |
| **Svelte** | [shadcn-svelte](https://www.shadcn-svelte.com/) | [huntabyte](https://github.com/huntabyte) | Svelte components from shadcn-svelte |
| **Vue** | [shadcn-vue](https://www.shadcn-vue.com/) | [unovue](https://github.com/unovue) | Vue components from shadcn-vue |
| **React Native** | [react-native-reusables](https://github.com/founded-labs/react-native-reusables) | [Founded Labs](https://github.com/founded-labs) | React Native components from react-native-reusables |

### UI Library (React only)

shadcn/ui v4 supports two primitive libraries for React: **Radix UI** (default) and **Base UI**.

```bash
# Radix UI (default)
npx @jpisnice/shadcn-ui-mcp-server --framework react --ui-library radix

# Base UI
npx @jpisnice/shadcn-ui-mcp-server --framework react --ui-library base

# Or via environment variable
UI_LIBRARY=base npx @jpisnice/shadcn-ui-mcp-server
```

Claude Desktop config example:
```json
{
  "args": ["--framework", "react", "--ui-library", "base"]
}
```

## 🛠️ Essential Setup

### 1. Get GitHub Token (Recommended)
```bash
# Visit: https://github.com/settings/tokens
# Generate token with no scopes needed
export GITHUB_PERSONAL_ACCESS_TOKEN=ghp_your_token_here
```

### 2. Run Server
```bash
# React (default)
npx @jpisnice/shadcn-ui-mcp-server

# Svelte
npx @jpisnice/shadcn-ui-mcp-server --framework svelte

# Vue  
npx @jpisnice/shadcn-ui-mcp-server --framework vue

# React Native
npx @jpisnice/shadcn-ui-mcp-server --framework react-native
```

### 3. Integrate with Your Editor
- **Autohand Code**: See [Autohand Code Integration](#-autohand-code-integration) below
- **Claude Code**: See [Claude Code Integration](#-claude-code-integration) below
- **VS Code**: [docs/integration/vscode.md](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/docs/integration/vscode.md)
- **Cursor**: [docs/integration/cursor.md](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/docs/integration/cursor.md)
- **Claude Desktop**: [docs/integration/claude-desktop.md](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/docs/integration/claude-desktop.md)
- **Continue.dev**: [docs/integration/continue.md](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/docs/integration/continue.md)

## 💻 Autohand Code Integration

Use the [Autohand Code CLI](https://github.com/autohandai/code-cli/) to add the shadcn/ui MCP server:

```bash
autohand mcp add shadcn bunx -y @jpisnice/shadcn-ui-mcp-server --github-api-key YOUR_TOKEN
```

Add `--scope project` before `shadcn` to save the server in the current project's `.autohand` configuration instead of your user configuration.

## 💻 Claude Code Integration

### Quick Add (CLI)

```bash
# Add the shadcn-ui MCP server
claude mcp add shadcn -- bunx -y @jpisnice/shadcn-ui-mcp-server --github-api-key YOUR_TOKEN
```

### HTTP Transport

For production deployments with the Streamable HTTP transport:

```bash
# Start server in HTTP mode
node build/index.js --mode http --port 7423

# Connect with Claude Code
claude mcp add --scope user --transport http shadcn-mcp-server http://localhost:7423/mcp
```

### Framework-Specific Commands

See [Claude Code Integration Guide](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/docs/integration/claude-code.md) for framework-specific commands (React, Svelte, Vue, React Native).

> **Reference:** [Claude Code MCP Documentation](https://code.claude.com/docs/en/mcp)

## 💻 Other AI Agent Integration

Use [Agent Add](https://github.com/pea3nut/agent-add) to install the existing MCP configuration, then select your client:

```bash
npx -y agent-add --global --mcp https://raw.githubusercontent.com/Jpisnice/shadcn-ui-mcp-server/master/.mcp.json
```

## 🎯 Use Cases

- **AI-Powered Development** - Let AI assistants build UIs with shadcn/ui
- **Multi-Client Deployments** - Stateless HTTP transport scales horizontally without sticky sessions
- **Production Environments** - Docker Compose ready with health checks and monitoring
- **Component Discovery** - Explore available components and their usage
- **Multi-Framework Learning** - Compare React, Svelte, Vue, and React Native implementations
- **Rapid Prototyping** - Get complete block implementations for dashboards, forms, etc.
- **Code Generation** - Generate component code with proper dependencies

## 📦 Installation

```bash
# Global installation (optional)
npm install -g @jpisnice/shadcn-ui-mcp-server

# Or use npx (recommended)
npx @jpisnice/shadcn-ui-mcp-server
```

## 🔨 Building from Source

### Prerequisites

- Node.js >= 20.0.0
- npm or pnpm

### Build Steps

```bash
# Clone the repository
git clone https://github.com/Jpisnice/shadcn-ui-mcp-server.git
cd shadcn-ui-mcp-server

# Install dependencies
npm install

# Build the project
npm run build

# Run the server
node build/index.js --github-api-key YOUR_TOKEN
```

### Run Locally

```bash
# After building, run with options
node build/index.js --github-api-key YOUR_TOKEN
node build/index.js --framework svelte
```

### Building MCPB Package

The project includes a `manifest.json` following the [MCPB specification](https://github.com/modelcontextprotocol/mcpb). The `.mcpb` file is a ZIP archive containing the server, dependencies, and configuration.

See [CONTRIBUTING.md](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/CONTRIBUTING.md) for detailed packaging instructions.

> **Reference:** [Building Desktop Extensions with MCPB](https://support.claude.com/en/articles/12922929-building-desktop-extensions-with-mcpb)

## 🔗 Quick Links

- 📖 [Full Documentation](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/)
- 🚀 [Getting Started Guide](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/getting-started/)
- 🌐 [HTTP Transport & Docker Guide](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/HTTP_TRANSPORT.md)
- 🧭 [Modern Protocol Guide (2026-07-28)](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/docs/getting-started/modern-protocol.md)
- 📝 [Changelog](https://github.com/Jpisnice/shadcn-ui-mcp-server/blob/HEAD/CHANGELOG.md)
- 🎨 [Framework Comparison](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/frameworks/)
- 🔧 [API Reference](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/api/)
- 🐛 [Troubleshooting](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/docs/troubleshooting/)
- 💬 [Issues & Discussions](https://github.com/Jpisnice/shadcn-ui-mcp-server)

## 📄 License

MIT License - see [LICENSE](https://github.com/Jpisnice/shadcn-ui-mcp-server/tree/HEAD/LICENSE) for details.

## 🙏 Acknowledgments

- **[shadcn](https://github.com/shadcn)** - For the amazing React UI component library
- **[huntabyte](https://github.com/huntabyte)** - For the excellent Svelte implementation
- **[unovue](https://github.com/unovue)** - For the comprehensive Vue implementation
- **[Founded Labs](https://github.com/founded-labs)** - For the React Native implementation
- **[Anthropic](https://anthropic.com)** - For the Model Context Protocol specification

---

**Made with ❤️ by [Janardhan Polle](https://github.com/Jpisnice)**

**Star ⭐ this repo if you find it helpful!**
