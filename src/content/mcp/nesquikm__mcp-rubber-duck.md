---
name: "mcp-rubber-duck"
description: "An MCP server that bridges to multiple OpenAI-compatible LLMs - your AI rubber duck debugging panel for explaining problems to various AI \"ducks\" and getting different perspectives"
description_tr: "Birden fazla OpenAI-uyumlu LLM'ye bağlanan bir MCP sunucusu - çeşitli AI \"ördeklerine\" sorunlarınızı açıklayıp farklı perspektifler almak için ideal AI rubber duck debugging paneli"
category: "Coding Agents"
repo: "nesquikm/mcp-rubber-duck"
stars: 185
url: "https://github.com/nesquikm/mcp-rubber-duck"
body_length: 15822
license: "MIT"
language: "TypeScript"
body_tr: |-
  # MCP Rubber Duck
  
  Birden fazla LLM'yi sorgulayan bir MCP (Model Context Protocol) sunucusu -- hem OpenAI-uyumlu HTTP API'leri hem de CLI kodlama aracılarını destekler. Tıpkı rubber duck debugging gibi, sorunlarınızı çeşitli yapay zeka "ordeklerine" açıklayın ve farklı perspektifler alın!
  
  [![npm version](https://img.shields.io/npm/v/mcp-rubber-duck.svg)](https://www.npmjs.com/package/mcp-rubber-duck)
  [![Docker Image](https://img.shields.io/badge/docker-ghcr.io-blue)](https://github.com/nesquikm/mcp-rubber-duck/pkgs/container/mcp-rubber-duck)
  [![MCP Registry](https://img.shields.io/badge/MCP-Registry-green)](https://registry.modelcontextprotocol.io)
  
  <p align="center">
    
  </p>
  
  ## Özellikler
  
  - **Evrensel OpenAI Uyumluluğu** -- Herhangi bir OpenAI-uyumlu API endpoint'i ile çalışır
  - **CLI Aracı Desteği** -- CLI kodlama aracılarını (Claude Code, Codex, Gemini CLI, Grok, Aider) ordek olarak kullanın
  - **Birden Fazla Ordek** -- Birden fazla LLM sağlayıcısını eş zamanlı olarak yapılandırın ve sorgulayın
  - **Konuşma Yönetimi** -- Bağlam birden fazla mesajda korunur
  - **Duck Council** -- Tüm yapılandırılmış ordeklarınızdan yanıtlar alın
  - **Fikir Birliği Oylaması** -- Çok ordekli oylama, akıl yürütme ve güven puanları ile
  - **LLM-as-Judge** -- Ordekklerinin birbirinin yanıtlarını değerlendir ve sıralanmasını sağlayın
  - **Yinelemeli İyileştirme** -- İki ordek yanıtları işbirliği ile geliştirer
  - **Yapılandırılmış Tartışmalar** -- Oxford, Sokratik ve karşıt tartışma formatları
  - **MCP Prompts** -- Çok-LLM iş akışları için 8 yeniden kullanılabilir prompt şablonu
  - **Vision Input** -- Resimleri promptların yanında vision-özellikli modellere gönderin ([docs](https://github.com/nesquikm/mcp-rubber-duck/tree/HEAD/docs/tools.md#vision-input))
  - **Otomatik Failover** -- Primary başarısız olursa diğer sağlayıcılara geri döner
  - **Sağlık İzleme** -- Tüm sağlayıcılar için gerçek zamanlı sağlık kontrolleri
  - **Kullanım Takibi** -- Sağlayıcı başına request'ler, tokenler ve tahmini maliyetleri takip edin
  - **MCP Bridge** -- Ordekkeri genişletilmiş işlevsellik için diğer MCP sunucularına bağlayın ([docs](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/mcp-bridge.md))
  - **Guardrails** -- Rate limiting, token limitleri, pattern blocking ve PII redaksiyon ile taşınabilir güvenlik katmanı ([docs](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/guardrails.md))
  - **Granüler Güvenlik** -- Sunucu başına onay kontrolleri ve oturum tabanlı onaylar
  - **İnteraktif UI'ler** -- Karşılaştırma, oy, tartışma ve kullanım araçları için zengin HTML panelleri ([MCP Apps](https://github.com/modelcontextprotocol/ext-apps) aracılığıyla)
  - **Tool Açıklamaları** -- Tool davranışı için MCP-uyumlu ipuçları (read-only, destructive, vb.)
  - **Yapılandırılmış Output** -- Istemci tarafı doğrulama için yapılandırılmış JSON döndüren araçlarda `outputSchema` (Cursor, VS Code/Copilot)
  
  ## Desteklenen Sağlayıcılar
  
  ### HTTP Sağlayıcılar (OpenAI-uyumlu API)
  
  OpenAI-uyumlu API endpoint'i olan herhangi bir sağlayıcı, şunlar dahil:
  
  - **OpenAI** (GPT-5.1, o3, o4-mini)
  - **Google Gemini** (Gemini 3, Gemini 2.5 Pro/Flash)
  - **Anthropic** (OpenAI-uyumlu endpoint'ler aracılığıyla)
  - **Groq** (Llama 4, Llama 3.3)
  - **Together AI** (Llama 4, Qwen ve daha fazlası)
  - **Perplexity** (Web araması ile Online modeller)
  - **Anyscale**, **Azure OpenAI**, **Ollama**, **LM Studio**, **Custom**
  
  ### CLI Sağlayıcılar (Kodlama Aracıları)
  
  Yerel işlemler olarak çalışan komut satırı kodlama aracıları:
  
  - **Claude Code** (`claude`) -- **Codex** (`codex`) -- **Gemini CLI** (`gemini`) -- **Grok CLI** (`grok`) -- **Aider** (`aider`) -- **Custom**
  
  Tam kurulum ve yapılandırma için bkz. [CLI Providers](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/cli-providers.md).
  
  ## Hızlı Başlangıç
  
  ```bash
  # Küresel olarak yükle
  npm install -g mcp-rubber-duck
  
  # Veya Claude Desktop yapılandırmasında npx'i doğrudan kullan
  npx mcp-rubber-duck
  ```
  
  **Claude Desktop kullanıyor musunuz?** [Claude Desktop Yapılandırması](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/claude-desktop.md)'na atlayın.
  **Cursor, VS Code, Windsurf veya başka bir araç kullanıyor musunuz?** [Kurulum Rehberi](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/setup.md)'ne bakın.
  
  ## Kurulum
  
  ### Ön Koşullar
  
  - Node.js 20 veya üstü
  - npm veya yarn
  - HTTP sağlayıcısı için en az bir API anahtarı, **veya** yerel olarak yüklenmiş bir CLI kodlama aracısı
  
  ### NPM'den Yükle
  
  ```bash
  npm install -g mcp-rubber-duck
  ```
  
  ### Kaynaktan Yükle
  
  ```bash
  git clone https://github.com/nesquikm/mcp-rubber-duck.git
  cd mcp-rubber-duck
  npm install
  npm run build
  npm start
  ```
  
  ## Yapılandırma
  
  Bir `.env` dosyası veya `config/config.json` oluşturun. Ana ortam değişkenleri:
  
  | Değişken | Açıklama |
  |----------|----------|
  | `OPENAI_API_KEY` | OpenAI API anahtarı |
  | `GEMINI_API_KEY` | Google Gemini API anahtarı |
  | `GROQ_API_KEY` | Groq API anahtarı |
  | `DEFAULT_PROVIDER` | Varsayılan sağlayıcı (örn. `openai`) |
  | `DEFAULT_TEMPERATURE` | Varsayılan sıcaklık (örn. `0.7`) |
  | `LOG_LEVEL` | `debug`, `info`, `warn`, `error` |
  | `MCP_SERVER` | MCP sunucu modu için `true` olarak ayarlayın |
  | `MCP_BRIDGE_ENABLED` | MCP Bridge'i etkinleştir (ordekkeri dış MCP sunucularına erişir) |
  | `CUSTOM_{NAME}_*` | Özel HTTP sağlayıcılar |
  | `CLI_{AGENT}_ENABLED` | CLI aracılarını etkinleştir (`CLAUDE`, `CODEX`, `GEMINI`, `GROK`, `AIDER`) |
  
  Tam referans: **[Yapılandırma docs](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/configuration.md)**
  
  ## İnteraktif UI'ler (MCP Apps)
  
  Dört araç -- `compare_ducks`, `duck_vote`, `duck_debate` ve `get_usage_stats` -- [MCP Apps](https://github.com/modelcontextprotocol/ext-apps) aracılığıyla desteklenen MCP istemcilerinin içinde zengin etkileşimli HTML panelleri render edebilir. Bu MCP sunucusu destekleyen bir istemcide yapılandırıldıktan sonra, UI'ler otomatik olarak görünür -- ek kurulum gerekli değildir. MCP Apps desteği olmayan istemciler yine de aynı düz metin çıktısını alır (hiçbir işlevsellik kaybedilmez). Desteklenen istemcilerin güncel listesi için [MCP Apps repo](https://github.com/modelcontextprotocol/ext-apps)'ya bakın.
  
  ### Ordekkeri Karşılaştır
  
  Birden fazla model yanıtını yan yana karşılaştırın, gecikme göstergeleri, token sayıları, model rozetleri ve hata durumları ile.
  
  <p align="center">
    
  </p>
  
  ### Duck Vote
  
  Birden fazla ordek'in seçenekleri oylamasını sağlayın, görsel oy talsı, bar grafikler, fikir birliği rozeti, kazanan kartı, güven çubukları ve daraltılabilir akıl yürütme ile görüntülenmiş.
  
  <p align="center">
    
  </p>
  
  ### Duck Debate
  
  Ordekkeler arasında yapılandırılmış çok turlu tartışma, tur-tur görüş, format rozeti, katılımcı listesi, daraltılabilir turlar ve sentez bölümü ile gösterilir.
  
  <p align="center">
    
  </p>
  
  ### Kullanım İstatistikleri
  
  Özet kartları, genişletilebilir satırları olan sağlayıcı dökümü, token dağılımı çubukları ve tahmini maliyetler ile kullanım analitikleri.
  
  <p align="center">
    
  </p>
  
  ## Mevcut Araçlar
  
  | Araç | Açıklama |
  |------|----------|
  | `ask_duck` | Belirli bir LLM sağlayıcısına tek bir soru sorun |
  | `chat_with_duck` | Bağlam mesajlar arasında korunan konuşma |
  | `clear_conversations` | Tüm konuşma geçmişini temizle |
  | `list_ducks` | Yapılandırılmış sağlayıcıları ve sağlık durumunu listele |
  | `list_models` | Sağlayıcılar için mevcut modelleri listele |
  | `compare_ducks` | Aynı soruyu birden fazla sağlayıcıya eş zamanlı olarak sorun |
  | `duck_council` | Tüm yapılandırılmış ordekkelerden yanıt alın |
  | `get_usage_stats` | Kullanım istatistikleri ve tahmini maliyetler |
  | `duck_vote` | Akıl yürütme ve güven ile çok-ordekli oylama |
  | `duck_judge` | Bir ordek'in diğerlerinin yanıtlarını değerlendirmesini sağlayın |
  | `duck_iterate` | İki ordek arasında yanıtı yinelemeli olarak iyileştirin |
  | `duck_debate` | Ordekkeler arasında yapılandırılmış çok-tur tartışma |
  | `mcp_status` | MCP Bridge durumu ve bağlı sunucular |
  | `get_pending_approvals` | MCP tool onayı bekleyen istekler |
  | `approve_mcp_request` | Ordek'in MCP tool isteğini onayla veya reddet |
  
  Giriş şemaları ile tam referans: **[Tools docs](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/tools.md)**
  
  ## Mevcut Promptlar
  
  | Prompt | Amaç | Gerekli Bağımsız Değişkenler |
  |--------|------|------------------------------|
  | `perspectives` | Atanmış merceğe sahip çok açılı analiz | `problem`, `perspectives` |
  | `assumptions` | Planların içindeki gizli varsayımları ortaya çıkar | `plan` |
  | `blindspots` | Göz ardı edilen riskleri ve boşlukları avla | `proposal` |
  | `tradeoffs` | Yapılandırılmış seçenek karşılaştırması | `options`, `criteria` |
  | `red_team` | Birden fazla açıdan güvenlik/risk analizi | `target` |
  | `reframe` | Farklı seviyelerde sorun çerçevelemesi | `problem` |
  | `architecture` | Kaygılar arasında tasarım incelemesi | `design`, `workloads`, `priorities` |
  | `diverge_converge` | Farklı keşif ardından yakınsama | `challenge` |
  
  Örnekler ile tam referans: **[Prompts docs](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/prompts.md)**
  
  ## Geliştirme
  
  ```bash
  npm run dev        # Watch modu ile geliştirme
  npm test           # Tüm testleri çalıştır
  npm run lint       # ESLint
  npm run typecheck  # Emit olmadan type kontrol
  ```
  
  ## [Dokümantasyon](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/README.md)
  
  | Konu | Link |
  |------|------|
  | **Kurulum rehberi (tüm araçlar)** | **[docs/setup.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/setup.md)** |
  | Tam yapılandırma referansı | [docs/configuration.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/configuration.md) |
  | Claude Desktop kurulumu | [docs/claude-desktop.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/claude-desktop.md) |
  | Şemalar ile tüm araçlar | [docs/tools.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/tools.md) |
  | Prompt şablonları | [docs/prompts.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/prompts.md) |
  | CLI kodlama aracıları | [docs/cli-providers.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/cli-providers.md) |
  | MCP Bridge | [docs/mcp-bridge.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/mcp-bridge.md) |
  | Guardrails | [docs/guardrails.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/guardrails.md) |
  | Docker dağıtımı | [docs/docker.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/docker.md) |
  | Sağlayıcıya özel kurulum | [docs/provider-setup.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/provider-setup.md) |
  | Kullanım örnekleri | [docs/usage-examples.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/usage-examples.md) |
  | Mimari | [docs/architecture.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/architecture.md) |
  | Yol Haritası | [docs/roadmap.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/roadmap.md) |
  
  ## Sorun Giderme
  
  ### Sağlayıcı Çalışmıyor
  1. API anahtarının doğru ayarlandığını kontrol edin
  2. Endpoint URL'sinin doğru olduğunu doğrulayın
  3. Sağlık kontrolü çalıştırın: `list_ducks({ check_health: true })`
  4. Ayrıntılı hata mesajları için logları kontrol edin
  
  ### Bağlantı Sorunları
  - Yerel sağlayıcılar (Ollama, LM Studio) için, çalıştığından emin olun
  - Yerel endpoint'ler için güvenlik duvarı ayarlarını kontrol edin
  - Bulut sağlayıcılarına ağ bağlantısını doğrulayın
  
  ### Rate Limiting
  - Alternatif sağlayıcılara failover yapılandırın
  - `max_retries` ve `timeout` ayarlarını ayarlayın
  - Rate limiting yapılandırması için [Guardrails](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/guardrails.md)'e bakın
  
  ## Katkıda Bulunma
  
  ```
       __
     <(o )___
      ( ._> /
       `---'  Quack! Hata ayıklamaya hazır!
  ```
  
  Katkıları seviyoruz! Hataları düzenliyorsanız, özellik ekleniyorsanız veya ordekkelerimize yeni hileler öğreniyorsanız, sürüye katılmanızı severdik.
  
  Başlamak için [Katkı Rehberi](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/CONTRIBUTING.md)'ne göz atın.
  
  **Katkıda bulunanlar için hızlı başlangıç:**
  1. Depoyu fork edin
  2. Bir feature şubesi oluşturun
  3. [Geleneksel commit yönergelerini](https://github.com/nesquikm/mcp-rubber-duck/tree/HEAD/CONTRIBUTING.md#commit-messages-duck-communication-protocol) izleyin
  4. Yeni işlevsellik için testler ekleyin
  5. Pull request gönderin
  
  ## Lisans
  
  MIT Lisansı - ayrıntılar için LICENSE dosyasına bakın
  
  ## Teşekkürler
  
  - Rubber duck debugging yöntemi tarafından ilham alınmıştır
  - Model Context Protocol (MCP) üzerine inşa edilmiştir
  - HTTP sağlayıcı uyumluluğu için OpenAI SDK kullanır
  - CLI kodlama aracılarını destekler (Claude Code, Codex, Gemini CLI, Grok, Aider)
  
  ## Değişiklik Günlüğü
  
  Değişiklik ve sürümlerin ayrıntılı geçmişi için [CHANGELOG.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/CHANGELOG.md)'ye bakın.
  
  ## Kayıt ve Dizin
  
  - **NPM Paketi**: [npmjs.com/package/mcp-rubber-duck](https://www.npmjs.com/package/mcp-rubber-duck)
  - **Docker İmajları**: [ghcr.io/nesquikm/mcp-rubber-duck](https://github.com/nesquikm/mcp-rubber-duck/pkgs/container/mcp-rubber-duck)
  - **MCP Registry**: Official MCP sunucusu `io.github.nesquikm/rubber-duck`
  - **Glama Dizini**: [glama.ai/mcp/servers/@nesquikm/mcp-rubber-duck](https://glama.ai/mcp/servers/@nesquikm/mcp-rubber-duck)
  - **Awesome MCP Servers**: [Topluluk dizininde](https://github.com/punkpeye/awesome-mcp-servers) listelendi
  
  ## Destek
  
  - Sorunları bildir: https://github.com/nesquikm/mcp-rubber-duck/issues
  - Dokümantasyon: https://github.com/nesquikm/mcp-rubber-duck/wiki
  - Tartışmalar: https://github.com/nesquikm/mcp-rubber-duck/discussions
  
  ---
  
  AI Duck Paneliniz ile Mutlu Hata Ayıklamalar!
---

# MCP Rubber Duck

An MCP (Model Context Protocol) server that acts as a bridge to query multiple LLMs -- both OpenAI-compatible HTTP APIs and CLI coding agents. Just like rubber duck debugging, explain your problems to various AI "ducks" and get different perspectives!

[![npm version](https://img.shields.io/npm/v/mcp-rubber-duck.svg)](https://www.npmjs.com/package/mcp-rubber-duck)
[![Docker Image](https://img.shields.io/badge/docker-ghcr.io-blue)](https://github.com/nesquikm/mcp-rubber-duck/pkgs/container/mcp-rubber-duck)
[![MCP Registry](https://img.shields.io/badge/MCP-Registry-green)](https://registry.modelcontextprotocol.io)

<p align="center">
  
</p>

> **Why direct provider integration?** MCP's `sampling` primitive -- a server borrowing the *host's* model -- was deprecated in the [2026-07-28 spec](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2577) in favor of servers integrating directly with LLM provider APIs. Rubber Duck has always worked this way (it brings its own ducks), so it's aligned with where the protocol is heading -- no migration required.

## Features

- **Universal OpenAI Compatibility** -- Works with any OpenAI-compatible API endpoint
- **CLI Agent Support** -- Use CLI coding agents (Claude Code, Codex, Gemini CLI, Grok, Aider) as ducks
- **Multiple Ducks** -- Configure and query multiple LLM providers simultaneously
- **Conversation Management** -- Maintain context across multiple messages
- **Duck Council** -- Get responses from all your configured LLMs at once
- **Consensus Voting** -- Multi-duck voting with reasoning and confidence scores
- **LLM-as-Judge** -- Have ducks evaluate and rank each other's responses
- **Iterative Refinement** -- Two ducks collaboratively improve responses
- **Structured Debates** -- Oxford, Socratic, and adversarial debate formats
- **MCP Prompts** -- 8 reusable prompt templates for multi-LLM workflows
- **Vision Input** -- Send images alongside prompts to vision-capable models ([docs](https://github.com/nesquikm/mcp-rubber-duck/tree/HEAD/docs/tools.md#vision-input))
- **Automatic Failover** -- Falls back to other providers if primary fails
- **Health Monitoring** -- Real-time health checks for all providers
- **Usage Tracking** -- Track requests, tokens, and estimated costs per provider
- **MCP Bridge** -- Connect ducks to other MCP servers for extended functionality ([docs](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/mcp-bridge.md))
- **Guardrails** -- Pluggable safety layer with rate limiting, token limits, pattern blocking, and PII redaction ([docs](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/guardrails.md))
- **Granular Security** -- Per-server approval controls with session-based approvals
- **Interactive UIs** -- Rich HTML panels for compare, vote, debate, and usage tools (via [MCP Apps](https://github.com/modelcontextprotocol/ext-apps))
- **Tool Annotations** -- MCP-compliant hints for tool behavior (read-only, destructive, etc.)
- **Structured Output** -- `outputSchema` on tools returning structured JSON for client-side validation (Cursor, VS Code/Copilot)
- **Spec-Aligned by Design** -- connects directly to provider APIs, the path the MCP `2026-07-28` spec recommends now that server-side `sampling` is deprecated ([SEP-2577](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2577))

## Supported Providers

### HTTP Providers (OpenAI-compatible API)

Any provider with an OpenAI-compatible API endpoint, including:

- **OpenAI**
- **Google Gemini**
- **Anthropic** (via OpenAI-compatible endpoints)
- **Groq** (fast inference for open-weight models)
- **Together AI** (broad open-weight model catalog)
- **Perplexity** (online models with web search)
- **Azure OpenAI**, **Ollama**, **LM Studio**, **Custom**

### CLI Providers (Coding Agents)

Command-line coding agents that run as local processes:

- **Claude Code** (`claude`) -- **Codex** (`codex`) -- **Gemini CLI** (`gemini`) -- **Grok CLI** (`grok`) -- **Aider** (`aider`) -- **Custom**

See [CLI Providers](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/cli-providers.md) for full setup and configuration.

## Quick Start

```bash
# Install globally
npm install -g mcp-rubber-duck

# Or use npx directly in Claude Desktop config
npx mcp-rubber-duck
```

**Using Claude Desktop?** Jump to [Claude Desktop Configuration](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/claude-desktop.md).
**Using Cursor, VS Code, Windsurf, or another tool?** See the [Setup Guide](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/setup.md).

## Installation

### Prerequisites

- Node.js 20 or higher
- npm or yarn
- At least one API key for an HTTP provider, **or** a CLI coding agent installed locally

### Install from NPM

```bash
npm install -g mcp-rubber-duck
```

### Install from Source

```bash
git clone https://github.com/nesquikm/mcp-rubber-duck.git
cd mcp-rubber-duck
npm install
npm run build
npm start
```

## Configuration

Create a `.env` file or `config/config.json`. Key environment variables:

| Variable | Description |
|----------|-------------|
| `OPENAI_API_KEY` | OpenAI API key |
| `GEMINI_API_KEY` | Google Gemini API key |
| `GROQ_API_KEY` | Groq API key |
| `OPENAI_DEFAULT_MODEL` | OpenAI model (default: `gpt-5.4`) |
| `GEMINI_DEFAULT_MODEL` | Gemini model (default: `gemini-3.8-flash`) |
| `GROQ_DEFAULT_MODEL` | Groq model (default: `openai/gpt-oss-120b`) |
| `DEFAULT_PROVIDER` | Default provider key: `openai`, `google`, `groq`, `ollama`, or a custom name |
| `DEFAULT_TEMPERATURE` | Default temperature (e.g., `0.7`) |
| `LOG_LEVEL` | `debug`, `info`, `warn`, `error` |
| `MCP_SERVER` | Set to `true` for MCP server mode |
| `MCP_BRIDGE_ENABLED` | Enable MCP Bridge (ducks access external MCP servers) |
| `MCP_TRANSPORT` | Server transport: `stdio` (default) or `http` |
| `MCP_HTTP_HOST` | HTTP bind host (default: `127.0.0.1`) |
| `MCP_HTTP_PORT` | HTTP port, an integer 1-65535 (default: `3000`) |
| `MCP_HTTP_TOKEN` | Bearer token required on HTTP requests |
| `MCP_HTTP_ALLOWED_ORIGINS` | Comma-separated extra origins allowed to call the HTTP endpoint |
| `MCP_HTTP_ALLOWED_HOSTS` | Comma-separated extra `Host` header values (hostnames) the HTTP endpoint accepts |
| `CUSTOM_{NAME}_*` | Custom HTTP providers |
| `CLI_{AGENT}_ENABLED` | Enable CLI agents (`CLAUDE`, `CODEX`, `GEMINI`, `GROK`, `AIDER`) |

Full reference: **[Configuration docs](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/configuration.md)**

### Transports

The server speaks MCP over **stdio** by default, which is what Claude Desktop, Claude Code and most MCP hosts launch. Clients on the 2026-07-28 protocol and on 2025-11-25 are both served from the same binary.

**Streamable HTTP is opt-in.** Set `MCP_TRANSPORT=http` and the server answers `POST /mcp` on `MCP_HTTP_HOST:MCP_HTTP_PORT` (`127.0.0.1:3000` by default), statelessly, in both protocol eras:

```bash
MCP_TRANSPORT=http MCP_HTTP_TOKEN=$(openssl rand -hex 32) npx mcp-rubber-duck
```

- **Token.** When `MCP_HTTP_TOKEN` is set, every request needs `Authorization: Bearer <token>`; anything else gets `401`. Binding to anything other than loopback (`127.x`, `localhost`, `::1`) **without** a token refuses to start.
- **Host and Origin.** A request whose `Host` is not localhost, `MCP_HTTP_HOST` itself, or a hostname listed in `MCP_HTTP_ALLOWED_HOSTS` gets `403`, and so does one whose `Origin` is not localhost or listed in `MCP_HTTP_ALLOWED_ORIGINS`; both lists are comma-separated hostnames. Requests with no `Origin` (non-browser clients) are served. When binding `0.0.0.0` (as in Docker), add the hostname clients use to `MCP_HTTP_ALLOWED_HOSTS`; otherwise only clients that reach the server as `localhost` pass.
- **Progress** streams as `notifications/progress` on the response SSE stream.

### Breaking changes in 2.0

- **MCP SDK v2.** Built on `@modelcontextprotocol/server` / `client` 2.4 (the final 2026-07-28 spec); Node.js 20+ is required.
- **Background tasks are 2026-07-28 only.** `duck_iterate` and `duck_debate` return a task (the `io.modelcontextprotocol/tasks` extension) only when the client declares that extension. Clients on 2025-11-25, and 2026-07-28 clients without it, get the ordinary synchronous result. `tasks/cancel` now really aborts the work.
- **Unknown tool** calls return the JSON-RPC error `-32602` instead of an `isError` result.
- **No MCP logging capability** is advertised (deprecated in 2026-07-28); logs go to stderr.

## Interactive UIs (MCP Apps)

Four tools -- `compare_ducks`, `duck_vote`, `duck_debate`, and `get_usage_stats` -- can render rich interactive HTML panels inside supported MCP clients via [MCP Apps](https://github.com/modelcontextprotocol/ext-apps). Once this MCP server is configured in a supporting client, the UIs appear automatically -- no additional setup is required. Clients without MCP Apps support still receive the same plain text output (no functionality is lost). See the [MCP Apps repo](https://github.com/modelcontextprotocol/ext-apps) for an up-to-date list of supported clients.

### Compare Ducks

Compare multiple model responses side-by-side, with latency indicators, token counts, model badges, and error states.

<p align="center">
  
</p>

### Duck Vote

Have multiple ducks vote on options, displayed as a visual vote tally with bar charts, consensus badge, winner card, confidence bars, and collapsible reasoning.

<p align="center">
  
</p>

### Duck Debate

Structured multi-round debate between ducks, shown as a round-by-round view with format badge, participant list, collapsible rounds, and synthesis section.

<p align="center">
  
</p>

### Usage Stats

Usage analytics with summary cards, provider breakdown with expandable rows, token distribution bars, and estimated costs.

<p align="center">
  
</p>

## Available Tools

| Tool | Description |
|------|-------------|
| `ask_duck` | Ask a single question to a specific LLM provider |
| `chat_with_duck` | Conversation with context maintained across messages |
| `clear_conversations` | Clear all conversation history |
| `list_ducks` | List configured providers and health status |
| `list_models` | List available models for providers |
| `compare_ducks` | Ask the same question to multiple providers simultaneously |
| `duck_council` | Get responses from all configured ducks |
| `get_usage_stats` | Usage statistics and estimated costs |
| `duck_vote` | Multi-duck voting with reasoning and confidence |
| `duck_judge` | Have one duck evaluate and rank others' responses |
| `duck_iterate` | Iteratively refine a response between two ducks |
| `duck_debate` | Structured multi-round debate between ducks |
| `mcp_status` | MCP Bridge status and connected servers |
| `get_pending_approvals` | Pending MCP tool approval requests |
| `approve_mcp_request` | Approve or deny a duck's MCP tool request |

Full reference with input schemas: **[Tools docs](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/tools.md)**

## Available Prompts

| Prompt | Purpose | Required Arguments |
|--------|---------|-------------------|
| `perspectives` | Multi-angle analysis with assigned lenses | `problem`, `perspectives` |
| `assumptions` | Surface hidden assumptions in plans | `plan` |
| `blindspots` | Hunt for overlooked risks and gaps | `proposal` |
| `tradeoffs` | Structured option comparison | `options`, `criteria` |
| `red_team` | Security/risk analysis from multiple angles | `target` |
| `reframe` | Problem reframing at different levels | `problem` |
| `architecture` | Design review across concerns | `design`, `workloads`, `priorities` |
| `diverge_converge` | Divergent exploration then convergence | `challenge` |

Full reference with examples: **[Prompts docs](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/prompts.md)**

## Development

```bash
npm run dev        # Development with watch mode
npm test           # Run all tests
npm run lint       # ESLint
npm run typecheck  # Type check without emit
```

## [Documentation](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/README.md)

| Topic | Link |
|-------|------|
| **Setup guide (all tools)** | **[docs/setup.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/setup.md)** |
| Full configuration reference | [docs/configuration.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/configuration.md) |
| Claude Desktop setup | [docs/claude-desktop.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/claude-desktop.md) |
| All tools with schemas | [docs/tools.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/tools.md) |
| Prompt templates | [docs/prompts.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/prompts.md) |
| CLI coding agents | [docs/cli-providers.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/cli-providers.md) |
| MCP Bridge | [docs/mcp-bridge.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/mcp-bridge.md) |
| Guardrails | [docs/guardrails.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/guardrails.md) |
| Docker deployment | [docs/docker.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/docker.md) |
| Provider-specific setup | [docs/provider-setup.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/provider-setup.md) |
| Usage examples | [docs/usage-examples.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/usage-examples.md) |
| Architecture | [docs/architecture.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/architecture.md) |
| Roadmap | [docs/roadmap.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/roadmap.md) |

## Troubleshooting

### Provider Not Working
1. Check API key is correctly set
2. Verify endpoint URL is correct
3. Run health check: `list_ducks({ check_health: true })`
4. Check logs for detailed error messages

### OpenAI gpt-5.6 / gpt-6 Models Fail With the MCP Bridge
OpenAI's Chat Completions API rejects function tools for the gpt-5.6 and gpt-6 families (`400 Function tools with reasoning_effort are not supported ... use /v1/responses`). They work for plain calls, but with `MCP_BRIDGE_ENABLED=true` the ducks attach tools and those requests fail. Use `gpt-5.4` (the default) or `gpt-5.4-mini` until Responses API support lands ([#166](https://github.com/nesquikm/mcp-rubber-duck/issues/166)).

### Connection Issues
- For local providers (Ollama, LM Studio), ensure they're running
- Check firewall settings for local endpoints
- Verify network connectivity to cloud providers

### Rate Limiting
- Configure failover to alternate providers
- Adjust `max_retries` and `timeout` settings
- See [Guardrails](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/docs/guardrails.md) for rate limiting configuration

## Contributing

```
     __
   <(o )___
    ( ._> /
     `---'  Quack! Ready to debug!
```

We love contributions! Whether you're fixing bugs, adding features, or teaching our ducks new tricks, we'd love to have you join the flock.

Check out our [Contributing Guide](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/CONTRIBUTING.md) to get started.

**Quick start for contributors:**
1. Fork the repository
2. Create a feature branch
3. Follow our [conventional commit guidelines](https://github.com/nesquikm/mcp-rubber-duck/tree/HEAD/CONTRIBUTING.md#commit-messages-duck-communication-protocol)
4. Add tests for new functionality
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Acknowledgments

- Inspired by the rubber duck debugging method
- Built on the Model Context Protocol (MCP)
- Uses OpenAI SDK for HTTP provider compatibility
- Supports CLI coding agents (Claude Code, Codex, Gemini CLI, Grok, Aider)

## Changelog

See [CHANGELOG.md](https://github.com/nesquikm/mcp-rubber-duck/blob/HEAD/CHANGELOG.md) for a detailed history of changes and releases.

## Registry & Directory

- **NPM Package**: [npmjs.com/package/mcp-rubber-duck](https://www.npmjs.com/package/mcp-rubber-duck)
- **Docker Images**: [ghcr.io/nesquikm/mcp-rubber-duck](https://github.com/nesquikm/mcp-rubber-duck/pkgs/container/mcp-rubber-duck)
- **MCP Registry**: Official MCP server `io.github.nesquikm/rubber-duck`
- **Glama Directory**: [glama.ai/mcp/servers/@nesquikm/mcp-rubber-duck](https://glama.ai/mcp/servers/@nesquikm/mcp-rubber-duck)
- **Awesome MCP Servers**: Listed in the [community directory](https://github.com/punkpeye/awesome-mcp-servers)

## Support

- Report issues: https://github.com/nesquikm/mcp-rubber-duck/issues
- Documentation: https://github.com/nesquikm/mcp-rubber-duck/wiki
- Discussions: https://github.com/nesquikm/mcp-rubber-duck/discussions

---

Happy Debugging with your AI Duck Panel!
