---
name: "anyquery"
description: "Query more than 40 apps with one binary using SQL. It can also connect to your PostgreSQL, MySQL, or SQLite compatible database. Local-first and private by design."
description_tr: "40'tan fazla uygulamayı tek bir binary ile SQL kullanarak sorgulayın. PostgreSQL, MySQL veya SQLite uyumlu veritabanlarınıza da bağlanabilir. Yerel-öncelikli ve gizlilik odaklı tasarımı ile sunulur."
category: "Aggregators"
repo: "julien040/anyquery"
stars: 1797
url: "https://github.com/julien040/anyquery"
body_length: 8563
license: "NOASSERTION"
language: "Go"
homepage: "https://anyquery.dev"
body_tr: |-
  # Anyquery
  
  </img>
  
  ![GitHub Downloads (all assets, all releases)](https://img.shields.io/github/downloads/julien040/anyquery/total)
  ![GitHub commit activity](https://img.shields.io/github/commit-activity/m/julien040/anyquery)
  [![Documentation](https://img.shields.io/badge/documentation-blue)](https://anyquery.dev)
  [![GitHub issues](https://img.shields.io/github/issues/julien040/anyquery)](https://github.com/julien040/anyquery/issues)
  [![Dynamic JSON Badge](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fregistry.anyquery.dev%2Fv0%2Fregistry%2F&query=%24.plugins_count&label=Integrations%20count&cacheSeconds=3600)](https://anyquery.dev/integrations/)
  [![Dynamic JSON Badge](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fregistry.anyquery.dev%2Fv0%2Fquery%2F&query=%24.queries_count&style=flat&label=Queries%20from%20the%20hub&cacheSeconds=3600&link=https%3A%2F%2Fanyquery.dev%2Fqueries)](https://anyquery.dev/queries)
  [![Go Reference](https://pkg.go.dev/badge/github.com/julien040/anyquery@v0.1.3/namespace.svg)](https://pkg.go.dev/github.com/julien040/anyquery/namespace)
  [![Trust Score](https://archestra.ai/mcp-catalog/api/badge/quality/julien040/anyquery)](https://archestra.ai/mcp-catalog/julien040__anyquery)
  
  Anyquery, hemen hemen her şey üzerinde SQL sorguları çalıştırmanıza olanak tanıyan bir SQL query engine'dir. [Dosyaları](https://anyquery.dev/docs/usage/querying-files/), [veritabanlarını](https://anyquery.dev/docs/database) ve [uygulamaları](https://anyquery.dev/integrations) (örn. Apple Notes, Notion, Chrome, Todoist, vb.) sorgulamayı destekler. [SQLite](https://www.sqlite.org) üzerine inşa edilmiştir ve işlevselliğini genişletmek için [plugin'ler](https://anyquery.dev/integrations) kullanır.
  
  Ayrıca [LLM'lere](https://anyquery.dev/llm) (örn. ChatGPT, Claude, Cursor, TypingMind, vb.) bağlanabilir ve onların verilerinize erişmesine izin verir.
  
  Son olarak, [MySQL sunucusu](https://anyquery.dev/docs/usage/mysql-server/) olarak hareket edebilir ve favori MySQL uyumlu istemcinizden SQL sorguları çalıştırmanıza olanak tanır (örn. [TablePlus](https://anyquery.dev/connection-guide/tableplus/), [Metabase](https://anyquery.dev/connection-guide/metabase/), vb.).
  
  ![Anyquery header](https://anyquery.dev/images/release-header.png)
  
  ## Kullanım
  
  ### LLM Bağlantısı
  
  LLM'ler, [Model Context Protocol (MCP)](https://anyquery.dev/docs/reference/commands/anyquery_mcp) kullanarak Anyquery'ye bağlanabilir. Bu protokol, bunu destekleyen LLM'ler için bağlam sağlar. MCP sunucusunu aşağıdaki komutla başlatabilirsiniz:
  
  ```bash
  # LLM istemcisi tarafından başlatılacak
  anyquery mcp --stdio
  # HTTP ve SSE tüneli kullanarak bağlanmak için
  anyquery mcp --host 127.0.0.1 --port 8070
  ```
  
  Function calling'i destekleyen istemcilere de bağlanabilirsiniz (örn. ChatGPT, TypingMind). Daha fazla bilgi için belgelerdeki her bir [bağlantı kılavuzuna](https://anyquery.dev/integrations#llm) bakın.
  
  ```bash
  # Komut tarafından döndürülen kimliği kopyalayın ve LLM istemcisine yapıştırın (örn. ChatGPT, TypingMind)
  anyquery gpt
  ```
  
  ![5ire example](https://anyquery.dev/images/docs/llm/5ire-final.png)
  
  ### SQL Sorguları Çalıştırma
  
  [Belgelerde](https://anyquery.dev/docs/usage/running-queries) Anyquery ile sorguları nasıl çalıştıracağınız hakkında ayrıntılı talimatlar bulunmaktadır.
  Ama hızlı bir örnek görelim. Terminal'inize `anyquery` yazarak shell modunu açın. Ardından aşağıdaki sorguyu çalıştırın:
  
  ![Anyquery SQL examples](https://anyquery.dev/images/anyquery_examples.sql.png)
  
  Ayrıca `anyquery server` komutuyla MySQL sunucusunu başlatabilir ve favori MySQL uyumlu istemcinizle bağlanabilirsiniz.
  
  ```bash
  anyquery server &
  mysql -u root -h 127.0.0.1 -P 8070
  ```
  
  ## Kurulum
  
  [Belgelerde](https://anyquery.dev/docs/#installation) sisteminize Anyquery'yi nasıl yükleyeceğiniz hakkında ayrıntılı talimatlar bulunmaktadır. Anyquery'yi Homebrew, APT, YUM/DNF, Scoop, Winget ve Chocolatey'den yükleyebilirsiniz. Ayrıca [releases sayfasından](https://github.com/julien040/anyquery/releases) binary'yi indirebilirsiniz.
  
  ### Homebrew
  
  ```zsh
  brew install anyquery
  ```
  <!-- 
  ### Snap
  
  ```bash
  sudo snap install anyquery
  ``` -->
  ### ARCH LINUX (AUR)
  
  ```bash
  # yay gibi bir AUR helper kullanarak yükleyin
  yay -S anyquery-git
  
  # paru
  paru -S anyquery-git
  ```
  
  ### APT
  
  ```bash
  echo "deb [trusted=yes] https://apt.julienc.me/ /" | sudo tee /etc/apt/sources.list.d/anyquery.list
  sudo apt update
  sudo apt install anyquery
  ```
  
  ### YUM/DNF
  
  ```bash
  echo "[anyquery]
  name=Anyquery
  baseurl=https://yum.julienc.me/
  enabled=1
  gpgcheck=0" | sudo tee /etc/yum.repos.d/anyquery.repo
  sudo dnf install anyquery
  ```
  
  ### Scoop
  
  ```powershell
  scoop bucket add anyquery https://github.com/julien040/anyquery-scoop
  scoop install anyquery
  ```
  
  ### Winget
  
  ```powershell
  winget install JulienCagniart.anyquery
  ```
  
  ### Chocolatey
  
  ```powershell
  choco install anyquery
  ```
  
  ## Plugin'ler
  
  Anyquery plugin tabanlıdır ve işlevselliğini genişletmek için plugin'ler yükleyebilirsiniz. Plugin'leri [resmi kayıttan](https://anyquery.dev/integrations) yükleyebilir veya kendi plugin'lerinizi oluşturabilirsiniz. Anyquery ayrıca [herhangi bir SQLite extension'ını](https://anyquery.dev/docs/usage/plugins#using-sqlite-extensions) yükleyebilir.
  
  ![Integrations](https://anyquery.dev/images/integrations_logo.png)
  
  ## Lisans
  
  Anyquery, core engine için AGPLv3 lisansı altında lisanslanmıştır. RPC kütüphanesi MIT lisansı altında lisanslanmıştır, böylece herkes plugin'leri farklı projelerde yeniden kullanabilir.
  
  Plugin'ler AGPL lisansına tabi değildir. Her plugin'in kendi lisansı vardır ve telif hakkı plugin yazarına aittir.
  Daha fazla bilgi için [LICENSE](https://github.com/julien040/anquery/blob/main/LICENSE.md) dosyasına bakın.
  
  ## Katkıda Bulunma
  
  Anyquery'ye katkıda bulunmak istiyorsanız, lütfen [katkıda bulunma kılavuzunu](https://anyquery.dev/docs/developers/project/contributing) okuyun. Şu anda sadece küçük katkıları kabul ediyorum, ancak herhangi bir öneriye veya geri bildirime açığım.
  
  [Mimarı](https://anyquery.dev/docs/developers/project/architecture/) belgesinde proje hakkında kısa bir genel bakış alabilirsiniz.
---

# Anyquery

</img>

![GitHub Downloads (all assets, all releases)](https://img.shields.io/github/downloads/julien040/anyquery/total)
![GitHub commit activity](https://img.shields.io/github/commit-activity/m/julien040/anyquery)
[![Documentation](https://img.shields.io/badge/documentation-blue)](https://anyquery.dev)
[![GitHub issues](https://img.shields.io/github/issues/julien040/anyquery)](https://github.com/julien040/anyquery/issues)
[![Dynamic JSON Badge](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fregistry.anyquery.dev%2Fv0%2Fregistry%2F&query=%24.plugins_count&label=Integrations%20count&cacheSeconds=3600)](https://anyquery.dev/integrations/)
[![Dynamic JSON Badge](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fregistry.anyquery.dev%2Fv0%2Fquery%2F&query=%24.queries_count&style=flat&label=Queries%20from%20the%20hub&cacheSeconds=3600&link=https%3A%2F%2Fanyquery.dev%2Fqueries)](https://anyquery.dev/queries)
[![Go Reference](https://pkg.go.dev/badge/github.com/julien040/anyquery@v0.1.3/namespace.svg)](https://pkg.go.dev/github.com/julien040/anyquery/namespace)
[![Trust Score](https://archestra.ai/mcp-catalog/api/badge/quality/julien040/anyquery)](https://archestra.ai/mcp-catalog/julien040__anyquery)

---

<p align="center">
  <sub><i>Sponsored by</i></sub><br><br>
  <a href="https://fluxionai.space/register?source=github&campaign=github-sidrune-anyquery&promo=SDRANYQUERY">
    <picture>
      <!-- <source media="(prefers-color-scheme: dark)" srcset="https://cdn.julienc.me/share/fluxion-ai-logo-with-name-transparent.svg"> -->
      
    </picture>
  </a>
</p>

<h3 align="center">
  <a href="https://fluxionai.space/register?source=github&campaign=github-sidrune-anyquery&promo=SDRANYQUERY">Sidrune AI - Reliable, cost-efficient access to GPT, Claude, and other leading AI models</a>
</h3>
<p align="center">
  <sub>
    Sidrune AI provides reliable, cost-efficient access to GPT, Claude, and other leading AI models through one unified API. Save up to 70% compared with official API pricing—and get $3 in API credits when you sign up through this link.
  </sub>
</p>

---


Anyquery is a SQL query engine that allows you to run SQL queries on pretty much anything. It supports querying [files](https://anyquery.dev/docs/usage/querying-files/), [databases](https://anyquery.dev/docs/database), and [apps](https://anyquery.dev/integrations) (e.g. Apple Notes, Notion, Chrome, Todoist, etc.). It's built on top of [SQLite](https://www.sqlite.org) and uses [plugins](https://anyquery.dev/integrations) to extend its functionality.

It can also connect to [LLMs](https://anyquery.dev/llm) (e.g. ChatGPT, Claude, Cursor, TypingMind, etc.) to allow them to access your data.

Finally, it can act as a [MySQL server](https://anyquery.dev/docs/usage/mysql-server/), allowing you to run SQL queries from your favorite MySQL-compatible client (e.g. [TablePlus](https://anyquery.dev/connection-guide/tableplus/), [Metabase](https://anyquery.dev/connection-guide/metabase/), etc.).



![Anyquery header](https://anyquery.dev/images/release-header.png)



## Usage

### Connecting LLM

LLMs can connect to Anyquery using the [Model Context Protocol (MCP)](https://anyquery.dev/docs/reference/commands/anyquery_mcp). This protocol provides context for LLMs that support it. You can start the MCP server with the following command:

```bash
# To be started by the LLM client
anyquery mcp --stdio
# To connect using an HTTP and SSE tunnel
anyquery mcp --host 127.0.0.1 --port 8070
```

You can also connect to clients that supports function calling (e.g. ChatGPT, TypingMind). Refer to each [connection guide](https://anyquery.dev/integrations#llm) in the documentation for more information.

```bash
# Copy the ID returned by the command, and paste it in the LLM client (e.g. ChatGPT, TypingMind)
anyquery gpt
```

![5ire example](https://anyquery.dev/images/docs/llm/5ire-final.png)

### Running SQL queries

The [documentation](https://anyquery.dev/docs/usage/running-queries) provides detailed instructions on how to run queries with Anyquery.
But let's see a quick example. Type `anyquery` in your terminal to open the shell mode. Then, run the following query:

![Anyquery SQL examples](https://anyquery.dev/images/anyquery_examples.sql.png)

You can also launch the MySQL server with `anyquery server` and connect to it with your favorite MySQL-compatible client.

```bash
anyquery server &
mysql -u root -h 127.0.0.1 -P 8070
```

## Installation

The [documentation](https://anyquery.dev/docs/#installation) provides detailed instructions on how to install Anyquery on your system. You can install anyquery from Homebrew, APT, YUM/DNF, Scoop, Winget and Chocolatey. You can also download the binary from the [releases page](https://github.com/julien040/anyquery/releases).

### Quick install (macOS & Linux)

The fastest way to get started. This downloads the right binary for your platform, verifies its checksum, and adds it to your `PATH` — no `sudo` required:

```bash
curl -fsSL https://anyquery.dev/install.sh | sh
```

To pin a version or install elsewhere, set `ANYQUERY_VERSION` (e.g. `0.4.5`) or `ANYQUERY_INSTALL_DIR`. To update later, re-run the same command. On Windows, use Scoop, Winget, or Chocolatey (below).

### Homebrew

```zsh
brew install anyquery
```
<!-- 
### Snap

```bash
sudo snap install anyquery
``` -->
### ARCH LINUX (AUR)

```bash
# Install using an AUR helper like yay
yay -S anyquery-git

# paru
paru -S anyquery-git
```

### APT

```bash
echo "deb [trusted=yes] https://apt.julienc.me/ /" | sudo tee /etc/apt/sources.list.d/anyquery.list
sudo apt update
sudo apt install anyquery
```

### YUM/DNF

```bash
echo "[anyquery]
name=Anyquery
baseurl=https://yum.julienc.me/
enabled=1
gpgcheck=0" | sudo tee /etc/yum.repos.d/anyquery.repo
sudo dnf install anyquery
```

### Scoop

```powershell
scoop bucket add anyquery https://github.com/julien040/anyquery-scoop
scoop install anyquery
```

### Winget

```powershell
winget install JulienCagniart.anyquery
```

### Chocolatey

```powershell
choco install anyquery
```

### Go install

Requires Go 1.26+ (some dependencies don't support older versions).

```bash
CGO_ENABLED=1 go install -tags "vtable fts5 sqlite_json sqlite_math_functions" github.com/julien040/anyquery@main
```

Anyquery relies on cgo (through go-sqlite3), so you need a C compiler (gcc, clang, or a mingw toolchain on Windows) available in your `PATH`.

## Plugins

Anyquery is plugin-based, and you can install plugins to extend its functionality. You can install plugins from the [official registry](https://anyquery.dev/integrations) or create your own. Anyquery can also [load any SQLite extension](https://anyquery.dev/docs/usage/plugins#using-sqlite-extensions).

![Integrations](https://anyquery.dev/images/integrations_logo.png)

## Sponsors

Anyquery is an independent open-source project. These companies support its development:

<a href="https://fluxionai.space/register?source=github&campaign=github-sidrune-anyquery&promo=SDRANYQUERY">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.julienc.me/share/fluxion-ai-logo-with-name-transparent.svg">
    
  </picture>
</a>

### Want your logo here?

Anyquery is built and maintained by one person. Sponsoring keeps it free and open-source, and puts your logo in this README and on [anyquery.dev](https://anyquery.dev/#sponsors).

[Become a sponsor](https://github.com/sponsors/julien040/)

## License

Anyquery is licensed under the AGPLv3 license for the core engine. The RPC library is licensed under the MIT license so that anyone can reuse plugins in different projects.

The plugins are not subject to the AGPL license. Each plugins has its own license and the copyright is owned by the plugin author.
See the [LICENSE](https://github.com/julien040/anquery/blob/main/LICENSE.md) file for more information.

## Contributing

If you want to contribute to Anyquery, please read the [contributing guidelines](https://anyquery.dev/docs/developers/project/contributing). I currently only accept minor contributions, but I'm open to any suggestions or feedback.

You can have a brief overview of the project in the [architecture](https://anyquery.dev/docs/developers/project/architecture/) documentation.
