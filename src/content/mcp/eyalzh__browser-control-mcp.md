---
name: "browser-control-mcp"
description: "An MCP server paired with a browser extension that enables LLM clients to control the user's browser (Firefox)."
description_tr: "Firefox tarayıcısını kontrol etmek için LLM istemcilerini güçlendiren bir MCP sunucusu ve tarayıcı uzantısından oluşan araç."
category: "Browser Automation"
repo: "eyalzh/browser-control-mcp"
stars: 370
url: "https://github.com/eyalzh/browser-control-mcp"
body_length: 6907
license: "MIT"
language: "TypeScript"
body_tr: |-
  # Browser Control MCP
  
  [![Firefox Add-on](https://raw.githubusercontent.com/eyalzh/browser-control-mcp/HEAD/.github/addon_badge.svg)](https://addons.mozilla.org/en-US/firefox/addon/browser-control-mcp/)
  
  Firefox tarayıcı uzantısıyla eşleştirilmiş bir MCP sunucusu; AI asistanlarına sekme yönetimi, tarama geçmişi ve web sayfası metin içeriğine erişim sağlar.
  
  ## Özellikler
  
  MCP sunucusu aşağıdaki araçları destekler:
  - Sekmeleri aç veya kapat
  - Açık sekmelerin listesini al
  - Ad ve renk ile sekme grupları oluştur
  - Açık sekmeleri yeniden düzenle
  - Tarayıcının geçmişini oku ve ara
  - Bir web sayfasının metin içeriğini ve bağlantılarını oku (kullanıcı izni gerekir)
  - Bir tarayıcı sekmesinde metni bul ve vurgula (kullanıcı izni gerekir)
  
  ## Örnek kullanım senaryoları:
  
  ### Sekme yönetimi
  - *"Tarayıcımdaki iş ile ilgisiz tüm sekmeleri kapat."*
  - *"Tarayıcımdaki tüm geliştirme ile ilgili sekmeleri 'Development' adında yeni bir gruba ayır."*
  - *"Tarayıcımdaki sekmeleri mantıklı bir sıraya göre düzenle."*
  - *"Tarayıcımdaki son 24 saat içinde erişilmeyen tüm sekmeleri kapat"*
  
  ### Tarama geçmişi arama
  - *"Tarayıcı geçmişimde Yeni Zelanda'daki Milford track hakkında bir makale bulmama yardım et."*
  - *"Geçen hafta ziyaret ettiğim, en fazla 10 makale olmak üzere, çoğaltmalardan kaçınarak AI hakkındaki tüm makaleleri aç."*
  
  ### Tarama ve araştırma 
  - *"Tarayıcımda hackernews'i aç, ardından en önemli hikayeyi aç, oku, yorumları da oku. Yorumlar hikayeyle aynı fikirde mi?"*
  - *"Tarayıcımda Google Scholar'ı kullanarak son 3 yıldaki L-theanine hakkındaki makaleler ara. En çok alıntılanan 3 makaleyi aç. Bunları oku ve bana özetle."*
  - *"Tarayıcımda Google aramayı kullanarak çiçek dükkanları ara. En uygun 10 sonucu aç. Bana her çiçek dükkanının konumu ve çalışma saatleriyle bir tablo göster."*
  
  ## Web otomasyonu MCP sunucularıyla karşılaştırma
  
  MCP sunucusu ve Firefox uzantısı kombinasyonu, web otomasyonu MCP sunucularından daha güvenli olacak şekilde tasarlanmıştır; kullanıcının kişisel tarayıcısıyla daha güvenli kullanım sağlar.
  
  * Web sayfası değişikliği, sayfa etkileşimleri veya keyfi komut dosyası oluşturmayı desteklemez.
  * Web sayfası içeriğini okumak, her etki alanı için tarayıcıda kullanıcının açık rızasını gerektirir. Bu, uzantının manifest düzeyinde uygulanır.
  * MCP sunucusu ve uzantı arasında paylaşılan bir sırrla yerel bağlantı kullanır.
  * Uzak veri toplama veya takip yoktur.
  * Araç çağrıları için uzantı tarafındaki denetim günlüğü ve araç etkinleştirme/devre dışı bırakma yapılandırması sağlar.
  * Uzantı çalışma zamanı üçüncü taraf bağımlılıkları içermez.
  
  **Önemli not**: Browser Control MCP hala deneyseldir. Kendi sorumluluğunuzda kullanın. Diğer herhangi bir MCP sunucusu gibi dikkatli davranmalı ve araç çağrılarını dikkatle yetkilendirip izlemelisiniz.
  
  ## Kurulum
  
  ### Seçenek 1: Firefox ve Claude Desktop uzantılarını kurun
  
  Firefox uzantısı / add-on [addons.mozilla.org adresinde mevcuttur](https://addons.mozilla.org/en-US/firefox/addon/browser-control-mcp/). Ayrıca bu GitHub deposundan en son önceden oluşturulmuş sürümü indirebilir ve açabilirsiniz: [browser-control-mcp-1.5.0.xpi](https://github.com/eyalzh/browser-control-mcp/releases/download/v1.5.0/browser-control-1.5.0.xpi). Kurulumdan sonra otomatik olarak açılacak olan "Uzantıyı Yönet" sayfasındaki talimatları izleyerek kurulumu tamamlayın.
  
  Add-on'un "Uzantıyı Yönet" sayfası Claude Desktop DXT dosyasına bir bağlantı içerecektir. Ayrıca buradan indirebilirsiniz: [mcp-server-v1.5.1.dxt](
  https://github.com/eyalzh/browser-control-mcp/releases/download/v1.5.1/mcp-server-v1.5.1.dxt). Dosyayı indirdikten sonra, Claude Desktop'ın ayarlar penceresinde açın veya sürükleyip bırakın. Kurulduktan sonra DXT uzantısını etkinleştirmeyi unutmayın. Bu, yalnızca Claude Desktop'ın en son sürümleriyle çalışacaktır. MCP sunucusunu yerel olarak kurmak istiyorsanız, aşağıdaki MCP yapılandırması bölümüne bakın.
  
  ### Seçenek 2: Koddan derleyin
  
  Koddan derlemek için, bu depoyu klonlayın, ardından ana depo dizininde hem MCP sunucusunu hem de tarayıcı uzantısını derlemek için aşağıdaki komutları çalıştırın.
  ```
  npm install
  npm run build
  ```
  
  #### Firefox Geçici Add-on Kurulumu 
  
  Uzantıyı Firefox'a Geçici Add-on olarak kurmak için:
  
  1. Firefox adres çubuğuna `about:debugging` yazın
  2. "Bu Firefox"e tıklayın
  3. "Geçici Add-on Yükle..."ye tıklayın
  4. Bu projede `firefox-extension` klasörü altındaki `manifest.json` dosyasını seçin
  5. Uzantının tercihler sayfası açılacaktır. Gizli anahtarı panonuza kopyalayın. MCP sunucusunu yapılandırmak için kullanılacaktır.
  
  Alternatif olarak, kalıcı bir add-on kurmak için [addons.mozilla.org adresinde Browser Control MCP'yi kurup](https://addons.mozilla.org/en-US/firefox/addon/browser-control-mcp/), aşağıda ayrıntılandırıldığı gibi MCP Sunucusunu yapılandırabilirsiniz.
  
  Uzantıyı kişisel Firefox tarayıcınızda çalıştırmamayı tercih ederseniz, başka bir seçenek de ayrı bir Firefox örneğini indirmektir (örneğin https://www.mozilla.org/en-US/firefox/developer/ adresinden kullanılabilen Firefox Developer Edition).
  
  
  #### MCP Sunucusu yapılandırması
  
  Tarayıcı uzantısını kurulduktan sonra, mcpServers yapılandırmanıza (örneğin Claude Desktop için `claude_desktop_config.json`) aşağıdaki yapılandırmayı ekleyin:
  ```json
  {
      "mcpServers": {
          "browser-control": {
              "command": "node",
              "args": [
                  "/path/to/repo/mcp-server/dist/server.js"
              ],
              "env": {
                  "EXTENSION_SECRET": "<secret_on_firefox_extension_options_page>",
                  "EXTENSION_PORT": "8089" 
              }
          }
      }
  }
  ```
  `/path/to/repo` yerine doğru yolu yazın.
  
  EXTENSION_SECRET değerini Firefox'taki uzantının tercihler sayfasında gösterilen değere ayarlayın (`about:addons` adresinden erişebilirsiniz). MCP sunucusunun uzantı ile iletişim kurmak için kullanacağı portu belirtmek üzere EXTENSION_PORT ortam değişkenini de ayarlayabilirsiniz (varsayılan 8089'dur).
  
  MCP sunucusunun uzantıya bağlanması birkaç saniye sürebilir.
  
  ##### MCP sunucusunu Docker ile yapılandırın
  
  Alternatif olarak, Docker tabanlı bir yapılandırma kullanabilirsiniz. Bunu yapmak için, mcp-server Docker görüntüsünü derleyin:
  ```
  docker build -t browser-control-mcp .
  ```
  
  ve aşağıdaki mcpServers yapılandırmasını kullanın:
  
  ```json
  {
      "mcpServers": {
          "browser-control": {
              "command": "docker",
              "args": [
                  "run",
                  "--rm",
                  "-i",
                  "-p", "127.0.0.1:8089:8089",
                  "-e", "EXTENSION_SECRET=<secret_from_extension>",
                  "-e", "CONTAINERIZED=true",
                  "browser-control-mcp"
              ]
          }
      }
  }
  ```
---

# Browser Control MCP

[![Firefox Add-on](https://raw.githubusercontent.com/eyalzh/browser-control-mcp/HEAD/.github/addon_badge.svg)](https://addons.mozilla.org/en-US/firefox/addon/browser-control-mcp/)

An MCP server paired with a Firefox browser extension that provides AI assistants with access to tab management, browsing history, and webpage text content.

## Features

The MCP server supports the following tools:
- Open or close tabs
- Get the list of opened tabs
- Create tab groups with name and color
- Reorder opened tabs
- Read and search the browser's history
- Read a webpage's text content and links (requires user consent)
- Find and highlight text in a browser tab (requires user consent)
- Capture a screenshot of a tab's visible area (requires user consent per tab)

## Example use-cases:

### Tab management
- *"Close all non-work-related tabs in my browser."*
- *"Group all development related tabs in my browser into a new group called 'Development'."*
- *"Rearrange tabs in my browser in an order that makes sense."*
- *"Close all tabs in my browser that haven't been accessed within the past 24 hours"*

### Browser history search
- *"Help me find an article in my browser history about the Milford track in NZ."*
- *"Open all the articles about AI that I visited during the last week, up to 10 articles, avoid duplications."*

### Browsing and research 
- *"Open hackernews in my browser, then open the top story, read it, also read the comments. Do the comments agree with the story?"*
- *"In my browser, use Google Scholar to search for papers about L-theanine in the last 3 years. Open the 3 most cited papers. Read them and summarize them for me."*
- *"Use Google search in my browser to look for flower shops. Open the 10 most relevant results. Show me a table of each flower shop with location and opening hours."*

## Comparison to web automation MCP servers

The MCP server and Firefox extension combo is designed to be more secure than web automation MCP servers, enabling safer use with the user's personal browser.

* It does not support web page modification, page interactions, or arbitrary scripting.
* Reading webpage content requires the user's explicit consent in the browser for each domain. This is enforced at the extension's manifest level.
* Screenshots require the user to authorize each individual tab by clicking the extension's toolbar button. The extension relies on the `activeTab` permission for this, so the authorization is enforced by Firefox itself and expires when the tab navigates or closes. The extension never requests broad host permissions for screenshots.
* It uses a local-only connection with a shared secret between the MCP server and extension.
* No remote data collection or tracking.
* It provides an extension-side audit log for tool calls and tool enable/disable configuration.
* The extension includes no runtime third-party dependencies.

**Important note**: Browser Control MCP is still experimental. Use at your own risk. You should practice caution as with any other MCP server and authorize/monitor tool calls carefully.

## Installation

### Option 1: Install the Firefox and Claude Desktop extensions

The Firefox extension / add-on is [available on addons.mozilla.org](https://addons.mozilla.org/en-US/firefox/addon/browser-control-mcp/). You can also download and open the latest pre-built version from this GitHub repository: [browser-control-mcp-1.5.0.xpi](https://github.com/eyalzh/browser-control-mcp/releases/download/v1.5.0/browser-control-1.5.0.xpi). Complete the installation based on the instructions in the "Manage extension" page, which will open automatically after installation.

The add-on's "Manage extension" page will include a link to the Claude Desktop DXT file. You can also download it here: [mcp-server-v1.5.2.dxt](
https://github.com/eyalzh/browser-control-mcp/releases/download/v1.5.2/mcp-server-v1.5.2.dxt). After downloading the file, open it or drag it into Claude Desktop's settings window. Make sure to enable the DXT extension after installing it. This will only work with the latest versions of Claude Desktop. If you wish to install the MCP server locally, see the MCP configuration below.

### Option 2: Build from code

To build from code, clone this repository, then run the following commands in the main repository directory to build both the MCP server and the browser extension.
```
npm install
npm run build
```

#### Installing a Firefox Temporary Add-on 

To install the extension on Firefox as a Temporary Add-on:

1. Type `about:debugging` in the Firefox URL bar
2. Click on "This Firefox"
3. click on "Load Temporary Add-on..."
4. Select the `manifest.json` file under the `firefox-extension` folder in this project
5. The extension's preferences page will open. Copy the secret key to your clipboard. It will be used to configure the MCP server.

Alternatively, to install a permanent add-on, you can install the [Browser Control MCP on addons.mozilla.org](https://addons.mozilla.org/en-US/firefox/addon/browser-control-mcp/) and then configure the MCP Server as detailed below.

If you prefer not to run the extension on your personal Firefox browser, an alternative is to download a separate Firefox instance (such as Firefox Developer Edition, available at https://www.mozilla.org/en-US/firefox/developer/).


#### MCP Server configuration

After installing the browser extension, add the following configuration to your mcpServers configuration (e.g. `claude_desktop_config.json` for Claude Desktop):
```json
{
    "mcpServers": {
        "browser-control": {
            "command": "node",
            "args": [
                "/path/to/repo/mcp-server/dist/server.js"
            ],
            "env": {
                "EXTENSION_SECRET": "<secret_on_firefox_extension_options_page>",
                "EXTENSION_PORT": "8089" 
            }
        }
    }
}
```
Replace `/path/to/repo` with the correct path.

Set the EXTENSION_SECRET to the value shown on the extension's preferences page in Firefox (you can access it at `about:addons`). You can also set the EXTENSION_PORT environment variable to specify the port that the MCP server will use to communicate with the extension (default is 8089).

It might take a few seconds for the MCP server to connect to the extension.

##### Configure the MCP server with Docker

Alternatively, you can use a Docker-based configuration. To do so, build the mcp-server Docker image:
```
docker build -t browser-control-mcp .
```

and use the following mcpServers configuration:

```json
{
    "mcpServers": {
        "browser-control": {
            "command": "docker",
            "args": [
                "run",
                "--rm",
                "-i",
                "-p", "127.0.0.1:8089:8089",
                "-e", "EXTENSION_SECRET=<secret_from_extension>",
                "-e", "CONTAINERIZED=true",
                "browser-control-mcp"
            ]
        }
    }
}
```
