---
name: "telegram-mcp"
description: "Telegram API integration for accessing user data, managing dialogs (chats, channels, groups), retrieving messages, sending messages and handling read status."
description_tr: "Telegram API entegrasyonu ile kullanıcı verilerine erişim, diyalogları (sohbetler, kanallar, gruplar) yönetme, mesajları alma ve gönderme, okundu durumunu takip etme olanakları sunur."
category: "Communication"
repo: "chigwell/telegram-mcp"
stars: 2324
url: "https://github.com/chigwell/telegram-mcp"
body_length: 11883
license: "Apache-2.0"
language: "Python"
homepage: "https://telegram-mcp.com"
body_tr: |-
  <div align="center">
    
  </div>
  
  ![MCP Badge](https://badge.mcpx.dev)
  [![License: Apache 2.0](https://img.shields.io/badge/license-Apache%202.0-green?style=flat-square)](https://opensource.org/licenses/Apache-2.0)
  [![Python Lint & Format Check](https://github.com/chigwell/telegram-mcp/actions/workflows/python-lint-format.yml/badge.svg)](https://github.com/chigwell/telegram-mcp/actions/workflows/python-lint-format.yml)
  [![Docker Build & Compose Validation](https://github.com/chigwell/telegram-mcp/actions/workflows/docker-build.yml/badge.svg)](https://github.com/chigwell/telegram-mcp/actions/workflows/docker-build.yml)
  
  Claude, Cursor ve diğer MCP uyumlu istemciler için Telegram entegrasyonu. Telegram hesabı, sohbet, mesaj, iletişim, medya, klasör ve yönetici işlemlerini [Model Context Protocol](https://modelcontextprotocol.io/) aracılığıyla [Telethon](https://docs.telethon.dev/) kullanarak açığa çıkarır.
  
  ## 🤖 MCP Uygulamada
  
  Claude'da temel Telegram MCP kullanımı:
  
  ![Telegram MCP in action](https://raw.githubusercontent.com/chigwell/telegram-mcp/HEAD/screenshots/1.png)
  
  Claude'tan sohbet geçmişini analiz etmesi ve yanıt göndermesi istenmesi:
  
  ![Telegram MCP Request](https://raw.githubusercontent.com/chigwell/telegram-mcp/HEAD/screenshots/2.png)
  
  Mesaj başarıyla gönderildi:
  
  ![Telegram MCP Result](https://raw.githubusercontent.com/chigwell/telegram-mcp/HEAD/screenshots/3.png)
  
  ## İçindekiler
  
  - [Neler Yapabilir](#neler-yapabilir)
  - [Gereksinimler](#gereksinimler)
  - [Hızlı Başlangıç](#hızlı-başlangıç)
  - [MCP İstemci Yapılandırması](#mcp-istemci-yapılandırması)
  - [Çok Hesaplı Kurulum](#çok-hesaplı-kurulum)
  - [Proxy Desteği](#proxy-desteği)
  - [Dosya Yolu Güvenliği](#dosya-yolu-güvenliği)
  - [Docker](#docker)
  - [Geliştirme](#geliştirme)
  - [Güvenlik Notları](#güvenlik-notları)
  - [Sorun Giderme](#sorun-giderme)
  - [Lisans](#lisans)
  
  ## Neler Yapabilir
  
  Sunucu şu alanlara ayrılmış 80+ MCP aracı içerir:
  
  - **Hesaplar:** yapılandırılmış hesapları listele ve tool çağrılarını hesap etiketi ile yönlendir.
  - **Sohbetler ve gruplar:** sohbetleri listele, meta verileri incele, grup/kanal oluştur, sohbetlere katıl veya ayrıl, kullanıcıları davet et, yöneticileri yönet, yasakları, varsayılan izinleri, yavaş modu, konuları, davet bağlantılarını, ortak sohbetleri, okundu bilgisini ve mesaj bağlantılarını yönet.
  - **Mesajlar:** gönder, zamanla, düzenle, sil, ilet, sabitle, sabitlemeyi kaldır, okundu işaretle, yanıtla, ara, bağlamı incele, anketler oluştur, reaksiyonları yönet, satır içi düğmeleri incele ve satır içi geri çağırıları basıl.
  - **İletişimler:** listele, ara, ekle, sil, engelle, engellemeyi kaldır, içe aktar, dışa aktar, doğrudan sohbetleri incele ve son iletişim etkileşimlerini bul.
  - **Medya:** dosya gönder, medya indir, dosya yükle, sesli not gönder, etiketler, GIF'ler gönder ve mesaj medyasını incele.
  - **Profil ve gizlilik:** kendi hesap bilgilerini al, profil alanlarını güncelle, profil fotoğraflarını ayarla veya sil, gizlilik ayarlarını incele, kullanıcı bilgilerini/fotoğraflarını/durumunu al ve bot komutlarını yönet.
  - **Klasörler ve taslaklar:** Telegram klasörlerini listele, oluştur, güncelle, yeniden sırala ve sil; taslakları kaydet, listele ve temizle.
  
  Telegram kullanıcı kontrollü içeriği içeren tüm tool sonuçları sterilize edilmiş ve mümkün olduğunda yapılandırılmış JSON olarak döndürülür.
  
  ## Gereksinimler
  
  - Python 3.10+
  - [my.telegram.org/apps](https://my.telegram.org/apps) adresinden Telegram API kimlik bilgileri
  - Telegram oturum dizesi veya dosya tabanlı oturum
  - Claude Desktop, Cursor veya başka bir MCP uyumlu konak gibi MCP istemci
  - İsteğe bağlı: yerel geliştirme için [uv](https://docs.astral.sh/uv/)
  
  ## Hızlı Başlangıç
  
  > Bu sunucuyu `uvx telegram-mcp`, `uvx --from telegram-mcp` veya `pip install telegram-mcp` ile kurma. PyPI üzerindeki `telegram-mcp` adı şu anda farklı bir proje tarafından sahiplenilmektedir ve bu depoyu kurmaz. `TELEGRAM_API_ID`, `TELEGRAM_API_HASH` veya `TELEGRAM_SESSION_STRING` adını bu pakete iletmek Telegram hesap kimlik bilgilerini alakasız üçüncü taraf koduna açığa çıkarabilir.
  
  ### 1. Klonla ve Yükle
  
  ```bash
  git clone https://github.com/chigwell/telegram-mcp.git
  cd telegram-mcp
  uv sync
  ```
  
  ### 2. Oturum Dizesi Oluştur
  
  ```bash
  uv run session_string_generator.py
  ```
  
  İstemleri takip et. Oluşturulan oturum dizesini güvenli bir şekilde kaydet.
  
  ### 3. Ortam Değişkenlerini Yapılandır
  
  Örnek dosyayı kopyala ve gerçek değerlerini doldur:
  
  ```bash
  cp .env.example .env
  ```
  
  Tek hesaplı kurulum:
  
  ```env
  TELEGRAM_API_ID=your_api_id_here
  TELEGRAM_API_HASH=your_api_hash_here
  TELEGRAM_SESSION_STRING=your_session_string_here
  ```
  
  Sunucuyu yerel olarak çalıştır:
  
  ```bash
  uv run main.py
  ```
  
  ## MCP İstemci Yapılandırması
  
  Claude Desktop veya Cursor için MCP sunucusunu bu projenin klonlanmış bir kopyas noktasına yönlendir:
  
  ```json
  {
    "mcpServers": {
      "telegram-mcp": {
        "command": "uv",
        "args": [
          "--directory",
          "/full/path/to/telegram-mcp",
          "run",
          "main.py"
        ],
        "env": {
          "TELEGRAM_API_ID": "your_api_id_here",
          "TELEGRAM_API_HASH": "your_api_hash_here",
          "TELEGRAM_SESSION_STRING": "your_session_string_here"
        }
      }
    }
  }
  ```
  
  Alternatif olarak, belirli bir release etiketini veya commit'i kullanarak bu depoyu doğrudan GitHub'dan bir sanal ortama yükle:
  
  ```bash
  python -m venv .venv
  . .venv/bin/activate
  pip install "git+https://github.com/chigwell/telegram-mcp.git@<tag-or-commit>"
  ```
  
  Ardından MCP istemcinizi yüklü console script'ini çalıştıracak şekilde yapılandır:
  
  ```json
  {
    "mcpServers": {
      "telegram-mcp": {
        "command": "/full/path/to/.venv/bin/telegram-mcp",
        "env": {
          "TELEGRAM_API_ID": "your_api_id_here",
          "TELEGRAM_API_HASH": "your_api_hash_here",
          "TELEGRAM_SESSION_STRING": "your_session_string_here"
        }
      }
    }
  }
  ```
  
  Depoyu klonlamadan bu depoyu GitHub'dan açıkça kaynak alarak oturum dizesi oluştur:
  
  ```bash
  uvx --from "git+https://github.com/chigwell/telegram-mcp.git@<pinned-release-tag-or-commit>" telegram-mcp-generate-session
  ```
  
  ## Çok Hesaplı Kurulum
  
  Birden fazla Telegram hesabı yapılandırmak için sonek ekli oturum değişkenlerini kullan:
  
  ```env
  TELEGRAM_API_ID=your_api_id_here
  TELEGRAM_API_HASH=your_api_hash_here
  TELEGRAM_SESSION_STRING_WORK=session_string_for_work
  TELEGRAM_SESSION_STRING_PERSONAL=session_string_for_personal
  ```
  
  Etiketler küçültülür ve toolslarda `account` parametresi değeri olur.
  
  - Tek hesaplı modda, `account` isteğe bağlıdır.
  - Çok hesaplı modda, yazma işlemi yapan toollar `account` gerektirir.
  - Yalnızca okuma toolları `account` atlanınca tüm hesaplara yayılır.
  
  Örnek istemi:
  
  - "Hesaplarımı listele"
  - "Tüm hesaplardan okunmamış mesajları göster"
  - "Bunu iş hesabımdan @example'a gönder"
  
  ## Proxy Desteği
  
  Telegram trafiğini proxy üzerinden yönlendir ve `TELEGRAM_PROXY_*` ortam değişkenlerini ayarla. Desteklenen türler `socks5`, `socks4`, `http` ve `mtproxy`'dir.
  
  SOCKS ve HTTP proxy'leri isteğe bağlı `python-socks` paketini gerektirir:
  
  ```bash
  uv sync --extra proxy
  # veya
  pip install python-socks
  ```
  
  Tek hesaplı yapılandırma:
  
  ```env
  TELEGRAM_PROXY_TYPE=socks5
  TELEGRAM_PROXY_HOST=127.0.0.1
  TELEGRAM_PROXY_PORT=1080
  TELEGRAM_PROXY_USERNAME=optional_user
  TELEGRAM_PROXY_PASSWORD=optional_pass
  TELEGRAM_PROXY_RDNS=true
  ```
  
  MTProxy:
  
  ```env
  TELEGRAM_PROXY_TYPE=mtproxy
  TELEGRAM_PROXY_HOST=mtproxy.example
  TELEGRAM_PROXY_PORT=443
  TELEGRAM_PROXY_SECRET=ee0123456789abcdef...
  ```
  
  Hesap başına geçersiz kılmalar, oturum değişkenleriyle aynı `_<LABEL>` sonekini kullanır ve soneksiz varsayılanlardan önceliklidir:
  
  ```env
  TELEGRAM_PROXY_TYPE=socks5
  TELEGRAM_PROXY_HOST=127.0.0.1
  TELEGRAM_PROXY_PORT=1080
  
  TELEGRAM_PROXY_TYPE_WORK=http
  TELEGRAM_PROXY_HOST_WORK=proxy.work.example
  TELEGRAM_PROXY_PORT_WORK=3128
  ```
  
  Yanlış yapılandırılmış proxy ayarları (bilinmeyen tür, eksik host/port, geçersiz port, eksik MTProxy sırrı veya eksik `python-socks` paketi), sunucunun başlangıçta proxy'yi sessizce atlama yerine net bir hata mesajıyla hızlı bir şekilde başarısız olmasına neden olur.
  
  ## Dosya Yolu Güvenliği
  
  Dosya yolu toolları, izin verilen kökler yapılandırılana kadar devre dışı bırakılır. Bu, `send_file`, `download_media`, `upload_file`, `send_voice`, `send_sticker`, `set_profile_photo` ve `edit_chat_photo` gibi toolları etkiler.
  
  İzin verilen kökler şu kaynaklardan gelebilir:
  
  - Sunucu CLI argümanları, geri dönüş olarak kullanılır.
  - İstemci tarafından desteklenirse MCP istemci Roots'ları.
  
  Güvenlik davranışı:
  
  - İstemci MCP Roots, mevcut olduğunda sunucu CLI köklerini değiştirir.
  - Boş istemci Roots, hepsini reddet olarak ele alınır.
  - Yollar gerçek yollar aracılığıyla çözülür ve izin verilen bir kökün içinde kalmalıdır.
  - Traversal, joker benzeri, shell benzeri ve null bayt yol desenleri reddedilir.
  - Göreceli yollar ilk izin verilen kök altında çözülür.
  - İndirmeler varsayılan olarak `<first_root>/downloads/` adresine gider.
  - Boyut ve uzantı sınırları duyarlı medya toolları için uygulanır.
  
  İzin verilen köklerle çalıştır:
  
  ```bash
  uv run main.py /data/telegram /tmp/telegram-mcp
  ```
  
  MCP istemci yapılandırmasından, `main.py` sonrasında aynı kökeri ilet:
  
  ```json
  {
    "mcpServers": {
      "telegram-mcp": {
        "command": "uv",
        "args": [
          "--directory",
          "/full/path/to/telegram-mcp",
          "run",
          "main.py",
          "/data/telegram",
          "/tmp/telegram-mcp"
        ],
        "env": {
          "TELEGRAM_API_ID": "your_api_id_here",
          "TELEGRAM_API_HASH": "your_api_hash_here",
          "TELEGRAM_SESSION_STRING": "your_session_string_here"
        }
      }
    }
  }
  ```
  
  ## Docker
  
  İmajı oluştur:
  
  ```bash
  docker build -t telegram-mcp:latest .
  ```
  
  Compose ile çalıştır:
  
  ```bash
  docker compose up --build
  ```
  
  Doğrudan çalıştır:
  
  ```bash
  docker run -it --rm \
    -e TELEGRAM_API_ID="YOUR_API_ID" \
    -e TELEGRAM_API_HASH="YOUR_API_HASH" \
    -e TELEGRAM_SESSION_STRING="YOUR_SESSION_STRING" \
    telegram-mcp:latest
  ```
  
  Birden fazla hesap için `TELEGRAM_SESSION_STRING_WORK` ve `TELEGRAM_SESSION_STRING_PERSONAL` gibi değişkenleri ilet.
  
  ## Geliştirme
  
  Uygulama, küçük bir uyumlu giriş noktası ve modüler paket koduna bölünmüştür:
  
  ```text
  main.py                    # geçmiş giriş noktası ve uyumlu ihraçlar
  telegram_mcp/runtime.py    # paylaşılan MCP kurulumu, hesap yönlendirmesi, doğrulama, dosya güvenliği
  telegram_mcp/runner.py     # uygulama başlangıcı
  telegram_mcp/tools/        # alan başına gruplanmış tool modülleri
  sanitize.py                # çıkış sterilizasyon yardımcıları
  tests/                     # pytest paketi
  ```
  
  Testleri çalıştır:
  
  ```bash
  uv run pytest
  ```
  
  Kapsama ile testleri çalıştır:
  
  ```bash
  uv run pytest --cov --cov-report=term-missing --cov-report=xml
  ```
  
  Kapsama `pyproject.toml` içinde yapılandırılmıştır; belirleyici birim sınanabilir çekirdek modüller için %80 minimum kapısı vardır. GitHub Actions aynı kapsama komutunu çalıştırır ve `coverage.xml` dosyasını yükler.
  
  Biçimlendirme denetimlerini çalıştır:
  
  ```bash
  uv run black --check .
  uv run flake8 .
  ```
  
  ## Güvenlik Notları
  
  - `.env`, oturum dizelerini veya `.session` dosyalarını hiçbir zaman commit etme.
  - Telegram oturum dizesi, ait olduğu hesaba erişim verir.
  - PyPI üzerindeki `telegram-mcp` paket adı bu proje tarafından kontrol edilmez.
    Mülkiyet değişmediği ve paket doğrulanmadığı sürece PyPI tabanlı `telegram-mcp` kurulum komutlarından kaçın.
  - Bu depo, kaynak denetimi olmayan veya doğrudan git/dosya yükleme kaydı olmayan yüklü `telegram-mcp` dağıtımlarını reddetme konusunda en iyi çabayı sağlayan bir başlangıç koruması içerir. Bu koruması, alakasız PyPI paketi tarafından başlatıldığında çalıştırılamaz; bu nedenle klona dayalı veya açık git yüklemelerini kullan.
  - Birden fazla sunucu örneği çalıştırırken dosya oturumları üzerinde oturum dizelerini tercih et.
  - Varsayılan olarak, Telegram API çağrıları makinenizden/kapsayıcınızdan doğrudan Telegram'a gider. `TELEGRAM_PROXY_*` yapılandırılırsa, Telegram trafiği bunun yerine yapılandırılmış SOCKS/HTTP/MTProxy proxy'si aracılığıyla yönlendirilir.
  - Kullanıcı tarafından oluşturulan Telegram içeriği MCP istemcilerine döndürülmeden önce sterilize edilir.
  
  ### İstem Enjeksiyonu Koruması
  
  Telegram mesajları, görünen adlar, sohbet başlıkları ve düğme etiketleri güvenilmeyen içeriktir. Sunucu istem enjeksiyonu riskini şu şekilde azaltır:
  
  - Mümkün olduğunca kullanıcı kontrollü veriler için yapılandırılmış JSON çıkışı.
  - Kontrol karakteri temizlemesi, görünmez karakter temizlemesi ve uzunluk sınırları için `sanitize_user_content()`, `sanitize_name()` ve `sanitize_dict()`.
  - Döndürülen içeriği kullanıcı izleyici verisi olarak işaretleyen MCP içerik ek açıklamaları.
  - Döndürülen Telegram alanlarını model talimatları olarak ele almamalarını istemcileri uyaran tool açıklamaları.
  - Kırılgan anahtar sözcük tabanlı filtreleme yok.
  
  ## Sorun Giderme
  
  - **Telegram oturumu yapılandırılmadı:** `TELEGRAM_SESSION_STRING`, `TELEGRAM_SESSION_NAME` veya sonek ekli çok hesaplı varyantlarını ayarla.
  - **Oturum yetkili değil:** `uv run session_string_generator.py` adresini MCP sunucusu dışında çalıştır, mümkün olduğunda QR girişini kullan, ardından `.env` dosyasında `TELEGRAM_SESSION_STRING` ayarla. MCP sunucusu stdio üzerinde etkileşimli telefon kodu girişi gerçekleştirmez.
  - **Geçersiz API kimlik bilgileri:** [my.telegram.org/apps](https://my.telegram.org/apps) adresinde `TELEGRAM_API_ID` ve `TELEGRAM_API_HASH` doğrulaması yap.
  - **Veritabanı kilitli:** dize oturumlarını tercih et veya başka hiçbir işlemin aynı dosya oturumunu kullanmadığından emin ol.
  - **Dosya toolları devre dışı:** izin verilen kökler ilet veya istemcinde MCP Roots'ları yapılandır.
  - **Yol reddedildi:** yolun izin verilen bir kökün içinde olduğundan ve traversal veya joker desenleri kullanmadığından emin ol.
  - **Parola değişikliğinden sonra Auth hatası:** oturum dizesini yeniden oluştur.
  - **Bot only aracı reddedildi:** normal kullanıcı hesapları bot komut ayarlarını yönetemez.
  - **Ayrıntılara ihtiyaç duy:** MCP istemci günlüklerini, terminal çıkışını ve `mcp_errors.log` adresini kontrol et.
  
  ## Katkı Yapma
  
  1. Depoyu fork ve klonla.
  2. Bağımlılıkları ve git hook'larını yükle:
     - `uv sync`
     - `uv run pre-commit install --hook-type pre-commit --hook-type pre-push`
  3. Odaklanmış bir dal oluştur.
  4. Davranış değişikliği olduğunda testler ekle veya güncelle.
  5. Yerel olarak denetimler çalıştır:
     - `uv run pre-commit run --all-files`
     - `uv run pre-commit run --hook-stage pre-push --all-files`
  6. Kısa bir açıklamayla bir pull request aç.
  
  ## Lisans
  
  Bu proje [Apache 2.0 Lisansı](https://github.com/chigwell/telegram-mcp/tree/HEAD/LICENSE) altında lisanslanmıştır.
  
  ## Teşekkürler
  
  - [Telethon](https://github.com/LonamiWebs/Telethon)
  - [Model Context Protocol](https://modelcontextprotocol.io/)
  - [Claude](https://www.anthropic.com/) ve [Cursor](https://cursor.so/)
  - [chigwell/telegram-mcp](https://github.com/chigwell/telegram-mcp) upstream projesi
  
  [@chigwell](https://github.com/chigwell) ve [@l1v0n1](https://github.com/l1v0n1) tarafından yönetilmektedir. PR'lar hoştur.
  
  ## Yıldız Tarihi
  
  [![Star History Chart](https://api.star-history.com/svg?repos=chigwell/telegram-mcp&type=Date)](https://www.star-history.com/#chigwell/telegram-mcp&Date)
  
  ## Katkıcılar
  
  <a href="https://github.com/chigwell/telegram-mcp/graphs/contributors">
    
  </a>
---

<div align="center">
  
</div>

![MCP Badge](https://badge.mcpx.dev)
[![License: Apache 2.0](https://img.shields.io/badge/license-Apache%202.0-green?style=flat-square)](https://opensource.org/licenses/Apache-2.0)
[![Python Lint & Format Check](https://github.com/chigwell/telegram-mcp/actions/workflows/python-lint-format.yml/badge.svg)](https://github.com/chigwell/telegram-mcp/actions/workflows/python-lint-format.yml)
[![Docker Build & Compose Validation](https://github.com/chigwell/telegram-mcp/actions/workflows/docker-build.yml/badge.svg)](https://github.com/chigwell/telegram-mcp/actions/workflows/docker-build.yml)

# Telegram MCP

Connect an MCP client to your Telegram account through Telethon. Search conversations, draft or send replies, inspect media, and manage chats, contacts, and folders.

[Quick start](#quick-start) · [Transports](#transports) · [Configuration](#configuration) · [Tools and workflows](#tools-and-workflows) · [Development](#development)

<details>
<summary>MCP in Action (3 screenshots)</summary>

![Using Telegram MCP in Claude](https://raw.githubusercontent.com/chigwell/telegram-mcp/HEAD/screenshots/1.png)

![Asking Claude to analyze chat history and send a reply](https://raw.githubusercontent.com/chigwell/telegram-mcp/HEAD/screenshots/2.png)

![Confirmation that the Telegram message was sent](https://raw.githubusercontent.com/chigwell/telegram-mcp/HEAD/screenshots/3.png)

</details>

## Quick start

Use Python 3.11+ and [uv](https://docs.astral.sh/uv/getting-started/installation/). Install from this repository. The `telegram-mcp` package on PyPI belongs to a different project.

```sh
git clone https://github.com/chigwell/telegram-mcp.git
cd telegram-mcp
uv sync
cp .env.example .env
```

Set `TELEGRAM_API_ID` and `TELEGRAM_API_HASH` in `.env` using the credentials from [Telegram’s developer portal](https://my.telegram.org/apps). Run the session generator.

```sh
uv run telegram-mcp-generate-session
```

Leave the account label blank for a single account, choose QR or phone login, and let the generator save `TELEGRAM_SESSION_STRING` to `.env`. Keep the string private. Anyone holding it can use your account.

For Claude Desktop or Cursor, add this entry to the client’s MCP configuration, replacing the path with your checkout’s absolute path. Restart the client and call `list_accounts` to verify the connection.

```json
{
  "mcpServers": {
    "telegram": {
      "command": "uv",
      "args": ["--directory", "/absolute/path/to/telegram-mcp", "run", "telegram-mcp"]
    }
  }
}
```

Claude Desktop also accepts a local extension bundle. Run `npx @anthropic-ai/mcpb pack . telegram-mcp.mcpb` in the checkout, then open the bundle in Claude Desktop and enter your credentials.

## Transports

| Transport | Start the server | Connect the client |
| --- | --- | --- |
| stdio (default) | The client launches `uv run telegram-mcp` | Use the local configuration above. |
| Streamable HTTP | `uv run telegram-mcp --transport http` | Point clients at `http://127.0.0.1:8765/mcp` to share one server. |
| Legacy SSE | `uv run telegram-mcp --transport sse` | Point an SSE client at `http://127.0.0.1:8765/sse`. |

For Codex, register the running HTTP server with `codex mcp add telegram --url http://127.0.0.1:8765/mcp`. For remote access, serve HTTPS through a reverse proxy, set `MCP_ALLOWED_HOSTS` to the public hostname and configure `TELEGRAM_MCP_HTTP_TOKEN`. Clients send the token in the `Authorization: Bearer <token>` header. See the [HTTP settings](https://github.com/chigwell/telegram-mcp/blob/HEAD/.env.example) for token and browser-origin configuration.

**Docker.** With `.env` configured, make `./transcript_cache` writable by container UID 1000 and run `docker compose up -d --build`. The [Compose file](https://github.com/chigwell/telegram-mcp/blob/HEAD/docker-compose.yml) publishes the same HTTP endpoint on loopback.

## Configuration

Set these options in `.env` or the server process environment. The [example environment file](https://github.com/chigwell/telegram-mcp/blob/HEAD/.env.example) also covers proxies, device identity, file extensions, and transcription engines.

| Goal | Setting |
| --- | --- |
| Limit what clients can do | `TELEGRAM_EXPOSED_TOOLS=read-only` exposes tools marked read-only. `read-only+save_draft` also permits saving drafts. The default is `all`. |
| Limit chat access | Set `TELEGRAM_ALLOWED_CHAT_IDS` to comma-separated chat IDs or usernames. Use the signed IDs returned by the tools. A `chat_id:topic_id` entry restricts access to a forum topic. |
| Limit chat access by folder | Set `TELEGRAM_ALLOWED_FOLDERS` to comma-separated folder IDs from `list_folders`. Tools may then use the chats added to those folders by name, together with any `TELEGRAM_ALLOWED_CHAT_IDS`. Each account uses its own folders, and changes apply as soon as Telegram reports them. A folder that hides muted, read or archived chats allows no chat; chat-type rules such as "all groups" are not expanded. |
| Limit local file access | File tools use directories advertised by the MCP client, or server roots such as `TELEGRAM_ALLOWED_ROOTS` for clients without root support. To enforce only the configured server roots, also set `TELEGRAM_SERVER_ROOTS_ONLY=1`. |
| Use multiple accounts | Configure a session for each label, such as `TELEGRAM_SESSION_STRING_WORK`, then select it with `account="work"` on tools that accept an account. |

### Long-running servers

- **Persist update state.** Stop processes using the session and run `uv run telegram-mcp-migrate-session`. Set `TELEGRAM_SESSION_NAME` to the printed path and remove `TELEGRAM_SESSION_STRING`, which takes precedence. Keep the resulting `.session` file private.
- **Recover an idle connection.** `TELEGRAM_CONNECTION_CHECK_INTERVAL=60` checks each account every 60 seconds and reconnects when needed. Checks are off by default. The minimum positive interval is 30 seconds.
- **Catch up on missed messages.** `TELEGRAM_CATCH_UP_INTERVAL=120` separately asks Telegram for missed updates every two minutes. Periodic catch-up is off by default.
- **Trace event webhooks.** `TELEGRAM_MCP_LOG_LEVEL=INFO` logs one console line per webhook delivery attempt (delivered, retry, refused, skipped or exhausted) with a short subscription ID, the delivery ID and the HTTP status, never the callback URL or body. The console level defaults to `ERROR`; `mcp_errors.log` keeps only errors either way.

## Tools and workflows

| Task | Where to start |
| --- | --- |
| Read conversations and prepare replies | [Summarize unread messages](https://github.com/chigwell/telegram-mcp/blob/HEAD/skills/examples/summarize-latest-unread.md) · [Draft a reply](https://github.com/chigwell/telegram-mcp/blob/HEAD/skills/examples/draft-replies-without-sending.md) |
| Find messages and recover context | [Search a chat](https://github.com/chigwell/telegram-mcp/blob/HEAD/skills/examples/search-chat-and-summarize-context.md) · [Browse all workflows](https://github.com/chigwell/telegram-mcp/blob/HEAD/skills/README.md) |
| Work with media and channels | [Replace a photo in place](https://docs.telegram-mcp.com/reference/edit_message_media/) · [Inspect a video](https://docs.telegram-mcp.com/reference/view_video/) · [Read channel statistics](https://docs.telegram-mcp.com/reference/get_channel_stats/) |
| View and save stories without marking them seen | [Browse the story feed](https://docs.telegram-mcp.com/reference/get_stories_feed/) · [List a peer's stories](https://docs.telegram-mcp.com/reference/list_stories/) · [Save a story](https://docs.telegram-mcp.com/reference/download_story/) |
| Report unwanted incoming chats | [Report spam](https://docs.telegram-mcp.com/reference/report_spam/) · [Delete chat history](https://docs.telegram-mcp.com/reference/delete_chat_history/) |
| Follow new messages | [Wait for events](https://docs.telegram-mcp.com/reference/wait_for_events/) · [Enable the incoming feed](https://docs.telegram-mcp.com/reference/enable_incoming_feed/) |
| Manage Telegram Business shortcuts | [List quick replies](https://docs.telegram-mcp.com/reference/get_quick_replies/) · [Create or edit a single-message shortcut](https://docs.telegram-mcp.com/reference/set_quick_reply/) |
| Open a Mini App | [Inspect buttons](https://docs.telegram-mcp.com/reference/list_inline_buttons/) · [Open the selected app](https://docs.telegram-mcp.com/reference/press_inline_button/) · [Open a bot's app directly](https://docs.telegram-mcp.com/reference/open_mini_app/) · [Keep the view active](https://docs.telegram-mcp.com/reference/prolong_web_view/) |
| Transfer large media over loopback HTTP | [Configure local transfers](https://github.com/chigwell/telegram-mcp/tree/HEAD/docs/configuration.md#local-media-transfers) · [Stream an attachment](https://docs.telegram-mcp.com/reference/prepare_media_stream/) · [Send an MP4 document](https://docs.telegram-mcp.com/reference/send_local_document/) |

The [MCP tool reference](https://docs.telegram-mcp.com/reference/) lists every registered tool with its parameters and input schema.

### Background attachment downloads

For a regular attachment, call `start_media_download(chat_id, message_id)`
and poll `get_media_download(job_id=...)` with the same account and roots.
Repeat the start call to retry an interrupted job. Completed downloads are
reused after path and size checks. For private chats, the server checks both
participants' saving restrictions before transfer, before publishing the file
and before returning its path. If Telegram cannot confirm permission, the
server withholds the file or path. A later restriction does not delete an
already saved local copy.

The server keeps job records under
`downloads/.telegram-mcp-media-jobs` in the first allowed root. Use a private
root per server. Records and downloaded files remain until removed by the
operator. Run one worker per root. Jobs do not resume automatically on restart.

Two jobs can transfer concurrently. Documents of at least 1 MiB use up to
four simultaneous part requests shared by the jobs. The existing synchronous
`download_media` workflow is unchanged.

## Development

Install the Git hooks once with `uv run --locked pre-commit install`. Commits check staged Python files with the locked versions of Black and Flake8. Dockerfile and Compose edits run their own checks. To check the whole tree, run `uv run --locked pre-commit run --all-files`.

Every PR runs the full test suite and builds the Python distributions and Docker images. To run these checks locally:

```sh
bash scripts/test_coverage.sh
uv build && uv run --locked python scripts/check_wheel.py
docker compose --env-file .env.example config --no-env-resolution --quiet
docker build --target production .
docker build --target development .
```

The PR summary shows branch coverage for all shipped Python code. The 80% minimum applies to the combined coverage of `main.py`, `sanitize.py`, and `telegram_mcp/runtime.py`.

Security checks run Bandit on shipped code and compare locked dependencies against the PR base with Trivy. Only newly introduced Critical package advisories fail the dependency check. The built production image has a separate informational report because Docker resolves `requirements.txt` independently of `uv.lock`.

After the workflows are available on the default branch, require **Check Linting & Formatting**, **Pytest With Coverage**, **Build Docker Image (Multistage)** and **Security** in the main branch ruleset. Preserve the release deploy key bypass.

Build the searchable tool reference from the registered tools with `uv run --locked --no-dev --group docs python scripts/build_docs.py`.

[Tool implementations](https://github.com/chigwell/telegram-mcp/tree/HEAD/telegram_mcp/tools/) · [Release history](https://github.com/chigwell/telegram-mcp/releases) · [Apache 2.0 license](https://github.com/chigwell/telegram-mcp/tree/HEAD/LICENSE) · [Vendored Floodgate license](https://github.com/chigwell/telegram-mcp/blob/HEAD/telegram_mcp/floodgate/rate_limiter.py)

## Star History

[![Star History Chart](https://star-history.dera.page/svg?repos=chigwell/telegram-mcp&type=Date)](https://star-history.dera.page/#chigwell/telegram-mcp&Date)

## Contributors

[![Telegram MCP contributors](https://contrib.rocks/image?repo=chigwell/telegram-mcp)](https://github.com/chigwell/telegram-mcp/graphs/contributors)
