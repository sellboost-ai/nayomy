---
name: "code-assistant"
description: "Coding agent with basic list, read, replace_in_file, write, execute_command and web search tools. Supports multiple projects concurrently."
description_tr: "Temel list, read, replace_in_file, write, execute_command ve web search araçlarına sahip bir coding agenti. Birden fazla projeyi aynı anda destekler."
category: "Coding Agents"
repo: "stippi/code-assistant"
stars: 192
url: "https://github.com/stippi/code-assistant"
body_length: 7256
license: "MIT"
language: "Rust"
body_tr: |-
  # Code Assistant
  
  [![CI](https://github.com/stippi/code-assistant/actions/workflows/build.yml/badge.svg)](https://github.com/stippi/code-assistant/actions/workflows/build.yml)
  [![Trust Score](https://archestra.ai/mcp-catalog/api/badge/quality/stippi/code-assistant)](https://archestra.ai/mcp-catalog/stippi__code-assistant)
  
  Rust'ta inşa edilmiş, otonom kod analizi ve modifikasyonu için komut satırı ve grafik arayüzler sağlayan bir AI coding assistant.
  
  ## Ana Özellikler
  
  **Multi-Modal Tool Execution**: Farklı LLM yeteneklerine uyum sağlar ve yerel function calling, XML-tarzı etiketler ve triple-caret blokları içeren takılabilir tool invocation modları sayesinde çeşitli AI sağlayıcıları arasında uyumluluğu garanti eder.
  
  **Real-Time Streaming Interface**: Gelişmiş streaming işlemcileri, LLM'den akan tool invocation'ları ayrıştırır ve görüntüler. Güvenli olmayan tool kombinasyonlarını engellemek için akıllı filtreleme sağlar.
  
  **Session-Based Project Management**: Her chat session belirli bir projeye bağlıdır ve kalıcı state, working memory ve ek destek ile draft mesajları korur.
  
  **Multiple Interface Options**: Zed'in GPUI framework'ü üzerine inşa edilmiş modern GUI, geleneksel terminal arayüzü veya Claude Desktop gibi MCP istemcileriyle entegrasyonun headless MCP server modu arasından seçim yapın.
  
  **Agent Client Protocol (ACP) Support**: [Agent Client Protocol](https://agentclientprotocol.com/) standardıyla tam uyumlu, [Zed](https://zed.dev) gibi ACP-uyumlu editörlerle sorunsuz entegrasyonı sağlar. Kurulum talimatları için Zed'in [özel agent ekleme](https://zed.dev/docs/ai/external-agents#add-custom-agents) belgelerine bakın.
  
  **Session Compaction**: Context alanı bitmeden önce, agent bir session özeti oluşturur ve çalışmaya devam eder.
  
  **Auto-Loaded Repository Guidance**: Proje kökünden `AGENTS.md` (veya `CLAUDE.md` yedekleme) dosyasını otomatik olarak assistant'ın sistem bağlamına dahil eder ve davranışı repo'ya özel talimatlarla hizalar.
  
  ## Kurulum
  
  ```bash
  # macOS veya Linux üzerinde, rustup aracılığıyla Rust tool chain'i kurun:
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
  
  # Linux üzerinde, libxkbcommon‑dev ve libxkbcommon‑x11‑dev paketlerini kurun
  
  # macOS üzerinde, metal tool chain'e ihtiyacınız vardır:
  xcodebuild -downloadComponent MetalToolchain
  
  # Ardından repo'yu clone edin ve derleyin:
  git clone https://github.com/stippi/code-assistant
  cd code-assistant
  cargo build --release
  ```
  
  Binary `target/release/code-assistant` adresinde kullanılabilir olacaktır.
  
  ### İlk Kurulum
  
  Derlemeden sonra konfigürasyon dosyalarınızı oluşturun:
  
  ```bash
  # Config dizini oluştur
  mkdir -p ~/.config/code-assistant
  
  # Örnek konfigürasyonları kopyala
  cp providers.example.json ~/.config/code-assistant/providers.json
  cp models.example.json ~/.config/code-assistant/models.json
  
  # API key'lerinizi eklemek için dosyaları düzenleyin
  # Environment variable'ları ayarlayın veya JSON dosyalarını doğrudan güncelleyin
  export ANTHROPIC_API_KEY="sk-ant-..."
  export OPENAI_API_KEY="sk-..."
  ```
  
  Ayrıntılı kurulum talimatları için [Configuration](#configuration) bölümüne bakın.
  
  ## Proje Konfigürasyonu
  
  Mevcut projeleri tanımlamak için `~/.config/code-assistant/projects.json` oluşturun:
  
  ```jsonc
  {
    "code-assistant": {
      "path": "/Users/<username>/workspace/code-assistant",
      "format_on_save": {
        "**/*.rs": "cargo fmt" // Projede tüm dosyaları biçimlendirir, bu nedenle dosyaların zaten biçimlendirilmiş olduğundan emin olun
      }
    },
    "my-project": {
      "path": "/Users/<username>/workspace/my-project",
      "format_on_save": {
        "**/*.ts": "prettier --write {path}" // Formatlayıcı bir path kabul ederse "{path}" sağlayın
      }
    }
  }
  ```
  
  ### Format-on-Save Özelliği
  
  _İsteğe bağlı_ `format_on_save` alanı, modifikasyonlardan sonra dosyaların otomatik biçimlendirilmesine izin verir. Dosya desenlerini (glob sözdizimi kullanarak) shell komutlarıyla eşleştirir:
  - Glob desenlerine uyan dosyalar, assistant tarafından değiştirildikten sonra otomatik olarak biçimlendirilir
  - Tool parametreleri, biçimlendirilmiş içeriği yansıtmak üzere güncellenir ve LLM'nin mental modelini senkronize tutar
  - Bu, auto-formatting nedeniyle oluşan edit çakışmalarını önler
  
  Ayrıntılı dokumentasyon için [docs/format-on-save-feature.md](https://github.com/stippi/code-assistant/blob/HEAD/docs/format-on-save-feature.md) dosyasına bakın.
  
  **Önemli Notlar:**
  - Bu konfigürasyonda olmayan bir klasörden başlatırken, geçici bir proje otomatik olarak oluşturulur
  - Assistant'ın mevcut projeye (geçici olanlar da dahil) ve yapılandırılmış tüm projelere erişimi vardır
  - Her chat session kalıcı olarak ilk projesine ve klasörüne bağlıdır - bu daha sonra değiştirilemez
  - Tool sözdizimi (native/xml/caret) da session oluşturma sırasında sabitlenir
  
  ## Kullanım
  
  ### GUI Modu (Önerilir)
  
  ```bash
  # Grafik arayüzü ile başlat
  code-assistant --ui
  
  # Başlangıç görevi ile GUI'yi başlat
  code-assistant --ui --task "Kimlik doğrulama sistemini analiz et"
  ```
  
  ### Terminal Modu
  
  ```bash
  # Temel kullanım
  code-assistant --task "Bu kod tabanının amacını açıkla"
  
  # Belirli model ile
  code-assistant --task "Hata işleme ekle" --model "GPT-5"
  ```
  
  ### Çalışma Dizini Önemli
  
  `code-assistant`'ı başlattığınız dizin, session'ınızın proje bağlamını belirler. Assistant, çalışma dizininizi (PWD) hangi kod tabanı üzerinde çalıştığınızı anlamak için kullanır - dosya işlemleri, aramaları ve tool yürütmesini bu dizine kapsamlandırır.
  
  **En iyi pratik:** `code-assistant`'ı başlatmadan önce her zaman projenizin kök dizinine `cd` yapın.
  
  ```bash
  cd ~/workspace/my-project
  code-assistant --ui
  ```
  
  Sohbetler **dizin tarafından gruplandırılır**, bu nedenle doğru proje dizininden yeni bir sohbet başlatmak şunları sağlar:
  - Assistant'ın doğru dosya bağlamı vardır ve kod tabanınızda gezinebilir
  - Konuşma geçmişiniz proje başına organize kalır
  - O projeden `AGENTS.md` veya `CLAUDE.md` rehber dosyaları otomatik olarak yüklenir
  
  Farklı bir proje üzerinde çalışmanız gerekirse, mevcut bir session'ı başka bir yerden yeniden kullanmak yerine o projenin dizininden yeni bir sohbet açın.
  
  ### MCP Server Modu
  
  ```bash
  code-assistant server
  ```
  
  ### ACP Agent Modu
  
  ```bash
  # ACP-uyumlu agent olarak çalıştır
  code-assistant acp
  
  # Belirli model ile
  code-assistant acp --model "Claude Sonnet 4.5"
  ```
  
  ACP modu, [Agent Client Protocol](https://agentclientprotocol.com/) destekleyen editörlerle entegrasyonu sağlar; örneğin [Zed](https://zed.dev). ACP modunda çalışırken, code-assistant stdin/stdout üzerinden JSON-RPC aracılığıyla iletişim kurar ve bekleyen mesajlar, real-time streaming ve uygun izin işleme ile tool yürütmesi gibi özellikleri destekler.
  
  ## Konfigürasyon
  
  ### Model Konfigürasyonu
  
  Code-assistant, LLM sağlayıcılarını ve modellerini yönetmek için iki JSON konfigürasyon dosyası kullanır:
  
  **`~/.config/code-assistant/providers.json`** - Sağlayıcı kimlik bilgileri ve uç noktalarını yapılandırın:
  ```json
  {
    "anthropic": {
      "label": "Anthropic Claude",
      "provider": "anthropic",
      "config": {
        "api_key": "${ANTHROPIC_API_KEY}",
        "base_url": "https://api.anthropic.com/v1"
      }
    },
    "openai": {
      "label": "OpenAI",
      "provider": "openai-responses",
      "config": {
        "api_key": "${OPENAI_API_KEY}"
      }
    }
  }
  ```
  
  **`~/.config/code-assistant/models.json`** - Mevcut modelleri tanımlayın:
  ```json
  {
    "Claude Sonnet 4.5 (Thinking)": {
      "provider": "anthropic",
      "id": "claude-sonnet-4-5",
      "config": {
        "max_tokens": 32768,
        "thinking": {
          "type": "enabled",
          "budget_tokens": 8192
        }
      }
    },
    "Claude Sonnet 4.5": {
      "provider": "anthropic",
      "id": "claude-sonnet-4-5",
      "config": {
        "max_tokens": 32768
      }
    },
    "GPT-5": {
      "provider": "openai",
      "id": "gpt-5-codex",
      "config": {
        "temperature": 0.7
      }
    }
  }
  ```
  
  **Environment Variable Substitution**: API key'lerine başvurmak için sağlayıcı konfigürasyonlarında `${VAR_NAME}` kullanın.
  
  **Tam Örnekler**: Tüm desteklenen sağlayıcılarla (Anthropic, OpenAI, Ollama, SAP AI Core, Vertex AI, Groq, Cerebras, MistralAI, OpenRouter) tam konfigürasyon örnekleri için [`providers.example.json`](https://github.com/stippi/code-assistant/blob/HEAD/providers.example.json) ve [`models.example.json`](https://github.com/stippi/code-assistant/blob/HEAD/models.example.json) dosyalarına bakın.
  
  ### Tool Konfigürasyonu
  
  Bazı tools, işlevsellik görmek için harici API key'lerine ihtiyaç duyar. Bunları `~/.config/code-assistant/tools.json` dosyasında yapılandırın:
  
  ```json
  {
    "perplexity_api_key": "${PERPLEXITY_API_KEY}"
  }
  ```
  
  **Kullanılabilir Tool Ayarları**:
  - `perplexity_api_key` - AI destekli web araması için `perplexity_ask` toolunu etkinleştirir
  
  Gerekli konfigürasyonu olmayan tools, assistant tarafından kullanılabilir olmayacaktır.
  
  **Mevcut Modelleri Listele**:
  ```bash
  # Yapılandırılmış tüm modelleri gör
  code-assistant --list-models
  
  # Yapılandırılmış tüm sağlayıcıları gör
  code-assistant --list-providers
  ```
  
  <details>
  <summary>Claude Desktop Entegrasyonu (MCP)</summary>
  
  Claude Desktop ayarlarında yapılandırın (**Developer** sekmesi → **Edit Config**):
  
  ```jsonc
  {
    "mcpServers": {
      "code-assistant": {
        "command": "/path/to/code-assistant/target/release/code-assistant",
        "args": ["server"],
        "env": {
          "SHELL": "/bin/zsh"                 // Giriş shell'iniz
        }
      }
    }
  }
  ```
  
  </details>
  
  <details>
  <summary>Zed Editor Entegrasyonu (ACP)</summary>
  
  Zed ayarlarında yapılandırın:
  
  ```json
  {
    "agent_servers": {
      "Code-Assistant": {
        "command": "/path/to/code-assistant/target/release/code-assistant",
        "args": ["acp", "--model", "Claude Sonnet 4.5"],
        "env": {
          "ANTHROPIC_API_KEY": "sk-ant-..."
        }
      }
    }
  }
  ```
  
  `providers.json` ve `models.json` dosyalarınızın belirttiğiniz model ile yapılandırıldığından emin olun. Agent, tam ACP desteği ile Zed'in assistant panelinde görünecektir.
  
  Ayrıntılı kurulum talimatları için [Zed'in özel agent ekleme belgelerine](https://zed.dev/docs/ai/external-agents#add-custom-agents) bakın.
  </details>
  
  <details>
  <summary>Gelişmiş Seçenekler</summary>
  
  **Tool Syntax Modları**:
  - `--tool-syntax native`: Sağlayıcının yerleşik tool calling'ini kullan (en güvenilir, ancak parametrelerin streaming'i sağlayıcıya bağlıdır)
  - `--tool-syntax xml`: Parametrelerin streaming'i için XML-tarzı etiketler
  - `--tool-syntax caret`: Token verimliliği ve parametrelerin streaming'i için triple-caret blokları
  
  **Session Kaydı**:
  ```bash
  # Session'ı kaydet (yalnızca Anthropic)
  code-assistant --record session.json --model "Claude Sonnet 4.5" --task "Veritabanı sorgularını optimize et"
  
  # Session'ı oynat
  code-assistant --playback session.json --fast-playback
  ```
  
  **Diğer Seçenekler**:
  - `--model <name>`: models.json dosyasından model belirtin (mevcut seçenekleri görmek için `--list-models` kullanın)
  - `--continue-task`: Önceki session state'inden devam et
  - `--use-diff-format`: Dosya düzenleme için alternatif diff formatını etkinleştir
  - `--sandbox-mode <danger-full-access|read-only|workspace-write>`: Command yürütmesi için sandbox politikasını seçin (varsayılan `danger-full-access`)
  - `--sandbox-network`: `--sandbox-mode workspace-write` ile birleştirildiğinde, sandbox içinde giden ağ erişimine izin ver
  - `--verbose` / `-v`: Ayrıntılı günlüğü etkinleştir (daha fazla verbosity için birden çok kez kullanın)
  </details>
  
  ## Mimari Vurgular
  
  Code-assistant birkaç yenilikçi mimari kararı içerir:
  
  **Adaptive Tool Syntax**: Hedef LLM'nin yeteneklerine bağlı olarak farklı sistem istekleri ve streaming işlemcilerini otomatik olarak oluşturur. Aynı çekirdek mantığın farklı function calling desteğine sahip sağlayıcılar arasında çalışmasını sağlar.
  
  **Smart Tool Filtering**: Dosyaları okumadan önce düzenlemeyi denemeyi engeller gibi mantıksal hataları önleyen gerçek zamanlı tool invocation analizi. Güvenli olmayan kombinasyonlar algılandığında yanıtları mid-stream'de kesebilir.
  
  **Multi-Threaded Streaming**: Tool invocation'ların gerçek zamanlı ayrıştırılmasını işleyen, UI güncellemelerini duyarlı tutan ve birden fazla chat session'ında uygun state yönetimini sağlayan sofistike async mimarisi.
  
  ## Katkı Sağlama
  
  Katkılar hoşlanır! Kod tabanı, async Rust, AI agent mimarisi ve cross-platform UI geliştirmeyle ilgili gelişmiş modelleri gösterir.
  
  ## Yol Haritası
  
  Bu bölüm gerçekten bir yol haritası değildir, çünkü öğeler belirli bir düzende değildir.
  Aşağıda, muhtemelen sonraki odak olacak bazı konular vardır.
  
  - **Block Replacing in Changed Files**: Bir tool use bloğunu stream ederken, LLM'nin `replace_in_file` kullanmaya çalıştığını ve oldukça erken hangi dosyada olduğunu zaten biliyoruz.
    Ayrıca bu dosyanın LLM'nin onu son okumasından beri değiştirildiğini bilirsek, uygun bir hata mesajı ile girişimi engelleyebiliriz.
  - **Compact Tool Use Failures**: LLM geçersiz bir tool call ürettiğinde veya uyumsuz bir search block ürettiğinde, başarısız girişimi mesaj geçmişinden çıkararak token'lar tasarruf edebilmeliyiz.
  - **Improve UI**: UI'ın geliştirilmesinin çeşitli yolları vardır.
  - **Add Memory Tools**: Belirli bir projede çalışırken kullanışlı bir bilgi tabanı oluşturmayı kolaylaştıran tools ekleyin.
  - **Security**: İdeal olarak, tüm tools'lar için yürütme, git tarafından izlenen projede dosyalara erişimi sınırlandıran bir tür sandbox'ta çalışacaktır.
    Şu anda, tools absolute path'leri reddeder, ancak relative path'lerin projenin dışına işaret edip etmediğini veya git-ignored dosyalara erişmeye çalışıp çalışmadığını kontrol etmez.
    `execute_command` tool'u, sağlanan komut satırı ile bir shell çalıştırır ve bu anda tamamen kontrol edilmemiştir.
  - **Fuzzy matching search blocks**: Fuzzy matching search blocks'ların faydalarını araştırın.
    Şu anda, dosyalar normalize edilir (her zaman `\n` satır sonları, sondaki boşluk yok).
    Bu, search block'ları eşleştirme başarı oranını oldukça artırır, ancak belirli fuzzy matching yolları başarıyı daha da artırabilir.
    Başarısız eşleşmeler, neredeyse her zaman LLM'yi bir dosyayı yeniden okumasını tetikledikleri için oldukça fazla verimsizliğe neden olur.
    `replace_in_file` tool'unun hata çıktısı tam dosyayı içerip LLM'ye dosyayı yeniden *okumaması* söylese bile.
---

# Code Assistant

[![CI](https://github.com/stippi/code-assistant/actions/workflows/build.yml/badge.svg)](https://github.com/stippi/code-assistant/actions/workflows/build.yml)
[![Trust Score](https://archestra.ai/mcp-catalog/api/badge/quality/stippi/code-assistant)](https://archestra.ai/mcp-catalog/stippi__code-assistant)
[![MCP Toplist](https://mcptoplist.com/badge/mcp.so%2Fcode-assistant%2Fstippi.svg)](https://mcptoplist.com/server/mcp.so%2Fcode-assistant%2Fstippi)

An open-source AI coding agent, written in Rust, with a native GUI, a terminal
mode, and integrations for editors and MCP clients. It runs an autonomous agent
loop over your codebase — reading, searching, editing files, and running
commands — while keeping you in the loop about what it is actually doing.

## Getting started

The quickest way to try it is a prebuilt download — no toolchain required:

1. Grab the latest build from the [**Releases page**](https://github.com/stippi/code-assistant/releases/latest):
   - **macOS:** `Code-Assistant-macos-aarch64.app.zip` (Apple Silicon) or `Code-Assistant-macos-x86_64.app.zip` (Intel)
   - **Linux:** `code-assistant-linux-x86_64.zip`
   - **Windows:** `code-assistant-windows-x86_64.zip`
2. Launch it. On first start, code-assistant opens its **Settings** screen.
   Pick a provider (there are one-click suggestions for the common ones), paste
   an API key, and choose a model — that's it.
3. Add your project folder from within the app and start a chat.

No hand-editing of JSON files required to get going. (You still can, if you
prefer — see the [Configuration guide](https://github.com/stippi/code-assistant/blob/HEAD/docs/configuration.md).)

<details>
<summary>Build from source instead</summary>

```bash
# Install the Rust toolchain (macOS/Linux)
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# On Linux (Debian/Ubuntu), install the system libraries gpui needs:
sudo apt-get install -y --no-install-recommends \
    pkg-config build-essential libssl-dev libzstd-dev \
    libfontconfig-dev libwayland-dev libx11-xcb-dev \
    libxkbcommon-x11-dev libasound2-dev libvulkan1

# On macOS, install the metal toolchain:
xcodebuild -downloadComponent MetalToolchain

# Clone and build
git clone https://github.com/stippi/code-assistant
cd code-assistant
cargo build --release
```

The binary lands at `target/release/code-assistant`. See the
[Configuration guide](https://github.com/stippi/code-assistant/blob/HEAD/docs/configuration.md) for building a self-contained
macOS `.app` bundle.

</details>

## What makes it different

A handful of things we care about:

- **A UI you can actually follow.** Instead of a terse "Called 5 tools",
  code-assistant shows which tools ran and what each of them
  handed back to the model as context. When it goes off the rails, you can see
  why.
- **Format-on-save that stays token-efficient.** When your project auto-formats
  code, an agent's mental picture of a file goes stale and its follow-up edits
  start failing for non-obvious reasons. code-assistant runs your formatter and
  then reconciles the model's own edits with the formatted result — without
  wasting tokens on re-reading files. See
  [docs/format-on-save-feature.md](https://github.com/stippi/code-assistant/blob/HEAD/docs/format-on-save-feature.md).
- **Transparent file encoding & line endings.** It reads a file however it is
  stored (encoding, BOM, CRLF/LF), gives the model clean text, and writes it
  back the way it was — so it never silently rewrites your line endings.
- **Searches and reads documents, not just code.** Word, Excel, PowerPoint, 
  PDF and more are consumed automatically as Markdown, so you can point the 
  agent at real-world documents alongside your source.

## Features

- **Multiple LLM providers:** Anthropic, OpenAI, Google Vertex AI, Ollama,
  OpenRouter, SAP AI Core, Groq, Cerebras, Mistral, and more.
- **Four ways to work:** a native GUI (built on Zed's GPUI), a terminal mode, a
  headless MCP server, and an ACP agent for editors like [Zed](https://zed.dev).
- **Adaptive tool syntax:** native function calling, XML tags, or triple-caret
  blocks — chosen per session to fit the model.
- **Real-time streaming** with smart filtering that blocks unsafe tool
  combinations (e.g. editing a file before reading it).
- **Sessions per project** with branching, persistent state, and draft messages
  with attachments.
- **Sub-agents, permission tiers, a command sandbox,** and automatic context
  compaction when the window fills up.
- **MCP client mode:** plug in external Model Context Protocol servers and use
  their tools.
- **Browser sessions:** the agent drives a real browser (navigate, read, click,
  type) to test web apps, with a human-in-the-loop login handoff so it acts as
  you without ever seeing your credentials.
- **Skills:** reusable, task-specific playbooks the agent can load on demand.
- **Auto-loaded guidance:** picks up `AGENTS.md` (or `CLAUDE.md`) from your
  project root to align with repo-specific instructions.

## Interfaces

```bash
code-assistant                     # native GUI (default)
code-assistant --tui               # terminal interface
code-assistant acp                 # ACP agent for editors like Zed
code-assistant server              # headless MCP server (e.g. Claude Desktop)
```

Any mode can take an initial task: `code-assistant --task "Explain this codebase"`.

<details>
<summary>Connect to Zed (ACP)</summary>

Add to your Zed settings:

```json
{
  "agent_servers": {
    "Code-Assistant": {
      "command": "/path/to/code-assistant",
      "args": ["acp", "--model", "Claude Sonnet 4.5"],
      "env": { "ANTHROPIC_API_KEY": "sk-ant-..." }
    }
  }
}
```

See [Zed's docs on custom agents](https://zed.dev/docs/ai/external-agents#add-custom-agents).

</details>

<details>
<summary>Connect to Claude Desktop (MCP)</summary>

In Claude Desktop settings (**Developer** tab → **Edit Config**):

```json
{
  "mcpServers": {
    "code-assistant": {
      "command": "/path/to/code-assistant",
      "args": ["server"],
      "env": { "SHELL": "/bin/zsh" }
    }
  }
}
```

</details>

## Configuration

For most people the in-app **Settings** screen is enough — it manages providers,
models, MCP servers and skills for you. Everything can also be configured via
JSON files, and there are more advanced options (project setup, sandbox modes,
tool syntax, session recording, CLI flags):

**→ See the [Configuration guide](https://github.com/stippi/code-assistant/blob/HEAD/docs/configuration.md).**

## Contributing

Contributions are welcome! The codebase is a decent tour of async Rust, AI agent 
architecture, and cross-platform UI. If something about the agent's behaviour 
annoys you, that is exactly the kind of detail this project cares about: please
open an issue.

## Roadmap

Not really a roadmap — just a few directions, in no particular order:

- **Block replacing in stale files:** detect early when the model is about to
  `replace_in_file` a file that changed since it last read it, and reject with a
  helpful message.
- **Compact tool-use failures:** strip failed tool calls / mismatched search
  blocks from the history to save tokens.
- **Memory tools:** help the agent build up a knowledge base for a project.
- **Tighter sandboxing:** restrict tool access to git-tracked files within the
  project.
- **Fuzzy matching of search blocks:** reduce the re-reads caused by failed
  exact matches.
