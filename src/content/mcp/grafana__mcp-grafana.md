---
name: "mcp-grafana"
description: "Search dashboards, investigate incidents and query datasources in your Grafana instance"
description_tr: "Grafana örneğinizde dashboard'ları arayın, olayları araştırın ve veri kaynaklarını sorgulayın"
category: "Monitoring"
repo: "grafana/mcp-grafana"
stars: 3821
url: "https://github.com/grafana/mcp-grafana"
body_length: 222045
license: "Apache-2.0"
language: "Go"
body_tr: |-
  # Grafana MCP sunucusu
  
  [![Unit Tests](https://github.com/grafana/mcp-grafana/actions/workflows/unit.yml/badge.svg)](https://github.com/grafana/mcp-grafana/actions/workflows/unit.yml)
  [![Integration Tests](https://github.com/grafana/mcp-grafana/actions/workflows/integration.yml/badge.svg)](https://github.com/grafana/mcp-grafana/actions/workflows/integration.yml)
  [![E2E Tests](https://github.com/grafana/mcp-grafana/actions/workflows/e2e.yml/badge.svg)](https://github.com/grafana/mcp-grafana/actions/workflows/e2e.yml)
  [![Go Reference](https://pkg.go.dev/badge/github.com/grafana/mcp-grafana.svg)](https://pkg.go.dev/github.com/grafana/mcp-grafana)
  [![MCP Catalog](https://archestra.ai/mcp-catalog/api/badge/quality/grafana/mcp-grafana)](https://archestra.ai/mcp-catalog/grafana__mcp-grafana)
  
  Grafana için bir [Model Context Protocol][mcp] (MCP) sunucusu.
  
  Bu, Grafana örneğinize ve çevreleyen ekosisteme erişim sağlar.
  
  ## Hızlı Başlangıç
  
  [uv](https://docs.astral.sh/uv/getting-started/installation/) gereklidir. Aşağıdakileri MCP istemci yapılandırmanıza ekleyin (örn. Claude Desktop, Cursor):
  
  ```json
  {
    "mcpServers": {
      "grafana": {
        "command": "uvx",
        "args": ["mcp-grafana"],
        "env": {
          "GRAFANA_URL": "http://localhost:3000",
          "GRAFANA_SERVICE_ACCOUNT_TOKEN": "<your service account token>"
        }
      }
    }
  }
  ```
  
  Grafana Cloud için `GRAFANA_URL` değerini örneğinizin URL'si ile değiştirin (örn. `https://myinstance.grafana.net`). Docker, binary ve Helm dahil daha fazla kurulum seçeneği için [Kullanım](#usage) bölümüne bakın.
  
  ## Gereksinimler
  
  - **Grafana sürüm 9.0 veya üstü** tam işlevsellik için gereklidir. Bazı özellikler, özellikle veri kaynağı ile ilgili işlemler, eksik API endpoint'leri nedeniyle önceki sürümlerle düzgün çalışmayabilir.
  
  ## Özellikler
  
  _Aşağıdaki özellikler şu anda MCP sunucusunda mevcuttur. Bu liste yalnızca bilgi amaçlıdır ve gelecekteki özellikler hakkında bir yol haritası veya taahhüt oluşturmaz._
  
  ### Panolar
  
  - **Panolar arayın:** Başlık veya diğer meta verilere göre panoları bulun
  - **Panoyu UID ile alın:** Benzersiz tanımlayıcıyı kullanarak tam pano ayrıntılarını alın. _Uyarı: Büyük panolar önemli ölçüde kontekst penceresi alanı tüketebilir._
  - **Pano özetini alın:** Başlık, panel sayısı, panel türleri, değişkenler ve meta veri dahil olmak üzere tam JSON olmadan pano hakkında kompakt bir genel bakış elde edin ve kontekst penceresi kullanımını en aza indirin
  - **Pano özelliğini alın:** JSONPath ifadelerini kullanarak pano parçalarını çıkarın (örn. `$.title`, `$.panels[*].title`) yalnızca gerekli verileri alın ve kontekst penceresi tüketimini azaltın
  - **Panoyu güncelleyin veya oluşturun:** Mevcut panoları değiştirin veya yenilerini oluşturun. _Uyarı: Tam pano JSON gerekli olup büyük miktarda kontekst penceresi alanı tüketebilir._
  - **Panoyu yamalayın:** Tam JSON gerektirmeden pano üzerinde belirli değişiklikleri uygulayın, hedeflenen değişiklikler için kontekst penceresi kullanımını önemli ölçüde azaltın
  - **Panel sorguları ve veri kaynağı bilgisini alın:** Bir panodaki her panelden başlık, sorgu dizesi ve veri kaynağı bilgilerini (UID ve tür dahil, varsa) alın
  
  ### Panel Sorgusu Çalıştır
  
  > **Not:** Panel sorgusu çalıştırma araçları **varsayılan olarak devre dışıdır**. Bunları etkinleştirmek için `runpanelquery` değerini `--enabled-tools` bayrağına ekleyin.
  
  - **Panel sorgusu çalıştırın:** Pano panelinin sorgusu özel zaman aralıkları ve değişken geçersiz kılmaları ile çalıştırın.
  
  #### Kontekst Penceresi Yönetimi
  
  Pano araçları artık kontekst penceresi kullanımını etkili bir şekilde yönetmek için birkaç strateji içerir ([issue #101](https://github.com/grafana/mcp-grafana/issues/101)):
  
  - **Pano genel bakışı ve değişiklik planlaması için `get_dashboard_summary` kullanın**
  - **Yalnızca belirli pano parçalarına ihtiyaç duyduğunuzda `get_dashboard_property` öğesini JSONPath ile kullanın**
  - **`get_dashboard_by_uid` kullanmaktan kaçının** tam pano JSON'ı özellikle gerekli olmadığı sürece
  
  ### Veri Kaynakları
  
  - **Veri kaynağı bilgilerini listeleyin ve alın:** Yapılandırılan tüm veri kaynaklarını görüntüleyin ve her biri hakkında ayrıntılı bilgiler alın.
    - _Desteklenen veri kaynağı türleri: Prometheus, Loki, ClickHouse, CloudWatch, Elasticsearch, OpenSearch, Snowflake, Athena._
  
  ### Sorgu Örnekleri
  
  > **Not:** Sorgu örneği araçları **varsayılan olarak devre dışıdır**. Bunları etkinleştirmek için `examples` değerini `--enabled-tools` bayrağına ekleyin.
  
  - **Sorgu örneklerini alın:** Sorgu söz dizimini öğrenmek için farklı veri kaynağı türleri için örnek sorguları alın.
  
  ### Prometheus Sorgulaması
  
  - **Prometheus sorgula:** PromQL sorgularını (hem anında hem de aralık metrik sorguları destekler) Prometheus veri kaynakları arasında çalıştırın.
  - **Prometheus meta verilerini sorgula:** Prometheus veri kaynaklarından metrik meta verileri, metrik adları, etiket adları ve etiket değerlerini alın.
  - **Histogram yüzdelikleri sorgula:** histogram_quantile kullanarak histogram yüzdelik değerlerini (p50, p90, p95, p99) hesaplayın.
  
  ### Loki Sorgulaması
  
  - **Loki günlüklerini ve metriklerini sorgula:** Loki veri kaynakları arasında LogQL kullanarak hem günlük sorguları hem de metrik sorguları çalıştırın.
  - **Loki meta verilerini sorgula:** Loki veri kaynaklarından etiket adları, etiket değerleri ve akış istatistiklerini alın.
  - **Loki desenlerini sorgula:** Ortak günlük yapılarını ve anormalliklerini tanımlamak için Loki tarafından tespit edilen günlük desenleri alın.
  
  ### InfluxDB Sorgulaması
  
  > **Not:** InfluxDB araçları **varsayılan olarak devre dışıdır**. Bunları etkinleştirmek için `influxdb` değerini `--enabled-tools` bayrağına ekleyin.
  
  - **InfluxDB sorgula:** InfluxQL (v1.x) veya Flux (v2.x) kullanarak InfluxDB veri kaynakları arasında sorgular çalıştırın. Lehçe, veri kaynağı yapılandırmasından çıkarılır veya `dialect` parametresi aracılığıyla açıkça ayarlanabilir.
  
  ### ClickHouse Sorgulaması
  
  > **Not:** ClickHouse araçları **varsayılan olarak devre dışıdır**. Bunları etkinleştirmek için `clickhouse` değerini `--enabled-tools` bayrağına ekleyin.
  
  - **ClickHouse tablolarını listeleyin:** Bir ClickHouse veritabanındaki tüm tabloları satır sayıları ve boyutları ile listeleyin.
  - **Tablo şemasını tanımlayın:** Bir ClickHouse tablosu için sütun adları, türleri ve meta verileri alın.
  - **ClickHouse sorgula:** Grafana makro ve değişken ikame desteği ile SQL sorguları çalıştırın.
  
  ### CloudWatch Sorgulaması
  
  > **Not:** CloudWatch araçları **varsayılan olarak devre dışıdır**. Bunları etkinleştirmek için `cloudwatch` değerini `--enabled-tools` bayrağına ekleyin.
  
  - **CloudWatch ad alanlarını listeleyin:** Kullanılabilir AWS CloudWatch ad alanlarını keşfedin.
  - **CloudWatch metriklerini listeleyin:** Belirli bir ad alanında kullanılabilir metrikleri listeleyin.
  - **CloudWatch boyutlarını listeleyin:** Metrik sorguları filtrelemek için boyutlar alın.
  - **CloudWatch sorgula:** Zaman aralığı desteği ile CloudWatch metrik sorguları çalıştırın.
  
  ### Graphite Sorgulaması
  
  > **Not:** Graphite araçları **varsayılan olarak devre dışıdır**. Bunları etkinleştirmek için `graphite` değerini `--enabled-tools` bayrağına ekleyin.
  
  - **Graphite sorgula:** Graphite render API sorgularını Graphite veri kaynağı arasında çalıştırın.
  - **Graphite metriklerini listeleyin:** Graphite metrik yollarını göz atın ve keşfedin.
  - **Graphite etiketlerini listeleyin:** Kullanılabilir Graphite etiketlerini ve etiket değerlerini listeleyin.
  - **Graphite yoğunluğunu sorgula:** Belirli bir desen için Graphite metrik yoğunluğunu sorgulayın.
  
  ### Athena Sorgulaması
  
  > **Not:** Athena araçları **varsayılan olarak devre dışıdır**. Bunları etkinleştirmek için `athena` değerini `--enabled-tools` bayrağına ekleyin.
  
  - **Athena kataloglarını listeleyin:** Kullanılabilir veri kataloglarını (örn. AwsDataCatalog, Iceberg bağlayıcıları) keşfedin.
  - **Athena veritabanlarını listeleyin:** Bir Athena kataloğunda veritabanları listeleyin.
  - **Athena tablolarını listeleyin:** Bir Athena veritabanında tabloları listeleyin.
  - **Athena tablosunu tanımlayın:** Bir Athena tablosu için sütun adlarını alın.
  - **Athena sorgula:** Makro ikame, limit zorlama ve şablon değişkeni desteği ile Grafana aracılığıyla Amazon Athena arasında SQL sorguları çalıştırın.
  
  ### Snowflake Sorgulaması
  
  > **Not:** Snowflake araçları **varsayılan olarak devre dışıdır**. Bunları etkinleştirmek için `snowflake` değerini `--enabled-tools` bayrağına ekleyin.
  
  Sorgular Grafana'nın Snowflake veri kaynağı (Grafana Enterprise eklentisi `grafana-snowflake-datasource`) aracılığıyla gider, bu nedenle kimlik doğrulama Grafana'da veri kaynağı yapılandırması tarafından yönetilir — kimlik bilgileri hiçbir zaman MCP sunucusu tarafından görülmez. Bu, ClickHouse araçları için kullanılan model ile aynıdır.
  
  - **Snowflake tablolarını listeleyin:** `INFORMATION_SCHEMA.TABLES` aracılığıyla tabloları keşfedin (veritabanı, şema, tür, satır sayısı ve boyut dahil). İsteğe bağlı veritabanı/şema filtreleri.
  - **Tablo şemasını tanımlayın:** Bir Snowflake tablosu için sütun adları, veri türleri, null olabilirlik, varsayılanlar ve açıklamaları alın.
  - **Snowflake sorgula:** Makro ve değişken ikame desteği ile SQL sorguları çalıştırın. Snowflake'in olay tablolarını (örn. `SNOWFLAKE.TELEMETRY.EVENTS`) günlükler ve izler için sorgulamak veya herhangi bir kullanıcı tablosunu sorgulamak için kullanışlı.
    - Desteklenen makrolar: `$__timeFilter(column)`, `$__timeFrom`, `$__timeTo`, `$__from`, `$__to` (Unix ms), `$__interval` (saniye), `$__interval_ms` ve `${varname}` şablon değişkeni ikamesi için.
  
  ### Elasticsearch/OpenSearch Sorgulaması
  
  > **Not:** Elasticsearch/OpenSearch araçları **varsayılan olarak devre dışıdır**. Bunları etkinleştirmek için `elasticsearch` değerini `--enabled-tools` bayrağına ekleyin.
  
  - **Elasticsearch/OpenSearch sorgula:** Lucene sorgu söz dizimini veya Elasticsearch Query DSL kullanarak Elasticsearch veya OpenSearch veri kaynakları arasında arama sorguları çalıştırın. Zaman aralığına göre filtrelemeyi ve günlükleri, metrikleri veya herhangi bir dizinlenmiş veriyi almayı destekler. Dizin, ID, kaynak alanları ve isteğe bağlı ilgi puanı ile belgeleri döndürür.
  
  ### Olaylar
  
  - **Olayları ara, oluşturun ve güncelleyin:** Grafana Incident'te olayları yönetin, arayın, oluşturun ve etkinlikler ekleyin.
  
  ### Sift Araştırmaları
  
  - **Sift araştırmalarını listeleyin:** Sift araştırmalarının listesini alın, limit parametresi desteği ile.
  - **Sift araştırması alın:** UUID'sine göre belirli bir Sift araştırması alın.
  - **Sift analizlerini alın:** Bir Sift araştırmasından belirli bir analizi alın.
  - **Günlüklerdeki hata modellerini bulun:** Sift kullanarak Loki günlüklerinde yükseltilmiş hata modellerini tespit edin.
  - **Yavaş istekleri bulun:** Sift'i kullanarak yavaş istekleri tespit edin (Tempo).
  
  ### Uyarı Verme
  
  - **Uyarı kuralı bilgilerini listeleyin ve alın:** Grafana'da uyarı kurallarını ve bunların durumlarını (ateşleme/normal/hata/vb.) görüntüleyin. Grafana tarafından yönetilen kuralları ve Prometheus veya Loki veri kaynaklarından veri kaynağı tarafından yönetilen kuralları destekler.
  - **Uyarı kuralları oluşturun ve güncelleyin:** Yeni uyarı kuralları oluşturun veya mevcut olanları değiştirin.
  - **Uyarı kurallarını silin:** UID'ye göre uyarı kurallarını kaldırın.
  - **Uyarı yönlendirmesini yönetin:** Bildirim ilkelerini, iletişim noktalarını ve zaman aralıklarını görüntüleyin. Grafana tarafından yönetilen iletişim noktalarını ve dış Alertmanager veri kaynakları (Prometheus Alertmanager, Mimir, Cortex) alıcılarını destekler.
  
  ### Grafana OnCall
  
  - **Çizelgeleri listeleyin ve yönetin:** Grafana OnCall'da nöbetçi çizelgelerini görüntüleyin ve yönetin.
  - **Vardiya ayrıntılarını alın:** Belirli nöbetçi vardiyaları hakkında ayrıntılı bilgiler alın.
  - **Mevcut nöbetçi kullanıcılarını alın:** Bir çizelge için şu anda nöbetçi olan kullanıcıları görün.
  - **Takımları ve kullanıcıları listeleyin:** Tüm OnCall takımlarını ve kullanıcılarını görüntüleyin.
  - **Uyarı gruplarını listeleyin:** Grafana OnCall'dan uyarı gruplarını çeşitli kriterler (durum, entegrasyon, etiketler ve zaman aralığı) dahil olmak üzere görüntüleyin ve filtreleyin.
  - **Uyarı grubu ayrıntılarını alın:** Belirli bir uyarı grubu hakkında ID'sine göre ayrıntılı bilgiler alın.
  
  ### Yönetici
  
  > **Not:** Yönetici araçları **varsayılan olarak devre dışıdır**. Bunları etkinleştirmek için `--enabled-tools` bayrağına `admin` değerini ekleyin.
  - **Takımları listeleyin:** Grafana'da yapılandırılan tüm takımları görüntüleyin.
  - **Kullanıcıları listeleyin:** Grafana'da bir kuruluştaki tüm kullanıcıları görüntüleyin.
  - **Tüm rolleri listeleyin:** Tüm Grafana rollerini, devredilecek roller için isteğe bağlı filtre ile listeleyin.
  - **Rol ayrıntılarını alın:** UID'ye göre belirli bir Grafana rolü ayrıntılarını alın.
  - **Bir rol için atamalar listeleyin:** Bir role atanan tüm kullanıcıları, takımları ve hizmet hesaplarını listeleyin.
  - **Kullanıcılar için rolleri listeleyin:** Bir veya daha fazla kullanıcıya atanan tüm rolleri listeleyin.
  - **Takımlar için rolleri listeleyin:** Bir veya daha fazla takıma atanan tüm rolleri listeleyin.
  - **Kaynak için izinleri listeleyin:** Belirli bir kaynak (pano, veri kaynağı, klasör vb.) için tanımlanan tüm izinleri listeleyin.
  - **Grafana kaynağını tanımlayın:** Bir kaynak türü için kullanılabilir izinleri ve atama yeteneklerini listeleyin.
  
  ### Gezinti
  
  - **Derin bağlantılar oluşturun:** LLM URL tahminine güvenmek yerine Grafana kaynakları için doğru derin bağlantı URL'leri oluşturun.
    - **Pano bağlantıları:** UID'lerini kullanarak panolara doğrudan bağlantılar oluşturun (örn. `http://localhost:3000/d/dashboard-uid`)
    - **Panel bağlantıları:** viewPanel parametresi ile pano içindeki belirli panellere bağlantılar oluşturun (örn. `http://localhost:3000/d/dashboard-uid?viewPanel=5`)
    - **Explore bağlantıları:** Önceden yapılandırılan veri kaynakları ile Grafana Explore bağlantıları oluşturun (örn. `http://localhost:3000/explore?left={"datasource":"prometheus-uid"}`)
    - **Zaman aralığı desteği:** Bağlantılara zaman aralığı parametreleri ekleyin (`from=now-1h&to=now`)
    - **Özel parametreler:** Pano değişkenleri veya yenileme aralıkları gibi ek sorgu parametrelerini ekleyin
  
  ### Ek Açıklamalar
  
  - **Ek Açıklamaları Alın:** Filtreler ile ek açıklamaları sorgulayın. Zaman aralığı, pano UID, etiketler ve eşleşme modunu destekler.
  - **Ek Açıklama Oluşturun:** Bir pano veya panelde yeni bir ek açıklama oluşturun.
  - **Graphite Ek Açıklaması Oluşturun:** Graphite formatı (`what`, `when`, `tags`, `data`) kullanarak ek açıklamalar oluşturun.
  - **Ek Açıklamayı Güncelleyin:** Mevcut bir ek açıklamanın tüm alanlarını değiştirin (tam güncelleme).
  - **Ek Açıklamayı Yamalayın:** Bir ek açıklamanın yalnızca belirli alanlarını güncelleyin (kısmi güncelleme).
  - **Ek Açıklama Etiketlerini Alın:** Mevcut ek açıklama etiketlerini isteğe bağlı filtreleme ile listeleyin.
  
  ### Render Etme
  
  - **Panel veya pano görüntüsü alın:** Grafana pano panelini veya tam panoyu PNG görüntüsü olarak render edin. Raporlar, uyarılar veya sunumlar için kullanmak üzere görüntüyü base64 kodlanmış veri olarak döndürür. Boyutları, zaman aralığı, temayı, ölçeği ve pano değişkenlerini özelleştirmeyi destekler.
    - _Not: [Grafana Image Renderer](https://grafana.com/docs/grafana/latest/setup-grafana/image-rendering/) hizmetinin kurulu ve yapılandırılmış olması gerekir._
  
  Araçlar listesi yapılandırılabilir, bu nedenle MCP istemcisine hangi araçları kullanılabilir hale getirmek istediğinizi seçebilirsiniz.
  Bu, belirli işlevselliği kullanmıyorsanız veya kontekst penceresinin çok fazla alanını kaplayacağını istemiyorsanız yararlıdır.
  Bir araç kategorisini devre dışı bırakmak için sunucu başlatırken `--disable-<category>` bayrağını kullanın. Örneğin, OnCall araçlarını devre dışı bırakmak için `--disable-oncall` değerini, veya gezinti derin bağlantı oluşturmayı devre dışı bırakmak için `--disable-navigation` değerini kullanın.
  
  
  #### RBAC İzinleri
  
  Her araç düzgün çalışabilmesi için belirli RBAC izinleri gerektirir. MCP sunucusu için bir hizmet hesabı oluştururken, kullanmayı planladığınız araçlara göre gerekli izinlere sahip olduğundan emin olun. Listelenen izinler minimum gerekli eylemlerdir - kullanım durumunuza bağlı olarak uygun kapsamlar (örn. `datasources:*`, `dashboards:*`, `folders:*`) da gerekebilir.
  
  İpucu: Grafana RBAC'ye aşina değilseniz veya birçok ayrıntılı kapsamı yapılandırmak yerine daha hızlı, daha basit bir kurulum istiyorsanız, hizmet hesabına `Editor` gibi yerleşik bir rol atayabilirsiniz. `Editor` rolü, MCP sunucusu işlemlerinin çoğunu işlemesine izin verecek geniş okuma/yazma erişimi sağlar; el ile uygulanan kapsamlardan daha az ayrıntılıdır (ve dolayısıyla daha az kısıtlayıcıdır), bu nedenle bunu yalnızca kolaylık en az ayrıcalık erişiminden daha önemli olduğunda kullanın.
  
  **Not:** Grafana Incident ve Sift araçları ince tanecikli RBAC izinleri yerine temel Grafana rollerini kullanır:
  - **Viewer rolü:** Salt okunur işlemler için gereklidir (olayları listeleyin, araştırmaları alın)
  - **Editor rolü:** Yazma işlemleri için gereklidir (olayları oluşturun, araştırmaları değiştirin)
  
  Grafana RBAC hakkında daha fazla bilgi için [resmi belgelendirme](https://grafana.com/docs/grafana/latest/administration/roles-and-permissions/access-control/) sayfasına bakın.
  
  #### RBAC Kapsamları
  
  Kapsamlar, izinlerin geçerli olduğu belirli kaynakları tanımlar. Her eylem hem uygun izin hem de kapsam kombinasyonu gerektirir.
  
  **Yaygın Kapsam Desenleri:**
  
  - **Geniş erişim:** Kuruluş çapında erişim için `*` joker kartlarını kullanın
  
    - `datasources:*` - Tüm veri kaynaklarına erişim
    - `dashboards:*` - Tüm panolara erişim
    - `folders:*` - Tüm klasörlere erişim
    - `teams:*` - Tüm takımlara erişim
  
  - **Sınırlı erişim:** Erişimi ayrı kaynaklar ile sınırlamak için belirli UID'ler veya ID'ler kullanın
    - `datasources:uid:prometheus-uid` - Yalnızca belirli bir Prometheus veri kaynağına erişim
    - `dashboards:uid:abc123` - UID `abc123` olan panoye yalnızca erişim
    - `folders:uid:xyz789` - UID `xyz789` olan klasöre yalnızca erişim
    - `teams:id:5` - ID `5` olan takıma yalnızca erişim
    - `global.users:id:123` - ID `123` olan kullanıcıya yalnızca erişim
  
  **Örnekler:**
  
  - **Tam MCP sunucusu erişimi:** Tüm araçlar için geniş izinler verin
  
    ```
    datasources:* (datasources:read, datasources:query)
    dashboards:* (dashboards:read, dashboards:create, dashboards:write)
    folders:* (pano oluşturma ve uyarı kuralları için)
    teams:* (teams:read)
    global.users:* (users:read)
    ```
  
  - **Sınırlı veri kaynağı erişimi:** Yalnızca belirli Prometheus ve Loki örneklerini sorgulayın
  
    ```
    datasources:uid:prometheus-prod (datasources:query)
    datasources:uid:loki-prod (datasources:query)
    ```
  
  - **Pano özel erişimi:** Yalnızca belirli panoları okuyun
    ```
    dashboards:uid:monitoring-dashboard (dashboards:read)
    dashboards:uid:alerts-dashboard (dashboards:read)
    ```
  
  ### Araçlar
  
  | Araç                              | Kategori    | Açıklama                                                         | Gerekli RBAC İzinleri               | Gerekli Kapsamlar                                     |
  | --------------------------------- | ----------- | ------------------------------------------------------------------- | --------------------------------------- | --------------------------------------------------- |
  | `list_teams`                      | Admin       | Tüm takımları listeleyin                                                      | `teams:read`                            | `teams:*` veya `teams:id:1`                           |
  | `list_users_by_org`               | Admin       | Bir kuruluştaki tüm kullanıcıları listeleyin                                   | `users:read`                            | `global.users:*` veya `global.users:id:123`           |
  | `list_all_roles`          | Admin    | Tüm Grafana rollerini listeleyin                              | `roles:read`              | `roles:*`                         |
  | `get_role_details`        | Admin    | Bir Grafana rolü ayrıntılarını alın                      | `roles:read`              | `roles:uid:editor`                |
  | `get_role_assignments`    | Admin    | Bir rol için atamalar listeleyin                         | `roles:read`              | `roles:uid:editor`                |
  | `list_user_roles`         | Admin    | Kullanıcılar için rolleri listeleyin                                | `roles:read`              | `global.users:id:123`             |
  | `list_team_roles`         | Admin    | Takımlar için roll
---

# Grafana MCP server

[![Unit Tests](https://github.com/grafana/mcp-grafana/actions/workflows/unit.yml/badge.svg)](https://github.com/grafana/mcp-grafana/actions/workflows/unit.yml)
[![Integration Tests](https://github.com/grafana/mcp-grafana/actions/workflows/integration.yml/badge.svg)](https://github.com/grafana/mcp-grafana/actions/workflows/integration.yml)
[![E2E Tests](https://github.com/grafana/mcp-grafana/actions/workflows/e2e.yml/badge.svg)](https://github.com/grafana/mcp-grafana/actions/workflows/e2e.yml)
[![Go Reference](https://pkg.go.dev/badge/github.com/grafana/mcp-grafana.svg)](https://pkg.go.dev/github.com/grafana/mcp-grafana)
[![MCP Catalog](https://archestra.ai/mcp-catalog/api/badge/quality/grafana/mcp-grafana)](https://archestra.ai/mcp-catalog/grafana__mcp-grafana)

A [Model Context Protocol][mcp] (MCP) server for Grafana.

This provides access to your Grafana instance and the surrounding ecosystem.

## Quick Start

Requires [uv](https://docs.astral.sh/uv/getting-started/installation/). Add the following to your MCP client configuration (e.g. Claude Desktop, Cursor):

```json
{
  "mcpServers": {
    "grafana": {
      "command": "uvx",
      "args": ["mcp-grafana"],
      "env": {
        "GRAFANA_URL": "http://localhost:3000",
        "GRAFANA_SERVICE_ACCOUNT_TOKEN": "<your service account token>"
      }
    }
  }
}
```

For Grafana Cloud, replace `GRAFANA_URL` with your instance URL (e.g. `https://myinstance.grafana.net`). See [Usage](#usage) for more installation options including Docker, binary, and Helm.

## Requirements

- **Grafana version 9.0 or later** is required for full functionality. Some features, particularly datasource-related operations, may not work correctly with earlier versions due to missing API endpoints.

## Features

_The following features are currently available in MCP server. This list is for informational purposes only and does not represent a roadmap or commitment to future features._

### Dashboards

- **Search for dashboards:** Find dashboards by title, folder UID, tag, or starred status
- **Get dashboard by UID:** Retrieve full dashboard details using its unique identifier. Pass optional `version` to load a saved snapshot instead of the current dashboard. _Warning: Large dashboards can consume significant context window space._
- **List dashboard versions:** List saved versions of a dashboard as compact metadata (version number, author, timestamp, save message)
- **Get dashboard summary:** Get a compact overview of a dashboard including title, panel count, panel types, variables, and metadata without the full JSON to minimize context window usage
- **Get dashboard property:** Extract specific parts of a dashboard using JSONPath expressions (e.g., `$.title`, `$.panels[*].title`) to fetch only needed data and reduce context window consumption
- **Update or create a dashboard:** Modify existing dashboards or create new ones. _Warning: Requires full dashboard JSON which can consume large amounts of context window space._
- **Patch dashboard:** Apply specific changes to a dashboard without requiring the full JSON, significantly reducing context window usage for targeted modifications
- **Get panel queries and datasource info:** Get the title, query string, and datasource information (including UID and type, if available) from every panel in a dashboard

### Notebooks

Grafana notebooks combine notes, queries, and visualizations in one investigation document. The notebook tools call the notebooks API in the dashboard API group, so they need the `notebooks:*` scope and the `dashboard.notebooks` feature toggle to be enabled in Grafana. Notebooks are a public preview in Grafana 13.3 and later.

> **Note:** Notebook tools are **disabled by default** because they need a feature toggle most instances don't have on. To enable them, add `notebooks` to your `--enabled-tools` flag.

- **List notebooks:** List notebooks with their UID, title, tags, cell count, and URL
- **Search notebooks:** Find notebooks by title text
- **Get notebook by UID:** Retrieve a full notebook resource, including its spec
- **Export notebook as PDF:** Render a notebook the way the UI's export does, through Grafana's image renderer, and return the PDF (needs the image renderer service)
- **Create notebook:** Create a notebook with a title, optional tags, and optional Markdown and code cells in document order
- **Update notebook:** Replace a notebook's spec, keeping its labels and annotations, and optionally fail instead of overwriting a notebook that changed since it was read
- **Delete notebook:** Delete a notebook by its UID

### Run Panel Query

> **Note:** Run panel query tools are **disabled by default**. To enable them, add `runpanelquery` to your `--enabled-tools` flag.

- **Run panel query:** Execute a dashboard panel's query with custom time ranges and variable overrides. Infinity panels run when the query uses the `backend` or `jq-backend` parser (Google Sheets queries always do); the default `simple` parser and the UQL and GROQ parsers work only in the browser. Neo4j panels on the `kniepdennis-neo4j-datasource` plugin run their Cypher query through the plugin, which opens read-only sessions. Elasticsearch panels interpolate variables in the Lucene query with the `lucene` format, as Grafana does, and auto date histograms use the same interval as `$__interval`. Zabbix panels on the `alexanderzobnin-zabbix-datasource` plugin run metrics, item ID and multi-metric table queries, the types the plugin backend runs; problems, triggers, text and services queries run only in the browser. Alias functions are applied in the browser too, so series keep their Zabbix item names.

#### Context Window Management

The dashboard tools now include several strategies to manage context window usage effectively ([issue #101](https://github.com/grafana/mcp-grafana/issues/101)):

- **Use `get_dashboard_summary`** for dashboard overview and planning modifications
- **Use `get_dashboard_property`** with JSONPath when you only need specific dashboard parts
- **Avoid `get_dashboard_by_uid`** unless you specifically need the complete dashboard JSON

### Datasources

- **List and fetch datasource information:** View all configured datasources and retrieve detailed information about each.
  - _Supported datasource types: Prometheus, Loki, ClickHouse, CloudWatch, Elasticsearch, OpenSearch, Snowflake, Athena._
- **Datasource resources:** Each datasource you can access is also exposed as an MCP resource at `grafana://datasources/{uid}`, so you can attach one to a conversation directly (for example with `@` in Claude Code) instead of the model looking it up. Disabled along with the datasource tools.

### Query Schema

- **Get query schema:** Describe the query object a datasource takes in `/api/ds/query`, for any datasource type. The fields come from the plugin itself where possible: the TypeScript of its query type, read from the source map of its frontend bundle, or the query definitions that plugins built on Grafana's declarative plugin framework serve. A few types whose bundle does not carry the query (Prometheus, Loki, the SQL datasources and others) have notes written for them. The result also shows up to three queries for the datasource from dashboards on the instance. With this tool listed, a `query_datasource` query that returns no rows gets a note pointing at it, since an unknown field usually gives no rows rather than an error.

### Prometheus Querying

- **Query Prometheus:** Execute PromQL queries (supports both instant and range metric queries) against Prometheus datasources.
- **Query Prometheus metadata:** Retrieve metric metadata, metric names, label names, and label values from Prometheus datasources.
- **Query histogram percentiles:** Calculate histogram percentile values (p50, p90, p95, p99) using histogram_quantile.

### Loki Querying

- **Query Loki logs and metrics:** Run both log queries and metric queries using LogQL against Loki datasources.
- **Query Loki metadata:** Retrieve label names, label values, and stream statistics from Loki datasources.
- **Query Loki patterns:** Retrieve log patterns detected by Loki to identify common log structures and anomalies.

### InfluxDB Querying

> **Note:** InfluxDB tools are **disabled by default**. To enable them, add `influxdb` to your `--enabled-tools` flag.

- **Query InfluxDB:** Execute queries against InfluxDB datasources using either InfluxQL (v1.x) or Flux (v2.x). The dialect is inferred from the datasource configuration, or can be set explicitly via the `dialect` parameter.

### SQL Datasource Querying

> **Note:** SQL tools are **disabled by default**. To enable them, add `sql` to your `--enabled-tools` flag. Back-compat aliases `clickhouse`, `snowflake`, and `athena` also work.

Unified SQL tools support **ClickHouse, Snowflake, Athena, MySQL, PostgreSQL, MSSQL, BigQuery, and Trino** through a single set of tools. Queries go through Grafana's datasource plugins, so authentication is handled by datasource configuration — credentials are never seen by the MCP server.

- **List databases/schemas/catalogs:** Discover organizational units for a SQL datasource. For Athena, omit catalog to list catalogs, or pass a catalog to list databases.
- **List tables:** List tables in a database or schema with metadata (row counts, sizes where available).
- **Describe table schema:** Get column names, types, nullability, defaults, and comments.
- **Query SQL:** Execute SQL queries with datasource-specific macro substitution (`$__timeFilter(col)`, `$__from/$__to`, `$__interval`, `${varname}`), automatic limit enforcement, and template variable support.

For **BigQuery**, configure the `grafana-bigquery-datasource` plugin in Grafana. Discovery uses `database` for the project and `schema` for the dataset. If `database` is omitted, the project defaults to datasource `defaultProject`, then the plugin's `/defaultProjects` endpoint (including GCE project discovery). Metadata is fetched through APIs only, without query jobs or table scans. Column descriptions and nested types are included; the plugin omits table descriptions/types, column nullability, and defaults.

BigQuery queries require qualified table references such as `` `my-project.my_dataset.fct_events` `` and use the datasource's billing project. Optional `location` defaults to datasource `processingLocation`. Use `${name:sqlstring}` for escaped string variables. Row limits do not limit bytes scanned or query costs.

For **Trino**, configure the `trino-datasource` plugin in Grafana and use qualified names such as `tpch.tiny.orders` in queries. Omit `catalog` from `list_sql_databases` to discover catalogs, or pass it to list schemas. Pass `catalog` to `list_sql_tables` and `describe_sql_table`. Describing a table also requires `schema`.

Trino's `query_sql` caps returned rows at 1,000 even with `FETCH … WITH TIES`. An explicit `limit` can lower the cap, including for `SHOW` statements.

### CloudWatch Querying

> **Note:** CloudWatch tools are **disabled by default**. To enable them, add `cloudwatch` to your `--enabled-tools` flag.

- **List CloudWatch namespaces:** Discover available AWS CloudWatch namespaces.
- **List CloudWatch metrics:** List metrics available in a specific namespace.
- **List CloudWatch dimensions:** Get dimensions for filtering metric queries.
- **Query CloudWatch:** Execute CloudWatch metric queries with time range support.
- **List CloudWatch log groups:** Discover log groups, optionally filtered by name prefix.
- **List CloudWatch log group fields:** Discover the fields available in a log group.
- **Query CloudWatch Logs:** Run CloudWatch Logs Insights queries across one or more log groups.

### X-Ray Querying

> **Note:** X-Ray tools are **disabled by default**. To enable them, add `xray` to your `--enabled-tools` flag. Requires the [AWS X-Ray datasource plugin](https://grafana.com/grafana/plugins/grafana-x-ray-datasource/) (`grafana-x-ray-datasource`); AWS authentication is handled by the datasource configuration.

- **Search X-Ray traces:** Find traces with an X-Ray filter expression (e.g. `service("checkout") AND fault = true`) and a time range; returns the newest matches with duration and HTTP method, URL and status.
- **Get X-Ray trace:** Fetch one trace by X-Ray or W3C ID as a tree of segments and subsegments, with timings, HTTP status, error/fault/throttle flags and exception messages.

### Google Cloud Logging Querying

> **Note:** Google Cloud Logging tools are **disabled by default**. To enable them, add `cloudlogging` to your `--enabled-tools` flag. Requires the [Google Cloud Logging datasource plugin](https://grafana.com/grafana/plugins/googlecloud-logging-datasource/) (`googlecloud-logging-datasource`) version 1.8.0 or later, which needs Grafana 11.2+. Older plugin versions return a different response layout and `query_cloud_logging` reports an error asking for an upgrade.

- **List Cloud Logging projects:** Discover the GCP project IDs the datasource can read logs from.
- **List Cloud Logging buckets and views:** Discover log buckets and log views to scope a query.
- **Query Cloud Logging:** Run Cloud Logging query language filters (e.g. `resource.type="k8s_container" AND severity>=ERROR`) with time range and limit; returns entries newest-first with severity, body, labels, and trace ID. GCP authentication is handled by the datasource configuration.

### Azure Monitor Querying

> **Note:** Azure Monitor tools are **disabled by default**. To enable them, add `azuremonitor` to your `--enabled-tools` flag. They query through an Azure Monitor datasource (`grafana-azure-monitor-datasource`); Azure authentication is handled by the datasource configuration.

- **Query Azure Log Analytics:** Run KQL against one or more Log Analytics workspaces or resources with time range and limit; returns columns and rows.
- **Query Azure Resource Graph:** Run Resource Graph KQL to inventory Azure resources and their current state across subscriptions.
- **Query Azure Monitor Metrics:** Query one metric for one Azure resource through the ARM Metrics endpoint (with Metrics Batch disabled) to retrieve up to 1,000 samples.

### Graphite Querying

> **Note:** Graphite tools are **disabled by default**. To enable them, add `graphite` to your `--enabled-tools` flag.

- **Query Graphite:** Execute Graphite render API queries against a Graphite datasource.
- **List Graphite metrics:** Browse and discover Graphite metric paths.
- **List Graphite tags:** List available Graphite tags and tag values.
- **Query Graphite density:** Query Graphite metric density for a given pattern.

### Elasticsearch/OpenSearch Querying

> **Note:** Elasticsearch/OpenSearch tools are **disabled by default**. To enable them, add `elasticsearch` to your `--enabled-tools` flag.

- **Query Elasticsearch/OpenSearch:** Execute search queries against Elasticsearch or OpenSearch datasources using either Lucene query syntax or Elasticsearch Query DSL. Supports filtering by time range and retrieving logs, metrics, or any indexed data. Returns documents with their index, ID, source fields, and optional relevance score.

### Quickwit Querying

> **Note:** Quickwit tools are **disabled by default**. To enable them, add `quickwit` to your `--enabled-tools` flag.

- **Query Quickwit:** Execute search queries against Quickwit datasources using Lucene query syntax or partial Elasticsearch-compatible Query DSL. Supports filtering by time range and retrieving logs or other indexed documents. Returns documents with their index, ID, source fields, and optional relevance score.

### Agent Observability

> **Note:** Agent Observability tools are **disabled by default** and work only in Grafana Cloud. To enable them, add `agento11y` to your `--enabled-tools` flag.

- **List and search conversations:** List recent LLM conversations or search them with a filter expression (model, provider, agent, status, error type, eval results, and more) over a time range. Search results include error counts, rating summaries, evaluation summaries, and trace IDs.
- **Get conversation detail:** Fetch a single conversation with all its generations, including prompts and outputs.
- **Get generation detail and scores:** Fetch a single generation by ID, and its evaluation scores (evaluator, score key, value, passed, explanation).
- **Read the agent catalog:** List the agents that send telemetry, fetch one agent version in full (complete system prompt, every tool with its JSON schema, and the models it ran on), walk an agent's version history, and compare evaluation score aggregates per version. Effective versions are `sha256:` hashes that a tool change never affects; for an agent that reports no version of its own they hash the system prompt, so a prompt edit mints a new version. Catalog and version rows carry a `token_estimate`, which is worth checking before fetching a full prompt.
- **Inspect evaluators and templates:** Read the evaluators a score came from, the templates they were derived from, and the judge providers and models available to LLM-judge evaluators. With write tools enabled, also create, fork, test, and delete evaluators.
- **Inspect eval rules and guards:** Read the asynchronous eval rules that bind evaluators to production traffic, and the guards (hook rules) that run inline and can warn or deny. With write tools enabled, also create, update, preview, and delete them. Writes and the non-persisting `preview_rule` and `test_evaluator` operations need the `grafana-agento11y-app.eval:write` permission, granted by the Agento11y Admin role.
- **Curate saved conversations and collections:** Read the saved conversations (bookmarks that give a conversation a stable ID, name, and tags) and the collections that group them, including each collection's member count and the collections embedded in every saved-conversation row. With write tools enabled, also bookmark a conversation, create and edit collections, and add or remove members. These writes need the same `grafana-agento11y-app.eval:write` permission.
- **Read and edit test suites:** List the versioned test suites that offline experiments run against, read one with its full version history, and page through the test cases of a version. With write tools enabled, also create a suite, rename or retag it, open a draft version, publish it, and write or delete its test cases. A published version is frozen, so an edit means opening a new draft. These writes need `grafana-agento11y-app.eval:write`.
- **Read offline experiments:** List the evaluation runs over a test suite and read one with its headline pass rate, cost, and token totals. Drill down through a per-test-case report to trials, their scores with each judge's explanation, and their artifact metadata. With write tools enabled, also rename or retag an experiment and cancel a running one, which need `grafana-agento11y-app.eval:write`. Experiments are created by SDK runners, not by this tool.

### Grafana Assistant

> **Note:** Assistant tools are **disabled by default** and require the [Grafana Assistant](https://grafana.com/docs/grafana-cloud/machine-learning/assistant/) plugin (`grafana-assistant-app`) to be installed on the target Grafana instance. They are also **write tools** (the assistant may mutate stack state), so they are skipped when `--disable-write` is set. To enable them, add `assistant` to your `--enabled-tools` flag.

- **Ask the assistant:** Send a natural-language prompt to Grafana Assistant and wait for the full text reply. The assistant may use tools, metrics, logs, and other stack context—broader than firing one isolated data-source query. Pass the returned `contextId` back in a follow-up call to continue the same conversation. Complex tasks can take several minutes; the call blocks until the reply is done or the request times out (5 minutes).

### Database Observability

> **Note:** [Database Observability](https://grafana.com/docs/grafana-cloud/observe-and-act/monitor-infrastructure/database-observability/) tools are **disabled by default**. To enable them, add `dbo11y` to your `--enabled-tools` flag.

- **List instances:** List the MySQL and PostgreSQL instances monitored by Database Observability — metadata only (server_id, engine, cloud provider identity, and the collector's own labels such as cluster, environment, service, or team), filterable by instance, engine, engine version, cloud provider, account, region, and any label. A large fleet is cut to a limit (50 by default, up to 200) and the result says how many matched and whether it was cut.
- **Get an instance:** Fetch one instance's current RED rollup (request rate, error ratio, mean latency) plus CPU utilization for AWS instances.
- **Get instance detail:** Fetch one of two kinds of detail for an instance, selected via an `operation` parameter — `sessions` (connection count, the engine's connection limit, and for Postgres a breakdown by session state and the age of the oldest open transaction) or `wait_events` (where the instance spent time waiting across all its queries, one row per category and event, dominant cause first).
- **List top queries:** List an instance's statements ranked by database load, with normalized SQL text and per-query RED figures and rows examined. The time range sets how much the figures cover.
- **Get query detail:** Fetch one of five kinds of detail for a query, selected via an `operation` parameter — `samples` (most recent captured executions, with engine-specific detail like rows examined and lock time; SQL text is redacted by the collector unless redaction was disabled on it), `explain_plan` (most recently captured execution plan; "not found" is an ordinary outcome for a healthy query, since plans are sampled, and a wider time range looks further back), `wait_events` (wait-time breakdown by category, dominant cause first), `schema` (columns, indexes, foreign keys, and CREATE DDL where captured, for every table the query touches), or `timeline` (calls, mean latency, and error rate across the time range, each point stamped with the end of its window, to show when a query changed).
- **List recommendations:** List the recommendations raised about monitored instances and queries — what fired, where, how severe it is, whether it is still firing, and when — filterable by status, severity, category, type, scope, and by instance (service, server_id, account, region) or query. A recommendation has no id: it is found by its type and service. Optionally add authored guidance (`content`), the PromQL behind each one (`queries`), and tool calls that follow one up (`next_steps`).

These tools read Prometheus and, for the log-backed ones (a statement's SQL text, query samples, explain plans, schema and wait events), Loki, through the default Grafana Cloud data sources (`grafanacloud-prom` and `grafanacloud-logs`); pass `datasource` or `loki` to read from different ones. Time ranges take RFC3339, Unix milliseconds, or a relative expression like `now-1h`.

### Error Tracking

> **Note:** Error Tracking tools are **disabled by default**. To enable them, add `errortracking` to your `--enabled-tools` flag. They need a stack with Grafana Error Tracking.

- **Read projects:** List projects, fetch one, and read its event timeline, releases, environments, transactions, and custom fields. A release's status shows its new, regressed, and busiest errors. Project lists leave out the DSN.
- **Read errors:** List errors with filters for status, review state, assignee, release, environment, custom field, text, and time range, in one project or across all projects, and across all projects also each project's events over time. Summarize the period against the one before it, and inspect one error with its releases and latest event. Also read an error's timeline, fields, activity, assignees, and events.
- **Read source maps:** List a project's source maps and check, for a release, whether the method names of each map are ready.
- **Read heatmaps:** List heatmaps and read a heatmap's event counts per custom field value and per day, or per hour of one day. Split one cell's count across the heatmap's projects.
- **Write:** With write tools enabled, also create and update projects, change the status of several errors at once, mark them reviewed, assign them, comment on them, delete a release's source maps, and create, update, and delete heatmaps. Upload source maps with gcx instead.

### Incidents

- **Search, create, and update incidents:** Manage incidents in Grafana Incident, including searching, creating, adding activities, and reading or setting custom fields.
- **Incident resources:** Active incidents that started in the last 30 days are also exposed as MCP resources at `grafana://irm/incidents/{id}`, so you can attach one to a conversation directly (for example with `@` in Claude Code). Disabled along with the incident tools.

### Alerting

- **List and fetch alert rule information:** View alert rules and their statuses (firing/normal/error/etc.) in Grafana. Supports both Grafana-managed rules and datasource-managed rules from Prometheus or Loki datasources.
- **Create and update alert rules:** Create new alert rules or modify existing ones.
- **Delete alert rules:** Remove alert rules by UID.
- **Manage alerting routing:** View notification policies, contact points, and time intervals. Supports both Grafana-managed contact points and receivers from external Alertmanager datasources (Prometheus Alertmanager, Mimir, Cortex).

### Grafana OnCall

- **List and manage schedules:** View and manage on-call schedules in Grafana OnCall.
- **Get shift details:** Retrieve detailed information about specific on-call shifts.
- **Get current on-call users:** See which users are currently on call for a schedule.
- **List teams and users:** View all OnCall teams and users.
- **List alert groups:** View and filter alert groups from Grafana OnCall by various criteria including state, integration, labels, and time range.
- **Get alert group details:** Retrieve detailed information about a specific alert group by its ID.

### Admin

> **Note:** Admin tools are **disabled by default**. To enable them, include `admin` in your `--enabled-tools` flag.
- **List teams:** View all configured teams in Grafana.
- **List Users:** View all users in an organization in Grafana.
- **List all roles:** List all Grafana roles, with an optional filter for delegatable roles.
- **Get role details:** Get details for a specific Grafana role by UID.
- **List assignments for a role:** List all users, teams, and service accounts assigned to a role.
- **List roles for users:** List all roles assigned to one or more users.
- **List roles for teams:** List all roles assigned to one or more teams.
- **List permissions for a resource:** List all permissions defined for a specific resource (dashboard, datasource, folder, etc.).
- **Describe a Grafana resource:** List available permissions and assignment capabilities for a resource type.

### User

- **User info:** Get the current Grafana identity — login, email, name, whether it is a Grafana (server) admin, the current organization, and the organizations the credential can access (with roles). Use it to discover valid `orgId` values for [multi-organization](#multi-organization-support) requests.

### Navigation

- **Generate deeplinks:** Create accurate deeplink URLs for Grafana resources instead of relying on LLM URL guessing.
  - **Dashboard links:** Generate direct links to dashboards using their UID (e.g., `http://localhost:3000/d/dashboard-uid`)
  - **Panel links:** Create links to specific panels within dashboards with viewPanel parameter (e.g., `http://localhost:3000/d/dashboard-uid?viewPanel=5`)
  - **Explore links:** Generate links to Grafana Explore with pre-configured datasources (e.g., `http://localhost:3000/explore?schemaVersion=1&panes={"a":{"datasource":"prometheus-uid"}}`). Grafana below 10.2 does not understand `panes`, so the legacy `?left={...}` format is emitted for those versions instead.
  - **Time range support:** Add time range parameters to links (`from=now-1h&to=now`)
  - **Custom parameters:** Include additional query parameters like dashboard variables or refresh intervals

### Annotations

- **Get Annotations:** Query annotations with filters. Supports time range, dashboard UID, tags, and match mode.
- **Create Annotation:** Create a new annotation on a dashboard or panel.
- **Create Graphite Annotation:** Create annotations using Graphite format (`what`, `when`, `tags`, `data`).
- **Update Annotation:** Replace all fields of an existing annotation (full update).
- **Patch Annotation:** Update only specific fields of an annotation (partial update).
- **Delete Annotation:** Permanently delete an annotation by ID.
- **Get Annotation Tags:** List available annotation tags with optional filtering.

### Snapshots

- **List snapshots:** List dashboard snapshots with optional query and limit filters.
- **Get snapshot:** Retrieve snapshot metadata and dashboard payload by snapshot key.
- **Create snapshot:** Create a dashboard snapshot from a full dashboard payload, with optional expiration and external snapshot options.
- **Delete snapshot:** Delete a snapshot by snapshot key.

### Rendering

- **Get panel or dashboard image:** Render a Grafana dashboard panel or full dashboard as a PNG image. Returns the image as base64 encoded data for use in reports, alerts, or presentations. Defaults to 1000×750 CSS pixels for a panel or 1200×900 for a full dashboard, both at scale 1. Explore defaults to 1000×1000 at scale 1. Dimensions are subject to the image renderer's viewport limits. Supports customizing dimensions, time range, theme, scale, and dashboard variables. Also supports rendering not-yet-applied dashboards from a provisioning repository branch (e.g. a git-sync PR preview) via the optional `provisioningPreview` parameter.
  - _Note: Requires the [Grafana Image Renderer](https://grafana.com/docs/grafana/latest/setup-grafana/image-rendering/) service to be installed and configured._

### Provisioning

- **List provisioning repositories:** List provisioning repositories configured for this Grafana instance (e.g. git-sync sources), returning each repository's slug along with its source URL, branch, path, sync state, and health.
- **Validate provisioning file:** Dry-run-apply a file from a provisioning repository at a given branch or commit. Returns whether it would be accepted, the resource action (create/update), the target resource type, and any structured validation errors — the same admission surface Grafana's PR commenter uses.

The list of tools is configurable, so you can choose which tools you want to make available to the MCP client.
This is useful if you don't use certain functionality or if you don't want to take up too much of the context window.
To disable a category of tools, use the `--disable-<category>` flag when starting the server. For example, to disable
the OnCall tools, use `--disable-oncall`, or to disable navigation deeplink generation, use `--disable-navigation`.


#### RBAC Permissions

Each tool requires specific RBAC permissions to function properly. When creating a service account for the MCP server, ensure it has the necessary permissions based on which tools you plan to use. The permissions listed are the minimum required actions - you may also need appropriate scopes (e.g., `datasources:*`, `dashboards:*`, `folders:*`) depending on your use case.

Tip: If you're not familiar with Grafana RBAC or you want a quicker, simpler setup instead of configuring many granular scopes, you can assign a built-in role such as `Editor` to the service account. The `Editor` role grants broad read/write access that will allow most MCP server operations; it is less granular (and therefore less restrictive) than manually-applied scopes, so use it only when convenience is more important than strict least-privilege access.

**Note:** OnCall and other plugin-backed tools are authorized by plugin actions such as `grafana-irm-app.schedules:read`. The basic Viewer role includes the read actions and Editor the write actions. Incident tools need only `plugins.app:access`; IRM authorizes incident actions by basic role.

Actions in `group/resource:verb` form, such as `dashboard.grafana.app/dashboards:get`, apply only to on-behalf-of access tokens. A service account needs only the other actions listed.

For more information about Grafana RBAC, see the [official documentation](https://grafana.com/docs/grafana/latest/administration/roles-and-permissions/access-control/).

#### RBAC Scopes

Scopes define the specific resources that permissions apply to. Each action requires both the appropriate permission and scope combination.

**Common Scope Patterns:**

- **Broad access:** Use `*` wildcards for organization-wide access

  - `datasources:*` - Access to all datasources
  - `dashboards:*` - Access to all dashboards
  - `folders:*` - Access to all folders
  - `teams:*` - Access to all teams

- **Limited access:** Use specific UIDs or IDs to restrict access to individual resources
  - `datasources:uid:prometheus-uid` - Access only to a specific Prometheus datasource
  - `dashboards:uid:abc123` - Access only to dashboard with UID `abc123`
  - `folders:uid:xyz789` - Access only to folder with UID `xyz789`
  - `teams:id:5` - Access only to team with ID `5`
  - `global.users:id:123` - Access only to user with ID `123`

**Examples:**

- **Full MCP server access:** Grant broad permissions for all tools

  ```
  datasources:* (datasources:read, datasources:query)
  dashboards:* (dashboards:read, dashboards:create, dashboards:write)
  folders:* (for dashboard creation and alert rules)
  teams:* (teams:read)
  global.users:* (users:read)
  ```

- **Limited datasource access:** Only query specific Prometheus and Loki instances

  ```
  datasources:uid:prometheus-prod (datasources:query)
  datasources:uid:loki-prod (datasources:query)
  ```

- **Dashboard-specific access:** Read only specific dashboards
  ```
  dashboards:uid:monitoring-dashboard (dashboards:read)
  dashboards:uid:alerts-dashboard (dashboards:read)
  ```

### Tools

| Tool                                | Category                  | Description                                                                                                                                                   | Required RBAC Permissions                                                                                                                                                                                                                                                                                                                                                                        | Required Scopes                                               |
| ----------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------- |
| `list_teams`                        | Admin*                    | List all teams                                                                                                                                                | `teams:read`                                                                                                                                                                                                                                                                                                                                                                                     | `teams:*` or `teams:id:1`                                     |
| `list_users_by_org`                 | Admin*                    | List users in an organization, with search and pagination                                                                                                     | `org.users:read`                                                                                                                                                                                                                                                                                                                                                                                 | `global.users:*` or `global.users:id:123`                     |
| `list_all_roles`                    | Admin*                    | List all Grafana roles                                                                                                                                        | `roles:read`                                                                                                                                                                                                                                                                                                                                                                                     | `roles:*`                                                     |
| `get_role_details`                  | Admin*                    | Get details for a Grafana role                                                                                                                                | `roles:read`                                                                                                                                                                                                                                                                                                                                                                                     | `roles:uid:editor`                                            |
| `get_role_assignments`              | Admin*                    | List assignments for a role                                                                                                                                   | `roles:read`, `teams.roles:read`, `users.roles:read`                                                                                                                                                                                                                                                                                                                                             | `roles:uid:editor`                                            |
| `list_user_roles`                   | Admin*                    | List roles for users                                                                                                                                          | `users.roles:read`                                                                                                                                                                                                                                                                                                                                                                               | `global.users:id:123`                                         |
| `list_team_roles`                   | Admin*                    | List roles for teams                                                                                                                                          | `teams.roles:read`                                                                                                                                                                                                                                                                                                                                                                               | `teams:id:7`                                                  |
| `get_resource_permissions`          | Admin*                    | List permissions for a resource                                                                                                                               | `dashboards.permissions:read`, `datasources.permissions:read`, `folders.permissions:read`, `serviceaccounts.permissions:read`, `teams.permissions:read`, `users.permissions:read`                                                                                                                                                                                                                | `dashboards:uid:abcd1234`                                     |
| `get_resource_description`          | Admin*                    | Describe a Grafana resource type                                                                                                                              | `dashboards.permissions:read`, `datasources.permissions:read`, `folders.permissions:read`, `serviceaccounts.permissions:read`, `teams.permissions:read`, `users.permissions:read`                                                                                                                                                                                                                | `dashboards:*`                                                |
| `user_info`                         | User                      | Current identity, capabilities, and accessible organizations                                                                                                  | None                                                                                                                                                                                                                                                                                                                                                                                             | —                                                             |
| `search_dashboards`                 | Search                    | Search for dashboards by query, folder UID, folder path, tag, or starred                                                                                      | `dashboards:read`, `folders:read`                                                                                                                                                                                                                                                                                                                                                                | `dashboards:*` or `dashboards:uid:abc123`                     |
| `search_folders`                    | Search                    | Search for folders by title                                                                                                                                   | `folders:read`                                                                                                                                                                                                                                                                                                                                                                                   | `folders:*` or `folders:uid:xyz789`                           |
| `get_dashboard_by_uid`              | Dashboard                 | Get a dashboard by uid, optionally a saved version                                                                                                            | `dashboard.grafana.app/dashboards:get`, `dashboards:read`, `dashboards:write`                                                                                                                                                                                                                                                                                                                    | `dashboards:uid:abc123`                                       |
| `list_dashboard_versions`           | Dashboard                 | List saved versions of a dashboard (version, author, time, message)                                                                                           | `dashboards:read`, `dashboards:write`                                                                                                                                                                                                                                                                                                                                                            | `dashboards:uid:abc123`                                       |
| `update_dashboard`                  | Dashboard                 | Update or create a new dashboard                                                                                                                              | `dashboard.grafana.app/dashboards:create`, `dashboard.grafana.app/dashboards:get`, `dashboard.grafana.app/dashboards:update`, `dashboards:create`, `dashboards:read`, `dashboards:write`, `folders:read`                                                                                                                                                                                         | `dashboards:*`, `folders:*` or `folders:uid:xyz789`           |
| `get_dashboard_panel_queries`       | Dashboard                 | Get panel title, queries, datasource UID and type from a dashboard                                                                                            | `dashboard.grafana.app/dashboards:get`, `dashboards:read`, `library.panels:read`                                                                                                                                                                                                                                                                                                                 | `dashboards:uid:abc123`                                       |
| `run_panel_query`                   | RunPanelQuery*            | Execute one or more dashboard panel queries                                                                                                                   | `dashboard.grafana.app/dashboards:get`, `dashboards:read`, `datasources:query`, `datasources:read`, `library.panels:read`                                                                                                                                                                                                                                                                        | `dashboards:uid:*`, `datasources:uid:*`                       |
| `get_dashboard_property`            | Dashboard                 | Extract specific parts of a dashboard using JSONPath expressions                                                                                              | `dashboard.grafana.app/dashboards:get`, `dashboards:read`                                                                                                                                                                                                                                                                                                                                        | `dashboards:uid:abc123`                                       |
| `get_dashboard_summary`             | Dashboard                 | Get a compact summary of a dashboard without full JSON                                                                                                        | `dashboard.grafana.app/dashboards:get`, `dashboards:read`                                                                                                                                                                                                                                                                                                                                        | `dashboards:uid:abc123`                                       |
| `create_folder`                     | Dashboard                 | Create a folder                                                                                                                                               | `folders:create`, `folders:read`, `folders:write`                                                                                                                                                                                                                                                                                                                                                | `folders:*`                                                   |
| `list_notebooks`                    | Notebook*                 | List notebooks with title, tags, cell count and URL                                                                                                           | `dashboard.grafana.app/notebooks:list`, `notebooks:read`                                                                                                                                                                                                                                                                                                                                         | `notebooks:*`                                                 |
| `search_notebooks`                  | Notebook*                 | Search notebooks by title text                                                                                                                                | `dashboard.grafana.app/notebooks:list`, `notebooks:read`                                                                                                                                                                                                                                                                                                                                         | `notebooks:*`                                                 |
| `get_notebook_by_uid`               | Notebook*                 | Get a notebook resource including its spec                                                                                                                    | `dashboard.grafana.app/notebooks:get`, `notebooks:read`                                                                                                                                                                                                                                                                                                                                          | `notebooks:*`                                                 |
| `render_notebook_pdf`               | Notebook*                 | Export a notebook as a PDF via Grafana's image renderer                                                                                                       | `dashboard.grafana.app/notebooks:get`, `notebooks:read`                                                                                                                                                                                                                                                                                                                                          | `notebooks:*`                                                 |
| `create_notebook`                   | Notebook*                 | Create a notebook with Markdown and code cells                                                                                                                | `dashboard.grafana.app/notebooks:create`, `notebooks:create`                                                                                                                                                                                                                                                                                                                                     | `notebooks:*`                                                 |
| `update_notebook`                   | Notebook*                 | Update a notebook, by replacing its spec or with patch operations, preserving labels and annotations, with optional conflict detection                        | `dashboard.grafana.app/notebooks:get`, `dashboard.grafana.app/notebooks:update`, `notebooks:read`, `notebooks:write`                                                                                                                                                                                                                                                                             | `notebooks:*`                                                 |
| `delete_notebook`                   | Notebook*                 | Delete a notebook by UID                                                                                                                                      | `dashboard.grafana.app/notebooks:delete`, `notebooks:delete`                                                                                                                                                                                                                                                                                                                                     | `notebooks:*`                                                 |
| `list_datasources`                  | Datasources               | List datasources                                                                                                                                              | `datasources:read`                                                                                                                                                                                                                                                                                                                                                                               | `datasources:*`                                               |
| `get_datasource`                    | Datasources               | Get a datasource by UID or name                                                                                                                               | `datasources:read`                                                                                                                                                                                                                                                                                                                                                                               | `datasources:uid:prometheus-uid`                              |
| `check_datasources_health`          | Datasources               | Check the health of one or more datasources                                                                                                                   | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `create_datasource`                 | Datasources               | Create a datasource                                                                                                                                           | `datasources:create`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                         | `datasources:*`                                               |
| `update_datasource`                 | Datasources               | Update a datasource                                                                                                                                           | `datasources:read`, `datasources:write`                                                                                                                                                                                                                                                                                                                                                          | `datasources:*` or `datasources:uid:abc123`                   |
| `get_query_schema`                  | Examples                  | Describe the query object of a datasource                                                                                                                     | `datasources:read`                                                                                                                                                                                                                                                                                                                                                                               | `datasources:*`                                               |
| `query_datasource`                  | Data source queries       | Return datasource values without opening a chart                                                                                                              | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:prometheus-uid`                              |
| `query_prometheus`                  | Prometheus                | Query metrics using PromQL without opening a chart                                                                                                            | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:prometheus-uid`                              |
| `render_grafana_app`                | Rendering                 | Run an enabled query tool and display its result in the interactive Grafana App                                                                               | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:*` or `datasources:uid:<uid>`                    |
| `save_chart`                        | Rendering                 | Save a chart of the Grafana App to a dashboard as a new panel                                                                                                 | `dashboard.grafana.app/dashboards:create`, `dashboard.grafana.app/dashboards:get`, `dashboard.grafana.app/dashboards:update`, `dashboard.grafana.app/notebooks:create`, `dashboard.grafana.app/notebooks:get`, `dashboard.grafana.app/notebooks:update`, `dashboards:create`, `dashboards:read`, `dashboards:write`, `datasources:read`, `notebooks:create`, `notebooks:read`, `notebooks:write` | `dashboards:*`, `folders:*` or `folders:uid:xyz789`           |
| `get_chart_options`                 | Rendering                 | List the options of one chart of the Grafana App                                                                                                              | None                                                                                                                                                                                                                                                                                                                                                                                             | N/A                                                           |
| `list_prometheus_metric_metadata`   | Prometheus                | List metric metadata                                                                                                                                          | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:prometheus-uid`                              |
| `list_prometheus_metric_names`      | Prometheus                | List available metric names                                                                                                                                   | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:prometheus-uid`                              |
| `list_prometheus_label_names`       | Prometheus                | List label names matching a selector                                                                                                                          | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:prometheus-uid`                              |
| `list_prometheus_label_values`      | Prometheus                | List values for a specific label                                                                                                                              | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:prometheus-uid`                              |
| `query_prometheus_histogram`        | Prometheus                | Calculate histogram percentile values                                                                                                                         | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:prometheus-uid`                              |
| `list_incidents`                    | Incident                  | List incidents in Grafana Incident, optionally with their custom field values                                                                                 | `plugins.app:access`                                                                                                                                                                                                                                                                                                                                                                             | N/A                                                           |
| `create_incident`                   | Incident                  | Create an incident in Grafana Incident, optionally setting custom fields                                                                                      | `plugins.app:access`                                                                                                                                                                                                                                                                                                                                                                             | N/A                                                           |
| `add_activity_to_incident`          | Incident                  | Add an activity item to an incident in Grafana Incident                                                                                                       | `plugins.app:access`                                                                                                                                                                                                                                                                                                                                                                             | N/A                                                           |
| `update_incident`                   | Incident                  | Update an incident in Grafana Incident (status, severity, title, or custom fields)                                                                            | `plugins.app:access`                                                                                                                                                                                                                                                                                                                                                                             | N/A                                                           |
| `get_incident`                      | Incident                  | Get a single incident by ID, including its custom fields                                                                                                      | `plugins.app:access`                                                                                                                                                                                                                                                                                                                                                                             | N/A                                                           |
| `list_incident_custom_fields`       | Incident                  | List the custom fields configured for incidents, with their types and select options                                                                          | `plugins.app:access`                                                                                                                                                                                                                                                                                                                                                                             | N/A                                                           |
| `query_loki_logs`                   | Loki                      | Query and retrieve logs using LogQL (either log or metric queries)                                                                                            | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:loki-uid`                                    |
| `list_loki_label_names`             | Loki                      | List all available label names in logs                                                                                                                        | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:loki-uid`                                    |
| `list_loki_label_values`            | Loki                      | List values for a specific log label                                                                                                                          | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:loki-uid`                                    |
| `query_loki_stats`                  | Loki                      | Get statistics about log streams                                                                                                                              | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:loki-uid`                                    |
| `query_loki_patterns`               | Loki                      | Query detected log patterns to identify common structures                                                                                                     | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:loki-uid`                                    |
| `analyze_loki_labels`               | Loki                      | Audit a Loki label strategy (live or static) and optionally diagnose query performance                                                                        | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:loki-uid`                                    |
| `suggest_loki_alloy_label_config`   | Config                    | Generate an Alloy `loki.process` snippet enforcing approved labels                                                                                            | None                                                                                                                                                                                                                                                                                                                                                                                             | N/A                                                           |
| `query_influxdb`                    | InfluxDB*                 | Query InfluxDB using InfluxQL (v1) or Flux (v2)                                                                                                               | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:influxdb-uid`                                |
| `list_sql_databases`                | SQL*                      | List databases, schemas, or catalogs from a SQL datasource                                                                                                    | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `list_sql_tables`                   | SQL*                      | List tables in a SQL datasource                                                                                                                               | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `describe_sql_table`                | SQL*                      | Get column schema for a table                                                                                                                                 | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `query_sql`                         | SQL*                      | Execute SQL queries with macro substitution                                                                                                                   | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `list_cloudwatch_namespaces`        | CloudWatch*               | List available AWS CloudWatch namespaces                                                                                                                      | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `list_cloudwatch_metrics`           | CloudWatch*               | List metrics in a namespace                                                                                                                                   | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `list_cloudwatch_dimensions`        | CloudWatch*               | List dimensions for a metric                                                                                                                                  | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `list_cloudwatch_dimension_values`  | CloudWatch*               | List values for a dimension key                                                                                                                               | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `query_cloudwatch`                  | CloudWatch*               | Execute CloudWatch metric queries                                                                                                                             | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `list_cloudwatch_log_groups`        | CloudWatch*               | List CloudWatch log groups                                                                                                                                    | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `list_cloudwatch_log_group_fields`  | CloudWatch*               | List fields discovered in a log group                                                                                                                         | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `query_cloudwatch_logs`             | CloudWatch*               | Execute CloudWatch Logs Insights queries                                                                                                                      | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `search_xray_traces`                | X-Ray*                    | Search X-Ray traces with a filter expression                                                                                                                  | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `get_xray_trace`                    | X-Ray*                    | Get an X-Ray trace as a tree of segments                                                                                                                      | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `list_cloud_logging_projects`       | Cloud Logging*            | List GCP projects readable by a Google Cloud Logging datasource                                                                                               | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `list_cloud_logging_buckets`        | Cloud Logging*            | List log buckets in a GCP project                                                                                                                             | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `list_cloud_logging_views`          | Cloud Logging*            | List log views in a log bucket                                                                                                                                | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `query_cloud_logging`               | Cloud Logging*            | Query logs with the Cloud Logging query language                                                                                                              | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `query_azure_log_analytics`         | Azure Monitor*            | Query Azure Log Analytics workspaces with KQL                                                                                                                 | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `query_azure_resource_graph`        | Azure Monitor*            | Query Azure Resource Graph with KQL                                                                                                                           | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `query_azure_monitor_metrics`       | Azure Monitor*            | Query one metric for one Azure resource through the ARM Metrics endpoint                                                                                      | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:*`                                           |
| `query_elasticsearch`               | Elasticsearch/OpenSearch* | Query Elasticsearch or OpenSearch using Lucene syntax or Query DSL                                                                                            | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:datasource-uid`                              |
| `query_quickwit`                    | Quickwit*                 | Query Quickwit using Lucene syntax or Query DSL                                                                                                               | `datasources:query`, `datasources:read`                                                                                                                                                                                                                                                                                                                                                          | `datasources:uid:quickwit-uid`                                |
| `alerting_rules_read`               | Alerting                  | List and inspect alert rules (list, get, versions)                                                                                                            | `alert.rules.external:read`, `alert.rules:read`, `datasources:read`, `folders:read`                                                                                                                                                                                                                                                                                                              | `folders:*` or `folders:uid:alerts-folder`                    |
| `alerting_rules_write`              | Alerting                  | Create, update and delete Grafana-managed rules, or explicitly create datasource-managed rules                                                                | `alert.provisioning.provenance:write`, `alert.rules.external:read`, `alert.rules.external:write`, `alert.rules:create`, `alert.rules:delete`, `alert.rules:read`, `alert.rules:write`, `datasources:read`, `folders:read`                                                                                                                                                                        | `folders:*`, or `datasources:uid:<uid>` for external creation |
| `alerting_manage_routing`           | Alerting                  | Manage notification policies, contact points, and time intervals                                                                                              | `alert.notifications.external:read`, `alert.notifications.receivers:read`, `alert.notifications.routes:read`, `alert.notifications.time-intervals:read`, `alert.notifications:read`, `datasources:query`, `datasources:read`, `notifications.alerting.grafana.app/routingtrees:get`                                                                                                              | Global scope                                                  |
| `alerting_routing_write`            | Alerting                  | Create Grafana-managed contact points by default, or explicitly create external Alertmanager receivers                                                        | `alert.notifications.external:read`, `alert.notifications.external:write`, `alert.notifications.receivers:create`, `alert.provisioning.provenance:write`, `datasources:read`                                                                                                                                                                                                                     | Global, or `datasources:uid:<uid>` for external creation      |
| `alerting_silences_read`            | Alerting                  | List and inspect alerting silences and notification groups (list_notification_groups, list, get)                                                              | `alert.instances:read`, `alert.silences:read`                                                                                                                                                                                                                                                                                                                                                    | Global scope                                                  |
| `alerting_silences_write`           | Alerting                  | Create, update, and expire alerting silences                                                                                                                  | `alert.instances:create`, `alert.instances:read`, `alert.instances:write`, `alert.silences:create`, `alert.silences:read`, `alert.silences:write`                                                                                                                                                                                                                                                | Global scope                                                  |
| `list_oncall_schedules`             | OnCall                    | List schedules from Grafana OnCall                                                                                                                            | `grafana-irm-app.schedules:read`, `grafana-oncall-app.schedules:read`, `plugins.app:access`                                                                                                                                                                                                                                                                                                      | Plugin-specific scopes                                        |
| `get_oncall_shift`                  | OnCall                    | Get details for a specific OnCall shift                                                                                                                       | `grafana-irm-app.schedules:read`, `grafana-oncall-app.schedules:read`, `plugins.app:access`                                                                                                                                                                                                                                                                                                      | Plugin-specific scopes                                        |
| `get_current_oncall_users`          | OnCall                    | Get users currently on-call for a specific schedule                                                                                                           | `grafana-irm-app.schedules:read`, `grafana-irm-app.user-settings:read`, `grafana-oncall-app.schedules:read`, `grafana-oncall-app.user-settings:read`, `plugins.app:access`                                                                                                                                                                                                                       | Plugin-specific scopes                                        |
| `list_oncall_teams`                 | OnCall                    | List teams from Grafana OnCall                                                                                                                                | `grafana-irm-app.user-settings:read`, `grafana-oncall-app.user-settings:read`, `plugins.app:access`                                                                                                                                                                                                                                                                                              | Plugin-specific scopes                                        |
| `list_oncall_users`                 | OnCall                    | List users from Grafana OnCall                                                                                                                                | `grafana-irm-app.user-settings:read`, `grafana-oncall-app.user-settings:read`, `plugins.app:access`                                                                                                                                                                                                                                                                                              | Plugin-specific scopes                                        |
| `list_alert_groups`                 | OnCall                    | List alert groups from Grafana OnCall with filtering options                                                                                                  | `grafana-irm-app.alert-groups:read`, `grafana-oncall-app.alert-groups:read`, `plugins.app:access`                                                                                                                                                                                                                                                                                                | Plugin-specific scopes                                        |
| `get_alert_group`                   | OnCall                    | Get a specific alert group from Grafana OnCall by its ID                                                                                                      | `grafana-irm-app.alert-groups:read`, `grafana-oncall-app.alert-groups:read`, `plugins.app:access`                                                                                                                                                                                                                                                                                                | Plugin-specific scopes                                        |
| `list_oncall_escalation_chains`     | OnCall                    | List escalation chains from Grafana OnCall, or one chain with its ordered escalation policies                                                                 | `grafana-irm-app.escalation-chains:read`, `grafana-oncall-app.escalation-chains:read`, `plugins.app:access`                                                                                                                                                                                                                                                                                      | Plugin-specific scopes                                        |
| `list_oncall_integrations`          | OnCall                    | List integrations from Grafana OnCall, or one integration with its routes                                                                                     | `grafana-irm-app.escalation-chains:read`, `grafana-irm-app.integrations:read`, `grafana-oncall-app.escalation-chains:read`, `grafana-oncall-app.integrations:read`, `plugins.app:access`                                                                                                                                                                            

[TRUNCATED — view full content on GitHub]
