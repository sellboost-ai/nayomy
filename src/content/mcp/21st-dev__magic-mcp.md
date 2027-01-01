---
name: "magic-mcp"
description: "Create crafted UI components inspired by the best 21st.dev design engineers."
description_tr: "21st.dev'in en iyi tasarım mühendislerinden ilham alarak özel olarak hazırlanmış UI bileşenleri oluşturun."
category: "Developer Tools"
repo: "21st-dev/magic-mcp"
stars: 7347
url: "https://github.com/21st-dev/magic-mcp"
body_length: 6447
license: "ISC"
language: "TypeScript"
homepage: "https://21st.dev/mcp"
body_tr: |-
  # 21st.dev Magic AI Agent
  
  ![MCP Banner](https://21st.dev/magic-agent-og-image.png)
  
  Magic Component Platform (MCP), geliştiricilerin doğal dil açıklamaları aracılığıyla güzel, modern UI bileşenlerini anında oluşturmasına yardımcı olan güçlü bir yapay zeka destekli araçtır. Popüler IDE'lerle sorunsuzca entegre olur ve UI geliştirme için düzenli bir iş akışı sağlar.
  
  ## 🌟 Özellikler
  
  - **AI Destekli UI Oluşturma**: UI bileşenlerini doğal dil kullanarak açıklamak suretiyle oluşturun
  - **Çok-IDE Desteği**:
    - [Cursor](https://cursor.com) IDE entegrasyonu
    - [Windsurf](https://windsurf.ai) desteği
    - [VSCode](https://code.visualstudio.com/) desteği
    - [VSCode + Cline](https://cline.bot) entegrasyonu (Beta)
  - **Modern Bileşen Kütüphanesi**: [21st.dev](https://21st.dev) tarafından ilham alınan geniş bir ön-inşa edilmiş, özelleştirilebilir bileşen koleksiyonuna erişim
  - **Gerçek Zamanlı Önizleme**: Bileşenlerinizi oluştururken anında görüntüleyin
  - **TypeScript Desteği**: Tip-güvenli geliştirme için tam TypeScript desteği
  - **SVGL Entegrasyonu**: Profesyonel marka varlıkları ve logoların geniş koleksiyonuna erişim
  - **Bileşen İyileştirmesi**: Mevcut bileşenleri gelişmiş özellikler ve animasyonlarla iyileştirin (Yakında Geliyor)
  
  ## 🎯 Nasıl Çalışır
  
  1. **Agent'e İhtiyacınız Olanı Söyleyin**
  
     - AI Agent'inizin sohbet alanında `/ui` yazın ve aradığınız bileşeni açıklayın
     - Örnek: `/ui create a modern navigation bar with responsive design`
  
  2. **Magic'in Oluşturmasını Sağlayın**
  
     - IDE'niz Magic'i kullanmanız için sizi yönlendirir
     - Magic anında parlak bir UI bileşeni oluşturur
     - Bileşenler 21st.dev'in kütüphanesinden ilham almıştır
  
  3. **Sorunsuz Entegrasyon**
     - Bileşenler otomatik olarak projenize eklenir
     - Yeni UI bileşenlerinizi hemen kullanmaya başlayın
     - Tüm bileşenler tam olarak özelleştirilebilir
  
  ## 🚀 Başlangıç
  
  ### Ön Koşullar
  
  - Node.js (En son LTS sürümü önerilir)
  - Desteklenen IDE'lerden biri:
    - Cursor
    - Windsurf
    - VSCode (Cline uzantısı ile)
  
  ### Kurulum
  
  1. **API Anahtarı Oluşturun**
  
     - [21st.dev Magic Console](https://21st.dev/magic/console) ziyaret edin
     - Yeni bir API anahtarı oluşturun
  
  2. **Kurulum Yöntemi Seçin**
  
  #### Yöntem 1: CLI Kurulum (Önerilir)
  
  IDE'niz için MCP'yi kurulumu ve yapılandırılması için tek komut:
  
  ```bash
  npx @21st-dev/cli@latest install <client> --api-key <key>
  ```
  
  Desteklenen istemciler: cursor, windsurf, cline, claude
  
  #### Yöntem 2: Manuel Yapılandırma
  
  Manuel kurulumu tercih ediyorsanız, bunu IDE'nizin MCP config dosyasına ekleyin:
  
  ```json
  {
    "mcpServers": {
      "@21st-dev/magic": {
        "command": "npx",
        "args": ["-y", "@21st-dev/magic@latest", "API_KEY=\"your-api-key\""]
      }
    }
  }
  ```
  
  Config dosyası konumları:
  
  - Cursor: `~/.cursor/mcp.json`
  - Windsurf: `~/.codeium/windsurf/mcp_config.json`
  - Cline: `~/.cline/mcp_config.json`
  - Claude: `~/.claude/mcp_config.json`
  
  #### Yöntem 3: VS Code Kurulum
  
  Tek tıklamayla kurulum için aşağıdaki kurulum düğmelerinden birine tıklayın:
  
  [![Install with NPX in VS Code](https://img.shields.io/badge/VS_Code-NPM-0098FF?style=flat-square&logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=%4021st-dev%2Fmagic&config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22%4021st-dev%2Fmagic%40latest%22%5D%2C%22env%22%3A%7B%22API_KEY%22%3A%22%24%7Binput%3AapiKey%7D%22%7D%7D&inputs=%5B%7B%22type%22%3A%22promptString%22%2C%22id%22%3A%22apiKey%22%2C%22description%22%3A%2221st.dev+Magic+API+Key%22%2C%22password%22%3Atrue%7D%5D) [![Install with NPX in VS Code Insiders](https://img.shields.io/badge/VS_Code_Insiders-NPM-24bfa5?style=flat-square&logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=%4021st-dev%2Fmagic&config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22%4021st-dev%2Fmagic%40latest%22%5D%2C%22env%22%3A%7B%22API_KEY%22%3A%22%24%7Binput%3AapiKey%7D%22%7D%7D&inputs=%5B%7B%22type%22%3A%22promptString%22%2C%22id%22%3A%22apiKey%22%2C%22description%22%3A%2221st.dev+Magic+API+Key%22%2C%22password%22%3Atrue%7D%5D&quality=insiders)
  
  ##### VS Code Manuel Kurulum
  
  Önce yukarıdaki kurulum düğmelerini tek tıklamayla kurulum için kontrol edin. Manuel kurulum için:
  
  VS Code'daki User Settings (JSON) dosyanıza aşağıdaki JSON bloğunu ekleyin. Bunu `Ctrl + Shift + P` tuşlarına basarak ve `Preferences: Open User Settings (JSON)` yazarak yapabilirsiniz:
  
  ```json
  {
    "mcp": {
      "inputs": [
        {
          "type": "promptString",
          "id": "apiKey",
          "description": "21st.dev Magic API Key",
          "password": true
        }
      ],
      "servers": {
        "@21st-dev/magic": {
          "command": "npx",
          "args": ["-y", "@21st-dev/magic@latest"],
          "env": {
            "API_KEY": "${input:apiKey}"
          }
        }
      }
    }
  }
  ```
  
  İsteğe bağlı olarak, bunu çalışma alanınızda `.vscode/mcp.json` adlı bir dosyaya ekleyebilirsiniz:
  
  ```json
  {
    "inputs": [
      {
        "type": "promptString",
        "id": "apiKey",
        "description": "21st.dev Magic API Key",
        "password": true
      }
    ],
    "servers": {
      "@21st-dev/magic": {
        "command": "npx",
        "args": ["-y", "@21st-dev/magic@latest"],
        "env": {
          "API_KEY": "${input:apiKey}"
        }
      }
    }
  }
  ```
  
  ## ❓ Sık Sorulan Sorular
  
  ### Magic AI Agent kod tabanımı nasıl işler?
  
  Magic AI Agent yalnızca oluşturduğu bileşenlerle ilgili dosyaları yazar veya değiştirir. Projenizin kod stilini ve yapısını izler ve uygulamanızın diğer bölümlerini etkilemeden mevcut kod tabanınızla sorunsuzca entegre olur.
  
  ### Oluşturulan bileşenleri özelleştirebilir miyim?
  
  Evet! Tüm oluşturulan bileşenler tam olarak düzenlenebilir ve iyi yapılandırılmış kodla gelir. Stil, işlevsellik ve davranışı, kod tabanınızdaki diğer herhangi bir React bileşeni gibi değiştirebilirsiniz.
  
  ### İşlemlerim bitmişse ne olur?
  
  Aylık oluşturma limitinizi aşarsanız, planınızı yükseltmeye davet edilirsiniz. Bileşen oluşturmaya devam etmek için istediğiniz zaman yükseltebilirsiniz. Mevcut bileşenleriniz tam olarak işlevsel kalacaktır.
  
  ### 21st.dev'in kütüphanesine yeni bileşenler ne kadar sürede eklenir?
  
  Yazarlar herhangi bir zamanda 21st.dev'e bileşen yayınlayabilir ve Magic Agent bunlara anında erişebilir. Bu, topluluktaki en son bileşenlere ve tasarım desenlerine her zaman erişebileceğiniz anlamına gelir.
  
  ### Bileşen karmaşıklığının bir sınırı var mı?
  
  Magic AI Agent, basit düğmelerden karmaşık etkileşimli formlara kadar değişen karmaşıklıktaki bileşenleri işleyebilir. Ancak en iyi sonuçlar için, çok karmaşık UI'ları daha küçük, yönetilebilir bileşenlere ayırmanızı öneririz.
  
  ## 🛠️ Geliştirme
  
  ### Proje Yapısı
  
  ```
  mcp/
  ├── app/
  │   └── components/     # Core UI components
  ├── types/             # TypeScript type definitions
  ├── lib/              # Utility functions
  └── public/           # Static assets
  ```
  
  ### Önemli Bileşenler
  
  - `IdeInstructions`: Farklı IDE'ler için kurulum talimatları
  - `ApiKeySection`: API anahtarı yönetim arayüzü
  - `WelcomeOnboarding`: Yeni kullanıcılar için onboarding akışı
  
  ## 🤝 Katkıda Bulunun
  
  Katkıları bekliyoruz! Lütfen [Discord topluluğumuza](https://discord.gg/Qx4rFunHfm) katılın ve Magic Agent'i iyileştirmeye yardımcı olmak için geri bildirim sağlayın. Kaynak kod [GitHub](https://github.com/serafimcloud/21st)'da mevcuttur.
  
  ## 👥 Topluluk & Destek
  
  - [Discord Topluluğu](https://discord.gg/Qx4rFunHfm) - Aktif topluluğumuza katılın
  - [Twitter](https://x.com/serafimcloud) - Güncellemeler için bizi takip edin
  
  ## ⚠️ Beta Notu
  
  Magic Agent şu anda beta aşamasındadır. Bu dönem boyunca tüm özellikler ücretsizdir. Platform'u iyileştirmeye devam ederken geri bildiriminiz ve sabırınız için minnettarız.
  
  ## 📝 Lisans
  
  MIT License
  
  ## 🙏 Teşekkürler
  
  - Beta test etçilerimiz ve topluluk üyelerimize teşekkürler
  - Cursor, Windsurf ve Cline ekiplerine işbirliği için özel teşekkürler
  - Bileşen ilhamı için [21st.dev](https://21st.dev) ile entegrasyon
  - Logo ve marka varlığı entegrasyonu için [SVGL](https://svgl.app)
  
  ---
  
  Daha fazla bilgi için [Discord topluluğumuza](https://discord.gg/Qx4rFunHfm) katılın veya [21st.dev/magic](https://21st.dev/magic) ziyaret edin.
---

<p align="center">
  <a href="https://21st.dev"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/logo-dark.svg"></picture></a>
</p>

<p align="center">
  <a href="https://21st.dev"></a>
</p>

<h1 align="center">Magic MCP is now the 21st MCP</h1>

<p align="center"><strong>Give your agent taste</strong></p>

<p align="center">
  Your agent finds real interfaces with their code, shows you options
  and checks the UI it wrote.
</p>

<p align="center">
  <a href="https://21st.dev">Open 21st</a> ·
  <a href="https://21st.dev/docs">Docs</a> ·
  <a href="https://x.com/i/chat/group_join/g2131617220790821258/8G9mRT8ILp">Community on X</a> ·
  <a href="https://21st.dev/mcp/support">Support</a>
</p>

<p>
  <a href="https://21st.dev/docs/inspiration">
    <picture>
      <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/inspiration-phone.webp">
      
    </picture>
  </a>
</p>

The Magic MCP server (`@21st-dev/magic`) has been replaced by the unified **21st MCP**, installed with the **21st CLI**. Setup is at [21st.dev/mcp](https://21st.dev/mcp). This package remains published as a thin compatibility proxy so old configs keep working.

## Install the 21st MCP (recommended)

```bash
npx -y @21st-dev/cli@latest setup
```

One command connects Cursor, Claude Code, Codex and VS Code, and adds canvases and Taste.

<p>
  <a href="https://21st.dev/docs/canvas">
    <picture>
      <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/iteration-phone.webp">
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/iteration.webp">
      
    </picture>
  </a>
</p>

Or add the server by hand. It is a plain HTTP MCP server:

```json
{
  "mcpServers": {
    "21st": {
      "url": "https://21st.dev/api/mcp"
    }
  }
}
```

The client opens a 21st.dev sign-in page on first use (OAuth). If your client has no OAuth support, add `"headers": { "x-api-key": "YOUR_21ST_API_KEY" }` to the entry instead.

Get an API key at [21st.dev/mcp](https://21st.dev/mcp).

> **Old Magic API keys were reset.** Keys issued by the old Magic console no longer work anywhere. Generate a fresh key at [21st.dev/mcp](https://21st.dev/mcp).

## What this package does now (v0.2.0+)

`npx -y @21st-dev/magic@latest API_KEY="..."` still works: since v0.2.0 it is a small stdio proxy that forwards every MCP message to the 21st MCP server. Existing `mcp.json` entries that reference `@21st-dev/magic` keep working, but they now speak to the same server as the 21st CLI, with the tools available to the authenticated account.

The API key is accepted in all the historical forms: positional `API_KEY="..."`, `--API_KEY=...`, `/API_KEY:...`, `-API_KEY ...`, or the `TWENTY_FIRST_API_KEY` / `API_KEY_21ST` environment variables.

## Registry

`server.json` mirrors the official `dev.21st/mcp` registry listing. The registry
version is independent of this compatibility package version.

## Old tool names → new tool names

The 21st MCP still accepts the legacy Magic tool names and translates them, so agents that remember the old names keep working. Prefer the new names:

| Legacy Magic tool | 21st MCP tool |
| --- | --- |
| `21st_magic_component_inspiration` | `find` |
| `logo_search` | `find` with type `logo` (one query per call) |

The builder and refiner names still answer for accounts that have 21st AI. The server also reads the Taste you saved on 21st.dev, and has bookmarks, team libraries, publishing, videos and a UI check. Connect and call `tools/list` to see the main tools, and `more` for the rest.

## Install as a plugin

This repository is also packaged as an agent plugin: the 21st MCP server plus four skills (find, show, draw and check UI, publish, design sync, video). You don't need to wait for any store, because this repo is a marketplace. Add it directly:

```bash
# Claude Code
/plugin install 21st --marketplace 21st-dev/magic-mcp

# Grok Build
grok plugin marketplace add 21st-dev/magic-mcp && grok plugin install 21st --trust

# Codex CLI
codex plugin marketplace add 21st-dev/magic-mcp    # then install "21st" from /plugins
```

No API key to paste: on first use the client opens a 21st.dev sign-in page, you approve it, and it connects.

Store listings:

- **Cursor**: install "21st" from the [Cursor Marketplace](https://cursor.com/marketplace) and sign in when Cursor asks.
- **Claude Code**: the repo carries a `.claude-plugin/` manifest: `/plugin install` it from any marketplace that lists this repo, or load locally with `claude --plugin-dir .`.

A client without OAuth support can still connect by adding the server by hand with an `x-api-key` header (free key at [21st.dev/mcp](https://21st.dev/mcp)).

## Links

- 21st MCP setup & API keys: https://21st.dev/mcp
- 21st CLI on npm: https://www.npmjs.com/package/@21st-dev/cli
- 21st, find and publish interfaces: https://21st.dev

## FAQ

**Why did my old Magic MCP stop working?**
The Magic backend (`magic.21st.dev`) was superseded by the unified 21st MCP, and all old API keys were reset for security. Update to a fresh key from [21st.dev/mcp](https://21st.dev/mcp). Your existing `@21st-dev/magic` config will then work again through this compatibility proxy, though we recommend switching to `npx -y @21st-dev/cli@latest setup`.

**Is `/ui` still a thing?**
Use natural language: ask your agent to find components on 21st, or to draw a screen on a 21st canvas. The old `/ui`, `/21` trigger phrases were a convention of the legacy tools' descriptions, not the protocol.
