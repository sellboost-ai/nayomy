---
name: "mcp_massive"
description: "An MCP server for Massive.com Financial Market Data"
description_tr: "Massive.com Finansal Pazar Verileri için bir MCP sunucusu"
category: "Finance & Fintech"
repo: "massive-com/mcp_massive"
stars: 405
url: "https://github.com/massive-com/mcp_massive"
body_length: 10315
license: "MIT"
language: "Python"
body_tr: |-
  <a href="https://massive.com">
    <div align="center">
      <picture>
          <source media="(prefers-color-scheme: light)" srcset="assets/logo-massive-lightmode.png">
          <source media="(prefers-color-scheme: dark)" srcset="assets/logo-massive-darkmode.png">
          
      </picture>
    </div>
  </a>
  <br>
  
  > [!IMPORTANT]
  > :test_tube: Bu proje deneyseldir ve breaking changes'a konu olabilir.
  
  # Massive.com MCP Server
  
   [![GitHub release](https://img.shields.io/github/v/release/massive-com/mcp_massive)](https://github.com/massive-com/mcp_massive/releases)
  
  Tam [Massive.com](https://massive.com?utm_campaign=mcp&utm_medium=referral&utm_source=github) finansal veri API'sine LLM dostu bir arayüzle erişim sağlayan [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) sunucusu.
  
  Endpoint başına bir tool sunmak yerine, bu sunucu LLM'ye tam Massive.com API yüzeyini kaplayan üç composable tool sunar — **search**, **call** ve **query**. Veriler bir bellek içi SQLite veritabanında saklanabilir ve yerleşik finansal fonksiyonlarla zenginleştirilir.
  
  ## Araçlar (Tools)
  
  | Tool | Açıklama |
  |---|---|
  | `search_endpoints` | API endpoint'lerini ve yerleşik fonksiyonları doğal dil sorgusuna göre arayın. Başlıkları, yol desenlerini ve açıklamaları döndürür. Sorgu parametresi dokümanı için `detail`'i `"more"` değerine ayarlayın veya tam dokümantasyon için `"verbose"`'a ayarlayın. `max_results` ile sonuç sayısını sınırlayın. |
  | `call_api` | Herhangi bir Massive.com REST API endpoint'ini çağırın. Sonuçları bellek içi veritabanı tablosu olarak depolamayı (`store_as`) ve post-processing fonksiyonlarını uygulamayı (`apply`) destekler. Sayfalandırılmış yanıtlara sonraki sayfa ipucu dahildir. |
  | `query_data` | Depolanan SQLite DB'ye SQL çalıştırın. `SHOW TABLES`, `DESCRIBE <table>`, `DROP TABLE <table>`, CTE'ler, window fonksiyonları ve daha fazlasını destekler. Sonuçlar ayrıca `apply` ile post-process edilebilir. |
  
  ### Yerleşik Fonksiyonlar
  
  Fonksiyonlar `call_api` ve `query_data`'daki `apply` parametresi aracılığıyla API sonuçlarına veya sorgu çıktısına uygulanabilir. Bunları keşfetmek için `search_endpoints`'i `scope="functions"` ile kullanın.
  
  | Kategori | Fonksiyonlar |
  |---|---|
  | **Greeks** | `bs_price`, `bs_delta`, `bs_gamma`, `bs_theta`, `bs_vega`, `bs_rho` — Black-Scholes opsiyon fiyatlandırması ve greekler |
  | **Returns** | `simple_return`, `log_return`, `cumulative_return`, `sharpe_ratio`, `sortino_ratio` |
  | **Technical** | `sma` (basit hareketli ortalama), `ema` (üstel hareketli ortalama) |
  
  ### Veri Kapsamı
  
  Sunucu, başlangıçta [`llms.txt`](https://massive.com/docs/rest/llms.txt) dosyasından tüm Massive.com API endpoint'lerini dinamik olarak indeksler, böylece API ile otomatik olarak senkronize kalır. Kapsam aşağıdakileri içerir:
  
  - Hisse senedi, opsiyon, forex, kripto ve vadeli işlem agregasyonları
  - Gerçek zamanlı ve geçmiş işlemler ve alıntılar
  - Pazar anlık görüntüleri, kazananlar/kaybedenler
  - Ticker detayları ve referans verileri
  - Temettüler, bölünmeler, IPO'lar
  - Finansal temel veriler
  - Analist derecelendirmeleri ve haberler (Benzinga)
  - Hazine getirileri, enflasyon verileri
  - Pazar durumu ve tatiller
  
  ## Kurulum
  
  ### Ön Koşullar
  
  - Python 3.12+
  - Bir Massive.com API anahtarı <br> [![Button]][Link]
  - [Astral UV](https://docs.astral.sh/uv/getting-started/installation/) (v0.4.0+)
  
  ### Claude Code
  İlk olarak [Claude Code](https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview)'u yükleyin
  
  ```bash
  npm install -g @anthropic-ai/claude-code
  ```
  
  MCP sunucusunu yükleyin, ardından Claude Code'a kaydedin:
  
  ```bash
  # Sunucuyu yükleyin (tek seferlik — bağımlılıkları önceden indir)
  uv tool install "mcp_massive @ git+https://github.com/massive-com/mcp_massive@v0.10.0"
  
  # Claude Code'a kaydedin
  claude mcp add massive -e MASSIVE_API_KEY=your_api_key_here -- mcp_massive
  ```
  
  Daha sonra yeni bir sürüme yükseltmek için:
  
  ```bash
  uv tool upgrade mcp_massive
  ```
  
  > [!NOTE]
  > **`uvx` veya `uv run --with`'den yükseltiliyor musunuz?** Önceki sürümler `uvx --from ... mcp_massive` veya `uv run --with` komutlarını öneriyordu. Bu komutlar her soğuk başlangıçta bağımlılıkları indirir ve sunucunun Claude'un 30 saniyelik bağlantı zaman aşımını aşmasına neden olabilir. Yukarıda gösterildiği gibi `uv tool install`'a geçin — bağımlılıkları bir kez indirir ve bundan sonra anında başlar.
  
  Bu komut, geçerli projenizde MCP sunucusunu yükleyecektir.
  Bunu küresel olarak yüklemek istiyorsanız, komutu `-s <scope>` bayrağı ile çalıştırabilirsiniz.
  Daha fazla seçenek için `claude mcp add --help`'e bakın.
  
  Claude Code'u başlatmak için terminalinizde `claude` komutunu çalıştırın.
  - İlk kez kullanıyorsanız, kimlik doğrulaması için kurulum istemlerini takip edin
  
  Ayrıca MCP sunucusu Claude Desktop için zaten yüklüyse `claude mcp add-from-claude-desktop` komutunu çalıştırabilirsiniz.
  
  ### Claude Desktop
  
  1. İlk kurulumu tamamlamak ve yapılandırma dosyanızı bulmak için [Claude Desktop MCP kurulum talimatlarını](https://modelcontextprotocol.io/quickstart/user) izleyin.
  1. Sunucuyu yükleyin:
  
  ```bash
  uv tool install "mcp_massive @ git+https://github.com/massive-com/mcp_massive@v0.10.0"
  ```
  
  3. Yüklü binary yolunu bulun:
  
  ```bash
  # Mac/Linux
  which mcp_massive
  
  # Windows
  where mcp_massive
  ```
  
  4. Sunucuyu Claude Desktop konfigürasyon dosyanıza ekleyin. `<path_to_mcp_massive>`'i önceki adımdan çıktısıyla değiştirin ve kalan alanları doldurun.
  
  <details>
    <summary>claude_desktop_config.json</summary>
  
  ```json
  {
      "mcpServers": {
          "massive": {
              "command": "<path_to_mcp_massive>",
              "env": {
                  "MASSIVE_API_KEY": "<your_api_key_here>",
                  "HOME": "<your_home_directory>"
              }
          }
      }
  }
  ```
  </details>
  
  ## Yapılandırma
  
  ### Ortam Değişkenleri
  
  | Değişken | Gerekli | Varsayılan | Açıklama |
  |---|---|---|---|
  | `MASSIVE_API_KEY` | Evet | — | Massive.com API anahtarınız |
  | `POLYGON_API_KEY` | Hayır | — | `MASSIVE_API_KEY` için kullanımdan kaldırılmış takma ad |
  | `MCP_TRANSPORT` | Hayır | `stdio` | İletim protokolü: `stdio`, `sse` veya `streamable-http` |
  | `MASSIVE_API_BASE_URL` | Hayır | `https://api.massive.com` | API istekleri için temel URL |
  | `MASSIVE_LLMS_TXT_URL` | Hayır | `https://massive.com/docs/rest/llms.txt` | Endpoint indeksi için URL |
  | `MASSIVE_MAX_TABLES` | Hayır | `50` | Maksimum bellek içi tablo sayısı |
  | `MASSIVE_MAX_ROWS` | Hayır | `50000` | Depolanan tablo başına maksimum satır |
  
  ### İletim (Transport)
  
  Varsayılan olarak STDIO iletimi kullanılır. İletim, `--transport` CLI argümanı veya `MCP_TRANSPORT` ortam değişkeni ile ayarlanabilir (CLI argümanı önceliklidir).
  
  ```bash
  # CLI argümanı
  MASSIVE_API_KEY=<your_api_key_here> uv run mcp_massive --transport streamable-http
  
  # Ortam değişkeni
  MCP_TRANSPORT=streamable-http MASSIVE_API_KEY=<your_api_key_here> uv run mcp_massive
  ```
  
  ## Kullanım Örnekleri
  
  Entegre edildiğinde, Claude'u Massive.com verilerine erişmesi için istemlendirebilirsiniz:
  
  ```
  AAPL hissesinin en son fiyatını al
  MSFT'nin dün ticaret hacmini göster
  Bugün hisse senedi piyasasındaki en büyük kazananlar nelerdi?
  BTC-USD için en son kripto pazar verilerini al
  Son 3 ay boyunca AAPL kapanış fiyatları için 20 günlük SMA hesapla
  Bu opsiyon sözleşmeleri için Black-Scholes delta'sını hesapla
  ```
  
  ## Geliştirme
  
  ### Yerel Olarak Çalıştırma
  
  [Ön Koşullar](#ön-koşullar) bölümünde yüklü olduğundan emin olun.
  
  ```bash
  # Bağımlılıkları senkronize et
  uv sync
  
  # Sunucuyu çalıştır
  MASSIVE_API_KEY=your_api_key_here uv run mcp_massive
  ```
  
  <details>
    <summary>claude_desktop_config.json için Yerel Geliştirme Yapılandırması</summary>
  
  Yerel çıkışınızdan yükleyin, ardından binary'yi doğrudan referans alın:
  
  ```bash
  uv tool install --force /path/to/mcp_massive
  ```
  
  ```json
  {
    "mcpServers": {
      "massive": {
        "command": "mcp_massive",
        "env": {
          "MASSIVE_API_KEY": "your_api_key_here"
        }
      }
    }
  }
  ```
  </details>
  
  ### Hata Ayıklama
  
  Hata ayıklama ve test için [MCP Inspector](https://github.com/modelcontextprotocol/inspector)'u kullanmanızı öneriz:
  
  ```bash
  npx @modelcontextprotocol/inspector uv --directory /path/to/mcp_massive run mcp_massive
  ```
  
  Bu, MCP sunucunuzla doğrudan etkileşim kurabileceğiniz ve her tool için giriş/çıkışı görebileceğiniz bir tarayıcı arayüzü başlatacaktır.
  
  Tarayıcı UI'sinde `STDIO` iletim türünü `uv` komutu ve `run mcp_massive` argümanları ile seçin.
  
  ### Kod Linting
  
  Bu proje, yaygın geliştirme görevleri için [just](https://github.com/casey/just) kullanır. Bir PR göndermeden önce kodunuzu linting etmek için:
  
  ```bash
  just lint
  ```
  
  Bu, `ruff format` ve `ruff check --fix` komutlarını çalıştırarak kodunuzu otomatik olarak biçimlendirecek ve linting sorunlarını düzeltecektir.
  
  ## Bağlantılar
  - [Massive.com Dokumentasyonu](https://massive.com/docs?utm_campaign=mcp&utm_medium=referral&utm_source=github)
  - [Model Context Protocol](https://modelcontextprotocol.io)
  - [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk)
  
  ## Gizlilik Politikası
  
  Bu MCP sunucusu, pazar verilerini almak için Massive.com'un API'si ile etkileşime girer. Tüm veri istekleri Massive.com'un gizlilik politikası ve hizmet şartlarına tabidir.
  
  - **Massive.com Gizlilik Politikası**: https://massive.com/legal/privacy
  - **Veri İşleme**: Bu sunucu hiçbir kullanıcı verisi depolamaz veya önbelleğe almaz. Tüm istekler doğrudan Massive.com'un API'sine yönlendirilir.
  - **API Anahtarı**: Massive.com API anahtarınız yalnızca API'lerine karşı istekleri doğrulamak için kullanılır.
  - **User-Agent**: API istekleri MCP sunucusu sürümünü içeren bir User-Agent dizesi içerir (örneğin, `MCP-Massive/0.x.y`). Kişisel olarak tanımlanabilir hiçbir bilgi dahil edilmez.
  
  ## Katkıda Bulunma
  Bir hata bulduysanız veya yeni bir özellik için fikriniz varsa, lütfen ilk olarak yeni bir issue göndererek bunu bizimle tartışın.
  Sorunlara en geç 3 hafta içinde cevap vereceğiz.
  Açık sorunlar için PR göndermek istiyorsanız da gönüllülere açığız, ancak lütfen bunu önceden bizimle tartışın.
  Mevcut bir issue'ye bağlı olmayan veya önceden bizimle tartışılmayan PR'ler genellikle reddedilecektir.
  
  <!----------------------------------------------------------------------------->
  [Link]: https://massive.com/?utm_campaign=mcp&utm_medium=referral&utm_source=github 'Massive.com Ana Sayfası'
  <!---------------------------------[ Buttons ]--------------------------------->
  [Button]: https://img.shields.io/badge/Get_One_For_Free-5F5CFF?style=for-the-badge&logoColor=white
---

<a href="https://massive.com">
  <div align="center">
    <picture>
        <source media="(prefers-color-scheme: light)" srcset="assets/logo-massive-lightmode.png">
        <source media="(prefers-color-scheme: dark)" srcset="assets/logo-massive-darkmode.png">
        
    </picture>
  </div>
</a>
<br>

> [!IMPORTANT]
> :test_tube: This project is experimental and could be subject to breaking changes.

# Massive.com MCP Server

 [![GitHub release](https://img.shields.io/github/v/release/massive-com/mcp_massive)](https://github.com/massive-com/mcp_massive/releases)

A [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) server that provides access to the full [Massive.com](https://massive.com?utm_campaign=mcp&utm_medium=referral&utm_source=github) financial data API through an LLM-friendly interface.

Rather than exposing one tool per endpoint, this server gives the LLM three composable tools — **search**, **call**, and **query** — that cover the entire Massive.com API surface. Data can be stored in an in-memory SQLite database, and enriched with built-in financial functions.

> [!TIP]
> Don't want to install anything? Massive hosts this server at `https://mcp.massive.com`.
> See the [AI Tools quickstart](https://massive.com/docs/ai-tools/quickstart?utm_campaign=mcp&utm_medium=referral&utm_source=github) for setup in each client.

## Tools

| Tool | Description |
|---|---|
| `search_endpoints` | Search for API endpoints and built-in functions by natural language query. Returns titles, path patterns, and descriptions. Set `detail` to `"more"` for query parameter docs, or `"verbose"` for full documentation. Use `max_results` to limit results. |
| `call_api` | Call any Massive.com REST API endpoint. Supports storing results as an in-memory database table (`store_as`) and applying post-processing functions (`apply`). Paginated responses include a next-page hint. |
| `query_data` | Run SQL against stored SQLite DB. Supports `SHOW TABLES`, `DESCRIBE <table>`, `DROP TABLE <table>`, CTEs, window functions, and more. Results can also be post-processed with `apply`. |

### Built-in Functions

Functions can be applied to API results or query output via the `apply` parameter on `call_api` and `query_data`. Use `search_endpoints` with `scope="functions"` to discover them.

| Category | Functions |
|---|---|
| **Greeks** | `bs_price`, `bs_delta`, `bs_gamma`, `bs_theta`, `bs_vega`, `bs_rho` — Black-Scholes option pricing and greeks |
| **Returns** | `simple_return`, `log_return`, `cumulative_return`, `sharpe_ratio`, `sortino_ratio` |
| **Technical** | `sma` (simple moving average), `ema` (exponential moving average) |

### Data Coverage

The server dynamically indexes all Massive.com API endpoints at startup from [`llms.txt`](https://massive.com/docs/rest/llms.txt), so it automatically stays in sync with the API. Coverage includes:

- Stock, options, forex, crypto, and futures aggregates
- Real-time and historical trades and quotes
- Market snapshots, gainers/losers
- Ticker details and reference data
- Dividends, splits, IPOs
- Financial fundamentals
- Analyst ratings and news (Benzinga)
- Treasury yields, inflation data
- Market status and holidays

## Installation

### Prerequisites

- Python 3.12+
- A Massive.com API key <br> [![Button]][Link]
- [Astral UV](https://docs.astral.sh/uv/getting-started/installation/) (v0.4.0+)

### Claude Code
First, install [Claude Code](https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview)

```bash
npm install -g @anthropic-ai/claude-code
```

Install the MCP server, then register it with Claude Code:

```bash
# Install the server (one-time — downloads dependencies ahead of time)
uv tool install "mcp_massive @ git+https://github.com/massive-com/mcp_massive@v0.10.0"

# Register with Claude Code
claude mcp add massive -e MASSIVE_API_KEY=your_api_key_here -- mcp_massive
```

To upgrade to a new version later:

```bash
uv tool upgrade mcp_massive
```

> [!NOTE]
> **Upgrading from `uvx` or `uv run --with`?** Previous versions recommended `uvx --from ... mcp_massive` or `uv run --with`. These commands download dependencies on every cold start, which can cause the server to exceed Claude's 30-second connection timeout. Switch to `uv tool install` as shown above — it downloads dependencies once and starts instantly after that.

This command will install the MCP server in your current project.
If you want to install it globally, you can run the command with `-s <scope>` flag.
See `claude mcp add --help` for more options.

To start Claude Code, run `claude` in your terminal.
- If this is your first time using, follow the setup prompts to authenticate

You can also run `claude mcp add-from-claude-desktop` if the MCP server is installed already for Claude Desktop.

### Claude Desktop

1. Follow the [Claude Desktop MCP installation instructions](https://modelcontextprotocol.io/quickstart/user) to complete the initial installation and find your configuration file.
1. Install the server:

```bash
uv tool install "mcp_massive @ git+https://github.com/massive-com/mcp_massive@v0.10.0"
```

3. Find the installed binary path:

```bash
# Mac/Linux
which mcp_massive

# Windows
where mcp_massive
```

4. Add the server to your Claude Desktop config. Replace `<path_to_mcp_massive>` with the output from the previous step, and fill in the remaining fields.

<details>
  <summary>claude_desktop_config.json</summary>

```json
{
    "mcpServers": {
        "massive": {
            "command": "<path_to_mcp_massive>",
            "env": {
                "MASSIVE_API_KEY": "<your_api_key_here>",
                "HOME": "<your_home_directory>"
            }
        }
    }
}
```
</details>

## Configuration

### Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `MASSIVE_API_KEY` | Yes | — | Your Massive.com API key |
| `POLYGON_API_KEY` | No | — | Deprecated alias for `MASSIVE_API_KEY` |
| `MCP_TRANSPORT` | No | `stdio` | Transport protocol: `stdio`, `sse`, or `streamable-http` |
| `MASSIVE_API_BASE_URL` | No | `https://api.massive.com` | Base URL for API requests |
| `MASSIVE_LLMS_TXT_URL` | No | `https://massive.com/docs/rest/llms.txt` | URL for the endpoint index |
| `MASSIVE_MAX_TABLES` | No | `50` | Maximum number of in-memory tables |
| `MASSIVE_MAX_ROWS` | No | `50000` | Maximum rows per stored tables |

### Transport

By default, STDIO transport is used. The transport can be set via the `--transport` CLI argument or the `MCP_TRANSPORT` environment variable (CLI argument takes precedence).

```bash
# CLI argument
MASSIVE_API_KEY=<your_api_key_here> uv run mcp_massive --transport streamable-http

# Environment variable
MCP_TRANSPORT=streamable-http MASSIVE_API_KEY=<your_api_key_here> uv run mcp_massive
```

## Usage Examples

Once integrated, you can prompt Claude to access Massive.com data:

```
Get the latest price for AAPL stock
Show me yesterday's trading volume for MSFT
What were the biggest stock market gainers today?
Get me the latest crypto market data for BTC-USD
Calculate the 20-day SMA for AAPL closing prices over the last 3 months
Compute Black-Scholes delta for these option contracts
```

## Development

### Running Locally

Check to ensure you have the [Prerequisites](#prerequisites) installed.

```bash
# Sync dependencies
uv sync

# Run the server
MASSIVE_API_KEY=your_api_key_here uv run mcp_massive
```

<details>
  <summary>Local Dev Config for claude_desktop_config.json</summary>

Install from your local checkout, then reference the binary directly:

```bash
uv tool install --force /path/to/mcp_massive
```

```json
{
  "mcpServers": {
    "massive": {
      "command": "mcp_massive",
      "env": {
        "MASSIVE_API_KEY": "your_api_key_here"
      }
    }
  }
}
```
</details>

### Debugging

For debugging and testing, we recommend using the [MCP Inspector](https://github.com/modelcontextprotocol/inspector):

```bash
npx @modelcontextprotocol/inspector uv --directory /path/to/mcp_massive run mcp_massive
```

This will launch a browser interface where you can interact with your MCP server directly and see input/output for each tool.

Select the `STDIO` transport type in the browser UI with the command `uv` and `run mcp_massive` as the arguments.

### Code Linting

This project uses [just](https://github.com/casey/just) for common development tasks. To lint your code before submitting a PR:

```bash
just lint
```

This will run `ruff format` and `ruff check --fix` to automatically format your code and fix linting issues.

## Links
- [Massive.com Documentation](https://massive.com/docs?utm_campaign=mcp&utm_medium=referral&utm_source=github)
- [Model Context Protocol](https://modelcontextprotocol.io)
- [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk)

## Privacy Policy

This MCP server interacts with Massive.com's API to fetch market data. All data requests are subject to Massive.com's privacy policy and terms of service.

- **Massive.com Privacy Policy**: https://massive.com/legal/privacy
- **Data Handling**: This server does not store or cache any user data. All requests are proxied directly to Massive.com's API.
- **API Key**: Your Massive.com API key is used only for authenticating requests to their API.
- **User-Agent**: API requests include a User-Agent string containing the MCP server version (e.g., `MCP-Massive/0.x.y`). No personally identifiable information is included.

## Contributing
If you found a bug or have an idea for a new feature, please first discuss it with us by submitting a new issue.
We will respond to issues within at most 3 weeks.
We're also open to volunteers if you want to submit a PR for any open issues but please discuss it with us beforehand.
PRs that aren't linked to an existing issue or discussed with us ahead of time will generally be declined.

<!----------------------------------------------------------------------------->
[Link]: https://massive.com/?utm_campaign=mcp&utm_medium=referral&utm_source=github 'Massive.com Home Page'
<!---------------------------------[ Buttons ]--------------------------------->
[Button]: https://img.shields.io/badge/Get_One_For_Free-5F5CFF?style=for-the-badge&logoColor=white
