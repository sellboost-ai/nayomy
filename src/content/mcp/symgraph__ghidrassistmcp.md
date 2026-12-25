---
name: "GhidrAssistMCP"
description: "A native Model Context Protocol server for Ghidra. Includes GUI configuration and logging, 31 powerful tools and no external dependencies."
description_tr: "Ghidra için native Model Context Protocol sunucusu. GUI konfigürasyon ve logging içerir, 31 güçlü tool ve harici bağımlılık yok."
category: "Security"
repo: "symgraph/GhidrAssistMCP"
stars: 831
url: "https://github.com/symgraph/GhidrAssistMCP"
body_length: 27215
license: "MIT"
language: "Java"
body_tr: |-
  # GhidrAssistMCP
  
  Ghidra'nın ters mühendislik yeteneklerini standardlaştırılmış bir API aracılığıyla yapay zeka asistanları ve diğer araçlarla etkileşime izin veren, MCP (Model Context Protocol) sunucusu sağlayan güçlü bir Ghidra uzantısı.
  
  ## Genel Bakış
  
  GhidrAssistMCP, yapay zeka tarafından desteklenen analiz araçları ile Ghidra'nın kapsamlı ters mühendislik platformu arasındaki boşluğu kapatır. Model Context Protocol'u uygulayarak, bu uzantı harici yapay zeka asistanlarının, otomatik analiz araçlarının ve özel komut dosyalarının Ghidra'nın analiz yetenekleriyle sorunsuz bir şekilde etkileşim kurmasını sağlar.
  
  ### Temel Özellikler
  
  - **MCP Sunucu Entegrasyonu**: Resmi SDK kullanan tam Model Context Protocol sunucu uygulaması
  - **Çift HTTP Taşıma**: Maksimum istemci uyumluluğu için SSE ve Streamable HTTP taşımalarını destekler
  - **38 Yerleşik Araç**: Daha temiz API'ler için eylem tabanlı konsolidasyonlu kapsamlı analiz araç seti
  - **6 MCP Kaynağı**: Program bilgisi, işlevler, dizeler, ithalatlar, ihraçlar ve segmentler için statik veri kaynakları
  - **7 MCP İstemi**: Yaygın ters mühendislik görevleri için önceden oluşturulmuş analiz istekleri
  - **Sonuç Önbelleği**: Tekrarlanan sorgular için performansı iyileştiren akıllı önbelleğe alma sistemi
  - **Async Görev Desteği**: Uzun süren işlemler görev yönetimiyle asenkron olarak yürütülür
  - **Multi-Program Desteği**: `program_name` parametresi kullanarak birden fazla açık program ile aynı anda çalışın
  - **Multi-Window Desteği**: Akıllı odak takibi ile tüm CodeBrowser pencereleri arasında paylaşılan tek MCP sunucusu
  - **Aktif Bağlam Farkındalığı**: Hangi ikili pencerenin odakta olduğunun otomatik algılanması, tüm araç yanıtlarında bağlam ipuçları
  - **Yapılandırılabilir Kullanıcı Arayüzü**: Araçları yönetmek ve aktiviteyi izlemek için kullanımı kolay arayüz
  - **Gerçek Zamanlı Günlükleme**: Tüm MCP isteklerini ve yanıtlarını detaylı günlükleme ile izleyin
  - **Dinamik Araç Yönetimi**: Araçları kalıcı ayarlarla bireysel olarak etkinleştirin/devre dışı bırakın
  
  ## İstemciler
  
  Utanmaz öz-tanıtım: [GhidrAssist](https://github.com/jtang613/GhidrAssist) GhidrAssistMCP'yi kutusundan çıkar çıkmaz destekler.
  
  ## Ekran Görüntüleri
  
  ![Screenshot](https://github.com/jtang613/GhidrAssistMCP/blob/master/res/Screenshot1.png)
  ![Screenshot](https://github.com/jtang613/GhidrAssistMCP/blob/master/res/Screenshot2.png)
  
  ## Kurulum
  
  ### Ön Koşullar
  
  - **Ghidra 11.4+** (Ghidra 12.0 Public ile test edilmiştir)
  - **Bir MCP İstemcisi (GhidrAssist gibi)**
  
  ### İkili Sürüm (Önerilir)
  
  1. **En son sürümü indirin**:
     - [Sürümler sayfasına](https://github.com/jtang613/GhidrAssistMCP/releases) gidin
     - En son `.zip` dosyasını indirin (örneğin, `GhidrAssistMCP-v1.0.0.zip`)
  
  2. **Uzantıyı kurun**:
     - Ghidra'da: **File → Install Extensions → Add Extension**
     - İndirilen ZIP dosyasını seçin
     - İstendiğinde Ghidra'yı yeniden başlatın
  
  3. **Plugin'i etkinleştirin**:
     - **File → Configure → Configure Plugins**
     - "GhidrAssistMCP" için arama yapın
     - Plugin'i etkinleştirmek için kutuyu işaretleyin
  
  ### Kaynaktan Derleme
  
  1. **Depoyu klonlayın**:
  
     ```bash
     git clone <repository-url>
     cd GhidrAssistMCP
     ```
  
  2. **Gradle'ı Ghidra kurulumunuza işaret edin**:
     - `GHIDRA_INSTALL_DIR`'i ayarlayın (ortam değişkeni) veya Gradle'ı çalıştırırken `-PGHIDRA_INSTALL_DIR=<path>` geçin.
  
  3. **Derleme + kurulum**:
  
     Ghidra'nın çalışmadığından emin olun ve şunu çalıştırın:
  
     ```bash
     gradle installExtension
     ```
  
     Bu, derlenmiş ZIP'i Ghidra kurulumunuza (`[GHIDRA_INSTALL_DIR]/Extensions/Ghidra`) kopyalar ve Ghidra **kullanıcı** Extensions klasörüne çıkarır (mevcut çıkarılmış kopyayı değiştirir).
  
     Bu konumu geçersiz kılmanız gerekirse, `-PGHIDRA_USER_EXTENSIONS_DIR=<path>` geçin.
  
  4. **Yeniden başlat / doğrula**:
     - Ghidra'yı yeniden başlatın.
     - Plugin görünmezse, **File → Configure → Configure Plugins** aracılığıyla etkinleştirin ("GhidrAssistMCP" araması yapın).
  
  ## Yapılandırma
  
  ### İlk Kurulum
  
  1. **Kontrol Panelini açın**:
     - Window → GhidrAssistMCP (veya araç çubuğu simgesini kullanın)
  
  2. **Sunucu Ayarlarını yapılandırın**:
     - **Host**: Varsayılan `localhost`
     - **Port**: Varsayılan `8080`
     - **Enable/Disable**: MCP sunucusunu aç/kapat
  
  ### Araç Yönetimi
  
  Yapılandırma sekmesi şunları yapmanızı sağlar:
  
  - **Mevcut tüm araçları görüntüleyin** (toplam 38)
  - **Checkboxları kullanarak bireysel araçları etkinleştirin/devre dışı bırakın**
  - **Yapılandırmayı kaydedin** oturumlar arasında kalıcı hale getirmek için
  - **Araç durumunu izleyin** gerçek zamanlı olarak
  
  ## Headless Modu Hızlı Başlangıç
  
  GhidrAssistMCP, Ghidra'nın `analyzeHeadless` başlatıcısından da başlatılabilir. Bu, CodeBrowser UI'sini açmadan headless Ghidra'da yüklü bir programa MCP erişimi istediğinizde kullanışlıdır.
  
  Önce, Ghidra'nın derlenmiş sınıfları ve paketlenmiş bağımlılıkları yükleyebilmesi için uzantıyı derleyin ve kurun:
  
  ```bash
  cd /path/to/GhidrAssistMCP
  
  export GHIDRA_INSTALL_DIR=/path/to/ghidra_12.0_PUBLIC
  gradle installExtension
  ```
  
  Ghidra kurulumunuz ve çıkarılan kullanıcı uzantısı için yolları ayarlayın. Linux'ta, Ghidra kullanıcı uzantıları genellikle `~/.config/ghidra/<ghidra_profile>/Extensions` altında bulunur:
  
  ```bash
  export GHIDRA_INSTALL_DIR=/path/to/ghidra_12.0_PUBLIC
  export GHIDRA_USER_EXTENSIONS_DIR="$HOME/.config/ghidra/ghidra_12.0_PUBLIC/Extensions"
  export GHIDRASSISTMCP_EXT="$GHIDRA_USER_EXTENSIONS_DIR/GhidrAssistMCP"
  ```
  
  Bir ikiliyi import edin ve MCP sunucusunu headless ön-script olarak başlatın:
  
  ```bash
  "$GHIDRA_INSTALL_DIR/support/analyzeHeadless" /tmp/ghidra-projects McpHeadless \
    -import /path/to/binary \
    -scriptPath "$GHIDRASSISTMCP_EXT/ghidra_scripts" \
    -preScript GAMCPStartServerScript.java "host=127.0.0.1" "port=8080"
  ```
  
  Projeye zaten import edilmiş bir ikili için `-process` yerine kullanın:
  
  ```bash
  "$GHIDRA_INSTALL_DIR/support/analyzeHeadless" /tmp/ghidra-projects McpHeadless \
    -process binary_name \
    -scriptPath "$GHIDRASSISTMCP_EXT/ghidra_scripts" \
    -preScript GAMCPStartServerScript.java "host=127.0.0.1" "port=8080"
  ```
  
  MCP istemcileri şuraya bağlanabilir:
  
  ```text
  SSE:             http://127.0.0.1:8080/sse
  SSE messages:    http://127.0.0.1:8080/message
  Streamable HTTP: http://127.0.0.1:8080/mcp
  ```
  
  Headless MCP sunucusu `analyzeHeadless` JVM'si içinde çalışır ve yüklenen `currentProgram`'ı kullanır. İstemciler bağlandığı sürece bu işlemi canlı tutun; `analyzeHeadless` çıktığında MCP sunucusu da onunla çıkar.
  
  ## Mevcut Araçlar
  
  GhidrAssistMCP, kategorilere ayrılan 38 araç sağlar. Birkaç araç, tek bir aracın ilgili birden fazla işlem sağladığı eylem tabanlı API deseni kullanır.
  
  ### İkili ve Program Yönetimi
  
  | Araç | Açıklama |
  | ---- | ----------- |
  | `get_binary_info` | Temel program bilgisini alın (ad, mimari, derleyici, vb.) |
  | `list_binaries` | Tüm CodeBrowser pencereleri arasında açık tüm programları listeleyin |
  | `assemble_code` | Bir adresteki yönerge metnini derleyin ve isteğe bağlı olarak program belleğine yamalayın |
  | `patch_bytes` | Verilen bir adresteki program belleğine ham baytlar yamalayın |
  | `export_program` | Mevcut programı diske dışa aktarın (`binary` veya `original_file`) *(varsayılan olarak devre dışı)* |
  
  > **Güvenliğe duyarlı araçlar:** `import_file` ve `export_program` ana bilgisayar dosya sistemiolarak etkileşim kurduğundan varsayılan olarak devre dışıdır. Gerektiğinde bunları plugin yapılandırması UI'sinde açıkça etkinleştirin.
  
  ### İşlev Bulma ve Analizi
  
  | Araç | Açıklama |
  | ---- | ----------- |
  | `get_functions` | İşlevleri isteğe bağlı desen filtreleme ve pagination ile listeleyin |
  | `search_functions_by_name` | İşlevleri ad desenine göre bulun |
  | `get_function_statistics` | Tüm işlevler için kapsamlı istatistikler |
  | `analyze_function` | Ayrıntılı işlev bilgisini alın (imza, değişkenler, vb.) |
  | `get_current_function` | Mevcut imleç konumundaki işlevi alın |
  | `get_function_stack_layout` | Değişken ofsetleri ile stack frame düzenini alın |
  | `get_basic_blocks` | Bir işlev için temel blok bilgisini alın |
  
  ### İkili Bilgisi
  
  | Araç | Açıklama |
  | ---- | ----------- |
  | `get_imports` | İçe aktarılan işlevleri/sembolleri listeleyin |
  | `get_exports` | Dışa aktarılan işlevleri/sembolleri listeleyin |
  | `get_strings` | Dize başvurularını isteğe bağlı filtreleme ile listeleyin |
  | `search_strings` | Dizeleri desene göre arayın |
  | `get_segments` | Bellek segmentlerini listeleyin |
  | `get_namespaces` | Programdaki ad alanlarını listeleyin |
  | `get_relocations` | Yeniden konum girdilerini listeleyin |
  | `get_entry_points` | Tüm ikili giriş noktalarını listeleyin |
  
  ### Veri Analizi
  
  | Araç | Açıklama |
  | ---- | ----------- |
  | `get_data_vars` | Programdaki veri tanımlarını listeleyin |
  | `get_data_at` | Belirli bir adresteki hexdump/veriyi alın |
  | `create_data_var` | Adreslerde veri değişkenleri tanımlayın |
  | `get_current_address` | Mevcut imleç adresini alın |
  
  ### Konsolide Araçlar
  
  Bu araçlar, ilgili işlemleri bir ayrıştırıcı parametrenin arkasında birleştirir (örneğin, `action`, `target`, `target_type` veya `format`).
  
  #### `get_code` - Kod Alma Aracı
  
  | Parametre | Değerler | Açıklama |
  | --------- | ------ | ----------- |
  | `format` | `decompiler`, `disassembly`, `pcode` | Çıktı formatı |
  | `raw` | boolean | Yalnızca `format: "pcode"`'u etkiler (ham pcode işlemleri vs temel bloklar tarafından gruplandırılmış) |
  
  #### `classes` - Sınıf İşlemleri Aracı
  
  | İşlem | Açıklama |
  | ------ | ----------- |
  | `list` | Sınıfları isteğe bağlı desen filtreleme ve pagination ile listeleyin |
  | `get_info` | Ayrıntılı sınıf bilgisini alın (yöntemler, alanlar, vtablolar, sanal işlevler) |
  
  #### `xrefs` - Çapraz Başvuru Aracı
  
  | Parametre | Açıklama |
  | --------- | ----------- |
  | `address` | Belirli bir adrese/adresinden tüm başvuruları bulun |
  | `function` | Bir işlev için tüm çapraz başvuruları bulun |
  | `include_calls` | Çağıranları/çağrılanları dahil edin (ayrı çağrı grafiği aracını değiştirir) |
  
  #### `struct` - Yapı İşlemleri Aracı
  
  | İşlem | Açıklama |
  | ------ | ----------- |
  | `create` | C tanımından veya boştan yeni bir yapı oluşturun |
  | `modify` | Varolan bir yapıyı yeni C tanımı ile değiştirin |
  | `merge` | C tanımından alanları varolan bir yapının üzerine birleştirin (overlay) - mevcut alanları silmezsin |
  | `set_field` | Tam bir C yapısına ihtiyaç duymadan belirli bir ofset adresinde tek bir alan ayarlayın/ekleyin |
  | `name_gap` | Bir ofset/uzunluk adresindeki tanımlanmamış baytları adlandırılmış `byte[]` benzeri bir alana dönüştürün ("boşlukları adlandırma" için yararlı) |
  | `auto_create` | Değişken kullanım desenleri aracılığıyla yapıyı otomatik olarak oluşturun |
  | `rename_field` | Bir yapı içindeki bir alanı yeniden adlandırın |
  | `field_xrefs` | Belirli bir yapı alanına çapraz başvuruları bulun |
  
  #### `rename_symbol` - Sembol Yeniden Adlandırma Aracı
  
  | Parametre | Değerler | Açıklama |
  | --------- | ------ | ----------- |
  | `target_type` | `function`, `data`, `variable` | Ne tür sembolün yeniden adlandırılacağı |
  
  #### `batch_rename` - Toplu Sembol Yeniden Adlandırma Aracı
  
  Birden fazla sembolü tek işlemde yeniden adlandırın.
  
  #### `comments` - Yorum Yönetimi Aracı
  
  | İşlem | Açıklama |
  | ------ | ----------- |
  | `get` | Bir adreste yorumu alın |
  | `set` | Bir adrese veya işleve yorum ayarlayın |
  | `list` | Tüm yorumları listeleyin |
  | `remove` | Yorumu kaldırın |
  
  #### `variables` - Değişken Yönetimi Aracı
  
  | İşlem | Açıklama |
  | ------ | ----------- |
  | `list` | Bir işlev için yerel değişkenleri listeleyin |
  | `rename` | Yerel bir değişkeni veya `scope` kullanarak genel/veri sembolünü yeniden adlandırın |
  | `set_type` | Yerel bir değişken için veri türü ayarlayın |
  | `set_prototype` | İşlev imzası/prototipi ayarlayın |
  
  #### `types` - Tür Yönetimi Aracı
  
  | İşlem | Açıklama |
  | ------ | ----------- |
  | `list` | Tüm mevcut veri türlerini listeleyin |
  | `get_info` | Ayrıntılı veri türü bilgisini ve yapı tanımlarını alın |
  | `set` | Belirli bir adres adresinde veri türü ayarlayın |
  | `delete` | Veri türünü ada göre silin (isteğe bağlı olarak `category` tarafından kapsamlandırılmış) |
  
  #### `bookmarks` - Yer İşareti Yönetimi Aracı
  
  | İşlem | Açıklama |
  | ------ | ----------- |
  | `list` | Tüm yer işaretlerini listeleyin |
  | `set` | Yeni bir yer işareti ayarlayın |
  | `remove` | Yer işaretini kaldırın |
  
  ### Arama Araçları
  
  | Araç | Açıklama |
  | ----- | ----------- |
  | `search_bytes` | Bellekte bayt desenleri arayın |
  
  ### Async Görev Yönetimi
  
  Uzun süren işlemler (decompilation, yapı analizi, alan xrefs) asenkron olarak yürütülür:
  
  | Araç | Açıklama |
  | ---- | ----------- |
  | `get_task_status` | Async görevlerin durumunu kontrol edin ve sonuçları alın |
  | `cancel_task` | Çalışan bir async görevi iptal edin |
  | `list_tasks` | Tüm beklemede/çalışan/tamamlanmış görevleri listeleyin |
  
  ## MCP Kaynakları
  
  GhidrAssistMCP, MCP istemcileri tarafından okunabilen 6 statik kaynak ortaya koyar:
  
  | Kaynak URI | Açıklama |
  | ------------ | ----------- |
  | `ghidra://program/{name}/info` | Temel program bilgisi |
  | `ghidra://program/{name}/functions` | Tüm işlevlerin listesi |
  | `ghidra://program/{name}/strings` | Dize başvuruları |
  | `ghidra://program/{name}/imports` | İçe aktarılan semboller |
  | `ghidra://program/{name}/exports` | Dışa aktarılan semboller |
  | `ghidra://program/{name}/segments` | Bellek segmentleri |
  
  ## MCP İstekleri
  
  Yaygın analiz görevleri için önceden oluşturulmuş istekler:
  
  | İstem | Açıklama |
  | ------ | ----------- |
  | `analyze_function` | Kapsamlı işlev analizi istemi |
  | `identify_vulnerability` | Güvenlik açığı tanımlaması |
  | `document_function` | İşlev belgelendirmesi oluşturun |
  | `trace_data_flow` | Veri akışı analizi istemi |
  | `trace_network_data` | Protokol analizi ve ağ açığı tanımlaması için ağ gönder/alındı çağrı stack'lerini izleyin |
  | `compare_functions` | Benzerlik analizi için iki işlevi diff edin |
  | `reverse_engineer_struct` | Kullanım desenleri aracılığıyla yapı tanımlarını kurtarın |
  
  ## Kullanım Örnekleri
  
  ### Temel Program Bilgisi
  
  ```json
  {
    "method": "tools/call",
    "params": {
      "name": "get_binary_info"
    }
  }
  ```
  
  ### Desen Filtrelemesi ile İşlevleri Listeleyin
  
  ```json
  {
    "method": "tools/call",
    "params": {
      "name": "get_functions",
      "arguments": {
        "pattern": "init",
        "case_sensitive": false,
        "limit": 50
      }
    }
  }
  ```
  
  ### İşlevi Decompile Edin (`get_code`)
  
  ```json
  {
    "method": "tools/call",
    "params": {
      "name": "get_code",
      "arguments": {
        "function": "main",
        "format": "decompiler"
      }
    }
  }
  ```
  
  ### Sınıf Bilgisini Alın (Eylem Tabanlı)
  
  ```json
  {
    "method": "tools/call",
    "params": {
      "name": "classes",
      "arguments": {
        "action": "get_info",
        "class_name": "MyClass"
      }
    }
  }
  ```
  
  ### Sınıfları Arayın (Eylem Tabanlı)
  
  ```json
  {
    "method": "tools/call",
    "params": {
      "name": "classes",
      "arguments": {
        "action": "list",
        "pattern": "Socket",
        "case_sensitive": false
      }
    }
  }
  ```
  
  ### Yapıyı Otomatik Oluşturun (Eylem Tabanlı)
  
  ```json
  {
    "method": "tools/call",
    "params": {
      "name": "struct",
      "arguments": {
        "action": "auto_create",
        "function_identifier": "0x00401000",
        "variable_name": "ctx"
      }
    }
  }
  ```
  
  ### Yapı Alanı Çapraz Başvurularını Bulun (Eylem Tabanlı)
  
  ```json
  {
    "method": "tools/call",
    "params": {
      "name": "struct",
      "arguments": {
        "action": "field_xrefs",
        "structure_name": "Host",
        "field_name": "port"
      }
    }
  }
  ```
  
  ### Veri Türünü Silin
  
  Birden fazla tür kategoriler arasında aynı ada sahipse, `category`'yi geçin (veya `/` ile başlayan `name` içinde tam bir yol geçin).
  
  ```json
  {
    "method": "tools/call",
    "params": {
      "name": "types",
      "arguments": {
        "action": "delete",
        "name": "MyStruct",
        "category": "/mytypes"
      }
    }
  }
  ```
  
  ### İşlevi Yeniden Adlandırın (Eylem Tabanlı)
  
  ```json
  {
    "method": "tools/call",
    "params": {
      "name": "rename_symbol",
      "arguments": {
        "action": "function",
        "address": "0x00401000",
        "new_name": "decrypt_buffer"
      }
    }
  }
  ```
  
  ### Multi-Program Desteği
  
  Birden fazla açık program ile çalışırken, önce bunları listeleyin:
  
  ```json
  {
    "method": "tools/call",
    "params": {
      "name": "list_binaries"
    }
  }
  ```
  
  Sonra `program_name` kullanarak hangi programa hedef alacağınızı belirtin:
  
  ```json
  {
    "method": "tools/call",
    "params": {
      "name": "get_functions",
      "arguments": {
        "program_name": "target_binary.exe",
        "limit": 10
      }
    }
  }
  ```
  
  ## Multi-Window Desteği ve Aktif Bağlam Farkındalığı
  
  GhidrAssistMCP, birden fazla CodeBrowser penceresinde kesintisiz çalışmayı sağlayan tek bir mimari kullanır:
  
  ### Nasıl Çalışır
  
  1. **Tek Paylaşılan Sunucu**: Bir MCP sunucusu (port 8080) tüm CodeBrowser pencerelerini hizmet eder
  2. **Odak Takibi**: Hangi CodeBrowser penceresinin şu anda etkin olduğunu otomatik olarak algılar
  3. **Bağlam İpuçları**: Tüm araç yanıtları, yapay zekaya hangi ikili dosyanın odakta olduğunu anlamasına yardımcı olmak için bağlam bilgisini içerir
  
  ### Yanıtlardaki Bağlam Bilgisi
  
  Her araç yanıtı bir bağlam başlığı içerir:
  
  ```plaintext
  [Context] Operating on: malware.exe | Active window: malware.exe
  
  <tool response content>
  ```
  
  veya farklı bir programa hedef alırken:
  
  ```plaintext
  [Context] Operating on: lib.so | Active window: main.exe | Total open programs: 3
  
  <tool response content>
  ```
  
  ### Yapay Zeka Asistanları için Faydalar
  
  - **Akıllı Varsayılanlar**: `program_name` belirtilmediğinde, araçlar otomatik olarak etkin penceredeki programı kullanır
  - **Bağlam Farkındalığı**: Yapay zeka, kullanıcının şu anda hangi ikili dosyayı görüntülediğini bilir
  - **Karmaşayı Engeller**: Etkin penceredekinden farklı bir ikili dosyada çalışırken açık gösterge
  - **Multi-tasking**: Hangi birine hedef alacağınızı sürekli belirtmeden birden fazla ikili ile çalışın
  
  ## Mimari
  
  ### Temel Bileşenler
  
  ```plaintext
  GhidrAssistMCP/
  ├── GhidrAssistMCPManager     # Multi-window desteği için singleton koordinatör
  │   ├── Tüm CodeBrowser pencerelerini takip eder
  │   ├── Odak takiyi yönetir
  │   └── Paylaşılan sunucuyu ve arka ucu sahipliğinde
  ├── GhidrAssistMCPPlugin      # Plugin örneği (CodeBrowser penceresi başına bir)
  │   └── Singleton yöneticisine kaydolur
  ├── GhidrAssistMCPServer      # HTTP MCP sunucusu (SSE + Streamable)
  │   └── Port 8080 adresinde tek paylaşılan örnek
  ├── GhidrAssistMCPBackend     # Araç yönetimi ve yürütmesi
  │   ├── Etkinleştir/devre dışı bırak durumları ile araç kayıtları
  │   ├── Sonuç caching sistemi
  │   ├── Async görev yönetimi
  │   └── Kaynak ve istem kayıtları
  ├── GhidrAssistMCPProvider    # UI bileşeni sağlayıcısı
  │   └── İlk kayıtlı örnek UI sağlar
  ├── cache/                    # Caching altyapısı
  │   ├── McpCache.java
  │   └── CacheEntry.java
  ├── tasks/                    # Async görev yönetimi
  │   ├── McpTaskManager.java
  │   └── McpTask.java
  ├── resources/                # MCP Kaynakları (6 toplam)
  │   ├── ProgramInfoResource.java
  │   ├── FunctionListResource.java
  │   ├── StringsResource.java
  │   ├── ImportsResource.java
  │   ├── ExportsResource.java
  │   └── SegmentsResource.java
  ├── prompts/                  # MCP İstekl
---

# GhidrAssistMCP

A powerful Ghidra extension that provides an MCP (Model Context Protocol) server, enabling AI assistants and other tools to interact with Ghidra's reverse engineering capabilities through a standardized API.

## Overview

Version **3.1.0** adds batched pseudocode reads, native MCP progress, and Ghidra 12.2 compatibility. Clients should refresh their tool definitions after upgrading.

GhidrAssistMCP bridges the gap between AI-powered analysis tools and Ghidra's comprehensive reverse engineering platform. By implementing the Model Context Protocol, this extension allows external AI assistants, automated analysis tools, and custom scripts to seamlessly interact with Ghidra's analysis capabilities.

### Key Features

- **MCP Server Integration**: Full Model Context Protocol server implementation using official SDK
- **Dual HTTP Transports**: Supports SSE and Streamable HTTP transports for maximum client compatibility
- **103 Explicit Tools**: Discoverable operation names with precise input contracts and read/write annotations (96 enabled by default)
- **6 MCP Resource Templates**: Program-specific data resources for program info, functions, strings, imports, exports, and segments
- **7 MCP Prompts**: Pre-built analysis prompts for common reverse engineering tasks
- **Result Caching**: Intelligent caching system to improve performance for repeated queries
- **Batch Pseudocode Reads**: Decompile functions together, with full source by default and explicit line pagination
- **Async Task Support**: Long-running operations execute asynchronously with task management
- **Multi-Program Support**: Work with multiple open programs simultaneously using `program_name`; use `list_open_programs` project paths to disambiguate duplicate filenames
- **Application Startup**: MCP is available as soon as the project manager opens, before CodeBrowser
- **Shared Views**: Every CodeBrowser shares the runtime configuration and bounded request log
- **Multi-Window Support**: Single MCP server shared across all CodeBrowser windows with intelligent focus tracking
- **Active Context Awareness**: Automatic detection of which binary window is in focus, with context hints in all tool responses
- **Configurable UI**: Easy-to-use interface for managing tools and monitoring activity
- **Real-time Logging**: Track all MCP requests and responses with detailed logging
- **Dynamic Tool Management**: Enable/disable tools individually with persistent settings

## Clients

Shameless self-promotion: [GhidrAssist](https://github.com/jtang613/GhidrAssist) supports GhidrAssistMCP right out of the box.

## Screenshots

![Screenshot](https://github.com/jtang613/GhidrAssistMCP/blob/master/res/Screenshot1.png)
![Screenshot](https://github.com/jtang613/GhidrAssistMCP/blob/master/res/Screenshot2.png)

## Installation

### Prerequisites

- **Ghidra 12.0, 12.1, or 12.2 Public**, running with Java 25 or newer (extension ZIPs are specific to the selected Ghidra version)
- **An MCP Client (Like GhidrAssist)**

### Binary Release (Recommended)

1. **Download the latest release**:
   - Go to the [Releases page](https://github.com/jtang613/GhidrAssistMCP/releases)
   - Download the `.zip` for your Ghidra version. The filename ends in the product version (e.g., `GhidrAssistMCP-3.1.0.zip`).

2. **Install the extension**:
   - In Ghidra: **File → Install Extensions → Add Extension**
   - Select the downloaded ZIP file
   - Restart Ghidra when prompted

3. **Start Ghidra**:
   - The MCP runtime starts in the project manager automatically.
   - CodeBrowsers receive a shared MCP view when opened.
   - Open **Window → GhidrAssistMCP** to configure or disable the server.

### Building from Source

Source builds require Java 25 or newer. The included Gradle wrapper pins the
supported Gradle release; use it instead of a system Gradle installation.

1. **Clone the repository**:

   ```bash
   git clone <repository-url>
   cd GhidrAssistMCP
   ```

2. **Point Gradle at your Ghidra install**:
   - Set `GHIDRA_INSTALL_DIR` (environment variable), or pass `-PGHIDRA_INSTALL_DIR=<path>` when you run Gradle.

3. **Build + install**:

   Ensure Ghidra isn't running and run:

   ```bash
   ./gradlew installExtension
   ```

   This copies the built ZIP into your Ghidra install (`[GHIDRA_INSTALL_DIR]/Extensions/Ghidra`) and extracts it into your Ghidra **user** Extensions folder (replacing any existing extracted copy).

   If you need to override that location, pass `-PGHIDRA_USER_EXTENSIONS_DIR=<path>`.

4. **Restart / verify**:
   - Restart Ghidra.
   - If the plugin doesn't appear, enable it via **File → Configure → Configure Plugins** (search for "GhidrAssistMCP").

## Configuration

### Initial Setup

1. **Open the Control Panel**:
   - Window → GhidrAssistMCP

2. **Configure Server Settings**:
   - **Host**: Default is `localhost`
   - **Port**: Default is `8080`
   - **Enable/Disable**: Toggle the MCP server on/off

### Tool Management

The Configuration tab allows you to:

- **View all public tools** (103 total)
- **Enable/disable individual tools** using checkboxes
- **Save configuration** to persist across sessions
- **Monitor tool status** in real-time

## Headless Mode Quickstart

GhidrAssistMCP can also be started from Ghidra's `analyzeHeadless` launcher. This is useful when you want MCP access to a program loaded in headless Ghidra without opening the CodeBrowser UI.

First, build and install the extension so Ghidra can load the compiled classes and bundled dependencies:

```bash
cd /path/to/GhidrAssistMCP

export GHIDRA_INSTALL_DIR=/path/to/ghidra_12.1_PUBLIC
./gradlew installExtension
```

Set paths for your Ghidra install and extracted user extension. On Linux, Ghidra user extensions usually live under `~/.config/ghidra/<ghidra_profile>/Extensions`:

```bash
export GHIDRA_INSTALL_DIR=/path/to/ghidra_12.1_PUBLIC
export GHIDRA_USER_EXTENSIONS_DIR="$HOME/.config/ghidra/ghidra_12.1_PUBLIC/Extensions"
export GHIDRASSISTMCP_EXT="$GHIDRA_USER_EXTENSIONS_DIR/GhidrAssistMCP"
```

Import a binary and start the MCP server as a headless pre-script:

```bash
"$GHIDRA_INSTALL_DIR/support/analyzeHeadless" /tmp/ghidra-projects McpHeadless \
  -import /path/to/binary \
  -scriptPath "$GHIDRASSISTMCP_EXT/ghidra_scripts" \
  -preScript GAMCPStartServerScript.java "host=127.0.0.1" "port=8080"
```

For a binary that is already imported into the project, use `-process` instead:

```bash
"$GHIDRA_INSTALL_DIR/support/analyzeHeadless" /tmp/ghidra-projects McpHeadless \
  -process binary_name \
  -scriptPath "$GHIDRASSISTMCP_EXT/ghidra_scripts" \
  -preScript GAMCPStartServerScript.java "host=127.0.0.1" "port=8080"
```

To keep a headless MCP session open after analysis completes, run the server as a post-script with wait mode:

```bash
"$GHIDRA_INSTALL_DIR/support/analyzeHeadless" /tmp/ghidra-projects McpHeadless \
  -process binary_name \
  -scriptPath "$GHIDRASSISTMCP_EXT/ghidra_scripts" \
  -postScript GAMCPStartServerScript.java "host=127.0.0.1" "port=8080" "wait=true"
```

MCP clients can connect to:

```text
SSE:             http://127.0.0.1:8080/sse
SSE messages:    http://127.0.0.1:8080/message
Streamable HTTP: http://127.0.0.1:8080/mcp
```

The headless MCP server runs inside the `analyzeHeadless` JVM and uses the loaded `currentProgram`. The server holds a program consumer while it is running so MCP requests do not race against program database closure. Use `wait=true` when you want `analyzeHeadless` to stay open for interactive MCP clients. A harness can also pass `completion_file=/workspace/control/session.complete`; creating that file closes the MCP server cleanly and lets Ghidra save and exit normally.

Disposable static-analysis labs may pass `tool_profile=agent_lab`. This enables sandbox-local program export while arbitrary path import and Ghidra scripts remain disabled because they can expose process secrets or spawn processes. The harness owns artifact imports. Unknown profiles are rejected.

## Available tools

The public catalog contains 103 explicit tools, 96 enabled by default. [The modernization review](https://github.com/symgraph/GhidrAssistMCP/blob/HEAD/docs/modernization-review.md) maps every previous tool to its current name and explains the architecture and remaining improvements. Fetch `tools/list` for authoritative parameter schemas; clients should reconnect after upgrading.

| Purpose | Representative tools |
| --- | --- |
| Project lifecycle | `create_project`, `open_project`, `save_project`, `close_project` |
| Programs and project files | `get_program_info`, `list_open_programs`, `list_project_files`, `open_program`, `close_program` |
| Code and functions | `list_functions`, `search_functions`, `get_function_info`, `get_pseudocode`, `get_pseudocode_batch`, `get_disassembly`, `get_disassembly_range`, `get_pcode`, `get_control_flow_graph` |
| Function identity | `get_function_hash` (SHA-256), `get_function_byte_pattern` (masked prefix), `get_function_prototype` (C declaration) |
| Binary data | `list_data_variables`, `get_data_variable`, `list_imports`, `list_exports`, `list_strings`, `list_memory_blocks`, `list_entry_points`, `get_hexdump` |
| References | `get_xrefs_to`, `get_xrefs_from`, `get_callers`, `get_callees`, `get_call_graph` |
| Comments | `get_comment`, `get_function_comment`, `list_function_comments`, `set_comment`, `set_function_comment`, `remove_comment` |
| Variables and types | `list_function_variables`, `rename_local_variable`, `set_local_variable_type`, `set_function_prototype`, `list_data_types`, `get_data_type`, `set_data_type` |
| Structures and classes | `create_structure`, `set_structure_field`, `infer_structure_from_variable`, `get_structure_field_xrefs`, `list_classes`, `get_class_info` |
| Analysis | `list_analysis_options`, `set_analysis_options`, `analyze_program`, `get_analysis_status`, `cancel_analysis` |
| Jobs | `list_tasks`, `get_task_status`, `cancel_task` |

Names express the operation. Public code readers do not require a `format` selector, and comment/type/script operations do not require an `action` selector. `get_disassembly` reads existing instructions; `disassemble_bytes` changes the listing. Read and write tools have their own MCP annotations.

`import_file`, `export_program`, and the five script tools are disabled by default. Enable the specific operations in the shared Configuration view when needed. Old consolidated names are no longer exposed over HTTP; saved enabled states migrate to their replacement operations.

Use `get_data_variable` with an `address` to look up its qualified primary label directly. For a byte inside defined data, the result also includes the data item's start, qualified label, type, and length. An instruction or an undefined byte has its own `kind`. `list_data_variables` uses the same qualified labels. `list_classes` returns Ghidra class symbols, including empty and nested classes.

Use `get_disassembly_range` with an `address` and a byte `length` from 1 through 65,536 to read existing instruction starts anywhere in mapped memory. This works when a stored function body is missing or too short.

### Opening a program from the project manager

The MCP server starts when Ghidra's project manager opens, before a CodeBrowser exists. Start with:

```json
{"method":"tools/call","params":{"name":"list_project_files","arguments":{"recursive":true}}}
```

Then open a program using its project path. This launches CodeBrowser when needed:

```json
{"method":"tools/call","params":{"name":"open_program","arguments":{"name":"/binaries/example"}}}
```

When an existing program requires a Ghidra database or language upgrade, `open_program` reports the version error. Set `allow_upgrade=true` to authorize an upgrade on open.

`import_file` detects executable formats even with an explicit `language`. To load a flat image, pass `loader="raw"` and a language ID. The optional `base_address` accepts the chosen address space's syntax, including segmented values such as `c000:0000`. The result includes the saved project path. With asynchronous jobs enabled, use the returned task ID to track a long import.

### Creating, opening, saving, and closing a project

Project lifecycle tools work while only the project manager is open and return structured project identity/status fields. They require the GUI project manager; the headless launcher manages its own project.

Create a local project in an existing absolute parent directory, with a simple name that omits `.gpr` and `.rep`:

```json
{"method":"tools/call","params":{"name":"create_project","arguments":{"location":"/workspace/projects","name":"review"}}}
```

To open an existing project, use its absolute `.gpr` marker path:

```json
{"method":"tools/call","params":{"name":"open_project","arguments":{"path":"/workspace/projects/review.gpr"}}}
```

To switch projects in one call, set `save_current` to `true`. GhidrAssistMCP checks the destination, saves changed project files, tool configurations, and session state, then closes the current project and opens the requested one. The result identifies the saved source in `previous_project_path` and counts its saved files in `saved_files`.

```json
{"method":"tools/call","params":{"name":"open_project","arguments":{"path":"/workspace/projects/review.gpr","save_current":true}}}
```

Opening the same project returns `already_open`. With the default `save_current=false`, opening a different project requires closing the current one first. A failed save leaves the current project open. If the destination fails after closure, MCP attempts to restore the saved source session and reports the outcome. Set `restore_state=true` to open the destination with its saved tools and views. The default is `false`. Use `open_program` to launch CodeBrowser for a project program.

Save changed open project files and session state:

```json
{"method":"tools/call","params":{"name":"save_project","arguments":{}}}
```

Close the project after saving:

```json
{"method":"tools/call","params":{"name":"close_project","arguments":{"save":true}}}
```

`close_project` defaults to `save=false` and `discard_changes=false`; it refuses unsaved changes unless one is explicitly enabled. These options are mutually exclusive. `discard_changes=true` permits losing unsaved changes. A save failure leaves the project open and reports any files already saved. Closing with no active project returns `already_closed`. Unsaved tool configuration and plugin data may need saving in Ghidra before a safe close, even with `save=true`; explicit discard permits dropping them. Running tool commands and busy project data prevent saving or closing, including closure with discard. When another MCP operation holds the project open, the busy response names it. To check the active project during other work, read the name and marker path in `list_project_files`. The server stays reachable while the project manager remains open, so a client can open the next project using the same connection.

### Reading pseudocode and function identity

```json
{"method":"tools/call","params":{"name":"get_pseudocode","arguments":{"function":"main","program_name":"/binaries/example"}}}
```

Use `get_disassembly` with the same arguments for assembly. `get_function_hash` computes SHA-256 over the function's body bytes; `get_function_byte_pattern` preserves the previous masked-prefix representation. `get_function_prototype` returns the declaration and calling convention.

For grouped reads, `get_pseudocode_batch` accepts a nonempty list of function names, qualified names, or addresses in one program and shares one configured decompiler session:

```json
{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"get_pseudocode_batch","arguments":{"functions":["0x401000","0x401080"],"program_name":"/binaries/example"},"_meta":{"progressToken":"batch-a"}}}
```

Full source is returned by default. Optional `start_line` and `max_lines` select a one-based page for each function. Every item reports its returned range, total line count, completeness, and any error. Successful entries include the exact returned source in `structuredContent.results[].code`. Text clients receive the same page as readable pseudocode. Use addresses to select functions whose names repeat.

`get_pseudocode_batch` returns its complete result on the original request, with or without a progress token. An optional string or integer `_meta.progressToken` enables native MCP progress. Counts report completed entries and the total requested, including aliases and per-function errors; native decompiler counters cannot reset the batch count. The client timeout applies to the whole batch. See the native progress section below.

Batch decompiler sessions and repeated-function results are reused within a request; batches do not enter the cross-request response cache.

Long-running operations normally return a job ID when async execution is enabled. Poll `get_task_status` with `task_id` to retrieve the result, or `cancel_task` to cancel. These tools are an application job API, separate from the optional MCP Tasks extension.

### Native MCP progress

By default, `analyze_program`, `rename_symbols_batch`, and `get_pseudocode_batch` return their complete result on the original request on both HTTP transports, without `get_task_status` polling. An optional string or integer progress token in request metadata enables native progress updates:

```json
{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"analyze_program","arguments":{"scope":"current","mode":"changes","program_name":"/binaries/example"},"_meta":{"progressToken":"analysis-a"}}}
```

Ghidra's existing analysis progress is sent through SDK-native `notifications/progress`, correlated with the original token and mapped to 0–100 percent, including `scope="all_open"`. Batch renames advance only when an item's success or failure is settled; queued variable renames finish after their grouped decompilation and per-item transactions. Result order and partial-success reporting are preserved. Intermediate updates are coalesced; initial and final progress are preserved. Progress reaching its declared total means processing finished; the final tool result still reports operation errors.

Without a supported token, these tools still return their final result directly and send no progress notifications. The client's request timeout applies to the whole operation. Notifications stop before the final response, and a failed notification channel does not discard the computation. See the MCP [progress contract](https://modelcontextprotocol.io/specification/2025-11-25/basic/utilities/progress).

For clients with a short request timeout, `analyze_program(background=true)` returns a task ID when asynchronous jobs are enabled. Poll `get_task_status` to retrieve the outcome. A successful full, unrestricted analysis sets Ghidra's program-wide analyzed flag. Range and pending-change runs preserve its previous value. `cancel_analysis` requests cancellation and reports whether Ghidra is still analyzing.

Protocol-level request cancellation is deferred; this feature does not add a `notifications/cancelled` handler. Existing application jobs still support `cancel_task`.

### Program and cursor context

Use `list_open_programs` to obtain exact project paths for `program_name`. Missing or ambiguous explicit targets return an error. Cursor queries refer to the focused CodeBrowser and do not accept a separate program selector. Project operations do not need a loaded program; `import_file.program_name` names the imported program.

Responses carry context information while preserving MCP error flags, structured data, and other content. For example:

```text
[Context] Operating on: example | Active window: another_program

<tool result>
```

## Shared runtime and views

One application runtime owns the server, backend, configuration, and bounded log. Ghidra requires a plugin adapter and UI provider per window; each is a view of that same runtime. Views replay the shared log when opened, configuration saves refresh every view, and “Clear Shared Log” clears it everywhere. Closing any or all CodeBrowsers leaves the server running while the project manager remains open.

The module initializer attaches the project-manager application plugin, including for existing saved profiles. It skips headless Ghidra, which uses the launcher described above. The application plugin automatically attaches MCP views to CodeBrowsers, and `open_program` uses public Ghidra ToolServices and ProgramManager APIs to launch or reuse a browser.

## MCP protocol support

The extension uses Java SDK 2.0.1. Streamable HTTP at `http://localhost:8080/mcp` supports protocol `2025-11-25` and is the preferred endpoint. Legacy SSE at `/sse` and messages at `/message` use protocol `2024-11-05`. Tool availability changes are delivered without restarting the transport, and resource URI patterns are registered as resource templates.

The latest MCP revision is `2026-07-28`; full support depends on the Java SDK's next major line. See the [official SDK roadmap](https://github.com/modelcontextprotocol/java-sdk/blob/main/ROADMAP.md). The implementation and follow-up plan are detailed in [the review](https://github.com/symgraph/GhidrAssistMCP/blob/HEAD/docs/modernization-review.md).

Six program resource templates expose metadata, functions, strings, imports, exports, and segments. Seven prompts cover function analysis, documentation, data flow, network data, defensive vulnerability review, comparison, and structure inference. Prompt guidance uses the explicit tool catalog.

## Development

### Project Structure

```plaintext
src/main/java/ghidrassistmcp/
├── GhidrAssistMCPInitializer.java # Application bootstrap
├── GhidrAssistMCPApplicationPlugin.java # Project-manager owner
├── GhidrAssistMCPPlugin.java      # CodeBrowser adapter
├── GhidrAssistMCPManager.java     # Singleton coordinator
├── GhidrAssistMCPProvider.java    # UI provider with tabs
├── GhidrAssistMCPServer.java      # MCP server implementation
├── GhidrAssistMCPBackend.java     # Backend tool/resource/prompt management
├── McpBackend.java                # Backend interface
├── McpTool.java                   # Tool interface
├── McpEventListener.java          # Event notification interface
├── cache/                         # Caching system
├── project/                       # GUI project lifecycle controller
├── tasks/                         # Async task system
├── resources/                     # MCP resources
├── prompts/                       # MCP prompts
└── tools/                         # Tool implementations
```

### Adding New Tools

1. **Implement McpTool interface**:

   ```java
   public class MyCustomTool implements McpTool {
       @Override
       public String getName() { return "my_custom_tool"; }

       @Override
       public String getDescription() { return "Description"; }

       @Override
       public boolean isReadOnly() { return true; }

       @Override
       public boolean isLongRunning() { return false; }

       @Override
       public boolean isCacheable() { return true; }

       @Override
       public McpSchema.JsonSchema getInputSchema() { /* ... */ }

       @Override
       public McpSchema.CallToolResult execute(Map<String, Object> arguments, Program program) {
           // Implementation; use isError(true) for operation failures
       }
   }
   ```

2. **Register in backend** (after built-in catalog rationalization):

   ```java
   // In GhidrAssistMCPBackend constructor
   registerTool(new MyCustomTool());
   ```

### Build Commands

```bash
# Clean build
./gradlew clean

# Build extension zip (written to dist/)
./gradlew buildExtension

# Install (extract) extension into the Ghidra user Extensions directory
./gradlew installExtension

# Uninstall (delete extracted directory from the Ghidra user Extensions directory)
./gradlew uninstallExtension

# Build/install with specific Ghidra path (required if GHIDRA_INSTALL_DIR isn't set)
./gradlew -PGHIDRA_INSTALL_DIR=/path/to/ghidra installExtension

# Debug build
./gradlew buildExtension --debug
```

### Dependencies

- **MCP SDK**: `io.modelcontextprotocol.sdk:mcp-core:2.0.1` and `mcp-json-jackson2:2.0.1`
- **Jetty Server**: `12.1.14` with EE11 servlet support (HTTP/SSE transport)
- **Jackson**: `2.21.1` (annotations `2.21`) (JSON processing)
- **Ghidra API**: Bundled with Ghidra installation

The SDK, JSON, HTTP, and supporting runtime libraries are bundled into one jar under private package names. This prevents Ghidra's older Jackson and SLF4J classes, or another extension's dependencies, from overriding the server's selected versions. Historical generated `lib/` jars are excluded from the ZIP.

## Logging

### UI Logging

The **Log** tab provides real-time monitoring:

- **Session Events**: Server start/stop, program changes
- **Tool Requests**: `REQ: tool_name {parameters...}`
- **Tool Responses**: `RES: tool_name {response...}`
- **Error Messages**: Failed operations and diagnostics
- **Cache Hits**: When cached results are returned

### Console Logging

Detailed logging in Ghidra's console:

- Tool registration and initialization
- MCP server lifecycle events
- Async task execution and completion
- Cache statistics
- Database transaction operations
- Error stack traces and debugging information

## Troubleshooting

### Common Issues

#### Server Won't Start

- Check if port 8080 is available
- Verify Ghidra installation path
- Examine console logs for errors

#### Tools Not Appearing

- Ensure plugin is enabled
- Check Configuration tab for tool status
- Verify backend initialization in logs

#### MCP Client Connection Issues

- Confirm server is running (check GhidrAssistMCP window)
- Test connection: `curl http://localhost:8080/sse`
- Check firewall settings

#### Tool Execution Failures

- Verify program is loaded in Ghidra
- Check tool parameters are correct
- Review error messages in Log tab

#### Async Task Issues

- Use `get_task_status` to check task state
- Use `list_tasks` to see all tasks
- Use `cancel_task` if a task is stuck

### Debug Mode

Enable debug logging by adding to Ghidra startup:

```bash
-Dlog4j.logger.ghidrassistmcp=DEBUG
```

## Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature-name`
3. **Make your changes** with proper tests
4. **Follow code style**: Use existing patterns and conventions
5. **Submit a pull request** with detailed description

### Code Standards

- **Java 25 baseline** for builds and runtime validation
- **Proper exception handling** with meaningful messages
- **Transaction safety** for all database operations
- **Thread safety** for UI operations
- **Comprehensive documentation** for public APIs
- **Explicit operation names** and focused schemas over shared implementations

## License

This project is licensed under the MIT License - see the [LICENSE](https://github.com/symgraph/GhidrAssistMCP/tree/HEAD/LICENSE) file for details.

## Acknowledgments

- **NSA/Ghidra Team** for the excellent reverse engineering platform
- **Anthropic** for the Model Context Protocol specification

---

**Questions or Issues?**

Please open an issue on the project repository for bug reports, feature requests, or questions about usage and development.
