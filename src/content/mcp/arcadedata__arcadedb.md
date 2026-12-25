---
name: "arcadedb"
description: "Built-in MCP server for ArcadeDB, a multi-model database (graph, document, key-value, time-series, vector) with SQL, Cypher, Gremlin, and MongoDB QL support."
description_tr: "ArcadeDB için entegre MCP sunucusu; grafik, doküman, anahtar-değer, zaman serisi ve vektör modellerini destekleyen çok modelli bir veritabanı olup SQL, Cypher, Gremlin ve MongoDB QL ile uyumludur."
category: "Databases"
repo: "ArcadeData/arcadedb"
stars: 1317
url: "https://github.com/ArcadeData/arcadedb"
body_length: 26491
license: "Apache-2.0"
language: "Java"
homepage: "https://arcadedb.com"
body_tr: |-
  # ![ArcadeDB](https://arcadedb.com/assets/images/arcadedb-logo.png)
  
  <h2 align="center">Çok Model DBMS - Aşırı Performans İçin Tasarlanmış</h2>
  
  <p align="center">
    <a href="https://github.com/ArcadeData/arcadedb/releases"></a>
    &nbsp;
    <a href="https://opensource.org/licenses/Apache-2.0"></a>
    &nbsp;
    <a href="https://docs.oracle.org/en/java/21/"></a>
    &nbsp;
    <a href="https://docs.oracle.org/en/java/17/"></a>
    &nbsp;
    <a href="https://api.reuse.software/info/github.com/ArcadeData/arcadedb"></a>
    &nbsp;
    <a href="https://hub.docker.com/repository/docker/arcadedata/arcadedb/general"></a>
    &nbsp;
    <a href="https://deepwiki.com/ArcadeData/arcadedb"></a>
    &nbsp;
    <a href="https://github.com/ArcadeData/arcadedb/actions/workflows/mvn-deploy.yml">
      
    </a>
  
   <a href="https://github.com/ArcadeData/arcadedb/actions/workflows/ha-resilience-tests.yml">
        
      </a>
   <a href="https://github.com/ArcadeData/arcadedb/actions/workflows/load-tests.yml">
        
      </a>
  
    <a href="https://codecov.io/github/ArcadeData/arcadedb">
     
    </a>
    &nbsp;
    <a href="https://www.codacy.com/gh/ArcadeData/arcadedb/dashboard?utm_source=github.com&utm_medium=referral&utm_content=ArcadeData/arcadedb&utm_campaign=Badge_Coverage">
      
    </a>
    &nbsp;
    <a href="https://app.codacy.com/gh/ArcadeData/arcadedb?utm_source=github.com&utm_medium=referral&utm_content=ArcadeData/arcadedb&utm_campaign=Badge_Grade_Settings">
      
    </a>
    &nbsp;
    <a href="https://www.meterian.io/report/gh/ArcadeData/arcadedb">
      
    </a>
    &nbsp;
    <a href="https://www.meterian.io/report/gh/ArcadeData/arcadedb">
      
    </a>
  </p>
  
  <p align="center">
    <a href="https://discord.gg/w2Npx2B7hZ"></a>
  </p>
  
  <p align="center">
  	<a href="https://github.com/arcadedata/arcadedb"></a>
  	&nbsp;
    <a href="https://www.linkedin.com/company/arcadedb/"></a>
    &nbsp;
    <a href="https://bsky.app/profile/arcadedb.bsky.social"></a>
    &nbsp;
    <a href="https://twitter.com/arcade_db"></a>
    &nbsp;
    <a href="https://www.youtube.com/@ArcadeDB"></a>
    &nbsp;
    <a href="https://discord.gg/w2Npx2B7hZ"></a>
    &nbsp;
    <a href="https://stackoverflow.com/questions/tagged/arcadedb"></a>
  	&nbsp;
  	<a href="https://arcadedb.com/blog/"></a>
  </p>
  
  
  
  ArcadeDB, SAP'nin satın almasından sonra [OrientDB](https://github.com/orientechnologies/orientdb)'nin kurucusu olan Luca Garulli tarafından oluşturulan bir Multi-Model DBMS'dir. Tamamen sıfırdan yazılan ve Alien Technology'den oluşan yepyeni bir motora sahip olan ArcadeDB, minimal kaynak kullanımı ile sıradan donanımda saniyede milyonlarca kaydı işleyebilir. ArcadeDB, OrientDB'nin SQL engine'ini (ağır şekilde modifiye edilmiş) ve bazı yardımcı sınıfları yeniden kullanır. LLJ: Low Level Java ile yazılmıştır - yine de Java 21+ olsa da, sadece low level API'ler kullanarak ileri mekanik sempati tekniklerinden yararlanır ve Garbage Collector baskısını azaltır. Aşırı performans için optimize edilmiş halde, Raspberry Pi'dan buluttaki birden fazla sunucuya kadar çalışır.
  
  ArcadeDB, ACID işlemleri, yapılandırılmış ve yapılandırılmamış veriyi, yerel graph engine'i (birleştirmeler değil kayıtlar arasında bağlantılar), tam metin indexleme, coğrafi sorgulama ve gelişmiş güvenliği destekleyen tam transaksiyonel bir DBMS'dir.
  
  ArcadeDB aşağıdaki modelleri destekler:
  
  - [Graph Database](https://docs.arcadedb.com#graph-model) (Neo4j Cypher, Apache Tinkerpop Gremlin ve OrientDB SQL ile uyumlu)
  - [Document Database](https://docs.arcadedb.com#document-model) (MongoDB driver + MongoDB sorguları ve OrientDB SQL ile uyumlu)
  - [Key/Value](https://docs.arcadedb.com#keyvalue-model) (Redis driver ile uyumlu)
  - [Search Engine](https://docs.arcadedb.com/#searchengine-model)
  - [Time Series](https://docs.arcadedb.com/#timeseries-model) (InfluxDB Line Protocol, Prometheus remote_write/read ve PromQL desteği ile)
  - [Vector Embedding](https://docs.arcadedb.com/#vector-model)
  - [Geospatial](https://docs.arcadedb.com/#geospatial-model)
  
  ArcadeDB birden fazla dili anlar:
  
  - [SQL](https://docs.arcadedb.com#sql) (OrientDB SQL'den)
  - Neo4j [Cypher (Open Cypher)](https://docs.arcadedb.com#cypher)
  - [Apache Gremlin (Apache Tinkerpop v3.7.x)](https://docs.arcadedb.com#gremlin-api)
  - [GraphQL Language](https://docs.arcadedb.com#graphql)
  - [MongoDB Query Language](https://docs.arcadedb.com#mongodb-query-language)
  
  ArcadeDB'nin temel yetenekleri:
  
  - **70+ Yerleşik Graph Algoritması** — Pathfinding, merkeziyetlilik, community detection, link prediction, graph embeddings ve daha fazlası — hepsi kullanıma hazır
  - **Paralel Query Yürütümü** — SQL sorguları, büyük veri setlerinde daha hızlı yürütme için birden fazla CPU çekirdeğinden yararlanır
  - **Materialized Views** — Önceden hesaplanmış query sonuçları depolanır ve otomatik olarak güncellenir
  - **MCP Server** — Entegre [Model Context Protocol](https://docs.arcadedb.com/#mcp-server) sunucusu, AI asistanı ve LLM entegrasyonu için
  - **AI Assistant** — Studio'da entegre AI asistanı (Beta) sorgu yardımı ve veritabanı yönetimi için
  - **Geospatial Indexing** — `geo.*` SQL fonksiyonları ile yerel mekansal sorgular ve yakınlık aramaları
  - **TimeSeries** — Gorilla/Delta-of-Delta sıkıştırması ile columnar depolama, InfluxDB/Prometheus ingestion, PromQL sorguları, Grafana entegrasyonu
  - **Hash Indexes** — LSM-Tree indexleri yanında daha hızlı tam eşleşme aramaları için genişletilebilir hashing
  
  ArcadeDB şu şekilde kullanılabilir:
  
  - Java Virtual Machine'in üzerinden herhangi bir dilden gömülü
  - Python bağlamaları aracılığıyla gömülü: [arcadedb-embedded-python](https://github.com/humemai/arcadedb-embedded-python)
  - [HTTP/JSON](https://docs.arcadedb.com#http-json-api) kullanarak uzaktan
  - [Postgres driver](https://docs.arcadedb.com#postgres-driver) kullanarak uzaktan (ArcadeDB, Postgres Wire protokolünü uygular)
  - [Redis driver](https://docs.arcadedb.com#redis-query-language) kullanarak uzaktan (sadece işlemlerin bir alt kümesi uygulanmıştır)
  - [MongoDB driver](https://docs.arcadedb.com#mongodb-query-language) kullanarak uzaktan (sadece işlemlerin bir alt kümesi uygulanmıştır)
  - Entegre [MCP Server](https://docs.arcadedb.com/#mcp-server) (Model Context Protocol) aracılığıyla AI asistanları tarafından
  
  Daha fazla bilgi için [dokumentasyona](https://docs.arcadedb.com) bakın.
  
  ### Kullanım Senaryoları
  
  [arcadedb-usecases](https://github.com/ArcadeData/arcadedb-usecases) deposunda gerçek dünya örneklerini keşfedin — Docker Compose, SQL şemaları ve çalıştırılabilir demolar içeren bağımsız projeler:
  
  - **Recommendation Engine** — graph traversal + vector similarity + time-series
  - **Knowledge Graphs** — tam metin arama ile co-authorship ve citation networks
  - **Graph RAG** — LangChain4j ve Neo4j Bolt ile retrieval-augmented generation
  - **Fraud Detection** — Cypher ile graph, vector ve time-series sinyalleri
  - **Real-time Analytics** — time-series ile IoT ve service monitoring
  - **Social Network Analytics** — polyglot sorgular ile materialized view panolar
  - **Supply Chain** — PostgreSQL protokolü ve JavaScript ile çok katmanlı görünürlük
  
  ### 5 Dakikada Başlayın
  
  Docker ile ArcadeDB Server'ı başlatın:
  
  ```
  docker run --rm -p 2480:2480 -p 2424:2424 \
             -e JAVA_OPTS="-Darcadedb.server.rootPassword=playwithdata -Darcadedb.server.defaultDatabases=Imported[root]{import:https://github.com/ArcadeData/arcadedb-datasets/raw/main/orientdb/OpenBeer.gz}" \
             arcadedata/arcadedb:latest
  ```
  
  Şimdi tarayıcınızı http://localhost:2480 adresinde açın ve [ArcadeDB Studio](https://docs.arcadedb.com/#studio) ile imported `OpenBeer` veritabanında en sevdiğiniz biraları bulmak için oynayın.
  
  ![ArcadeDB Studio](https://arcadedb.com/assets/images/openbeer-demo-graph.png)
  
  ArcadeDB, [Docker](https://docs.arcadedb.com/#docker) ve [Kubernetes](https://docs.arcadedb.com/#kubernetes) desteği ile buluta hazırdır.
  
  Ayrıca [en son sürümü indirebilir](https://github.com/ArcadeData/arcadedb/releases), yerel sabit sürücünüze çıkartabilir ve sunucuyu `bin/server.sh` veya Windows için `bin/server.bat` ile başlatabilirsiniz.
  
  ### Sürümler
  
  Yaklaşık aylık dört çeşit sürüm vardır:
  
  - `full` - tüm modülleri içeren tam paket
  - `minimal` - `gremlin`, `redisw`, `mongodbw`, `graphql` modüllerini hariç tutan paket
  - `headless` - `gremlin`, `redisw`, `mongodbw`, `graphql`, `studio` modüllerini hariç tutan paket
  - `base` - core engine, server ve network sadece — tüm isteğe bağlı modülleri hariç tutar (`console`, `gremlin`, `studio`, `redisw`, `mongodbw`, `postgresw`, `grpcw`, `graphql`, `metrics`)
  
  Deponun başından itibaren nightly build'ler [burada](https://central.sonatype.com/service/rest/repository/browse/maven-snapshots/com/arcadedb/arcadedb-package/) bulunabilir.
  
  Ayrıca [Custom Package Builder](https://docs.arcadedb.com/#custom-package-builder) kullanarak yalnızca ihtiyacınız olan modüllerle bir **özel dağıtım** oluşturabilirsiniz:
  
  ```bash
  curl -fsSL https://github.com/ArcadeData/arcadedb/releases/download/26.3.1/arcadedb-builder.sh | \
    bash -s -- --version=26.3.1 --modules=gremlin,studio
  ```
  
  Kullanılabilir isteğe bağlı modüller: `console`, `gremlin`, `studio`, `redisw`, `mongodbw`, `postgresw`, `grpcw`, `graphql`, `metrics`. Builder, etkileşimli mode, Docker image generation ve lokal Maven repositories'den offline build'leri destekler.
  
  ### Java Sürümleri
  
  ArcadeDB 24.4.1 sürümünden itibaren kod Java 21 ile uyumludur.
  
  Java 21 paketleri [Maven central](https://repo.maven.apache.org/maven2/com/arcadedb/) ve Docker image'ları [Docker Hub](https://hub.docker.com/r/arcadedata/arcadedb) üzerinde bulunmaktadır.
  
  Ayrıca Java 17 desteğini, henüz Java 21'e yükselemeyenler için GitHub packages aracılığıyla `java17` adlı ayrı bir branch'te sunuyoruz.
  
  Java 17'yi projenizde kullanmak için `pom.xml` dosyanıza repository ekleyin ve bağımlılıkları aşağıdaki gibi referans edin:
  
  ```xml
  
  <repositories>
      <repository>
          <name>github</name>
          <id>github</id>
          <url>https://maven.pkg.github.com/ArcadeData/arcadedb</url>
      </repository>
  </repositories>
  <dependencies>
  <dependency>
      <groupId>com.arcadedb</groupId>
      <artifactId>arcadedb-engine</artifactId>
      <version>26.3.1-java17</version>
  </dependency>
  </dependencies>
  ```
  
  Docker image'ları ghcr.io'da da kullanılabilir:
  
  ```shell
  docker pull ghcr.io/arcadedata/arcadedb:26.3.1-java17
  ```
  
  ### Derleme ve Test
  
  Tüm projeyi derle (testleri atla):
  
  ```bash
  mvn clean install -DskipTests
  ```
  
  Tam test setini çalıştır:
  
  ```bash
  mvn test
  ```
  
  Bazı testler maliyetlerini belirtmek için etiketlenir:
  
  - `slow` - belirgin bir şekilde uzun süren fonksiyonel testler (büyük batch'ler, çok saniyelik geçen zaman, büyük payload'lar)
  - `benchmark` - düzenli CI çalıştırmaları için tasarlanmamış microbenchmark'lar
  
  Bunları atlamak ve sadece hızlı testleri çalıştırmak için:
  
  ```bash
  mvn test -DexcludedGroups="slow,benchmark"
  ```
  
  Sadece belirli bir etiketi çalıştırmak için (ör. benchmark testleri izole):
  
  ```bash
  mvn test -Dgroups="benchmark"
  ```
  
  ### Topluluk
  
  ArcadeDB hakkında fikirler, tartışmalar ve yardım için dünyanın dört bir yanındaki büyüyen topluluğumuza katılın.
  
  - [Discord](https://discord.gg/w2Npx2B7hZ) üzerinde canlı sohbet yapın
  - [Twitter](https://twitter.com/arcade_db) üzerinde bizi takip edin
  - ya da [Bluesky](https://bsky.app/profile/arcadedb.bsky.social) üzerinde
  - [LinkedIn](https://www.linkedin.com/products/arcadedb) üzerinde bağlantı kurun
  - ya da [Facebook](https://www.facebook.com/arcadedb) üzerinde
  - [Stack Overflow](https://stackoverflow.com/questions/tagged/arcadedb) üzerinde `#arcadedb` ile etiketlenen sorular
  - Resmi [Blog](https://arcadedb.com/blog/) sayfamızı ziyaret edin
  
  ### Güvenlik
  
  Güvenlik sorunları için lütfen GitHub'da herkese açık sorun göndermek yerine support@arcadedb.com adresine e-posta gönderin.
  
  ### Lisans ve Atıf
  
  ArcadeDB herhangi bir kullanım için özgür olup liberal [Open Source Apache 2 lisansı](https://github.com/ArcadeData/arcadedb/tree/HEAD/LICENSE) altında lisanslanmıştır. Biz **Sonsuza Kadar Açık Kaynak** kalma konusunda kararlıyız — bunu sadece bir söz'den daha fazla yapan yapısal garantiler için [Governance](https://github.com/ArcadeData/arcadedb/blob/HEAD/GOVERNANCE.md) sayfamıza bakın. Ticari destek veya sorunu ASAP olarak düzeltmek istiyorsanız, [pricing page](https://arcadedb.com/pricing.html) sayfamızı kontrol edin.
  
  Üçüncü parti atıfları ve telif hakkı bildirimleri için bkz:
  
  - [NOTICE](https://github.com/ArcadeData/arcadedb/tree/HEAD/NOTICE) - Gerekli yasal atıflar
  - [ATTRIBUTIONS.md](https://github.com/ArcadeData/arcadedb/blob/HEAD/ATTRIBUTIONS.md) - Detaylı üçüncü parti kabuller
  - [LICENSE](https://github.com/ArcadeData/arcadedb/tree/HEAD/LICENSE) - Tam lisans metni
  - [GOVERNANCE.md](https://github.com/ArcadeData/arcadedb/blob/HEAD/GOVERNANCE.md) - Lisans garantisi ve proje yönetişimi
  
  ### Teşekkürler
  
  <a href="https://www.yourkit.com"></a> YourKit Profiler'ı katkıda bulunanlarımıza sunduğu için.
  
  ### Katkıda Bulunma
  
  ArcadeDB projesiyle ilişkiye girmek isterdik.
  Yardımcı olmak istiyorsanız, bu projeye nasıl katkıda bulunabileceğiniz hakkında daha fazla bilgi edinmek için [katkı rehberine](https://github.com/ArcadeData/arcadedb/blob/HEAD/CONTRIBUTING.md) bakabilirsiniz.
  
  Verilerle eğlenin!
  
  ArcadeDB Takımı
  
  ## Zaman İçinde Stargazers
  
  [![Stargazers over time](https://starchart.cc/ArcadeData/arcadedb.svg?variant=adaptive)](https://starchart.cc/ArcadeData/arcadedb)
---

# ![ArcadeDB](https://arcadedb.com/assets/images/arcadedb-logo.png)

<h2 align="center">Multi Model DBMS Built for Extreme Performance</h2>

<p align="center">
  <a href="https://github.com/ArcadeData/arcadedb/releases"></a>
  &nbsp;
  <a href="https://github.com/sponsors/ArcadeData"></a>
  &nbsp;
  <a href="https://opensource.org/licenses/Apache-2.0"></a>
  &nbsp;
  <a href="https://docs.oracle.org/en/java/21/"></a>
  &nbsp;
  <a href="https://docs.oracle.org/en/java/17/"></a>
  &nbsp;
  <a href="https://api.reuse.software/info/github.com/ArcadeData/arcadedb"></a>
  &nbsp;
  <a href="https://hub.docker.com/repository/docker/arcadedata/arcadedb/general"></a>
  &nbsp;
  <a href="https://deepwiki.com/ArcadeData/arcadedb"></a>
  &nbsp;
  <a href="https://github.com/ArcadeData/arcadedb/blob/HEAD/bolt/conformance/COMPATIBILITY.md"></a>
  &nbsp;
  <a href="https://github.com/ArcadeData/arcadedb/actions/workflows/mvn-deploy.yml">
    
  </a>

  <a href="https://codecov.io/github/ArcadeData/arcadedb">
   
  </a>
  &nbsp;
  <a href="https://app.codacy.com/gh/ArcadeData/arcadedb/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_coverage">
    
  </a>
  &nbsp;
  <a href="https://app.codacy.com/gh/ArcadeData/arcadedb/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade">
    
  </a>
  &nbsp;
  <a href="https://www.meterian.io/report/gh/ArcadeData/arcadedb">
    
  </a>
  &nbsp;
  <a href="https://www.meterian.io/report/gh/ArcadeData/arcadedb">
    
  </a>
</p>

<div align="center">
<table>
  <tr><th>Test suite</th><th>Runs</th><th>Status</th></tr>
  <tr><td>Java CI - test</td><td>every push to main</td><td><a href="https://github.com/ArcadeData/arcadedb/actions/workflows/mvn-test.yml"></a></td></tr>
  <tr><td>HA integration (Raft, embedded)</td><td>daily</td><td><a href="https://github.com/ArcadeData/arcadedb/actions/workflows/ha-integration-tests.yml"></a></td></tr>
  <tr><td>HA resilience (Docker, fault injection)</td><td>daily</td><td><a href="https://github.com/ArcadeData/arcadedb/actions/workflows/ha-resilience-tests.yml"></a></td></tr>
  <tr><td>HA chaos (randomized faults)</td><td>on demand; 8 h weekly on a dedicated host</td><td><a href="https://github.com/ArcadeData/arcadedb/actions/workflows/ha-chaos-tests.yml"></a></td></tr>
  <tr><td>Jepsen (consistency, fault injection)</td><td>daily</td><td><a href="https://github.com/ArcadeData/arcadedb-jepsen/actions/workflows/jepsen.yml"></a></td></tr>
  <tr><td>Load tests</td><td>daily</td><td><a href="https://github.com/ArcadeData/arcadedb/actions/workflows/load-tests.yml"></a></td></tr>
  <tr><td>Bolt driver-version matrix</td><td>daily</td><td><a href="https://github.com/ArcadeData/arcadedb/actions/workflows/bolt-nightly.yml"></a></td></tr>
  <tr><td>Native image build</td><td>daily</td><td><a href="https://github.com/ArcadeData/arcadedb/actions/workflows/native-image.yml"></a></td></tr>
  <tr><td>Benchmarks</td><td>weekly</td><td><a href="https://github.com/ArcadeData/arcadedb/actions/workflows/benchmark-tests.yml"></a></td></tr>
</table>
</div>

<p align="center">
  <a href="https://discord.gg/w2Npx2B7hZ"></a>
</p>

<p align="center">
	<a href="https://github.com/arcadedata/arcadedb"></a>
	&nbsp;
  <a href="https://www.linkedin.com/company/arcadedb/"></a>
  &nbsp;
  <a href="https://bsky.app/profile/arcadedb.bsky.social"></a>
  &nbsp;
  <a href="https://twitter.com/arcade_db"></a>
  &nbsp;
  <a href="https://www.youtube.com/@ArcadeDB"></a>
  &nbsp;
  <a href="https://discord.gg/w2Npx2B7hZ"></a>
  &nbsp;
  <a href="https://stackoverflow.com/questions/tagged/arcadedb"></a>
	&nbsp;
	<a href="https://arcadedb.com/blog/"></a>
</p>



ArcadeDB is a Multi-Model DBMS created by Luca Garulli, the same founder
of [OrientDB](https://github.com/orientechnologies/orientdb),
after SAP's acquisition. Written from scratch with a brand-new engine made of Alien Technology, ArcadeDB is able to crunch millions
of records per second on common hardware with minimal resource usage. ArcadeDB reuses OrientDB's SQL engine (heavily modified) and
some utility classes. It's written in LLJ: Low Level Java - still Java21+ but only using low level APIs to leverage advanced
mechanical sympathy techniques and reduce Garbage Collector pressure. Highly optimized for extreme performance, it runs
from a Raspberry Pi to multiple servers on the cloud.

ArcadeDB is fully transactional DBMS with support for ACID transactions, structured and unstructured data, native graph engine (no
joins but links between records), full-text indexing, geospatial querying, and advanced security.

ArcadeDB supports the following models:

- [Graph Database](https://docs.arcadedb.com#graph-model) (compatible with Neo4j Cypher, Apache Tinkerpop Gremlin and OrientDB SQL)
- [Document Database](https://docs.arcadedb.com#document-model) (compatible with the MongoDB driver + MongoDB queries and OrientDB
  SQL)
- [Key/Value](https://docs.arcadedb.com#keyvalue-model) (compatible with the Redis driver)
- [Search Engine](https://docs.arcadedb.com/#searchengine-model)
- [Time Series](https://docs.arcadedb.com/#timeseries-model) (with InfluxDB Line Protocol, Prometheus remote_write/read, and PromQL
  support)
- [Vector Embedding](https://docs.arcadedb.com/#vector-model)
- [Geospatial](https://docs.arcadedb.com/#geospatial-model)

ArcadeDB understands multiple languages:

- [SQL](https://docs.arcadedb.com#sql) (from OrientDB SQL)
- Neo4j [Cypher (Open Cypher)](https://docs.arcadedb.com#cypher)
- [Apache Gremlin (Apache Tinkerpop v3.7.x)](https://docs.arcadedb.com#gremlin-api)
- [GraphQL Language](https://docs.arcadedb.com#graphql)
- [MongoDB Query Language](https://docs.arcadedb.com#mongodb-query-language)

ArcadeDB key capabilities:

- **70+ Built-in Graph Algorithms** — Pathfinding, centrality, community detection, link prediction, graph embeddings, and more —
  all available out of the box
- **Parallel Query Execution** — SQL queries leverage multiple CPU cores for faster execution on large datasets
- **Materialized Views** — Pre-computed query results stored and automatically maintained
- **MCP Server** — Built-in [Model Context Protocol](https://docs.arcadedb.com/#mcp-server) server for AI assistant and LLM
  integration
- **AI Assistant** — Integrated AI assistant in Studio (Beta) for query help and database management
- **Geospatial Indexing** — Native spatial queries and proximity searches with `geo.*` SQL functions
- **TimeSeries** — Columnar storage with Gorilla/Delta-of-Delta compression, InfluxDB/Prometheus ingestion, PromQL queries, Grafana
  integration
- **Hash Indexes** — Extendible hashing for faster exact-match lookups alongside LSM-Tree indexes

ArcadeDB can be used as:

- Embedded from any language on top of the Java Virtual Machine
- Embedded from Python via bindings: [arcadedb-python](https://github.com/ArcadeData/arcadedb-python) ([documentation](https://docs.arcadedb.com/arcadedb-python/))
- Remotely by using [HTTP/JSON](https://docs.arcadedb.com#http-json-api)
- Remotely by using a [Postgres driver](https://docs.arcadedb.com#postgres-driver) (ArcadeDB implements Postgres Wire protocol)
- Remotely by using a [Redis driver](https://docs.arcadedb.com#redis-query-language) (only a subset of the operations are
  implemented)
- Remotely by using a [MongoDB driver](https://docs.arcadedb.com#mongodb-query-language) (only a subset of the operations are
  implemented)
- By AI assistants via the built-in [MCP Server](https://docs.arcadedb.com/arcadedb/reference/mcp/mcp) (Model Context Protocol). For
  Claude Code there is a ready-made [plugin](https://github.com/ArcadeData/arcadedb/blob/HEAD/claude-plugin/README.md):
  `/plugin marketplace add ArcadeData/arcadedb` then `/plugin install arcadedb@arcadedb`

For more information, see the [documentation](https://docs.arcadedb.com).

### Use Cases

Explore real-world examples in the [arcadedb-usecases](https://github.com/ArcadeData/arcadedb-usecases) repository — self-contained
projects with Docker Compose, SQL schemas, and runnable demos covering:

- **Recommendation Engine** — graph traversal + vector similarity + time-series
- **Knowledge Graphs** — co-authorship and citation networks with full-text search
- **Graph RAG** — retrieval-augmented generation with LangChain4j and Neo4j Bolt
- **Fraud Detection** — graph, vector, and time-series signals with Cypher
- **Real-time Analytics** — IoT and service monitoring with time-series
- **Social Network Analytics** — materialized view dashboards with polyglot queries
- **Supply Chain** — multi-tier visibility with PostgreSQL protocol and JavaScript

### Getting started in 5 minutes

Start ArcadeDB Server with Docker:

```
docker run --rm -p 2480:2480 \
           -v arcadedb-config:/home/arcadedb/config \
           -v arcadedb-databases:/home/arcadedb/databases \
           -e ARCADEDB_SETTINGS="-Darcadedb.server.rootPassword=playwithdata -Darcadedb.server.defaultDatabases=Imported[root]{import:https://github.com/ArcadeData/arcadedb-datasets/raw/main/orientdb/OpenBeer.gz}" \
           arcadedata/arcadedb:latest
```

`--rm` deletes the container's anonymous volumes with it, so the two named volumes keep the imported `OpenBeer` database
(`databases`) and the users, groups and API tokens the server writes at runtime (`config`) across runs. For a fresh start, remove
them with `docker volume rm arcadedb-config arcadedb-databases`.

Pass database settings in `ARCADEDB_SETTINGS` and any extra JVM flags in `JAVA_OPTS`: Docker replaces
an environment variable rather than appending to it, so keeping the two apart leaves the image's own
garbage collector and heap sizing (`ARCADEDB_OPTS_GC` and `ARCADEDB_OPTS_MEMORY`) intact. The heap is
sized as a percentage of the container memory limit, so `docker run -m 512m` and a multi-GB
production container both work without further tuning.
The image runs on Java 25, where `server.sh` also enables compact object headers (`-XX:+UseCompactObjectHeaders`),
after checking that the JVM accepts the flag (a bare distribution on Java 25 or later does the same); set
`ARCADEDB_OPTS_HEADERS` to override it, or to an empty value to opt out.

Now open your browser on http://localhost:2480 and play with [ArcadeDB Studio](https://docs.arcadedb.com/#studio) and the
imported `OpenBeer` database to find your favorite beer.

![ArcadeDB Studio](https://arcadedb.com/assets/images/openbeer-demo-graph.png)

ArcadeDB is cloud-ready with [Docker](https://docs.arcadedb.com/arcadedb/how-to/operations/install-docker) and [Kubernetes](https://docs.arcadedb.com/arcadedb/how-to/operations/kubernetes)
support.

You can also [download the latest release](https://github.com/ArcadeData/arcadedb/releases), unpack it on your local hard drive and
start the server with `bin/server.sh` or `bin/server.bat` for Windows.

### Releases

There are four variants of (about monthly) releases:

- `full` - this is the complete package including all modules
- `minimal` - this package excludes the `gremlin`, `redisw`, `mongodbw`, `graphql` modules
- `headless` - this package excludes the `gremlin`, `redisw`, `mongodbw`, `graphql`, `studio` modules
- `base` - core engine, server, and network only — excludes all optional modules (`console`, `gremlin`, `studio`, `redisw`,
  `mongodbw`, `postgresw`, `grpcw`, `graphql`, `metrics`)

The nightly builds of the repository head can be
found [here](https://central.sonatype.com/service/rest/repository/browse/maven-snapshots/com/arcadedb/arcadedb-package/).

You can also build a **custom distribution** with only the modules you need using
the [Custom Package Builder](https://docs.arcadedb.com/#custom-package-builder):

```bash
curl -fsSL https://github.com/ArcadeData/arcadedb/releases/download/26.3.1/arcadedb-builder.sh | \
  bash -s -- --version=26.3.1 --modules=gremlin,studio
```

Available optional modules: `console`, `gremlin`, `studio`, `redisw`, `mongodbw`, `postgresw`, `grpcw`, `graphql`, `metrics`. The
builder supports interactive mode, Docker image generation, and offline builds from local Maven repositories.

An experimental GraalVM **native-image** build (fast startup, low RAM, no JVM required) is also available - see
[docs/native-image.md](https://github.com/ArcadeData/arcadedb/blob/HEAD/docs/native-image.md) for prerequisites, the build/target matrix, and Docker usage.

### Java Versions

Starting from ArcadeDB 24.4.1 code is compatible with Java 21.

Java 21 packages are available on [Maven central](https://repo.maven.apache.org/maven2/com/arcadedb/) and docker images
on [Docker Hub](https://hub.docker.com/r/arcadedata/arcadedb).

We also support Java 17 on a separate branch `java17` for those who cannot upgrade to Java 21 yet through GitHub packages.

To use Java 17 inside your project, add the repository to your `pom.xml` and reference dependencies as follows:

```xml

<repositories>
    <repository>
        <name>github</name>
        <id>github</id>
        <url>https://maven.pkg.github.com/ArcadeData/arcadedb</url>
    </repository>
</repositories>
<dependencies>
<dependency>
    <groupId>com.arcadedb</groupId>
    <artifactId>arcadedb-engine</artifactId>
    <version>26.3.1-java17</version>
</dependency>
</dependencies>
```

Docker images are available on ghcr.io too:

```shell
docker pull ghcr.io/arcadedata/arcadedb:26.3.1-java17
```

### Embedding Gremlin alongside the engine

Always use the `shaded` classifier for gremlin when embedding it, whether alongside
`arcadedb-engine` or on its own. Its ANTLR runtime is relocated into a private package, so it
never collides with the engine's ANTLR 4.13.2 on a shared classpath.

The plain `arcadedb-gremlin` jar resolves ANTLR to the engine's 4.13.2 (pulled transitively via
`arcadedb-engine`), which the engine's SQL/Cypher parsers require. TinkerPop's Gremlin
string-query parser ships a precompiled ANTLR 4.9.1 parser that only deserializes against the
relocated runtime inside the `shaded` jar, so the plain jar alone will not run Gremlin string
queries - use the `shaded` classifier.

```xml
<dependency>
    <groupId>com.arcadedb</groupId>
    <artifactId>arcadedb-engine</artifactId>
    <version>26.8.1</version>
</dependency>
<dependency>
    <groupId>com.arcadedb</groupId>
    <artifactId>arcadedb-gremlin</artifactId>
    <version>26.8.1</version>
    <classifier>shaded</classifier>
</dependency>
```

### Building and Testing

Build the entire project (skipping tests):

```bash
mvn clean install -DskipTests
```

Build the Docker image (skipping tests):

```bash
mvn clean install -DskipTests -Pdocker
```

#### Running Unit Tests:

Run the full unit test suite:

```bash
mvn test
```

Some tests are tagged to indicate their cost:

- `slow` - functional tests that take noticeably long (large batches, multi-second elapsed time, big payloads)
- `benchmark` - microbenchmarks not intended for regular CI runs; excluded by default (see below)

`benchmark`-tagged tests are excluded by default, so a plain `mvn test` already skips them. To also skip
`slow` tests and run only the fast ones:

```bash
mvn test -DexcludedGroups="slow,benchmark"
```

To run only a specific tag (e.g. benchmark tests in isolation), clear the default exclusion or it
cancels out the selection and nothing runs:

```bash
mvn test -Dgroups="benchmark" -DexcludedGroups=
```

#### Running Integration Tests:

Run all the integration tests (requires Docker):

```bash
mvn verify -Pintegration
```

Run integration tests excluding the end-to-end, load, and HA tests:

```bash
mvn verify -Pintegration -pl !e2e,!load-tests,!e2e-ha
```

#### Running End-to-End Tests:

All end-to-end tests (requires Docker):

```bash
mvn verify -Pintegration -pl e2e,load-tests,e2e-ha
```

#### Test Suites at a Glance

The codebase is covered by several complementary test suites, each with a distinct scope. The "CI" column says when each one
runs; the scheduled ones have a status badge at the top of this page.

| Suite | How it runs | CI | Scope |
|-------|-------------|----|-------|
| **Unit tests** | `mvn test` (`*Test`) | every PR | Fast, in-process tests of a single component in isolation: engine internals (storage, pages, WAL, indexes, serialization), query parsing and execution (SQL, Cypher, Gremlin, GraphQL), schema, graph traversals, and security. The bulk of coverage; no external services required. CI splits them into lanes by JUnit tag: `slow` (long functional tests) and `vector` (LSM vector-index rebuilds) run in their own lanes, `benchmark` is excluded by default. |
| **Integration tests** | `mvn verify -Pintegration` (`*IT`) | every PR | Tests spanning multiple components or a running server within the same JVM/module: HTTP/REST API, wire protocols (Postgres, MongoDB, Redis, Bolt, gRPC), and cross-module behavior. Some require Docker. |
| **HA integration (`ha-raft`)** | `mvn verify -Pintegration -pl ha-raft` | daily | Raft high-availability clusters of several servers started inside one JVM: replication, leader election, schema and security propagation, snapshot install, and catch-up of lagging followers. Moved out of the PR pipeline because of its length. |
| **End-to-end (`e2e`)** | `mvn verify -Pintegration -pl e2e` | every PR | Black-box tests against a real ArcadeDB server in a Docker container (Testcontainers), exercising it the way external clients do: JDBC/Postgres queries, the remote Java API, server-side JavaScript functions, and the Bolt and gRPC drivers. |
| **Load tests (`load-tests`)** | `mvn verify -Pintegration -pl load-tests` | daily | Throughput and stability under sustained concurrent workloads against single-server and three-node clusters in containers, including high-volume document and time-series ingestion. Verifies no data loss or corruption under contention. |
| **HA end-to-end (`e2e-ha`)** | `mvn verify -Pintegration -pl e2e-ha` | daily | Resilience and correctness of the Raft cluster under scripted failures: leader failover, rolling restarts, split-brain, network partitions/delay/packet loss, replication convergence, and cluster-wide operations (backup/restore, import, drop database, user management). Uses Testcontainers and fault injection (Toxiproxy). |
| **HA chaos (`HaChaosIT`)** | `mvn verify -Pintegration -pl e2e-ha -Dit.test=HaChaosIT -Dfailsafe.excludedGroups=` | weekly | Long randomized run (60 minutes by default) against a containerized cluster: concurrent writers while a seeded scheduler injects faults (kill, stop, rolling restart, pause, isolate, split, latency, packet loss, and a follower frozen for more than 60 s that must recover without reformatting its Raft storage), and every acknowledged write is checked against all replicas after each step. Each run prints its seed so a failure can be replayed with `-Dchaos.seed=...`; tune with `-Dchaos.nodes`, `-Dchaos.duration`, `-Dchaos.faults`, `-Dchaos.writers`. Tagged `chaos`, so the plain `e2e-ha` run skips it. |
| **Benchmarks** | `mvn verify -Dgroups=benchmark -DexcludedGroups=` | weekly | Microbenchmarks and comparison runs (`@Tag("benchmark")`). They measure rather than assert, and are excluded from every other run. |
| **Python client (`e2e-python`)** | `cd e2e-python && pytest tests/` | every PR | Verifies the Postgres wire protocol against real Python clients (`psycopg2`, `asyncpg`) and the SQLAlchemy ORM, and the Bolt protocol against the official `neo4j` driver, running against a server in a Docker container (Testcontainers). |
| **JavaScript client (`e2e-js`)** | `cd e2e-js && npm install && npm test` | every PR | Verifies Node.js client compatibility over the Bolt (`neo4j-driver`) and Postgres (`pg`) protocols, running against a server in a Docker container (Jest + Testcontainers). |
| **C# client (`e2e-csharp`)** | `cd e2e-csharp/ArcadeDB.E2ETests && dotnet test` | every PR | Verifies the Postgres wire protocol (`Npgsql`) and the Bolt protocol (`Neo4j.Driver`, plain and TLS) from .NET, running against a server in a Docker container (xUnit + Testcontainers). |
| **Go client (`e2e-go`)** | `cd e2e-go && go test ./...` | every PR | Bolt conformance with the official `neo4j-go-driver`, plain and TLS, against a server in a Docker container. Implements the shared scenario spec in [`bolt/conformance/spec.yaml`](https://github.com/ArcadeData/arcadedb/blob/HEAD/bolt/conformance/spec.yaml), like the other client suites. |
| **Bolt driver matrix** | `bolt-nightly.yml` workflow | daily | Reruns the Bolt tests of the JavaScript, Python, C# and Go suites against several released versions of each official driver, and publishes the result in [COMPATIBILITY.md](https://github.com/ArcadeData/arcadedb/blob/HEAD/bolt/conformance/COMPATIBILITY.md). |
| **Studio (`e2e-studio`)** | `cd e2e-studio && npm install && npm test` | every PR | Browser tests of the Studio web UI with Playwright: database creation, queries and charts, graph view (styling, context menu, export), table views, and vector search. |


### Community

Join our growing community around the world, for ideas, discussions and help regarding ArcadeDB.

- Chat live with us on [Discord](https://discord.gg/w2Npx2B7hZ)
- Follow us on [Twitter](https://twitter.com/arcade_db)
- or on [Bluesky](https://bsky.app/profile/arcadedb.bsky.social)
- Connect with us on [LinkedIn](https://www.linkedin.com/products/arcadedb)
- or on [Facebook](https://www.facebook.com/arcadedb)
- Questions tagged `#arcadedb` on [Stack Overflow](https://stackoverflow.com/questions/tagged/arcadedb)
- View our official [Blog](https://arcadedb.com/blog/)

### Security

For security issues kindly email us at support@arcadedb.com instead of posting a public issue on GitHub.

### License and Attribution

ArcadeDB is Free for any usage and licensed under the liberal [Open Source Apache 2 license](https://github.com/ArcadeData/arcadedb/tree/HEAD/LICENSE). We are committed to remaining
**Open Source Forever** — see our [Governance](https://github.com/ArcadeData/arcadedb/blob/HEAD/GOVERNANCE.md) for the structural guarantees that make this more than a promise. If
you need commercial support, or you need to have an issue fixed ASAP, check our [pricing page](https://arcadedb.com/pricing.html).

For third-party attributions and copyright notices, see:

- [NOTICE](https://github.com/ArcadeData/arcadedb/tree/HEAD/NOTICE) - Required legal attributions
- [ATTRIBUTIONS.md](https://github.com/ArcadeData/arcadedb/blob/HEAD/ATTRIBUTIONS.md) - Detailed third-party acknowledgments
- [LICENSE](https://github.com/ArcadeData/arcadedb/tree/HEAD/LICENSE) - Full license text
- [GOVERNANCE.md](https://github.com/ArcadeData/arcadedb/blob/HEAD/GOVERNANCE.md) - License guarantee and project governance

### Thanks To

<a href="https://www.yourkit.com"></a> for providing YourKit Profiler to our
committers.

### Contributing

We would love for you to get involved with ArcadeDB project.
If you wish to help, you can learn more about how you can contribute to this project in the [contribution guide](https://github.com/ArcadeData/arcadedb/blob/HEAD/CONTRIBUTING.md).

Have fun with data!

The ArcadeDB Team

## Stargazers over time

<a href="https://www.star-history.com/#arcadedata/arcadedb&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=arcadedata/arcadedb&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=arcadedata/arcadedb&type=Date" />
    
  </picture>
</a>
