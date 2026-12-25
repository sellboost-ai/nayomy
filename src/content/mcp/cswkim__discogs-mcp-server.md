---
name: "discogs-mcp-server"
description: "MCP server to interact with the Discogs API"
description_tr: "Discogs API ile etkileşim kurmak için MCP sunucusu"
category: "Art & Culture"
repo: "cswkim/discogs-mcp-server"
stars: 140
url: "https://github.com/cswkim/discogs-mcp-server"
body_length: 9085
license: "MIT"
language: "TypeScript"
body_tr: |-
  [![License](https://img.shields.io/github/license/cswkim/discogs-mcp-server)](https://github.com/cswkim/discogs-mcp-server/tree/HEAD/LICENSE)
  [![GitHub Release](https://img.shields.io/github/v/release/cswkim/discogs-mcp-server)](https://github.com/cswkim/discogs-mcp-server/releases)
  [![GitHub Actions Workflow Status](https://img.shields.io/github/actions/workflow/status/cswkim/discogs-mcp-server/.github%2Fworkflows%2Fcheck-pr.yml)](https://github.com/cswkim/discogs-mcp-server/actions/workflows/check-pr.yml)
  [![NPM Downloads](https://img.shields.io/npm/d18m/discogs-mcp-server)](https://www.npmjs.com/package/discogs-mcp-server)
  [![Sponsor](https://img.shields.io/static/v1?label=sponsor&message=%E2%9D%A4&logo=GitHub&color=ff69b4)](https://github.com/sponsors/cswkim)
  
  # Discogs MCP Server
  
  Discogs API için MCP Server, müzik kataloğu işlemleri, arama işlevselliği ve daha fazlasını sağlar.
  
  ## Hızlı Başlangıç
  
  Bu MCP Server'ı [Claude](https://claude.ai) masaüstü uygulaması ile hemen kullanmaya başlamak istiyorsanız ve geliştirme veya sunucuyu kendiniz çalıştırma konusunda endişelenmiyor iseniz, [Node.js](https://nodejs.org/en) yüklü olduğundan ve Discogs kişisel erişim tokeniniz hazır olduğundan emin olun ve doğrudan [Claude yapılandırması bölümüne](#claude-desktop-configuration) geçin. O bölümden `NPX` metodunu kullanın.
  
  ## İçindekiler
  
  - [Teşekkürler](#teşekkürler)
  - [Kullanılabilir Araçlar](#kullanılabilir-araçlar)
  - [Uyarılar](#uyarılar)
  - [Ön Koşullar](#ön-koşullar)
  - [Kurulum](#kurulum)
  - [Sunucuyu Yerel Olarak Çalıştırma](#sunucuyu-yerel-olarak-çalıştırma)
    - [Seçenek 1: Yerel Geliştirme](#seçenek-1-yerel-geliştirme)
    - [Seçenek 2: Docker](#seçenek-2-docker)
  - [İnceleme](#inceleme)
  - [MCP İstemcileri](#mcp-istemcileri)
    - [Claude Desktop Yapılandırması](#claude-desktop-yapılandırması)
      - [NPX](#npx)
      - [Yerel Node](#yerel-node)
      - [Docker](#docker)
    - [LibreChat](#librechat)
    - [LM Studio](#lm-studio)
  - [YAPILACAKLAR](#yapılacaklar)
  - [Lisans](#lisans)
  
  ## Teşekkürler
  
  Bu MCP sunucusu, MCP sunucuları oluşturmak için bir typescript framework olan [FastMCP](https://github.com/punkpeye/fastmcp) kullanılarak inşa edilmiştir. MCP hakkında daha fazla bilgi ve MCP sunucularının nasıl kullanılacağı için lütfen [FastMCP belgelerine](https://github.com/punkpeye/fastmcp/blob/main/README.md) ve [resmi MCP belgelerine](https://modelcontextprotocol.io) bakın.
  
  ## Kullanılabilir Araçlar
  
  Kullanılabilir araçların listesini kontrol edin: [TOOLS.md](https://github.com/cswkim/discogs-mcp-server/blob/HEAD/TOOLS.md)
  
  ## Uyarılar
  
  - [Discogs API belgesi](https://www.discogs.com/developers) mükemmel değildir ve bazı endpointler tam olarak belgelenmiş olmayabilir veya tutarsızlıklara sahip olabilir.
  - Çok sayıda API endpoint'i ve response tipi nedeniyle, her olası response için tip güvenliğini doğrulamak uygulanabilir değildir. Karşılaştığınız tip ile ilgili sorunları lütfen bildirin.
  - Bu MCP sunucusu, Discogs koleksiyonunuzdaki verileri düzenlemeye izin verir. Lütfen dikkatli kullanın ve yürütmeden önce işlemlerinizi doğrulayın.
  - Discogs API `per_page` varsayılanı `50` olup, bu bazı istemciler için işlenmesi zor olabilecek çok fazla veri olabilir, bu nedenle bu proje içinde `discogs.config.defaultPerPage` değeri `5` olarak ayarlanmıştır. İsteklerinizde daha fazla veri talep edebilirsiniz, ancak bazı istemcilerin daha büyük responselerle zorluk çekebileceğini unutmayın.
  
  ## Ön Koşullar
  
  - Node.js (Node.js `20.x.x` ile test edilmiş, ancak `18.x.x` de çalışmalıdır)
    - Node.js versiyonunuzu şu komutla kontrol edin: `node --version`
  - Docker (isteğe bağlı, Node veya dependencies ile uğraşmadan yerel docker image'ı çalıştırmak için)
  
  ## Kurulum
  
  1. Repository'i klonlayın
  2. Kök dizinde `.env.example` dosyasını temel alarak bir `.env` dosyası oluşturun
  3. `.env` dosyasında aşağıdaki gerekli ortam değişkenlerini ayarlayın:
     - `DISCOGS_PERSONAL_ACCESS_TOKEN`: Sizin Discogs kişisel erişim tokeniniz
  
  Discogs kişisel erişim tokeninizi almak için [Discogs Ayarları > Geliştiriciler](https://www.discogs.com/settings/developers) sayfasına gidin ve tokeninizi bulun veya yeni bir tane oluşturun. **_TOKENINIZI PAYLAŞMAYIN_**. OAuth desteği gelecek bir sürümde eklenecektir.
  
  `.env.example` dosyasındaki diğer ortam değişkenleri isteğe bağlıdır ve makul varsayılanları vardır, bu nedenle özel gereksinimleriniz olmadığı sürece bunları ayarlamanız gerekmez.
  
  - `SERVER_HOST`: Sunucunun bağlanacağı host adresi (varsayılan: `0.0.0.0`). Konteyner/makine dışından bağlantılara izin vermek için `0.0.0.0` olarak ayarlayın veya yalnızca localhost'a kısıtlamak için `127.0.0.1` olarak ayarlayın.
  
  ## Sunucuyu Yerel Olarak Çalıştırma
  
  ### Seçenek 1: Yerel Geliştirme
  
  1. Dependencies'i yükleyin:
     ```bash
     pnpm install
     ```
  
  2. Kullanılabilir komutlar:
     - `pnpm run dev`: Geliştirme sunucusunu sıcak yenileme ile başlatın
     - `pnpm run dev:stream`: Geliştirme sunucusunu HTTP streaming modunda sıcak yenileme ile başlatın
     - `pnpm run build`: Prodüksiyon versiyonunu oluşturun
     - `pnpm run start`: Prodüksiyon build'ini çalıştırın
     - `pnpm run inspect`: MCP Inspector'ı çalıştırın ([İnceleme](#inceleme) bölümüne bakın)
     - `pnpm run format`: Kod formatlamayı kontrol edin (prettier)
     - `pnpm run lint`: Linter'ı çalıştırın (eslint)
     - `pnpm run test`: Vitest'i çalıştırın
     - `pnpm run test:coverage`: Vitest v8 kapsamını çalıştırın
     - `pnpm run version:check`: package.json versiyonu ve src/version.ts eşleşmesini kontrol edin
  
  ### Seçenek 2: Docker
  
  1. Docker image'ını oluşturun:
     ```bash
     docker build -t discogs-mcp-server:latest .
     ```
  
  2. Konteyner'i çalıştırın:
     ```bash
     docker run --env-file .env discogs-mcp-server:latest
     ```
  
     HTTP Streaming transport modu için:
     ```bash
     # Port, .env dosyasında bulunan portla eşleşmelidir
     # Varsayılan olarak, sunucu konteyner dışından bağlantılara izin veren 0.0.0.0 adresini dinler
     docker run --env-file .env -p 3001:3001 discogs-mcp-server:latest stream
     ```
  
  ## İnceleme
  
  Yerel MCP sunucunuzu test etmek için MCP Inspector'ı çalıştırın:
  
  ```bash
  pnpm run inspect
  ```
  
  Bu, MCP Inspector'ı `http://127.0.0.1:6274` adresinde başlatacaktır. Yerel MCP sunucunuzla etkileşimde bulunmak için bu URL'yi tarayıcınızda ziyaret edin.
  
  MCP Inspector hakkında daha fazla bilgi için [resmi belgeleri](https://modelcontextprotocol.io/docs/tools/inspector) ziyaret edin.
  
  ## MCP İstemcileri
  
  Gelecekte daha fazla istemci örneği eklenecektir. Belirli bir istemci için yapılandırma istiyorsanız, yeni bir sorun açarak talep edin veya bu README bölümünü düzenlemek için pull request oluşturun.
  
  ### Claude Desktop Yapılandırması
  
  `claude_desktop_config.json` dosyanızı `Claude > Settings > Developer > Edit Config` konumunda bulun ve seçtiğiniz seçeneğe bağlı olarak aşağıdakilerden **SADECE BİRİNİ** ekleyin:
  
  #### NPX
  
  NPM registry'den doğrudan çalıştırma.
  
  ```json
  {
    "mcpServers": {
      "discogs": {
        "command": "npx",
        "args": [
          "-y",
          "discogs-mcp-server"
        ],
        "env": {
          "DISCOGS_PERSONAL_ACCESS_TOKEN": "<YOUR_TOKEN>"
        }
      }
    }
  }
  ```
  
  #### Yerel Node
  
  Bu metodu kullanmadan önce dependencies'ler yüklenmiş olmalıdır (`pnpm install`).
  
  ```json
  {
    "mcpServers": {
      "discogs": {
        "command": "npx",
        "args": [
          "tsx",
          "/PATH/TO/YOUR/PROJECT/FOLDER/src/index.ts"
        ],
        "env": {
          "DISCOGS_PERSONAL_ACCESS_TOKEN": "<YOUR_TOKEN>"
        }
      }
    }
  }
  ```
  
  #### Docker
  
  Docker image'ı bu metodu kullanmadan önce oluşturulmuş olmalıdır.
  
  ```json
  {
    "mcpServers": {
      "discogs": {
        "command": "docker",
        "args": [
          "run",
          "--rm",
          "-i",
          "--env-file",
          "/PATH/TO/YOUR/PROJECT/FOLDER/.env",
          "discogs-mcp-server:latest"
        ]
      }
    }
  }
  ```
  
  Yerel koddaki herhangi bir değişiklik, etkili olması için Claude'un yeniden başlatılmasını gerektirir. Ayrıca Claude, bir MCP aracının çalıştırılmasına izin vermek için insan-döngü etkileşimi gerektirir, bu nedenle her yeni araca erişildiğinde Claude izin isteyecektir. Genellikle bunu sohbet başına araç başına yalnızca bir kez yapmanız gerekir. _Ücretsiz sürümü kullanıyorsanız, uzun sohbetler Claude tek bir sohbet içinde bağlam miktarını sınırladığı için araçları çalıştırmaya çalışırken daha sık hatalara neden olabilir._
  
  ### LibreChat
  
  `librechat.yaml` yapılandırma dosyasında bunu `mcpServers` bölümü altına ekleyin:
  
  ```yaml
  discogs:
    type: stdio
    command: npx
    args: ["-y", "discogs-mcp-server"]
    env:
      DISCOGS_PERSONAL_ACCESS_TOKEN: YOUR_TOKEN_GOES_HERE
  ```
  
  ### LM Studio
  
  Sohbet `Settings` bölümüne gidin. `Program` sekmesinde varsayılan olarak `Install` olan bir dropdown olacaktır. `Edit mcp.json` seçeneğini seçin. Bunu `mcpServers` bölümü altına ekleyin:
  
  ```json
  "discogs": {
    "command": "npx",
    "args": [
      "-y",
      "discogs-mcp-server"
    ],
    "env": {
      "DISCOGS_PERSONAL_ACCESS_TOKEN": "YOUR_TOKEN_GOES_HERE"
    }
  }
  ```
  
  Kaydettikten sonra, `Program` sekmesinde sunucuyu etkinleştirmek için `mcp/discogs` toggle'ı olmalıdır. Her sohbet kutusu içinde MCP sunucularını da etkinleştirebileceğiniz bir `Integrations` menüsü vardır.
  
  ## YAPILACAKLAR
  
  - OAuth desteği
  - Eksik araçlar:
    - Inventory yükleme
  
  ## Lisans
  
  Bu MCP sunucusu MIT Lisansı altında lisanslanmıştır. Bu, MIT Lisansının hüküm ve koşullarına tabi olarak yazılımı özgürce kullanma, değiştirme ve dağıtma konusunda özgürsünüz. Daha fazla ayrıntı için lütfen proje repository'sinde LICENSE dosyasına bakın.
---

[![License](https://img.shields.io/github/license/cswkim/discogs-mcp-server)](https://github.com/cswkim/discogs-mcp-server/tree/HEAD/LICENSE)
[![GitHub Release](https://img.shields.io/github/v/release/cswkim/discogs-mcp-server)](https://github.com/cswkim/discogs-mcp-server/releases)
[![GitHub Actions Workflow Status](https://img.shields.io/github/actions/workflow/status/cswkim/discogs-mcp-server/.github%2Fworkflows%2Fcheck-pr.yml)](https://github.com/cswkim/discogs-mcp-server/actions/workflows/check-pr.yml)
[![NPM Downloads](https://img.shields.io/npm/d18m/discogs-mcp-server)](https://www.npmjs.com/package/discogs-mcp-server)
[![Sponsor](https://img.shields.io/static/v1?label=sponsor&message=%E2%9D%A4&logo=GitHub&color=ff69b4)](https://github.com/sponsors/cswkim)

# Discogs MCP Server

MCP Server for the Discogs API, enabling music catalog operations, search functionality, and more.

## Quickstart

If you just want to get started immediately using this MCP Server with the [Claude](https://claude.ai) desktop app and don't care about development or running the server yourself, then make sure you have [Node.js](https://nodejs.org/en) installed and your Discogs personal access token ready and skip straight to the [Claude configuration section](#claude-desktop-configuration). Use the `NPX` method from that section.

## Table of Contents

- [Acknowledgements](#acknowledgements)
- [Available Tools](#available-tools)
- [Caveats](#caveats)
- [Prerequisites](#prerequisites)
- [Setup](#setup)
- [Running the Server](#running-the-server-locally)
  - [Option 1: Local Development](#option-1-local-development)
  - [Option 2: Docker](#option-2-docker)
- [Inspection](#inspection)
- [MCP Clients](#mcp-clients)
  - [Claude Desktop Configuration](#claude-desktop-configuration)
    - [NPX](#npx)
    - [Local Node](#local-node)
    - [Docker](#docker)
  - [LibreChat](#librechat)
  - [LM Studio](#lm-studio)
- [TODO](#todo)
- [License](#license)

## Acknowledgements

This MCP server is built using [FastMCP](https://github.com/punkpeye/fastmcp), a typescript framework for building MCP servers. For more information about MCP and how to use MCP servers, please refer to the [FastMCP documentation](https://github.com/punkpeye/fastmcp/blob/main/README.md) and the [official MCP documentation](https://modelcontextprotocol.io).

## Available Tools

Check out the list of available tools: [TOOLS.md](https://github.com/cswkim/discogs-mcp-server/blob/HEAD/TOOLS.md)

## Caveats

- The [Discogs API documentation](https://www.discogs.com/developers) is not perfect and some endpoints may not be fully documented or may have inconsistencies.
- Due to the vast number of API endpoints and response types, it's not feasible to verify type safety for every possible response. Please report any type-related issues you encounter.
- This MCP server allows for editing data in your Discogs collection. Please use with caution and verify your actions before executing them.
- The Discogs API `per_page` default is `50`, which can be too much data for some clients to process effectively, so within this project a `discogs.config.defaultPerPage` value has been set to `5`. You can request more data in your prompts, but be aware that some clients may struggle with larger responses.

## Prerequisites

- Node.js (tested with Node.js `20.x.x`, but `18.x.x` should work as well)
  - Check your Node.js version with: `node --version`
- Docker (optional, for running a local docker image without having to deal with Node or dependencies)

## Setup

1. Clone the repository
2. Create a `.env` file in the root directory based on `.env.example`
3. Set the following required environment variables in your `.env`:
   - `DISCOGS_PERSONAL_ACCESS_TOKEN`: Your Discogs personal access token

To get your Discogs personal access token, go to your [Discogs Settings > Developers](https://www.discogs.com/settings/developers) page and find your token or generate a new one. **_DO NOT SHARE YOUR TOKEN_**. OAuth support will be added in a future release.

The other environment variables in `.env.example` are optional and have sensible defaults, so you don't need to set them unless you have specific requirements.

- `SERVER_HOST`: The host address to bind the server to (default: `0.0.0.0`). Set to `0.0.0.0` to allow connections from outside the container/machine, or `127.0.0.1` to restrict to localhost only.
- `DISCOGS_REQUEST_TIMEOUT_MS`: How long to wait for each Discogs API request before failing with a timeout error, in milliseconds (default: `30000`).

## Running the Server Locally

### Option 1: Local Development

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Available commands:
   - `pnpm run dev`: Start the development server with hot reloading
   - `pnpm run dev:stream`: Start the development server with hot reloading in HTTP streaming mode
   - `pnpm run build`: Build the production version
   - `pnpm run start`: Run the production build
   - `pnpm run inspect`: Run the MCP Inspector (see [Inspection](#inspection) section)
   - `pnpm run format`: Check code formatting (prettier)
   - `pnpm run lint`: Run linter (eslint)
   - `pnpm run test`: Run vitest
   - `pnpm run test:coverage`: Run vitest v8 coverage
   - `pnpm run version:check`: Checks that the package.json version and src/version.ts match

### Option 2: Docker

1. Build the Docker image:
   ```bash
   docker build -t discogs-mcp-server:latest .
   ```

2. Run the container:
   ```bash
   docker run --env-file .env discogs-mcp-server:latest
   ```

   For HTTP Streaming transport mode:
   ```bash
   # The port should match what is in your .env file
   # By default, the server listens on 0.0.0.0, allowing connections from outside the container
   docker run --env-file .env -p 3001:3001 discogs-mcp-server:latest stream
   ```

## Inspection

Run the MCP Inspector to test your local MCP server:

```bash
pnpm run inspect
```

This will start the MCP Inspector at `http://127.0.0.1:6274`. Visit this URL in your browser to interact with your local MCP server.

For more information about the MCP Inspector, visit [the official documentation](https://modelcontextprotocol.io/docs/tools/inspector).

## MCP Clients

More client examples will be added in the future. If you'd like configuration for a specific client, either
request it by opening a new issue or creating the pull request to edit this section of the README yourself.

### Claude Desktop Configuration

Find your `claude_desktop_config.json` at `Claude > Settings > Developer > Edit Config` and depending on which option you'd like, add **JUST ONE** of the following:

#### NPX

Running it straight from the npm registry.

```json
{
  "mcpServers": {
    "discogs": {
      "command": "npx",
      "args": [
        "-y",
        "discogs-mcp-server"
      ],
      "env": {
        "DISCOGS_PERSONAL_ACCESS_TOKEN": "<YOUR_TOKEN>"
      }
    }
  }
}
```

#### Local Node

Dependencies should have been installed before you use this method (`pnpm install`).

```json
{
  "mcpServers": {
    "discogs": {
      "command": "npx",
      "args": [
        "tsx",
        "/PATH/TO/YOUR/PROJECT/FOLDER/src/index.ts"
      ],
      "env": {
        "DISCOGS_PERSONAL_ACCESS_TOKEN": "<YOUR_TOKEN>"
      }
    }
  }
}
```

#### Docker

The docker image should have been built before using this method.

```json
{
  "mcpServers": {
    "discogs": {
      "command": "docker",
      "args": [
        "run",
        "--rm",
        "-i",
        "--env-file",
        "/PATH/TO/YOUR/PROJECT/FOLDER/.env",
        "discogs-mcp-server:latest"
      ]
    }
  }
}
```

Any changes to local code will require Claude to be restarted to take effect. Also, Claude requires human-in-the-loop interaction to allow an MCP tool to be run, so everytime a new tool is accessed Claude will ask for permission. You usually only have to do this once per tool per chat. _If using the free version, long chats may result in more frequent errors trying to run tools as Claude limits the amount of context within a single chat._

### LibreChat

In the `librechat.yaml` configuration file, add this under the `mcpServers` section:

```yaml
discogs:
  type: stdio
  command: npx
  args: ["-y", "discogs-mcp-server"]
  env:
    DISCOGS_PERSONAL_ACCESS_TOKEN: YOUR_TOKEN_GOES_HERE
```

### LM Studio

Get to the Chat `Settings`. In the `Program` tab there will be a dropdown with a default of `Install`. Select `Edit mcp.json`. Add this under the `mcpServers` section:

```json
"discogs": {
  "command": "npx",
  "args": [
    "-y",
    "discogs-mcp-server"
  ],
  "env": {
    "DISCOGS_PERSONAL_ACCESS_TOKEN": "YOUR_TOKEN_GOES_HERE"
  }
}
```

After you Save, in the `Program` tab there should now be an `mcp/discogs` toggle to enable the server. Within every chat box there is an `Integrations` menu where you can also enable mcp servers.

## TODO

- OAuth support
- Missing tools:
  - Inventory uploading

## License

This MCP server is licensed under the MIT License. This means you are free to use, modify, and distribute the software, subject to the terms and conditions of the MIT License. For more details, please see the LICENSE file in the project repository.
