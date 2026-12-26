---
name: "kubernetes-mcp-server"
description: "powerful Kubernetes MCP server with additional support for OpenShift. Besides providing CRUD operations for **any** Kubernetes resource, this server provides specialized tools to interact with your cluster."
description_tr: "Kubernetes MCP sunucusu OpenShift desteğiyle, **herhangi bir** Kubernetes kaynağına yönelik CRUD işlemleri sağlamasının yanı sıra kümenizle etkileşim kurmak için özel araçlar sunar."
category: "Cloud Platforms"
repo: "containers/kubernetes-mcp-server"
stars: 2358
url: "https://github.com/containers/kubernetes-mcp-server"
body_length: 121204
license: "Apache-2.0"
language: "Go"
body_tr: |-
  # Kubernetes MCP Server
  
  [![GitHub License](https://img.shields.io/github/license/containers/kubernetes-mcp-server)](https://github.com/containers/kubernetes-mcp-server/blob/main/LICENSE)
  [![npm](https://img.shields.io/npm/v/kubernetes-mcp-server)](https://www.npmjs.com/package/kubernetes-mcp-server)
  [![PyPI - Version](https://img.shields.io/pypi/v/kubernetes-mcp-server)](https://pypi.org/project/kubernetes-mcp-server/)
  [![GitHub release (latest SemVer)](https://img.shields.io/github/v/release/containers/kubernetes-mcp-server?sort=semver)](https://github.com/containers/kubernetes-mcp-server/releases/latest)
  [![Build](https://github.com/containers/kubernetes-mcp-server/actions/workflows/build.yaml/badge.svg)](https://github.com/containers/kubernetes-mcp-server/actions/workflows/build.yaml)
  
  [✨ Özellikler](#özellikler) | [🚀 Başlarken](#başlarken) | [🎥 Demolar](#demolar) | [⚙️ Yapılandırma](#yapılandırma) | [🛠️ Araçlar](#araçlar-ve-işlevsellik) | [💬 Topluluk](#topluluk) | [🧑‍💻 Geliştirme](#geliştirme)
  
  https://github.com/user-attachments/assets/be2b67b3-fc1c-4d11-ae46-93deba8ed98e
  
  ## ✨ Özellikler <a id="özellikler"></a>
  
  **Kubernetes** ve **OpenShift** desteğine sahip güçlü ve esnek bir Kubernetes [Model Context Protocol (MCP)](https://blog.marcnuri.com/model-context-protocol-mcp-introduction) sunucusu uygulaması.
  
  - **✅ Yapılandırma**:
    - Kubernetes yapılandırmasındaki değişiklikleri otomatik olarak algılayın ve MCP sunucusunu güncelleyin.
    - Geçerli [Kubernetes `.kube/config`](https://blog.marcnuri.com/where-is-my-default-kubeconfig-file) veya cluster içi yapılandırmayı **görüntüleyin** ve yönetin.
  - **✅ Genel Kubernetes Kaynakları**: **Herhangi bir** Kubernetes veya OpenShift kaynağında işlem gerçekleştirin.
    - Herhangi bir CRUD işlemi (Oluştur veya Güncelle, Al, Listele, Sil).
  - **✅ Pod'lar**: Pod'a özel işlemler gerçekleştirin.
    - Tüm namespace'ler veya belirli bir namespace'de pod'ları **listeleyin**.
    - Belirtilen namespace'den adına göre bir pod **alın**.
    - Belirtilen namespace'den adına göre bir pod **silin**.
    - Belirtilen namespace'deki adına göre bir pod'un **günlüklerini gösterin**.
    - **Top** tüm pod'lar veya belirtilen namespace'deki belirli bir pod'un kaynak kullanım metriklerini alır.
    - Bir pod'a **exec** yapın ve bir komut çalıştırın.
    - Bir pod'da container image **çalıştırın** ve isteğe bağlı olarak expose edin.
  - **✅ Namespace'ler**: Kubernetes Namespace'lerini listeleyin.
  - **✅ Events**: Tüm namespace'lerde veya belirli bir namespace'de Kubernetes event'lerini görüntüleyin.
  - **✅ Projeler**: OpenShift Projects'lerini listeleyin.
  - **☸️ Helm**:
    - Geçerli veya sağlanan namespace'de bir Helm chart'ını **yükleyin**.
    - Tüm namespace'lerde veya belirli bir namespace'de Helm release'lerini **listeleyin**.
    - Geçerli veya sağlanan namespace'den bir Helm release'ini **kaldırın**.
  - **🔧 Tekton**: Genel Kubernetes kaynak yönetimine tamamlayan Tekton'a özgü işlemler.
    - **Pipeline**: Bir PipelineRun oluşturarak Tekton Pipeline'ını başlatın.
    - **PipelineRun**: Aynı spec ile bir PipelineRun'ı yeniden başlatın.
    - **Task**: Bir TaskRun oluşturarak Tekton Task'ını başlatın.
    - **TaskRun**: Aynı spec ile bir TaskRun'ı yeniden başlatın ve pod çözümlemesi aracılığıyla TaskRun günlüklerini alın.
  - **🔭 Gözlemlenebilirlik**: İsteğe bağlı OpenTelemetry dağıtık izleme ve özel örnekleme oranları ile metrikler. Gerçek zamanlı istatistikler için `/stats` endpoint'ini içerir. Bkz. [OTEL.md](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/OTEL.md).
  
  Diğer Kubernetes MCP sunucusu uygulamalarının aksine, bu **sadece** `kubectl` veya `helm` komut satırı araçlarının etrafında bir sarmalayıcı **DEĞİLDİR**.
  Bu, doğrudan Kubernetes API sunucusu ile etkileşime giren **Go tabanlı native bir uygulamadır**.
  
  Sistemde yüklü olması gereken **DÖŞ HARICI bağımlılık veya araç YOKTUR**.
  Native ikili dosyaları kullanıyorsanız, sisteminizde Node veya Python yüklü olması gerekmez.
  
  - **✅ Hafif**: Sunucu Linux, macOS ve Windows için tek bir native ikili dosya olarak dağıtılır.
  - **✅ Yüksek Performans / Düşük Gecikme**: Harici komutları çağırma ve bekleme yükü olmadan doğrudan Kubernetes API sunucusu ile etkileşime girer.
  - **✅ Multi-Cluster**: Aynı anda birden fazla Kubernetes cluster'ı ile etkileşime girebilir (kubeconfig dosyalarınızda tanımlanmış olarak).
  - **✅ Platformlar Arası**: Linux, macOS ve Windows için native ikili dosya, npm paketi, Python paketi ve container/Docker image olarak mevcuttur.
  - **✅ Yapılandırılabilir**: [Komut satırı argümanlarını](#yapılandırma), [TOML yapılandırma dosyalarını](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/configuration.md) ve ortam değişkenlerini destekler.
  - **✅ İyi test edilmiş**: Sunucu, farklı Kubernetes ortamları arasında güvenilirliğini ve doğruluğunu sağlamak için kapsamlı bir test paketine sahiptir.
  - **📚 Dokümantasyon**: [Kurulum rehberleri](https://github.com/containers/kubernetes-mcp-server/tree/HEAD/docs/), yapılandırma referansı ve gözlemlenebilirlik dahil kapsamlı [kullanıcı dokumentasyonu](https://github.com/containers/kubernetes-mcp-server/tree/HEAD/docs/).
  
  ## 🚀 Başlarken <a id="başlarken"></a>
  
  ### Gereksinimler
  
  - Bir Kubernetes cluster'ına erişim.
  
  <details>
  <summary><b>Claude Code</b></summary>
  
  [Kullanıcı dokumentasyonumuzda](https://github.com/containers/kubernetes-mcp-server/tree/HEAD/docs/) [Claude Code başlangıç rehberine](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/getting-started-claude-code.md) bakın.
  
  Adanmış ServiceAccount ve salt okunur erişim ile güvenli bir üretim kurulumu için [Kubernetes kurulum rehberine](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/getting-started-kubernetes.md) de bakın.
  
  </details>
  
  ### Claude Desktop
  
  #### npx Kullanarak
  
  npm yüklüyse, bu `kubernetes-mcp-server` ile Claude Desktop'ta başlamanın en hızlı yoludur.
  
  `claude_desktop_config.json` dosyanızı açın ve mcp sunucusunu `mcpServers` listesine ekleyin:
  
  ```json
  {
    "mcpServers": {
      "kubernetes": {
        "command": "npx",
        "args": ["-y", "kubernetes-mcp-server@latest"]
      }
    }
  }
  ```
  
  ### VS Code / VS Code Insiders
  
  Aşağıdaki linki basarak VS Code Insiders'da Kubernetes MCP server uzantısını yükleyin:
  
  [](https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522kubernetes%2522%252C%2522command%2522%253A%2522npx%2522%252C%2522args%2522%253A%255B%2522-y%2522%252C%2522kubernetes-mcp-server%2540latest%2522%255D%257D)
  [](https://insiders.vscode.dev/redirect?url=vscode-insiders%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522kubernetes%2522%252C%2522command%2522%253A%2522npx%2522%252C%2522args%2522%253A%255B%2522-y%2522%252C%2522kubernetes-mcp-server%2540latest%2522%255D%257D)
  
  Alternatif olarak, aşağıdaki komutu çalıştırarak uzantıyı manuel olarak yükleyebilirsiniz:
  
  ```shell
  # VS Code için
  code --add-mcp '{"name":"kubernetes","command":"npx","args":["kubernetes-mcp-server@latest"]}'
  # VS Code Insiders için
  code-insiders --add-mcp '{"name":"kubernetes","command":"npx","args":["kubernetes-mcp-server@latest"]}'
  ```
  
  ### Cursor
  
  Aşağıdaki linki basarak Cursor'da Kubernetes MCP server uzantısını yükleyin:
  
  [![Install MCP Server](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=kubernetes-mcp-server&config=eyJjb21tYW5kIjoibnB4IC15IGt1YmVybmV0ZXMtbWNwLXNlcnZlckBsYXRlc3QifQ%3D%3D)
  
  Alternatif olarak, `mcp.json` dosyasını düzenleyerek uzantıyı manuel olarak yükleyebilirsiniz:
  
  ```json
  {
    "mcpServers": {
      "kubernetes-mcp-server": {
        "command": "npx",
        "args": ["-y", "kubernetes-mcp-server@latest"]
      }
    }
  }
  ```
  
  ### Goose CLI
  
  [Goose CLI](https://blog.marcnuri.com/goose-on-machine-ai-agent-cli-introduction) yapay zeka (AI) ajanları ile başlamak için en kolay (ve en ucuz) yoldur.
  
  #### npm Kullanarak
  
  npm yüklüyse, bu `kubernetes-mcp-server` ile başlamanın en hızlı yoludur.
  
  Goose `config.yaml` dosyanızı açın ve mcp sunucusunu `mcpServers` listesine ekleyin:
  
  ```yaml
  extensions:
    kubernetes:
      command: npx
      args:
        - -y
        - kubernetes-mcp-server@latest
  ```
  
  ## 🎥 Demolar <a id="demolar"></a>
  
  ### OpenShift Deployment'ını teşhis etme ve otomatik olarak düzeltme
  
  Kubernetes MCP server'ının Claude Desktop tarafından, herhangi bir kullanıcı yardımı olmadan OpenShift'te bir deployment'ı otomatik olarak teşhis etmek ve düzeltmek için nasıl kullanıldığını gösteren demo.
  
  https://github.com/user-attachments/assets/a576176d-a142-4c19-b9aa-a83dc4b8d941
  
  ### Basit bir oyun _Vibe Coding_ ve OpenShift'e dağıtma
  
  Bu demoda, VS Code kullanarak basit bir oyunu _Vibe Coding_ yapma sürecini ve bunu OpenShift'e dağıtmak için [Podman MCP server](https://github.com/manusa/podman-mcp-server) ve Kubernetes MCP server'ını nasıl kullanacağınızı göstereceğim.
  
  <a href="https://www.youtube.com/watch?v=l05jQDSrzVI" target="_blank">
   
  </a>
  
  ### VS Code'da Kubernetes MCP Server ile GitHub Copilot'ı Güçlendirin - Tek Tıklamalı Kurulum!
  
  Bu demoda, Kubernetes MCP server'ını VS code'da nasıl kuracağınızı bir linki tıklayarak göstereceğim.
  
  <a href="https://youtu.be/AI4ljYMkgtA" target="_blank">
   
  </a>
  
  ## ⚙️ Yapılandırma <a id="yapılandırma"></a>
  
  Kubernetes MCP server'ı komut satırı (CLI) argümanları kullanılarak yapılandırılabilir.
  
  CLI yürütülebilir dosyasını `npx`, `uvx` kullanarak veya [son yayın ikili dosyasını](https://github.com/containers/kubernetes-mcp-server/releases/latest) indirerek çalıştırabilirsiniz.
  
  ```shell
  # Kubernetes MCP server'ını npx kullanarak çalıştırın (node ve npm yüklüyse)
  npx kubernetes-mcp-server@latest --help
  ```
  
  ```shell
  # Kubernetes MCP server'ını uvx kullanarak çalıştırın (uv ve python yüklüyse)
  uvx kubernetes-mcp-server@latest --help
  ```
  
  ```shell
  # Kubernetes MCP server'ını en son yayın ikili dosyasını kullanarak çalıştırın
  ./kubernetes-mcp-server --help
  ```
  
  ### Yapılandırma Seçenekleri
  
  | Seçenek                   | Açıklama                                                                                                                                                                                                                                                                                   |
  | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `--port`                  | MCP sunucusunu Streamable HTTP modu (path /mcp) ve Server-Sent Event (SSE) (path /sse) modunda başlatır ve belirtilen port'ta dinler.                                                                                                                                                    |
  | `--log-level`             | Günlüğe kaydetme seviyesini ayarlar (değerler [0-9 arası](https://github.com/kubernetes/community/blob/master/contributors/devel/sig-instrumentation/logging.md)). [kubectl günlüğe kaydetme seviyelerine](https://kubernetes.io/docs/reference/kubectl/quick-reference/#kubectl-output-verbosity-and-debugging) benzer. |
  | `--config`                | (İsteğe bağlı) Ana TOML yapılandırma dosyasının yolu. Ayrıntılar için [Yapılandırma Referansı](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/configuration.md)'na bakın.                                                                                                                                                        |
  | `--config-dir`            | (İsteğe bağlı) Drop-in yapılandırma dizininin yolu. Dosyalar sözlüksel (alfabetik) sırada yüklenir. `--config` belirtilirse ana config dosyasına göre `conf.d` olarak varsayılan ayarlanır. Ayrıntılar için [Yapılandırma Referansı](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/configuration.md)'na bakın.                                     |
  | `--kubeconfig`            | Kubernetes yapılandırma dosyasının yolu. Sağlanmazsa, yapılandırmayı çözümlemeye çalışır (cluster içi, varsayılan konum, vb.).                                                                                                                                                    |
  | `--list-output`           | Kaynak listesi işlemleri için çıktı biçimi (biri: yaml, table) (varsayılan "table")                                                                                                                                                                                                            |
  | `--read-only`             | Ayarlanırsa, MCP sunucusu salt okunur modda çalışır, yani Kubernetes cluster'ına herhangi bir yazma işlemine (oluştur, güncelle, sil) izin vermez. Bu, cluster'ı değişiklikler yapmadan hata ayıklamak veya incelemek için yararlıdır.                                                          |
  | `--disable-destructive`   | Ayarlanırsa, MCP sunucusu Kubernetes cluster'ı üzerindeki tüm yıkıcı işlemleri (sil, güncelle, vb.) devre dışı bırakır. Bu, cluster'ı yanlışlıkla değişiklik yapmadan hata ayıklamak veya incelemek için yararlıdır. Bu seçenek `--read-only` kullanıldığında hiçbir etkisi yoktur.            |
  | `--stateless`             | Ayarlanırsa, MCP sunucusu durum bilgisiz modda çalışır, araç ve istem değişiklik bildirimlerini devre dışı bırakır. Bu, müşteri durumunun korunması istenmediği container dağıtımları, yük dengeleme ve serverless ortamlar için yararlıdır.                                                       |
  | `--toolsets`              | Etkinleştirilecek araç setlerinin virgülle ayrılmış listesi. Daha fazla bilgi için [🛠️ Araçlar ve İşlevsellik](#araçlar-ve-işlevsellik) bölümünü kontrol edin.                                                                                                                                                |
  | `--disable-multi-cluster` | Ayarlanırsa, MCP sunucusu multi-cluster desteğini devre dışı bırakır ve kubeconfig dosyasındaki yalnızca geçerli context'i kullanır. Bunu, MCP sunucusunu tek bir cluster'a kısıtlamak istiyorsanız yararlıdır.                                                                                          |
  | `--cluster-provider`      | Kullanılacak cluster sağlayıcı stratejisi (biri: kubeconfig, in-cluster, kcp, disabled). Ayarlanmazsa, sunucu ortama göre otomatik olarak algılar.                                                                                                                                           |
  
  > **Not**: Çoğu CLI seçeneğinin eşdeğer TOML yapılandırma alanları vardır. `--disable-multi-cluster` bayrağı TOML'de `cluster_provider_strategy = "disabled"` ayarlamaya eşdeğerdir. Tüm TOML seçenekleri için [Yapılandırma Referansı](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/configuration.md)'na bakın.
  
  ### TOML Yapılandırma Dosyaları
  
  Karmaşık veya kalıcı yapılandırmalar için CLI argümanları yerine TOML yapılandırma dosyalarını kullanın:
  
  ```shell
  kubernetes-mcp-server --config /etc/kubernetes-mcp-server/config.toml
  ```
  
  **Örnek yapılandırma:**
  
  ```toml
  log_level = 2
  read_only = true
  toolsets = ["core", "config", "helm", "kubevirt"]
  
  # Hassas kaynaklara erişimi reddet
  [[denied_resources]]
  group = ""
  version = "v1"
  kind = "Secret"
  
  [telemetry]
  endpoint = "http://localhost:4317"
  ```
  
  Kapsamlı TOML yapılandırma dokümantasyonu için, dahil:
  
  - Tüm yapılandırma seçenekleri ve varsayılanları
  - Modüler ayarlar için drop-in yapılandırma dosyaları
  - SIGHUP aracılığıyla dinamik yapılandırma yeniden yükleme
  - Hassas kaynak türlerine erişimi kısıtlamak için reddedilen kaynaklar
  - MCP Tool Search için sunucu yönergeleri
  - [Özel MCP promptları](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/prompts.md)
  - HTTP modu için OAuth/OIDC kimlik doğrulaması ([Keycloak](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/KEYCLOAK_OIDC_SETUP.md), [Microsoft Entra ID](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/ENTRA_ID_SETUP.md))
  
  **[Yapılandırma Referansı](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/configuration.md)**'na bakın.
  
  ## 📊 MCP Günlüğe Kaydetme <a id="mcp-günlüğe-kaydetme"></a>
  
  Sunucu, MCP günlüğe kaydetme yeteneğini destekler ve istemcilerin yapılandırılmış günlük mesajları aracılığıyla hata ayıklama bilgisi almasını sağlar.
  Kubernetes API hataları otomatik olarak kategorize edilir ve uygun önem düzeyleri ile istemcilere günlüğe kaydedilir.
  Hassas veriler (token'lar, anahtarlar, parolalar, bulut kimlik bilgileri) istemcilere gönderilmeden önce otomatik olarak silinir.
  
  **[MCP Günlüğe Kaydetme Rehberi](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/logging.md)**'ne bakın.
  
  ## 🛠️ Araçlar ve İşlevsellik <a id="araçlar-ve-işlevsellik"></a>
  
  Kubernetes MCP server'ı `--toolsets` komut satırı bayrağı veya `toolsets` yapılandırma seçeneği aracılığıyla belirli araç ve işlevsellik gruplarını (araçlar, kaynaklar, promptlar vb.) etkinleştirmeyi veya devre dışı bırakmayı destekler.
  Bu, AI araçlarınız için hangi Kubernetes işlevselliğinin kullanılabilir olduğunu kontrol etmenizi sağlar.
  Yalnızca ihtiyaç duyduğunuz araç setlerini etkinleştirmek, context boyutunu azaltmaya ve LLM'nin araç seçimi doğruluğunu iyileştirmeye yardımcı olabilir.
  
  ### Kullanılabilir Araç Setleri
  
  Aşağıdaki araç setleri mevcuttur (Varsayılan sütununda ✓ işareti bulunan araç setleri varsayılan olarak etkindir):
  
  <!-- AVAILABLE-TOOLSETS-START -->
  
  | Araç Seti  | Açıklama                                                                                                                                                                     | Varsayılan |
  |----------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------|
  | config   | Geçerli yerel Kubernetes yapılandırmasını (kubeconfig) görüntüleyin ve yönetin                                                                                                         | ✓       |
  | core     | Kubernetes yönetimi için en yaygın araçlar (Pod'lar, Genel Kaynaklar, Event'ler, vb.)                                                                                             | ✓       |
  | helm     | Helm chart'larını ve yayınlarını yönetmek için araçlar                                                                                                                                     |         |
  | kcp      | Kcp çalışma alanlarını ve multi-tenancy özelliklerini yönetin                                                                                                                                |         |
  | kiali    | Kiali'yi yönetmek için en yaygın araçlar, daha fazla ayrıntı için [Kiali dokümantasyonuna](https://github.com/containers/kubernetes-mcp-server/blob/main/docs/KIALI.md) bakın.            |         |
  | kubevirt | KubeVirt sanal makine yönetimi araçları, daha fazla ayrıntı için [KubeVirt dokümantasyonuna](https://github.com/containers/kubernetes-mcp-server/blob/main/docs/kubevirt.md) bakın. |         |
  | tekton   | Tekton pipeline yönetimi araçları Pipelines, PipelineRuns, Tasks ve TaskRuns için.                                                                                              |         |
  
  <!-- AVAILABLE-TOOLSETS-END -->
  
  ### Araçlar
  
  Multi-cluster desteği etkinse (varsayılan) ve birden fazla cluster'a erişiminiz varsa, tüm uygulanabilir araçlar, o işlem için kullanılacak Kubernetes context'ini (cluster'ı) belirtmek için ek bir `context` argümanı içerecektir.
  
  <!-- AVAILABLE-TOOLSETS-TOOLS-START -->
  
  <details>
  
  <summary>config</summary>
  
  - **configuration_contexts_list** - Kubeconfig dosyasından tüm kullanılabilir context adlarını ve ilişkili sunucu url'lerini listeleyin
  
  - **targets_list** - Tüm kullanılabilir hedefleri listeleyin
  
  - **configuration_view** - Geçerli Kubernetes yapılandırma içeriğini kubeconfig YAML olarak alın
    - `minified` (`boolean`) - Yapılandırmanın minifiye edilmiş bir versiyonunu döndürün. True olarak ayarlanırsa, yalnızca geçerli context ve o context'in yapılandırmasının ilgili parçalarını tutar. False olarak ayarlanırsa, tüm context'ler, cluster'lar, auth-info'lar ve kullanıcılar yapılandırmada döndürülür. (İsteğe bağlı, varsayılan true)
  
  </details>
  
  <details>
  
  <summary>core</summary>
  
  - **events_list** - Hata ayıklamak ve sorun gidermek için geçerli cluster'daki tüm namespace'lerden Kubernetes event'lerini (uyarılar, hatalar, durum değişiklikleri) listeleyin
    - `fieldSelector` (`string`) - Event'leri alan değerlerine göre filtrelemek için isteğe bağlı Kubernetes field selector'ı (örn. 'type=Warning', 'involvedObject.name=my-pod'). Desteklenen alanlar: involvedObject.kind, involvedObject.name, involvedObject.namespace, involvedObject.uid, involvedObject.apiVersion, involvedObject.resourceVersion, involvedObject.fieldPath, reason, reportingComponent, source, type. Bkz. https://kubernetes.io/docs/concepts/overview/working-with-objects/field-selectors/
    - `namespace` (`string`) - Event'leri alacak isteğe bağlı Namespace. Sağlanmazsa, tüm namespace'lerden event'leri listeler
  
  - **namespaces_list** - Geçerli cluster'daki tüm Kubernetes namespace'lerini listeleyin
    - `fieldSelector` (`string`) - Namespace'leri alan değerlerine göre filtrelemek için isteğe bağlı Kubernetes field selector'ı (örn. 'metadata.name=default', 'status.phase=Active'). Desteklenen alanlar: metadata.name, status.phase. Bkz. https://kubernetes.io/docs/concepts/overview/working-with-objects/field-selectors/
  
  - **projects_list** - Geçerli cluster'daki tüm OpenShift project'lerini listeleyin
  
  - **nodes_log** - Kubernetes node'undan günlükleri alın (kubelet, kube-proxy veya diğer sistem günlükleri). Bu, Kubernetes API proxy'si aracılığıyla kubelet'e erişir
    - `name` (`string`) **(gerekli)** - Günlükleri alınacak node'un adı
    - `query` (`string`) **(gerekli)** - query, günlüklerin döndürüleceği servis(ler) veya dosyaları belirtir (gerekli). Örnek: kubelet günlüklerini almak için "kubelet", node'dan belirli bir günlük dosyasını almak için "/<log-file-name>" (örn., "/var/log/kubelet.log" veya "/var/log/kube-proxy.log")
    - `tailLines` (`integer`) - Günlüklerin sonundan alınacak satır sayısı (İsteğe bağlı, 0 tüm günlükleri anlamına gelir)
  
  - **nodes_stats_summary** - Kubelet'in Summary API'sı aracılığıyla Kubernetes node'undan ayrıntılı kaynak kullanım istatistikleri alın. CPU, bellek, dosya sistemi ve ağ kullanımı dahil olmak üzere node, pod ve container seviyeleri de kapsamlı metrikler sağlar. cgroup v2 ve kernel 4.20+ olan sistemlerde PSI (Pressure Stall Information) metriklerini de içerir ve CPU, bellek ve I/O için kaynak baskısını gösterir. Bkz. https://kubernetes.io/docs/reference/instrumentation/understand-psi-metrics/ PSI metrikleri hakkında detaylar için
    - `name` (`string`) **(gerekli)** - Stats alınacak node'un adı
  
  - **nodes_top** - Kubernetes Metrics Server tarafından kaydedilen belirtilen Kubernetes Node'ları veya cluster'daki tüm node'lar için kaynak tüketimini (CPU ve bellek) listeleyin
    - `label_selector` (`string`) - Node'ları label'e göre filtrelemek için Kubernetes label selector'ı (örn. 'node-role.kubernetes.io/worker=') (İsteğe bağlı, yalnızca name sağlanmadığında uygulanabilir)
    - `name` (`string`) - Kaynak tüketimini alacak Node'un adı (İsteğe bağlı, name sağlanmazsa tüm Node'lar)
  
  - **pods_list** - Geçerli cluster'daki t
---

# Kubernetes MCP Server

[![GitHub License](https://img.shields.io/github/license/containers/kubernetes-mcp-server)](https://github.com/containers/kubernetes-mcp-server/blob/main/LICENSE)
[![npm](https://img.shields.io/npm/v/kubernetes-mcp-server)](https://www.npmjs.com/package/kubernetes-mcp-server)
[![PyPI - Version](https://img.shields.io/pypi/v/kubernetes-mcp-server)](https://pypi.org/project/kubernetes-mcp-server/)
[![GitHub release (latest SemVer)](https://img.shields.io/github/v/release/containers/kubernetes-mcp-server?sort=semver)](https://github.com/containers/kubernetes-mcp-server/releases/latest)
[![Build](https://github.com/containers/kubernetes-mcp-server/actions/workflows/build.yaml/badge.svg)](https://github.com/containers/kubernetes-mcp-server/actions/workflows/build.yaml)

[✨ Features](#features) | [🚀 Getting Started](#getting-started) | [🎥 Demos](#demos) | [⚙️ Configuration](#configuration) | [🛠️ Tools](#tools-and-functionalities) | [💬 Community](#community) | [🧑‍💻 Development](#development)

https://github.com/user-attachments/assets/be2b67b3-fc1c-4d11-ae46-93deba8ed98e

## ✨ Features <a id="features"></a>

A powerful and flexible Kubernetes [Model Context Protocol (MCP)](https://blog.marcnuri.com/model-context-protocol-mcp-introduction) server implementation with support for **Kubernetes** and **OpenShift**.

- **✅ Configuration**:
  - Automatically detect changes in the Kubernetes configuration and update the MCP server.
  - **View** and manage the current [Kubernetes `.kube/config`](https://blog.marcnuri.com/where-is-my-default-kubeconfig-file) or in-cluster configuration.
- **✅ Generic Kubernetes Resources**: Perform operations on **any** Kubernetes or OpenShift resource.
  - Any CRUD operation (Create or Update, Get, List, Delete).
- **✅ Pods**: Perform Pod-specific operations.
  - **List** pods in all namespaces or in a specific namespace.
  - **Get** a pod by name from the specified namespace.
  - **Delete** a pod by name from the specified namespace.
  - **Show logs** for a pod by name from the specified namespace.
  - **Top** gets resource usage metrics for all pods or a specific pod in the specified namespace.
  - **Exec** into a pod and run a command.
  - **Run** a container image in a pod and optionally expose it.
- **✅ Namespaces**: List Kubernetes Namespaces.
- **✅ Events**: View Kubernetes events in all namespaces or in a specific namespace.
- **✅ Projects**: List OpenShift Projects.
- **☸️ Helm**:
  - **Install** a Helm chart in the current or provided namespace.
  - **List** Helm releases in all namespaces or in a specific namespace.
  - **Uninstall** a Helm release in the current or provided namespace.
- **🔧 Tekton**: Tekton-specific operations that complement generic Kubernetes resource management.
  - **Pipeline**: Start a Tekton Pipeline by creating a PipelineRun.
  - **PipelineRun**: Restart, cancel, troubleshoot, and retrieve PipelineRun logs.
  - **Task**: Start a Tekton Task by creating a TaskRun.
  - **TaskRun**: Restart a TaskRun with the same spec, and retrieve TaskRun logs via pod resolution.
- **🔭 Observability**: Optional OpenTelemetry distributed tracing and metrics with custom sampling rates. Includes `/stats` endpoint for real-time statistics. See [OTEL.md](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/OTEL.md).

Unlike other Kubernetes MCP server implementations, this **IS NOT** just a wrapper around `kubectl` or `helm` command-line tools.
It is a **Go-based native implementation** that interacts directly with the Kubernetes API server.

There is **NO NEED** for external dependencies or tools to be installed on the system.
If you're using the native binaries you don't need to have Node or Python installed on your system.

- **✅ Lightweight**: The server is distributed as a single native binary for Linux, macOS, and Windows.
- **✅ High-Performance / Low-Latency**: Directly interacts with the Kubernetes API server without the overhead of calling and waiting for external commands.
- **✅ Multi-Cluster**: Can interact with multiple Kubernetes clusters simultaneously (as defined in your kubeconfig files).
- **✅ Cross-Platform**: Available as a native binary for Linux, macOS, and Windows, as well as an npm package, a Python package, and container/Docker image.
- **✅ Configurable**: Supports [command-line arguments](#configuration), [TOML configuration files](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/configuration.md), and environment variables.
- **✅ Well tested**: The server has an extensive test suite to ensure its reliability and correctness across different Kubernetes environments.
- **📚 Documentation**: Comprehensive [user documentation](https://github.com/containers/kubernetes-mcp-server/tree/HEAD/docs/) including setup guides, configuration reference, and observability.

## 🚀 Getting Started <a id="getting-started"></a>

### Requirements

- Access to a Kubernetes cluster.

<details>
<summary><b>Claude Code</b></summary>

Follow the [dedicated Claude Code getting started guide](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/getting-started-claude-code.md) in our [user documentation](https://github.com/containers/kubernetes-mcp-server/tree/HEAD/docs/).

For a secure production setup with dedicated ServiceAccount and read-only access, also review the [Kubernetes setup guide](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/getting-started-kubernetes.md).

</details>

### Claude Desktop

#### Using npx

If you have npm installed, this is the fastest way to get started with `kubernetes-mcp-server` on Claude Desktop.

Open your `claude_desktop_config.json` and add the mcp server to the list of `mcpServers`:

```json
{
  "mcpServers": {
    "kubernetes": {
      "command": "npx",
      "args": ["-y", "kubernetes-mcp-server@latest"]
    }
  }
}
```

### VS Code / VS Code Insiders

Install the Kubernetes MCP server extension in VS Code Insiders by pressing the following link:

[](https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522kubernetes%2522%252C%2522command%2522%253A%2522npx%2522%252C%2522args%2522%253A%255B%2522-y%2522%252C%2522kubernetes-mcp-server%2540latest%2522%255D%257D)
[](https://insiders.vscode.dev/redirect?url=vscode-insiders%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522kubernetes%2522%252C%2522command%2522%253A%2522npx%2522%252C%2522args%2522%253A%255B%2522-y%2522%252C%2522kubernetes-mcp-server%2540latest%2522%255D%257D)

Alternatively, you can install the extension manually by running the following command:

```shell
# For VS Code
code --add-mcp '{"name":"kubernetes","command":"npx","args":["kubernetes-mcp-server@latest"]}'
# For VS Code Insiders
code-insiders --add-mcp '{"name":"kubernetes","command":"npx","args":["kubernetes-mcp-server@latest"]}'
```

### Cursor

Install the Kubernetes MCP server extension in Cursor by pressing the following link:

[![Install MCP Server](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=kubernetes-mcp-server&config=eyJjb21tYW5kIjoibnB4IC15IGt1YmVybmV0ZXMtbWNwLXNlcnZlckBsYXRlc3QifQ%3D%3D)

Alternatively, you can install the extension manually by editing the `mcp.json` file:

```json
{
  "mcpServers": {
    "kubernetes-mcp-server": {
      "command": "npx",
      "args": ["-y", "kubernetes-mcp-server@latest"]
    }
  }
}
```

### Goose CLI

[Goose CLI](https://blog.marcnuri.com/goose-on-machine-ai-agent-cli-introduction) is the easiest (and cheapest) way to get rolling with artificial intelligence (AI) agents.

#### Using npm

If you have npm installed, this is the fastest way to get started with `kubernetes-mcp-server`.

Open your goose `config.yaml` and add the mcp server to the list of `mcpServers`:

```yaml
extensions:
  kubernetes:
    command: npx
    args:
      - -y
      - kubernetes-mcp-server@latest
```

## 🎥 Demos <a id="demos"></a>

### Diagnosing and automatically fixing an OpenShift Deployment

Demo showcasing how Kubernetes MCP server is leveraged by Claude Desktop to automatically diagnose and fix a deployment in OpenShift without any user assistance.

https://github.com/user-attachments/assets/a576176d-a142-4c19-b9aa-a83dc4b8d941

### _Vibe Coding_ a simple game and deploying it to OpenShift

In this demo, I walk you through the process of _Vibe Coding_ a simple game using VS Code and how to leverage [Podman MCP server](https://github.com/manusa/podman-mcp-server) and Kubernetes MCP server to deploy it to OpenShift.

<a href="https://www.youtube.com/watch?v=l05jQDSrzVI" target="_blank">
 
</a>

### Supercharge GitHub Copilot with Kubernetes MCP Server in VS Code - One-Click Setup!

In this demo, I'll show you how to set up Kubernetes MCP server in VS code just by clicking a link.

<a href="https://youtu.be/AI4ljYMkgtA" target="_blank">
 
</a>

## ⚙️ Configuration <a id="configuration"></a>

The Kubernetes MCP server can be configured using command line (CLI) arguments.

You can run the CLI executable either by using `npx`, `uvx`, or by downloading the [latest release binary](https://github.com/containers/kubernetes-mcp-server/releases/latest).

```shell
# Run the Kubernetes MCP server using npx (in case you have npm and node installed)
npx kubernetes-mcp-server@latest --help
```

```shell
# Run the Kubernetes MCP server using uvx (in case you have uv and python installed)
uvx kubernetes-mcp-server@latest --help
```

```shell
# Run the Kubernetes MCP server using the latest release binary
./kubernetes-mcp-server --help
```

### Configuration Options

| Option         | Description |
| -------------- | ----------- |
| `--version`    | Print version information and quit. |
| `--config`     | Path to the main TOML configuration file, or `-` to read it from stdin (HTTP mode only). See [Configuration Reference](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/configuration.md) for all options (port, toolsets, read_only, kubeconfig, …). |
| `--config-dir` | Directory of lexical `.toml` files. Usable alone or with `--config`. Omitted means no drop-ins. Relative paths are resolved against the working directory. |

> **Note**: Runtime settings are TOML (or existing env names), not CLI flags. See [Configuration Changes](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/configuration-changes.md) for the flag-to-TOML mapping.

### TOML Configuration Files

For complex or persistent configurations, use TOML configuration files instead of CLI arguments:

```shell
kubernetes-mcp-server --config /etc/kubernetes-mcp-server/config.toml
```

**Example configuration:**

```toml
log_level = 2
read_only = true
toolsets = ["core", "config", "helm", "kubevirt"]

# Reject Secret requests made by this server's Kubernetes client
[[denied_resources]]
group = ""
version = "v1"
kind = "Secret"

[telemetry]
endpoint = "http://localhost:4317"
```

`read_only` and `denied_resources` are best-effort guardrails. Kubernetes RBAC on the identity this server authenticates as is the access control to rely on. See [Cluster authorization](https://github.com/containers/kubernetes-mcp-server/tree/HEAD/docs/configuration.md#cluster-authorization).

For comprehensive TOML configuration documentation, including:

- All configuration options and their defaults
- Drop-in configuration files for modular settings
- Dynamic configuration reload via SIGHUP
- [Cluster authorization](https://github.com/containers/kubernetes-mcp-server/tree/HEAD/docs/configuration.md#cluster-authorization) for `read_only`, `denied_resources`, and the other guardrails
- Server instructions for MCP Tool Search
- [Custom MCP prompts](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/prompts.md)
- OAuth/OIDC authentication for HTTP mode ([Keycloak](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/KEYCLOAK_OIDC_SETUP.md), [Microsoft Entra ID](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/ENTRA_ID_SETUP.md))

See the **[Configuration Reference](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/configuration.md)**.

## 📊 MCP Logging <a id="mcp-logging"></a>

The server supports the MCP logging capability, allowing clients to receive debugging information via structured log messages.
Kubernetes API errors are automatically categorized and logged to clients with appropriate severity levels.
MCP log notifications apply best-effort redaction for known credential patterns before being sent to clients. This does not sanitize tool results or guarantee removal of arbitrary sensitive data.

See the **[MCP Logging Guide](https://github.com/containers/kubernetes-mcp-server/blob/HEAD/docs/logging.md)**.

## 🛠️ Tools and Functionalities <a id="tools-and-functionalities"></a>

The Kubernetes MCP server supports enabling or disabling specific groups of tools and functionalities (tools, resources, prompts, and so on) via the `toolsets` configuration option.
This allows you to control which Kubernetes functionalities are available to your AI tools.
Enabling only the toolsets you need can help reduce the context size and improve the LLM's tool selection accuracy.

### Validated Kubernetes Ecosystem Projects

The following CNCF and Kubernetes ecosystem projects are covered by
automated evaluation scenarios in [`evals/tasks`](https://github.com/containers/kubernetes-mcp-server/tree/HEAD/evals/tasks). Most scenarios
work with just the `core` toolset. The dedicated toolsets below are optional
and only needed for the project-specific scenarios noted.

<!-- VALIDATED-PROJECTS-START -->

| Project | Optional toolset(s) | Eval scenarios |
|---------|---------------------|----------------|
| [Helm](https://helm.sh) | `helm` | 3 |
| [Istio](https://istio.io) | `kiali` | 5 |
| [Kiali](https://kiali.io) | `kiali` | 16 |
| [Korrel8r](https://korrel8r.github.io/korrel8r/) | `korrel8r` | 1 |
| [Kubernetes](https://kubernetes.io) | - | 35 |
| [KubeVirt](https://kubevirt.io) | `kubevirt`, `tekton` | 30 |
| [NetObserv](https://netobserv.io) | `netobserv` | 4 |
| [Tekton](https://tekton.dev) | `tekton` | 9 |

<!-- VALIDATED-PROJECTS-END -->

### Available Toolsets

The following sets of tools are available (toolsets marked with ✓ in the Default column are enabled by default):

<!-- AVAILABLE-TOOLSETS-START -->

| Toolset                        | Description                                                                                                                                                                                                                             | Default |
|--------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------|
| config                         | View and manage the current local Kubernetes configuration (kubeconfig)                                                                                                                                                                 | ✓       |
| core                           | Most common tools for Kubernetes management (Pods, Generic Resources, Events, etc.)                                                                                                                                                     | ✓       |
| helm                           | Tools for managing Helm charts and releases                                                                                                                                                                                             |         |
| kcp                            | Manage kcp workspaces and multi-tenancy features                                                                                                                                                                                        |         |
| kiali                          | Most common tools for managing Kiali, check the [Kiali documentation](https://github.com/containers/kubernetes-mcp-server/blob/main/docs/KIALI.md) for more details.                                                                    |         |
| kubevirt                       | KubeVirt virtual machine management tools, check the [KubeVirt documentation](https://github.com/containers/kubernetes-mcp-server/blob/main/docs/kubevirt.md) for more details.                                                         |         |
| netobserv                      | Network observability tools backed by the NetObserv console plugin API (flows, metrics, export). Check the [NetObserv documentation](https://github.com/containers/kubernetes-mcp-server/blob/main/docs/NETOBSERV.md) for more details. |         |
| observability/alert-management | Toolset for listing OpenShift alerts and managing alert rules via the monitoring-plugin management API.                                                                                                                                 |         |
| observability/korrel8r         | Correlate Kubernetes resources with logs, metrics, alerts, and traces using Korrel8r.                                                                                                                                                   |         |
| observability/logs             | Toolset for querying Loki logs                                                                                                                                                                                                          |         |
| observability/metrics          | Toolset for querying Prometheus and Alertmanager, including listing, creating, updating, and deleting silences.                                                                                                                         |         |
| observability/otelcol          | Toolset for OpenTelemetry Collector configuration assistance including schema validation, component documentation, and version management.                                                                                              |         |
| observability/traces           | Distributed tracing tools for discovering Tempo instances, searching and retrieving traces, and exploring trace attributes.                                                                                                             |         |
| tekton                         | Tekton pipeline management tools for Pipelines, PipelineRuns, Tasks, TaskRuns, and troubleshooting.                                                                                                                                     |         |

<!-- AVAILABLE-TOOLSETS-END -->

### Tools

In case multi-cluster support is enabled (default) and you have access to multiple clusters, all applicable tools will include an additional `context` argument to specify the Kubernetes context (cluster) to use for that operation.

<!-- AVAILABLE-TOOLSETS-TOOLS-START -->

<details>

<summary>config</summary>

- **configuration_contexts_list** - List all available context names and associated server urls from the kubeconfig file

- **targets_list** - List all available targets

- **configuration_view** - Get the current Kubernetes configuration content as a kubeconfig YAML
  - `minified` (`boolean`) - Return a minified version of the configuration. If set to true, keeps only the current-context and the relevant pieces of the configuration for that context. If set to false, all contexts, clusters, auth-infos, and users are returned in the configuration. (Optional, default true)

</details>

<details>

<summary>core</summary>

- **events_list** - List Kubernetes events (warnings, errors, state changes) for debugging and troubleshooting in the current cluster from all namespaces. Use limit and continue to retrieve a large list one page at a time.
  - `continue` (`string`) - Opaque token from the continue field of the previous page. Send it unchanged with the same limit, namespace, and selectors to retrieve the next page. Omit on the first call.
  - `fieldSelector` (`string`) - Optional Kubernetes field selector to filter events by field values (e.g. 'type=Warning', 'involvedObject.name=my-pod'). Supported fields: involvedObject.kind, involvedObject.name, involvedObject.namespace, involvedObject.uid, involvedObject.apiVersion, involvedObject.resourceVersion, involvedObject.fieldPath, reason, reportingComponent, source, type. See https://kubernetes.io/docs/concepts/overview/working-with-objects/field-selectors/
  - `limit` (`integer`) - Maximum number of items to return. Omit or set to 0 to list everything, which fails if the response exceeds max_backend_response_bytes. Retry with a smaller limit when that happens. The API may return fewer items than requested.
  - `namespace` (`string`) - Optional Namespace to retrieve the events from. If not provided, will list events from all namespaces

- **namespaces_list** - List all the Kubernetes namespaces in the current cluster. Use limit and continue to retrieve a large list one page at a time.
  - `continue` (`string`) - Opaque token from the continue field of the previous page. Send it unchanged with the same limit, namespace, and selectors to retrieve the next page. Omit on the first call.
  - `fieldSelector` (`string`) - Optional Kubernetes field selector to filter namespaces by field values (e.g. 'metadata.name=default', 'status.phase=Active'). Supported fields: metadata.name, status.phase. See https://kubernetes.io/docs/concepts/overview/working-with-objects/field-selectors/
  - `limit` (`integer`) - Maximum number of items to return. Omit or set to 0 to list everything, which fails if the response exceeds max_backend_response_bytes. Retry with a smaller limit when that happens. The API may return fewer items than requested.

- **projects_list** - List all the OpenShift projects in the current cluster. Use limit and continue to retrieve a large list one page at a time.
  - `continue` (`string`) - Opaque token from the continue field of the previous page. Send it unchanged with the same limit, namespace, and selectors to retrieve the next page. Omit on the first call.
  - `limit` (`integer`) - Maximum number of items to return. Omit or set to 0 to list everything, which fails if the response exceeds max_backend_response_bytes. Retry with a smaller limit when that happens. The API may return fewer items than requested.

- **nodes_log** - Get logs from a Kubernetes node (kubelet, kube-proxy, or other system logs). This accesses node logs through the Kubernetes API proxy to the kubelet
  - `name` (`string`) **(required)** - Name of the node to get logs from
  - `query` (`string`) **(required)** - query specifies services(s) or files from which to return logs (required). Example: "kubelet" to fetch kubelet logs, "/<log-file-name>" to fetch a specific log file from the node (e.g., "/var/log/kubelet.log" or "/var/log/kube-proxy.log")
  - `tailLines` (`integer`) - Number of lines to retrieve from the end of the logs (Optional, 0 means all logs)

- **nodes_stats_summary** - Get detailed resource usage statistics from a Kubernetes node via the kubelet's Summary API. Provides comprehensive metrics including CPU, memory, filesystem, and network usage at the node, pod, and container levels. On systems with cgroup v2 and kernel 4.20+, also includes PSI (Pressure Stall Information) metrics that show resource pressure for CPU, memory, and I/O. See https://kubernetes.io/docs/reference/instrumentation/understand-psi-metrics/ for details on PSI metrics
  - `name` (`string`) **(required)** - Name of the node to get stats from

- **nodes_top** - List the resource consumption (CPU and memory) as recorded by the Kubernetes Metrics Server for the specified Kubernetes Nodes or all nodes in the cluster. Use limit and continue to retrieve a large list one page at a time.
  - `continue` (`string`) - Opaque token from the continue field of the previous page. Send it unchanged with the same limit, namespace, and selectors to retrieve the next page. Omit on the first call.
  - `label_selector` (`string`) - Kubernetes label selector (e.g. 'node-role.kubernetes.io/worker=') to filter nodes by label (Optional, only applicable when name is not provided)
  - `limit` (`integer`) - Maximum number of items to return. Omit or set to 0 to list everything, which fails if the response exceeds max_backend_response_bytes. Retry with a smaller limit when that happens. The API may return fewer items than requested.
  - `name` (`string`) - Name of the Node to get the resource consumption from (Optional, all Nodes if not provided)

- **pods_list** - List all the Kubernetes pods in the current cluster from all namespaces. Use limit and continue to retrieve a large list one page at a time.
  - `continue` (`string`) - Opaque token from the continue field of the previous page. Send it unchanged with the same limit, namespace, and selectors to retrieve the next page. Omit on the first call.
  - `fieldSelector` (`string`) - Optional Kubernetes field selector to filter pods by field values (e.g. 'status.phase=Running', 'spec.nodeName=node1'). Supported fields: metadata.name, metadata.namespace, spec.nodeName, spec.restartPolicy, spec.schedulerName, spec.serviceAccountName, status.phase (Pending/Running/Succeeded/Failed/Unknown), status.podIP, status.nominatedNodeName. Note: CrashLoopBackOff is a container state, not a pod phase, so it cannot be filtered directly. See https://kubernetes.io/docs/concepts/overview/working-with-objects/field-selectors/
  - `labelSelector` (`string`) - Optional Kubernetes label selector (e.g. 'app=myapp,env=prod' or 'app in (myapp,yourapp)'), use this option when you want to filter the pods by label
  - `limit` (`integer`) - Maximum number of items to return. Omit or set to 0 to list everything, which fails if the response exceeds max_backend_response_bytes. Retry with a smaller limit when that happens. The API may return fewer items than requested.

- **pods_list_in_namespace** - List all the Kubernetes pods in the specified namespace in the current cluster. Use limit and continue to retrieve a large list one page at a time.
  - `continue` (`string`) - Opaque token from the continue field of the previous page. Send it unchanged with the same limit, namespace, and selectors to retrieve the next page. Omit on the first call.
  - `fieldSelector` (`string`) - Optional Kubernetes field selector to filter pods by field values (e.g. 'status.phase=Running', 'spec.nodeName=node1'). Supported fields: metadata.name, metadata.namespace, spec.nodeName, spec.restartPolicy, spec.schedulerName, spec.serviceAccountName, status.phase (Pending/Running/Succeeded/Failed/Unknown), status.podIP, status.nominatedNodeName. Note: CrashLoopBackOff is a container state, not a pod phase, so it cannot be filtered directly. See https://kubernetes.io/docs/concepts/overview/working-with-objects/field-selectors/
  - `labelSelector` (`string`) - Optional Kubernetes label selector (e.g. 'app=myapp,env=prod' or 'app in (myapp,yourapp)'), use this option when you want to filter the pods by label
  - `limit` (`integer`) - Maximum number of items to return. Omit or set to 0 to list everything, which fails if the response exceeds max_backend_response_bytes. Retry with a smaller limit when that happens. The API may return fewer items than requested.
  - `namespace` (`string`) **(required)** - Namespace to list pods from

- **pods_get** - Get a Kubernetes Pod in the current or provided namespace with the provided name
  - `name` (`string`) **(required)** - Name of the Pod
  - `namespace` (`string`) - Namespace to get the Pod from

- **pods_delete** - Delete a Kubernetes Pod in the current or provided namespace with the provided name
  - `name` (`string`) **(required)** - Name of the Pod to delete
  - `namespace` (`string`) - Namespace to delete the Pod from

- **pods_top** - List the resource consumption (CPU and memory) as recorded by the Kubernetes Metrics Server for the specified Kubernetes Pods in the all namespaces, the provided namespace, or the current namespace. Use limit and continue to retrieve a large list one page at a time.
  - `all_namespaces` (`boolean`) - If true, list the resource consumption for all Pods in all namespaces. If false, list the resource consumption for Pods in the provided namespace or the current namespace
  - `continue` (`string`) - Opaque token from the continue field of the previous page. Send it unchanged with the same limit, namespace, and selectors to retrieve the next page. Omit on the first call.
  - `label_selector` (`string`) - Kubernetes label selector (e.g. 'app=myapp,env=prod' or 'app in (myapp,yourapp)'), use this option when you want to filter the pods by label (Optional, only applicable when name is not provided)
  - `limit` (`integer`) - Maximum number of items to return. Omit or set to 0 to list everything, which fails if the response exceeds max_backend_response_bytes. Retry with a smaller limit when that happens. The API may return fewer items than requested.
  - `name` (`string`) - Name of the Pod to get the resource consumption from (Optional, all Pods in the namespace if not provided)
  - `namespace` (`string`) - Namespace to get the Pods resource consumption from (Optional, current namespace if not provided and all_namespaces is false)

- **pods_exec** - Execute a command in a Kubernetes Pod (shell access, run commands in container) in the current or provided namespace with the provided name and command
  - `command` (`array`) **(required)** - Command to execute in the Pod container. The first item is the command to be run, and the rest are the arguments to that command. Example: ["ls", "-l", "/tmp"]
  - `container` (`string`) - Name of the Pod container where the command will be executed (Optional)
  - `name` (`string`) **(required)** - Name of the Pod where the command will be executed
  - `namespace` (`string`) - Namespace of the Pod where the command will be executed

- **pods_log** - Get the logs of a Kubernetes Pod in the current or provided namespace with the provided name
  - `container` (`string`) - Name of the Pod container to get the logs from (Optional)
  - `name` (`string`) **(required)** - Name of the Pod to get the logs from
  - `namespace` (`string`) - Namespace to get the Pod logs from
  - `previous` (`boolean`) - Return previous terminated container logs (Optional)
  - `tail` (`integer`) - Number of lines to retrieve from the end of the logs (Optional, default: 100)

- **pods_run** - Run a Kubernetes Pod in the current or provided namespace with the provided container image and optional name
  - `image` (`string`) **(required)** - Container Image to run in the Pod
  - `name` (`string`) - Name of the Pod (Optional, random name if not provided)
  - `namespace` (`string`) - Namespace to run the Pod in
  - `port` (`number`) - TCP/IP port to expose from the Pod container (Optional, no port exposed if not provided)

- **resources_list** - List Kubernetes resources and objects in the current cluster by providing their apiVersion and kind and optionally the namespace and label selector. Use limit and continue to retrieve a large list one page at a time.
(common apiVersion and kind include: v1 Pod, v1 Service, v1 Node, apps/v1 Deployment, networking.k8s.io/v1 Ingress, route.openshift.io/v1 Route)
  - `apiVersion` (`string`) **(required)** - apiVersion of the resources (examples of valid apiVersion are: v1, apps/v1, networking.k8s.io/v1)
  - `continue` (`string`) - Opaque token from the continue field of the previous page. Send it unchanged with the same limit, namespace, and selectors to retrieve the next page. Omit on the first call.
  - `fieldSelector` (`string`) - Optional Kubernetes field selector to filter resources by field values (e.g. 'status.phase=Running', 'metadata.name=myresource'). Supported fields vary by resource type. For Pods: metadata.name, metadata.namespace, spec.nodeName, spec.restartPolicy, spec.schedulerName, spec.serviceAccountName, status.phase (Pending/Running/Succeeded/Failed/Unknown), status.podIP, status.nominatedNodeName. See https://kubernetes.io/docs/concepts/overview/working-with-objects/field-selectors/
  - `kind` (`string`) **(required)** - kind of the resources (examples of valid kind are: Pod, Service, Deployment, Ingress)
  - `labelSelector` (`string`) - Optional Kubernetes label selector (e.g. 'app=myapp,env=prod' or 'app in (myapp,yourapp)'), use this option when you want to filter the resources by label
  - `limit` (`integer`) - Maximum number of items to return. Omit or set to 0 to list everything, which fails if the response exceeds max_backend_response_bytes. Retry with a smaller limit when that happens. The API may return fewer items than requested.
  - `namespace` (`string`) - Optional Namespace to retrieve the namespaced resources from (ignored in case of cluster scoped resources). If not provided, will list resources from all namespaces

- **resources_get** - Get a Kubernetes resource in the current cluster by providing its apiVersion, kind, optionally the namespace, and its name
(common apiVersion and kind include: v1 Pod, v1 Service, v1 Node, apps/v1 Deployment, networking.k8s.io/v1 Ingress, route.openshift.io/v1 Route)
  - `apiVersion` (`string`) **(required)** - apiVersion of the resource (examples of valid apiVersion are: v1, apps/v1, networking.k8s.io/v1)
  - `kind` (`string`) **(required)** - kind of the resource (examples of valid kind are: Pod, Service, Deployment, Ingress)
  - `name` (`string`) **(required)** - Name of the resource
  - `namespace` (`string`) - Optional Namespace to retrieve the namespaced resource from (ignored in case of cluster scoped resources). If not provided, will get resource from configured namespace

- **resources_create_or_update** - Create or update a Kubernetes resource via Server-Side Apply. The manifest is the complete desired state: any field this tool previously set and the new manifest omits is removed. To edit an existing resource, fetch it with resources_get, modify it, then re-apply the full resource.
(common apiVersion and kind include: v1 Pod, v1 Service, v1 Node, apps/v1 Deployment, networking.k8s.io/v1 Ingress, route.openshift.io/v1 Route)
  - `resource` (`string`) **(required)** - Complete YAML or JSON representation of the Kubernetes resource (full desired state, not a partial patch). Include apiVersion, kind, metadata, and the full spec. For namespaced resources, include metadata.namespace to specify the target namespace; if omitted, the configured default namespace is used

- **resources_delete** - Delete a Kubernetes resource in the current cluster by providing its apiVersion, kind, optionally the namespace, and its name
(common apiVersion and kind include: v1 Pod, v1 Service, v1 Node, apps/v1 Deployment, networking.k8s.io/v1 Ingress, route.openshift.io/v1 Route)
  - `apiVersion` (`string`) **(required)** - apiVersion of the resource (examples of valid apiVersion are: v1, apps/v1, networking.k8s.io/v1)
  - `gracePeriodSeconds` (`integer`) - Optional duration in seconds before the object should be deleted. Value must be non-negative integer. The value zero indicates delete immediately. If this value is nil, the default grace period for the specified type will be used
  - `kind` (`string`) **(required)** - kind of the resource (examples of valid kind are: Pod, Service, Deployment, Ingress)
  - `name` (`string`) **(required)** - Name of the resource
  - `namespace` (`string`) - Optional Namespace to delete the namespaced resource from (ignored in case of cluster scoped resources). If not provided, will delete resource from configured namespace

- **resources_scale** - Get or update the scale of a Kubernetes resource in the current cluster by providing its apiVersion, kind, name, and optionally the namespace. If the scale is set in the tool call, the scale will be updated to that value. Always returns the current scale of the resource
  - `apiVersion` (`string`) **(required)** - apiVersion of the resource (examples of valid apiVersion are apps/v1)
  - `kind` (`string`) **(required)** - kind of the resource (examples of valid kind are: StatefulSet, Deployment)
  - `name` (`string`) **(required)** - Name of the resource
  - `namespace` (`string`) - Optional Namespace to get/update the namespaced resource scale from (ignored in case of cluster scoped resources). If not provided, will get/update resource scale from configured namespace
  - `scale` (`integer`) - Optional scale to update the resources scale to. If not provided, will return the current scale of the resource, and not update it

- **api_resources_list** - Look up the Kubernetes API resource type(s) matching a specific kind you already have in mind (apiVersion, plural resource name, whether namespaced), using the server's preferred version for each match -- the same data 'kubectl api-resources' shows for that kind. Use this to discover the correct apiVersion for a kind before calling resources_get, resources_list, resources_create_or_update, resources_delete, or resources_scale, especially for CRDs whose apiVersion isn't already known.
  - `kind` (`string`) **(required)** - Required case-insensitive exact filter on kind (e.g. 'Deployment', 'Route'). Matches the same Kind across every API group and version, so the result can still contain multiple API resource entries.

</details>

<details>

<summary>helm</summary>

- **helm_install** - Install (deploy) a Helm chart to create a release in the current or provided namespace
  - `chart` (`string`) **(required)** - Chart reference to install (for example: stable/grafana, oci://ghcr.io/nginx/charts/nginx-ingress)
  - `name` (`string`) - Name of the Helm release (Optional, random name if not provided)
  - `namespace` (`string`) - Namespace to install the Helm chart in (Optional, current namespace if not provided)
  - `values` (`object`) - Values to pass to the Helm chart (Optional)

- **helm_list** - List all the Helm releases in the current or provided namespace (or in all namespaces if specified). Use limit and offset to page the releases returned to you. Helm loads release secrets before applying that page, so a secret list that exceeds max_backend_response_bytes can still fail.
  - `all_namespaces` (`boolean`) - If true, lists all Helm releases in all namespaces ignoring the namespace argument (Optional)
  - `limit` (`integer`) - Maximum number of releases to return. Omit or set to 0 to return every release Helm loaded. A full page tells you the next offset.
  - `namespace` (`string`) - Namespace to list Helm releases from (Optional, current namespace if not provided)
  - `offset` (`integer`) - Number of releases to skip. Send the next offset from a full page, with the same limit.

- **helm_uninstall** - Uninstall a Helm release in the current or provided namespace
  - `name` (`string`) **(required)** - Name of the Helm release to uninstall
  - `namespace` (`string`) - Namespace to uninstall the Helm release from (Optional, current namespace if not provided)

</details>

<details>

<summary>kcp</summary>

- **kcp_workspaces_list** - List all available kcp workspaces in the current cluster

- **kcp_workspace_describe** - Get detailed information about a specific kcp workspace
  - `workspace` (`string`) **(required)** - Name or path of the workspace to describe

</details>

<details>

<summary>kiali</summary>

- **kiali_get_mesh_traffic_graph** - Returns service-to-service traffic topology, dependencies, and network metrics (throughput, response time, mTLS) for the specified namespaces. Use this to diagnose routing issues, latency, or find upstream/downstream dependencies.
  - `graphType` (`string`) - Granularity of the graph. 'app' aggregates by app name, 'versionedApp' separates by versions, 'workload' maps specific pods/deployments. Default: versionedApp.
  - `meshCluster` (`string`) - Optional Istio mesh cluster name from kiali_list_mesh_clusters (e.g. west). When omitted, Kiali defaults to its home cluster.
  - `namespaces` (`string`) **(required)** - Comma-separated list of namespaces to map

- **kiali_get_mesh_status** - Retrieves the high-level health, topology, and environment details of the Istio service mesh. Returns multi-cluster control plane status (istiod), data plane namespace health (including ambient mesh status), observability stack health (Prometheus, Grafana...), and component connectivity. Use this tool as the first step to diagnose mesh-wide issues, verify Istio/Kiali versions, or check overall health before drilling into specific workloads.

- **kiali_manage_istio_config_read** - Read Istio, Gateway API, and Inference API config. 'list' groups by namespace→'group/version/kind'→{valid:[...],invalid:[...]} where valid/invalid arrays contain resource names; omit group/kind to retrieve ALL config types in a single call. Supports Istio (networking.istio.io, security.istio.io), Gateway API (gateway.networking.k8s.io), and Inference API (inference.networking.k8s.io) when installed. 'get' returns full YAML. For writes use manage_istio_config.
  - `action` (`string`) **(required)** - Action to perform (read-only)
  - `group` (`string`) - API group of the Istio object. Required ONLY for 'get' action. For 'list', OMIT group and kind to retrieve ALL config types in a single call. Use 'gateway.networking.k8s.io' for Gateway API resources. Use 'inference.networking.k8s.io' for Inference API resources.
  - `kind` (`string`) - Kind of the Istio object. Required ONLY for 'get' action. For 'list', OMIT to return all kinds at once — do NOT call separately for each kind.
  - `meshCluster` (`string`) - Optional Istio mesh cluster name from kiali_list_mesh_clusters (e.g. west). When omitted, Kiali defaults to its home cluster.
  - `namespace` (`string`) - Namespace containing the Istio object. For 'list', if not provided, returns objects across all namespaces. For 'get', required.
  - `object` (`string`) - Name of the Istio object. Required for 'get' action.
  - `serviceName` (`string`) - Filter Istio configurations (VirtualServices, DestinationRules, and their referenced Gateways) that affect a specific service. Only applicable for 'list' action
  - `version` (`string`) - API version. Use 'v1' for all resource types. Required for 'get' action.

- **kiali_manage_istio_config** - Create, patch, or delete Istio, Gateway API, and Inference API config. Supports Istio resources (networking.istio.io, security.istio.io), Gateway API resources (gateway.networking.k8s.io), and Inference API resources (inference.networking.k8s.io) when installed on the cluster. For list and get (read-only) use manage_istio_config_read.
  - `action` (`string`) **(required)** - Action to perform (write)
  - `data` (`string`) - JSON or YAML data for the resource. Required for create and patch actions. For create, you can provide partial content (e.g. only spec) and it will be merged onto a valid template with defaults. Arrays (like servers, http, etc.) are REPLACED entirely, so include ALL elements you want.
  - `group` (`string`) **(required)** - API group of the Istio object. Use 'gateway.networking.k8s.io' for Gateway API resources. Use 'inference.networking.k8s.io' for Inference API resources.
  - `kind` (`string`) **(required)** - Kind of the Istio object (e.g., 'VirtualService', 'DestinationRule').
  - `meshCluster` (`string`) - Optional Istio mesh cluster name from kiali_list_mesh_clusters (e.g. west). When omitted, Kiali defaults to its home cluster.
  - `namespace` (`string`) **(required)** - Namespace containing the Istio object.
  - `object` (`string`) **(required)** - Name of the Istio object.
  - `version` (`string`) **(required)** - API version. Use 'v1' for all resource types.

- **kiali_list_mesh_clusters** - Returns the list of Istio mesh clusters that Kiali can access. Each entry includes its name and whether it is the home cluster (where Kiali is deployed). Call this tool before using meshCluster on other Kiali tools when the target cluster is unknown.

- **kiali_get_resource_details** - Fetches a list of resources OR retrieves detailed data for a specific resource. If 'resourceName' is omitted, it returns a list. If 'resourceName' is provided, it returns details for that specific resource.
  - `meshCluster` (`string`) - Optional Istio mesh cluster name from kiali_list_mesh_clusters (e.g. west). When omitted, Kiali defaults to its home cluster.
  - `namespaces` (`string`) - Comma-separated list of namespaces to query (e.g., 'bookinfo' or 'bookinfo,default'). If not provided, it will query across all accessible namespaces.
  - `resourceName` (`string`) - Optional. The specific name of the resource. If left empty, the tool returns a list of all resources of the specified type. If provided, the tool returns deep details for this specific resource.
  - `resourceType` (`string`) **(required)** - The type of resource to query. Use 'app' for Kiali applications (grouped by the Kubernetes 'app' label). Use 'argoapp' for ArgoCD Application CRDs (requires ArgoCD installed and the Kiali service account must have read permissions on applications.argoproj.io).

- **kiali_list_traces** - Lists distributed traces for a service in a namespace. Returns a summary (namespace, service, total_found, avg_duration_ms) and a list of traces with id, duration_ms, spans_count, root_op, slowest_service, has_errors. Use get_trace_details with a trace id to get full hierarchy.
  - `errorOnly` (`boolean`) - If true, only consider traces that contain errors. Default false.
  - `limit` (`integer`) - Maximum number of traces to return. Default 10.
  - `lookbackSeconds` (`integer`) - How far back to search. Default 600 (10m).
  - `meshCluster` (`string`) - Optional Istio mesh cluster name from kiali_list_mesh_clusters (e.g. west). When omitted, Kiali defaults to its home cluster.
  - `namespace` (`string`) **(required)** - Kubernetes namespace of the service.
  - `serviceName` (`string`) **(required)** - Service name to search traces for (required). Returns multiple traces up to limit.

- **kiali_get_trace_details** - Fetches a single distributed trace by trace_id and returns its call hierarchy (service tree with duration, status, and nested calls). Use this after list_traces to drill into a specific trace.
  - `traceId` (`string`) **(required)** - Trace ID to fetch and summarize. If provided, namespace/service_name are ignored.

- **kiali_get_pod_performance** - Returns a human-readable text summary with current Pod CPU/memory usage (from Prometheus) compared to Kubernetes requests/limits (from the Pod spec). Useful to answer questions like 'Is this workload using too much memory?'
  - `meshCluster` (`string`) - Optional Istio mesh cluster name from kiali_list_mesh_clusters (e.g. west). When omitted, Kiali defaults to its home cluster.
  - `namespace` (`string`) **(required)** - Kubernetes namespace of the Pod.
  - `podName` (`string`) - Kubernetes Pod name. If workloadName is provided, the tool will attempt to resolve a Pod from that workload first.
  - `queryTime` (`string`) - Optional end timestamp (RFC3339) for the query. Defaults to now.
  - `timeRange` (`string`) - Time window used to compute CPU rate (Prometheus duration like '5m', '10m', '1h', '1d'). Defaults to '10m'.
  - `workloadName` (`string`) - Kubernetes Workload name (e.g. Deployment/StatefulSet/etc). Tool will look up the workload and pick one of its Pods. If not found, it will fall back to treating this value as a podName.

- **kiali_get_logs** - Get the logs of a Kubernetes Pod (or workload name that will be resolved to a pod) in a namespace. Output is plain text, matching kubernetes-mcp-server pods_log. The line_count field tells you the total number of log lines returned. Analyze ALL of them, but summarize the results unless the user explicitly asks for the raw output. Do not omit any error or warning lines.
  - `container` (`string`) - Optional. Name of the Pod container to get the logs from.
  - `format` (`string`) - Output formatting for chat. 'codeblock' wraps logs in ~~~ fences (recommended). 'plain' returns raw text like kubernetes-mcp-server pods_log.
  - `meshCluster` (`string`) - Optional Istio mesh cluster name from kiali_list_mesh_clusters (e.g. west). When omitted, Kiali defaults to its home cluster.
  - `name` (`string`) **(required)** - Name of the Pod to get the logs from. If it does not exist, it will be treated as a workload name and a running pod will be selected.
  - `namespace` (`string`) **(required)** - Namespace to get the Pod logs from
  - `previous` (`boolean`) - Optional. Return previous terminated container logs
  - `severity` (`string`) - Optional severity filter applied client-side. Accepts 'ERROR', 'WARN' or combinations like 'ERROR,WARN'.
  - `tail` (`integer`) - Number of lines to retrieve from the end of the logs (Optional, defaults to 50). Cannot exceed 200 lines.
  - `workload` (`string`) - Optional. Workload name override (used when name lookup fails).

- **kiali_get_metrics** - Returns a compact JSON summary of Istio metrics (latency quantiles, traffic trends, throughput, payload sizes) for the given resource.
  - `byLabels` (`string`) - Comma-separated list of labels to group metrics by (e.g., 'source_workload,destination_service'). Optional
  - `direction` (`string`) - Traffic direction. Optional, defaults to 'outbound'
  - `meshCluster` (`string`) - Optional Istio mesh cluster name from kiali_list_mesh_clusters (e.g. west). When omitted, Kiali defaults to its home cluster.
  - `namespace` (`string`) **(required)** - Namespace to get metrics from
  - `quantiles` (`string`) - Comma-separated list of quantiles for histogram metrics (e.g., '0.5,0.95,0.99'). Optional
  - `rateInterval` (`string`) - Rate interval for metrics (e.g., '1m', '5m'). Optional, defaults to '10m'
  - `reporter` (`string`) - Metrics reporter(s). Comma-separated list of: 'source', 'destination', 'waypoint', or the special value 'both' (no reporter filter). Optional, defaults to 'source'. Example: 'source,waypoint'
  - `requestProtocol` (`string`) - Filter by request protocol (e.g., 'http', 'grpc', 'tcp'). Optional
  - `resourceName` (`string`) **(required)** - Name of the resource to get metrics for
  - `resourceType` (`string`) **(required)** - Type of resource to get metrics
  - `step` (`string`) - Step between data points in seconds (e.g., '15'). Optional, defaults to 15 seconds

</details>

<details>

<summary>kubevirt</summary>

- **vm_clone** - Clone a VirtualMachine on KubeVirt by creating a VirtualMachineClone resource. This creates a copy of the source VM with a new name using the KubeVirt Clone API
  - `name` (`string`) **(required)** - The name of the source virtual machine to clone
  - `namespace` (`string`) **(required)** - The namespace of the source virtual machine
  - `targetName` (`string`) **(required)** - The name for the new cloned virtual machine

- **vm_console_screenshot** - Capture a screenshot of the graphical (VNC) console of a VirtualMachine on KubeVirt as a PNG image. Use this to see what is currently displayed on the VM's screen (for example firmware, a bootloader, or a login prompt). Read-only: it never sends input to the guest.
  - `name` (`string`) **(required)** - The name of the virtual machine
  - `namespace` (`string`) **(required)** - The namespace of the virtual machine

- **vm_create** - Create a VirtualMachine on KubeVirt with the specified configuration, automatically resolving instance types, preferences, and container disk images. VM will be created in Halted state by default; use autostart parameter to start it immediately.
  - `autostart` (`boolean`) - Optional flag to automatically start the VM after creation (sets runStrategy to Always instead of Halted). Defaults to false.
  - `instancetype` (`string`) - Optional instance type name for the VM (e.g., 'u1.small', 'u1.medium', 'u1.large')
  - `name` (`string`) **(required)** - The name of the virtual machine
  - `namespace` (`string`) **(required)** - The namespace for the virtual machine
  - `networks` (`array`) - Optional secondary network interfaces to attach to the VM. Each item specifies a Multus NetworkAttachmentDefinition to attach. Accepts either simple strings (NetworkAttachmentDefinition names) or objects with 'name' (interface name in VM) and 'networkName' (NetworkAttachmentDefinition name) properties. Each network creates a bridge interface on the VM.
  - `performance` (`string`) - Optional performance family hint for the VM instance type (e.g., 'u1' for general-purpose, 'o1' for overcommitted, 'c1' for compute-optimized, 'm1' for memory-optimized). Defaults to 'u1' (general-purpose) if not specified.
  - `preference` (`string`) - Optional preference name for the VM
  - `size` (`string`) - Optional workload size hint for the VM (e.g., 'small', 'medium', 'large', 'xlarge'). Used to auto-select an appropriate instance type if not explicitly specified.
  - `storage` (`string`) - Optional storage size for the VM's root disk when using DataSources (e.g., '30Gi', '50Gi', '100Gi'). Defaults to 30Gi. Ignored when using container disks.
  - `workload` (`string`) - The workload for the VM. Accepts OS names (e.g., 'fedora' (default), 'ubuntu', 'centos', 'centos-stream', 'debian', 'rhel', 'opensuse', 'opensuse-tumbleweed', 'opensuse-leap') or full container disk image URLs

- **vm_guest_info** - Get guest operating system information from a VirtualMachine's QEMU guest agent. Requires the guest agent to be installed and running inside the VM. Provides detailed information about the OS, filesystems, network interfaces, and logged-in users.
  - `info_type` (`string`) - Type of information to retrieve: 'all' (default - all available info), 'os' (operating system details), 'filesystem' (disk and filesystem info), 'users' (logged-in users), 'network' (network interfaces and IPs)
  - `name` (`string`) **(required)** - The name of the virtual machine
  - `namespace` (`string`) **(required)** - The namespace of the virtual machine

- **vm_lifecycle** - Manage KubeVirt VirtualMachine lifecycle: start, stop, restart, pause, or unpause a VM
  - `action` (`string`) **(required)** - The lifecycle action to perform: 'start' (sets runStrategy from run_policy), 'stop' (sets runStrategy to Halted), 'restart' (stops then starts; see run_policy), 'pause' (suspends the running VMI in-place), or 'unpause' (resumes a paused VMI)
  - `name` (`string`) **(required)** - The name of the virtual machine
  - `namespace` (`string`) **(required)** - The namespace of the virtual machine
  - `run_policy` (`string`) - The run policy for 'start' and 'restart' (ignored for 'stop', 'pause', and 'unpause'): 'HighAvailability' (Always), 'RestartOnFailure' (RerunOnFailure), or 'Once' (Once). Defaults to 'HighAvailability'.

- **vm_create_from_template** - Create a VirtualMachine from a VirtualMachineTemplate (virt-template) on KubeVirt. Processes the template server-side to substitute parameters (required values, defaults, and auto-generated values like passwords), then creates the resulting VirtualMachine in the same namespace. Cross-namespace template usage is not supported.
  - `namespace` (`string`) **(required)** - The namespace of the VirtualMachineTemplate and the resulting VirtualMachine (must be the same)
  - `parameters` (`object`) - Parameter values to substitute in the template. Keys are parameter names (e.g. VM_NAME), values are strings. Required parameters must be provided; optional parameters use their defaults if omitted; parameters with generate/from will be auto-generated if not provided.
  - `template_name` (`string`) **(required)** - The name of the VirtualMachineTemplate to create the VM from

- **vm_troubleshoot** - Diagnose KubeVirt VirtualMachine issues with automated root-cause detection. Collects VM status, VMI status, volumes, DataVolume/PVC state, cloud-init configuration, pod state, logs, and events, then runs heuristic checks to identify specific problems and suggest fixes. Returns a 'Detected Issues' section with CRITICAL/WARNING findings and actionable remediation steps, followed by raw diagnostic data. Use this tool FIRST whenever a user asks why a VM is not starting, stuck in Provisioning, crashlooping, failing to migrate, or exhibiting unexpected behavior. Automatically detects: missing StorageClasses, invalid PVC specs, dangerous cloud-init commands (shutdown/halt), nodeSelector migration blockers, failed migrations, and pod crashloops. If the user asks to fix or remediate the issue, use the Suggested Fixes from the report with vm_lifecycle (restart) or resources_create_or_update.
  - `name` (`string`) **(required)** - The name of the VirtualMachine to troubleshoot
  - `namespace` (`string`) **(required)** - The namespace of the VirtualMachine to troubleshoot

</details>

<details>

<summary>netobserv</summary>

- **netobserv_list_flows** - Lists NetObserv network flow records from Loki. Use when investigating traffic between workloads, IPs, ports, or protocols in a namespace or time window.
  - `endTime` (`integer`) - End of time range as Unix epoch seconds. Defaults to now.
  - `filters` (`string`) - NetObserv filter expression passed to the console plugin (plain text; the client URL-encodes it).

Syntax:
- key=value — exact match; key=a,b — OR multiple values for the same key
- key~pattern — regex / contains match; key!~pattern — NOT regex
- key!=value — not equal; key>number — numeric greater-or-equal (e.g. Bytes>1000)
- AND within a group: & (e.g. SrcK8S_Namespace=default&Proto=6)
- OR between groups: | (e.g. SrcK8S_Name=pod-a|SrcK8S_Name=pod-b)

Prefer the dedicated "namespace" parameter for namespace scope when possible.
Use Kubernetes list tools (namespaces, pods, deployments, etc.) to discover filter values.

Common Kubernetes fields (Src/Dst prefixes mirror each other):
- SrcK8S_Namespace, DstK8S_Namespace, SrcK8S_Name, DstK8S_Name
- SrcK8S_Type, DstK8S_Type (e.g. Pod, Service, Node)
- SrcK8S_OwnerName, DstK8S_OwnerName, SrcK8S_OwnerType, DstK8S_OwnerType (for Deployment, StatefulSet, etc.)
- SrcK8S_HostName, DstK8S_HostName, SrcK8S_Zone, DstK8S_Zone, K8S_ClusterName, UDN

Network & flow:
- SrcAddr, DstAddr (IPs), SrcPort, DstPort, Proto (IANA number, e.g. 6=TCP, 17=UDP)
- FlowDirection (0=Ingress, 1=Egress, 2=Inner), Bytes, Packets, Dscp, Flags

Packet drops (often with recordType flowLog and packetLoss dropped/hasDrops):
- PktDropPackets, PktDropBytes, PktDropLatestState, PktDropLatestDropCause

DNS:
- DnsName, DnsId, DnsLatencyMs, DnsErrno, DnsFlagsResponseCode

Examples:
- SrcK8S_Namespace=openshift-netobserv&SrcK8S_Name~my-app
- Proto=6&DstPort=443
- SrcK8S_Name=pod-a|SrcK8S_Name=pod-b
  - `limit` (`integer`) - Maximum number of flow records to return. Default 100.
  - `namespace` (`string`) - Restrict results to flows where source or destination namespace matches (dev-scoped Loki tenant).
  - `packetLoss` (`string`) - Packet loss filter.
  - `recordType` (`string`) - Flow record type filter.
  - `startTime` (`integer`) - Start of time range as Unix epoch seconds. Overrides timeRange when set.
  - `timeRange` (`integer`) - Lookback window in seconds when startTime is omitted. Default 300.

- **netobserv_export_flows** - Exports NetObserv flow records as CSV with the same filters as list_flows. Use when the user needs downloadable flow data for audits or offline analysis.
  - `columns` (`string`) - Optional comma-separated column names to include (e.g. SrcK8S_Namespace,DstK8S_Namespace,Bytes). Omit to export all columns present in the result.
  - `endTime` (`integer`) - End of time range as Unix epoch seconds. Defaults to now.
  - `filters` (`string`) - NetObserv filter expression passed to the console plugin (plain text; the client URL-encodes it).

Syntax:
- key=value — exact match; key=a,b — OR multiple values for the same key
- key~pattern — regex / contains match; key!~pattern — NOT regex
- key!=value — not equal; key>number — numeric greater-or-equal (e.g. Bytes>1000)
- AND within a group: & (e.g. SrcK8S_Namespace=default&Proto=6)
- OR between groups: | (e.g. SrcK8S_Name=pod-a|SrcK8S_Name=pod-b)

Prefer the dedicated "namespace" parameter for namespace scope when possible.
Use Kubernetes list tools (namespaces, pods, deployments, etc.) to discover filter values.

Common Kubernetes fields (Src/Dst prefixes mirror each other):
- SrcK8S_Namespace, DstK8S_Namespace, SrcK8S_Name, DstK8S_Name
- SrcK8S_Type, DstK8S_Type (e.g. Pod, Service, Node)
- SrcK8S_OwnerName, DstK8S_OwnerName, SrcK8S_OwnerType, DstK8S_OwnerType (for Deployment, StatefulSet, etc.)
- SrcK8S_HostName, DstK8S_HostName, SrcK8S_Zone, DstK8S_Zone, K8S_ClusterName, UDN

Network & flow:
- SrcAddr, DstAddr (IPs), SrcPort, DstPort, Proto (IANA number, e.g. 6=TCP, 17=UDP)
- FlowDirection (0=Ingress, 1=Egress, 2=Inner), Bytes, Packets, Dscp, Flags

Packet drops (often with recordType flowLog and packetLoss dropped/hasDrops):
- PktDropPackets, PktDropBytes, PktDropLatestState, PktDropLatestDropCause

DNS:
- DnsName, DnsId, DnsLatencyMs, DnsErrno, DnsFlagsResponseCode

Examples:
- SrcK8S_Namespace=openshift-netobserv&SrcK8S_Name~my-app
- Proto=6&DstPort=443
- SrcK8S_Name=pod-a|SrcK8S_Name=pod-b
  - `format` (`string`) - Export format. Only csv is supported.
  - `limit` (`integer`) - Maximum number of flow records to return. Default 100.
  - `namespace` (`string`) - Restrict results to flows where source or destination namespace matches (dev-scoped Loki tenant).
  - `packetLoss` (`string`) - Packet loss filter.
  - `recordType` (`string`) - Flow record type filter.
  - `startTime` (`integer`) - Start of time range as Unix epoch seconds. Overrides timeRange when set.
  - `timeRange` (`integer`) - Lookback window in seconds when startTime is omitted. Default 300.

- **netobserv_get_flow_metrics** - Returns aggregated NetObserv flow metrics as topology or time-series data. Use for throughput, TLS/DNS/drop breakdowns, and namespace or workload traffic analysis; see aggregateBy and groups for grouping options.
  - `aggregateBy` (`string`) **(required)** - Primary dimension for netobserv_get_flow_metrics (console plugin /api/flow/metrics).

Two forms (use exact spelling):

1) Topology scopes — aggregate endpoints for graph/topology views:
- app — application workloads (pods/services), excluding infrastructure traffic
- namespace — Kubernetes namespace (default)
- owner — controller owner (Deployment, StatefulSet, …)
- resource — pod, service, or node (finest workload granularity)
- host — node name
- zone — availability zone
- cluster — cluster name (multi-cluster)
- network — user-defined / secondary network name

2) Flow record fields — group by a single flow attribute (PascalCase field name).
Use for breakdown charts (TLS, DNS, drops, protocol). Field names match filters / flow logs.

TLS (requires TLS tracking on the FlowCollector):
- TLSVersion, TLSCipherSuite, TLSGroup, TLSTypes

DNS:
- DnsName, DnsFlagsResponseCode, DnsErrno

Packet drops:
- PktDropLatestState, PktDropLatestDropCause

Network / K8s (single-sided breakdown; pair with filters for src/dst):
- Proto, SrcPort, DstPort, FlowDirection, Dscp
- SrcK8S_Namespace, DstK8S_Namespace, SrcK8S_Name, DstK8S_Name
- SrcK8S_Type, DstK8S_Type, SrcK8S_OwnerName, DstK8S_OwnerName
- SrcK8S_HostName, DstK8S_HostName, SrcK8S_Zone, DstK8S_Zone
- K8S_ClusterName, SrcK8S_NetworkName, DstK8S_NetworkName

Pair aggregateBy with type and function:
- Throughput: type=Bytes or Packets, function=rate
- Flow count: type=Flows, function=count or rate
- DNS volume: type=DnsFlows, function=count
- DNS latency: type=DnsLatencyMs, function=avg, p90, or max
- RTT: type=TimeFlowRttNs, function=avg, min, or p90
- Drops: type=PktDropPackets or PktDropBytes, function=rate

Examples:
- aggregateBy=namespace, type=Bytes, function=rate
- aggregateBy=TLSVersion, type=Bytes, function=rate, filters=TLSTypes!~""
- aggregateBy=TLSGroup, type=Flows, function=count
- aggregateBy=DnsFlagsResponseCode, type=DnsFlows, function=count
- aggregateBy=PktDropLatestState, type=PktDropPackets, function=rate, packetLoss=dropped
- aggregateBy=resource, type=Bytes, function=rate, namespace=netobserv
  - `dataSource` (`string`) - Metrics backend: auto (prefer Prometheus, fallback to Loki), prom, or loki.
  - `endTime` (`integer`) - End of time range as Unix epoch seconds. Defaults to now.
  - `filters` (`string`) - NetObserv filter expression passed to the console plugin (plain text; the client URL-encodes it).

Syntax:
- key=value — exact match; key=a,b — OR multiple values for the same key
- key~pattern — regex / contains match; key!~pattern — NOT regex
- key!=value — not equal; key>number — numeric greater-or-equal (e.g. Bytes>1000)
- AND within a group: & (e.g. SrcK8S_Namespace=default&Proto=6)
- OR between groups: | (e.g. SrcK8S_Name=pod-a|SrcK8S_Name=pod-b)

Prefer the dedicated "namespace" parameter for namespace scope when possible.
Use Kubernetes list tools (namespaces, pods, deployments, etc.) to discover filter values.

Common Kubernetes fields (Src/Dst prefixes mirror each other):
- SrcK8S_Namespace, DstK8S_Namespace, SrcK8S_Name, DstK8S_Name
- SrcK8S_Type, DstK8S_Type (e.g. Pod, Service, Node)
- SrcK8S_OwnerName, DstK8S_OwnerName, SrcK8S_OwnerType, DstK8S_OwnerType (for Deployment, StatefulSet, etc.)
- SrcK8S_HostName, DstK8S_HostName, SrcK8S_Zone, DstK8S_Zone, K8S_ClusterName, UDN

Network & flow:
- SrcAddr, DstAddr (IPs), SrcPort, DstPort, Proto (IANA number, e.g. 6=TCP, 17=UDP)
- FlowDirection (0=Ingress, 1=Egress, 2=Inner), Bytes, Packets, Dscp, Flags

Packet drops (often with recordType flowLog and packetLoss dropped/hasDrops):
- PktDropPackets, PktDropBytes, PktDropLatestState, PktDropLatestDropCause

DNS:
- DnsName, DnsId, DnsLatencyMs, DnsErrno, DnsFlagsResponseCode

Examples:
- SrcK8S_Namespace=openshift-netobserv&SrcK8S_Name~my-app
- Proto=6&DstPort=443
- SrcK8S_Name=pod-a|SrcK8S_Name=pod-b
  - `function` (`string`) - Aggregation function.
  - `groups` (`string`) - Optional comma-separated parent scopes when aggregateBy is a topology scope.
Adds extra label dimensions (e.g. break namespace results down by cluster or zone).
Ignored or less useful when aggregateBy is already a raw flow field (e.g. TLSVersion); use filters instead.

Single scopes:
- clusters, networks, zones, hosts, namespaces, owners

Combined scopes (use +, no spaces):
- clusters+zones, clusters+hosts, clusters+namespaces, clusters+owners
- zones+hosts, zones+namespaces, zones+owners
- hosts+namespaces, hosts+owners
- namespaces+owners
- networks+zones, networks+hosts, networks+namespaces, networks+owners

Examples:
- aggregateBy=namespace, groups=clusters
- aggregateBy=resource, groups=namespaces
- aggregateBy=owner, groups=zones,hosts
  - `limit` (`integer`) - Maximum number of flow records to return. Default 100.
  - `namespace` (`string`) - Restrict results to flows where source or destination namespace matches (dev-scoped Loki tenant).
  - `packetLoss` (`string`) - Packet loss filter.
  - `rateInterval` (`string`) - Prometheus rate interval (e.g. 1m, 5m).
  - `recordType` (`string`) - Flow record type filter.
  - `startTime` (`integer`) - Start of time range as Unix epoch seconds. Overrides timeRange when set.
  - `step` (`string`) - Query resolution step (e.g. 30s, 1m).
  - `timeRange` (`integer`) - Lookback window in seconds when startTime is omitted. Default 300.
  - `type` (`string`) - Metric type to aggregate.

</details>

<details>

<summary>observability/alert-management</summary>

- **list_alerts** - List OpenShift alert instances from the monitoring-plugin management API (GET /api/v1/alerting/alerts).

Returns firing, pending, and/or silenced instances with labels, state, and rule_id when the API attached a stable id.
This is alert instances, not rule definitions (use list_alert_rules for expr and management_status).
Prefer this over get_alerts when you need a rule_id for update_alert_rule or delete_alert_rules.
Surface warnings from the response.

Optional filters: namespace, severity, state (pending, firing, silenced), source, the exact cluster label, and extra label equality filters. matchers and cluster_labels are not supported by this endpoint.
  - `cluster` (`string`) - Exact cluster label filter (query parameter cluster); does not select a remote cluster.
  - `cluster_labels` (`object`) - Not supported on this operation; omit this field.
  - `labels` (`object`) - Additional label equality filters forwarded as query parameters.
  - `namespace` (`string`) - Filter by namespace label (Thanos tenancy for user-workload rules).
  - `severity` (`string`) - Alert severity: critical, warning, info, or none.
  - `source` (`string`) - Filter by openshift_io_alert_source: platform or user.
  - `state` (`string`) - Filter by state. Omit for all states.

- **list_alert_rules** - List managed OpenShift alert rules from the monitoring-plugin management API.

Returns each rule's stable ID, PromQL expression, severity, namespace, source (platform or user), and management_status (user-created, gitops, or operator).
This is rule definitions, not firing instances (use list_alerts for those). Use this before create (to detect the same expr) and before update/delete (to resolve names to ids).
Alert name is not unique: if several rows share a name, present them to the user and wait; do not pick one or change all of them.
If id is empty, do not invent an id. Surface warnings from the response.
GitOps-managed rules cannot be created into, updated, dropped, or deleted through this API. Operator-managed user-defined rules cannot be updated, dropped, or deleted; silence or create a replacement. Operator-managed platform rules may still support drop/restore and ARC label/classification updates; they cannot be deleted.

Optional filters: namespace, severity, state (inactive, pending, firing), source, the exact cluster label, matchers, and extra label equality filters. cluster_labels is not supported by the management API.
  - `cluster` (`string`) - Exact cluster label filter (query parameter cluster); does not select a remote cluster.
  - `cluster_labels` (`object`) - Not supported on this operation; omit this field.
  - `labels` (`object`) - Additional label equality filters forwarded as query parameters.
  - `matchers` (`array`) - Prometheus-style match[] selectors (for example severity="critical").
  - `namespace` (`string`) - Filter by namespace label (Thanos tenancy for user-workload rules).
  - `severity` (`string`) - Alert severity: critical, warning, info, or none.
  - `source` (`string`) - Filter by openshift_io_alert_source: platform or user.
  - `state` (`string`) - Filter by state. Omit for all states.

- **preview_alert_rule** - Dry-run a create or update without persisting cluster changes via POST /api/v1/alerting/rules/preview.

Requires a monitoring-plugin build containing the preview API (PR #1331). If the endpoint is missing, stop; do not bypass preview.
Create preview: set alert and expr. Include prometheus_rule_name and namespace for a user-defined rule; omit prometheus_rule_name for a platform rule. Do not invent a PrometheusRule name.
Update preview: set rule_id plus labels, severity, classification, or alerting_rule_enabled. PATCH/preview cannot send expr, alert name, for, or annotation changes (platform cannot change those at all; user-created needs a replacement create).
Do not pass cluster or cluster_labels on this operation.

Required before create_alert_rule or update_alert_rule. After preview, explain the plan (writable, managedBy, resources, desiredRule) and wait for the user to agree.
If create_alert_rule or update_alert_rule is not in the tool list, do not call it. Tell the user writes are disabled (--read-only=false standalone, or read_only = false and disable_destructive = false in openshift-mcp-server). Do not claim the change was applied.
If writable is false, do not call create_alert_rule or update_alert_rule.
writable reports ownership restrictions, not write permission; applying the plan can still return HTTP 403.
If managedBy is gitops, present each resources[] kind/namespace/name, changes, and full desiredObject YAML. Follow gitApplyHint.
If managedBy is operator and source is user, the rule cannot be edited. Offer create_silence, or creating a new user-defined rule in a PrometheusRule the user names.
  - `alert` (`string`) - Alert name for create preview.
  - `alerting_rule_enabled` (`boolean`) - When false, drop a platform alert rule via AlertRelabelConfig. When true, restore a previously dropped rule. Cannot be combined with labels or classification.
  - `annotations` (`object`) - Annotations for create preview.
  - `classification_component` (``) - Set openshift_io_alert_rule_component. Empty or null clears the override.
  - `classification_component_from` (``) - Set openshift_io_alert_rule_component_from. Empty or null clears the override.
  - `classification_layer` (``) - Set openshift_io_alert_rule_layer. Empty or null clears the override.
  - `classification_layer_from` (``) - Set openshift_io_alert_rule_layer_from. Empty or null clears the override.
  - `cluster` (`string`) - Not supported on this operation; omit this field.
  - `cluster_labels` (`object`) - Not supported on this operation; omit this field.
  - `expr` (`string`) - PromQL expression for create preview.
  - `for` (`string`) - Pending duration for create preview (for example 5m).
  - `group_name` (`string`) - Optional rule group name for user-defined create preview.
  - `labels` (`object`) - Label key/value pairs to set.
  - `labels_to_remove` (`array`) - Label keys to remove (sent as null values on the management API).
  - `namespace` (`string`) - PrometheusRule namespace for user-defined create preview.
  - `prometheus_rule_name` (`string`) - PrometheusRule name for user-defined create preview. Omit for platform rules.
  - `rule_id` (`string`) - Single stable alert rule ID.
  - `severity` (`string`) - Alert severity: critical, warning, info, or none.

- **create_alert_rule** - Create an OpenShift alert rule via POST /api/v1/alerting/rules.

Set prometheus_rule_name and namespace for a user-defined rule in that PrometheusRule. Omit prometheus_rule_name to create a platform alerting rule (AlertingRule platform-alert-rules). Do not invent a PrometheusRule name; if the target is unclear, ask before calling.
Cannot add a user-defined rule to a platform-managed PrometheusRule.
Do not put secrets in labels or annotations.
Do not pass cluster or cluster_labels on this operation.

Before calling this tool:
1. list_alert_rules and check whether any rule already has the same PromQL expression. If one does, ask the user whether to update that rule instead of creating a duplicate.
2. If observability/metrics is enabled, verify expr metric names with list_metrics.
3. preview_alert_rule for the create payload.
4. Explain the planned create (user-defined vs platform) and wait for the user to agree.

Do not retry a 409/405 GitOps or operator-managed conflict. If the target PrometheusRule is GitOps-managed, present the preview desiredObject YAML. Do not retry 400, 404, or 413.
  - `alert` (`string`) **(required)** - Alert name (PrometheusRule alert field).
  - `annotations` (`object`) - Annotations to attach to alerts produced by the rule.
  - `cluster` (`string`) - Not supported on this operation; omit this field.
  - `cluster_labels` (`object`) - Not supported on this operation; omit this field.
  - `expr` (`string`) **(required)** - PromQL expression to evaluate.
  - `for` (`string`) - Duration the condition must be true before firing (for example 5m).
  - `group_name` (`string`) - Optional rule group name within the PrometheusRule.
  - `labels` (`object`) - Labels to attach to the rule. severity is merged from the severity parameter when set.
  - `namespace` (`string`) - PrometheusRule namespace for user-defined rules. Required with prometheus_rule_name. Otherwise stored as a namespace label on a platform rule.
  - `prometheus_rule_name` (`string`) - PrometheusRule resource name for a user-defined rule. Omit to create a platform rule.
  - `severity` (`string`) - Alert severity: critical, warning, info, or none.

- **update_alert_rule** - Update via PATCH /api/v1/alerting/rules: labels, severity, classification, or drop/restore (alerting_rule_enabled).

Labels/classification: user-created labels and severity yes. The HTTP API does not accept expr, alert name, for, or annotations (create a replacement then delete the old id). Platform: labels via ARC or AlertingRule (cannot drop severity; alertname and rule-id labels are ignored). Classification is platform-only via ARC.
Disable/enable: alerting_rule_enabled false/true is platform only. Operator-managed platform is allowed. GitOps and user-defined: 405.
GitOps: do not call this tool. Operator user-defined: cannot be edited.
Provide rule_id or rule_ids (1-100) of rules the user has confirmed. At least one mutation field is required.
alerting_rule_enabled cannot be combined with labels, severity, or classification in the same request.
Do not use this tool to silence an alert; use create_silence.
Do not pass cluster or cluster_labels on this operation.

Never resolve an alert name to every matching id. If list_alert_rules returns more than one rule with that name, ask which id to use. Do not update all matches unless the user explicitly asks for that and confirms.
Call preview_alert_rule, explain the change, and wait for agreement before this call.
Read each per-rule statusCode. After a label update, use the returned id; it may differ from the id you sent. Classification runs before labels and is not rolled back if the label update fails; inspect the result before retrying.

management_status gitops: do not call this tool; present preview desiredObject YAML.
source=user and (management_status operator or preview writable=false): do not retry. That rule cannot be edited. Offer create_silence, or a new user-defined rule in a PrometheusRule the user names.
Do not retry 400, 404, or 413.
  - `alerting_rule_enabled` (`boolean`) - When false, drop a platform alert rule via AlertRelabelConfig. When true, restore a previously dropped rule. Cannot be combined with labels or classification.
  - `classification_component` (``) - Set openshift_io_alert_rule_component. Empty or null clears the override.
  - `classification_component_from` (``) - Set openshift_io_alert_rule_component_from. Empty or null clears the override.
  - `classification_layer` (``) - Set openshift_io_alert_rule_layer. Empty or null clears the override.
  - `classification_layer_from` (``) - Set openshift_io_alert_rule_layer_from. Empty or null clears the override.
  - `cluster` (`string`) - Not supported on this operation; omit this field.
  - `cluster_labels` (`object`) - Not supported on this operation; omit this field.
  - `labels` (`object`) - Label key/value pairs to set.
  - `labels_to_remove` (`array`) - Label keys to remove (sent as null values on the management API).
  - `rule_id` (`string`) - Single stable alert rule ID.
  - `rule_ids` (`array`) - Stable alert rule IDs (at most 100 combined with rule_id).
  - `severity` (`string`) - Alert severity: critical, warning, info, or none.

- **delete_alert_rules** - Delete alert rules by stable ID via DELETE /api/v1/alerting/rules.

User-created in a user-owned PrometheusRule: yes. GitOps/operator user-defined: no.
Platform rules in a writable AlertingRule (created via this API): yes. CMO/operator-managed platform: no — drop with alerting_rule_enabled=false instead of delete.
GitOps: never delete through this API.
Do not use this to mute notifications (create_silence) or to hide a CMO platform rule (drop).
Provide rule_id or rule_ids (1-100) the user has confirmed. The response always includes per-rule statusCode and optional message so partial success is visible; report each failure.
Do not pass cluster or cluster_labels on this operation.

If the user asked by name and several rules share that name, ask which id to delete. Do not delete all matches unless the user explicitly asks for that and confirms.
If management_status is gitops, present the preview desiredObject (remove or revert in Git).
If source=user and management_status is operator, the rule cannot be deleted here; they can silence it or create a replacement user-defined rule in a PrometheusRule they own.
Do not retry 400, 404, or 413.
  - `cluster` (`string`) - Not supported on this operation; omit this field.
  - `cluster_labels` (`object`) - Not supported on this operation; omit this field.
  - `rule_id` (`string`) - Single stable alert rule ID to delete.
  - `rule_ids` (`array`) - Stable alert rule IDs to delete (at most 100 combined with rule_id).

</details>

<details>

<summary>observability/korrel8r</summary>

- **korrel8r_list_domains** - Use this when you need to find known domains and configured stores. Use 'korrel8r_list_domain_classes' to find classes for a domain.

- **korrel8r_list_domain_classes** - Use this when you need a domain's classes for queries or graph goals (domain:class). Use 'korrel8r_help' for unfamiliar selectors.
  - `domain` (`string`) **(required)** - Name of the domain to list

- **korrel8r_help** - Use this when you need query syntax or examples for a specified domain.
  - `domain` (`string`) **(required)** - Name of the domain to get help for.

- **korrel8r_create_neighbors_graph** - Explore what is related to a failing workload or other resource or signal. Use first for open-ended investigations across Kubernetes resources and observability signals instead of guessing related object names. Example: {"start":{"queries":["k8s:Deployment.v1.apps:{\"namespace\":\"default\",\"name\":\"my-deployment\"}"]},"depth":2}. The selector is JSON text inside the query string; depth 1 finds direct neighbors, 2 follows one more hop. Verify relevant graph queries with 'korrel8r_get_objects'; correlation is not proof of cause.
  - `depth` (`integer`) **(required)** - Maximum number of correlation steps to follow from the start. Depth 1 returns direct correlations only.
  - `start` (`object`) **(required)** - Starting point for the search.

- **korrel8r_create_goals_graph** - Find a specific class of data related to a resource or signal, such as application logs for a Deployment. Use for targeted investigations: {"start":{"queries":["k8s:Deployment.v1.apps:{\"namespace\":\"default\",\"name\":\"my-deployment\"}"]},"goals":["log:application"]}. The selector is JSON text inside the query string. For unfamiliar classes or selectors, use 'korrel8r_list_domains', 'korrel8r_list_domain_classes', and 'korrel8r_help' with a domain. Application logs work via the Kubernetes API without a separate log store; Events are k8s resources (k8s:Event.v1), not a separate domain. Verify graph queries with 'korrel8r_get_objects'.
  - `goals` (``) **(required)** - Goal classes in DOMAIN:CLASS format, e.g. log:application, alert:alert.
  - `start` (`object`) **(required)** - Starting point for the search.

- **korrel8r_get_objects** - Fetch full objects to verify graph results. Pass a graph node's queries[].query (domain:class:selector), or a known query. Use 'korrel8r_help' with a domain if constructing an unfamiliar query. Bound results with constraint.limit or constraint.start/end (RFC 3339).
  - `constraint` (``) - Set limit to bound results; start/end (RFC 3339) for time ranges.
  - `query` (`string`) **(required)** - Query string 'domain:class:selector'. Use 'korrel8r_help' for unfamiliar query syntax.

- **korrel8r_get_console** - Read the user's OpenShift console view/search when asked "what am I looking at?". Only works when the user is logged in to the OpenShift console and has enabled AI navigation for their session. Report if the console is unavailable.

- **korrel8r_show_in_console** - Display a query (view) and/or graph (search) in the user's OpenShift console. Only works when the user is logged in to the OpenShift console and has enabled AI navigation for their session. Report if the console is unavailable.
  - `search` (``) - The troubleshooting panel displays the results of this correlation search.
  - `view` (`string`) - Query for the main console view, in DOMAIN:CLASS:SELECTOR format.

</details>

<details>

<summary>observability/logs</summary>

- **loki_list_instances** - List LokiStack instances available in the Kubernetes cluster.
Call this first when using Loki Operator managed stacks so you can pass lokiNamespace and lokiName to other Loki tools.

- **loki_label_names** - List available Loki label names for a time range. Use this before writing LogQL queries.
  - `end` (`string`) - End time as RFC3339, Unix timestamp, NOW, or NOW-relative expression (optional).
  - `lokiName` (`string`) - Name of the LokiStack. Use loki_list_instances to discover valid values.
  - `lokiNamespace` (`string`) - Kubernetes namespace of the LokiStack. Use loki_list_instances to discover valid values.
  - `start` (`string`) - Start time as RFC3339, Unix timestamp, NOW, or NOW-relative expression (optional).
  - `tenant` (`string`) - Loki tenant ID (X-Scope-OrgID). For LokiStack gateway modes (e.g. openshift-network) this selects the `/api/logs/v1/<tenant>` path; use `network` for openshift-network.

- **loki_label_values** - List possible values for a Loki label key. Use this to build precise label matchers in LogQL.
  - `end` (`string`) - End time as RFC3339, Unix timestamp, NOW, or NOW-relative expression (optional).
  - `label` (`string`) **(required)** - Label key to inspect (for example namespace, pod, container).
  - `lokiName` (`string`) - Name of the LokiStack. Use loki_list_instances to discover valid values.
  - `lokiNamespace` (`string`) - Kubernetes namespace of the LokiStack. Use loki_list_instances to discover valid values.
  - `start` (`string`) - Start time as RFC3339, Unix timestamp, NOW, or NOW-relative expression (optional).
  - `tenant` (`string`) - Loki tenant ID (X-Scope-OrgID). For LokiStack gateway modes (e.g. openshift-network) this selects the `/api/logs/v1/<tenant>` path; use `network` for openshift-network.

- **loki_query_range** - Execute a Loki LogQL range query and return matching log streams and lines.

Use precise label matchers and a short time window first.
  - `direction` (`string`) - Search direction: backward (default) or forward.
  - `duration` (`string`) - Lookback duration from now when start/end are omitted (for example 5m, 1h). Defaults to 15m.
  - `end` (`string`) - End time as RFC3339, Unix timestamp, NOW, or NOW-relative expression (optional).
  - `limit` (`integer`) - Maximum number of log lines to return. Defaults to 100, max 1000.
  - `lokiName` (`string`) - Name of the LokiStack. Use loki_list_instances to discover valid values.
  - `lokiNamespace` (`string`) - Kubernetes namespace of the LokiStack. Use loki_list_instances to discover valid values.
  - `query` (`string`) **(required)** - LogQL query string.
  - `start` (`string`) - Start time as RFC3339, Unix timestamp, NOW, or NOW-relative expression (optional).
  - `tenant` (`string`) - Loki tenant ID (X-Scope-OrgID). For LokiStack gateway modes (e.g. openshift-network) this selects the `/api/logs/v1/<tenant>` path; use `network` for openshift-network.

</details>

<details>

<summary>observability/metrics</summary>

- **list_metrics** - MANDATORY FIRST STEP: List all available metric names in Prometheus.

YOU MUST CALL THIS TOOL BEFORE ANY OTHER QUERY TOOL

This tool MUST be called first for EVERY observability question to:
1. Discover what metrics actually exist in this environment
2. Find the EXACT metric name to use in queries
3. Avoid querying non-existent metrics
4. The 'name_regex' parameter should always be provided, and be a best guess of what the metric would be named like.
5. Do not use a blanket regex like .* or .+ in the 'name_regex' parameter. Use specific ones like kube.*, node.*, etc.

REGEX PATTERN GUIDANCE:
- Prometheus metrics are typically prefixed (e.g., 'prometheus_tsdb_head_series', 'kube_pod_status_phase')
- To match metrics CONTAINING a substring, use wildcards: '.*tsdb.*' matches 'prometheus_tsdb_head_series'
- Without wildcards, the pattern matches EXACTLY: 'tsdb' only matches a metric literally named 'tsdb' (which rarely exists)
- Common patterns: 'kube_pod.*' (pods), '.*memory.*' (memory-related), 'node_.*' (node metrics)
- If you get empty results, try adding '.*' before/after your search term

NEVER skip this step. NEVER guess metric names. Metric names vary between environments.

After calling this tool:
1. Search the returned list for relevant metrics
2. Use the EXACT metric name found in subsequent queries
3. If no relevant metric exists, inform the user
  - `name_regex` (`string`) **(required)** - Regex pattern to filter metric names. IMPORTANT: Metric names are typically prefixed (e.g., 'prometheus_tsdb_head_series'). Use wildcards to match substrings: '.*tsdb.*' matches any metric containing 'tsdb', while 'tsdb' only matches the exact string 'tsdb'. Examples: 'http_.*' (starts with http_), '.*memory.*' (contains memory), 'node_.*' (starts with node_). This parameter is required. Don't pass in blanket regex like '.*' or '.+'.

- **execute_instant_query** - Execute a PromQL instant query to get current/point-in-time values.

PREREQUISITE: You MUST call list_metrics first to verify the metric exists

WHEN TO USE:
- Current state questions: "What is the current error rate?"
- Point-in-time snapshots: "How many pods are running?"
- Latest values: "Which pods are in Pending state?"

The 'query' parameter MUST use metric names that were returned by list_metrics.
  - `query` (`string`) **(required)** - PromQL query string using metric names verified via list_metrics
  - `time` (`string`) - Evaluation time as RFC3339 or Unix timestamp. Omit or use 'NOW' for current time.

- **execute_range_query** - Execute a PromQL range query to get time-series data over a period.

PREREQUISITE: You MUST call list_metrics first to verify the metric exists

WHEN TO USE:
- Trends over time: "What was CPU usage over the last hour?"
- Rate calculations: "How many requests per second?"
- Historical analysis: "Were there any restarts in the last 5 minutes?"

TIME PARAMETERS:
- 'duration': Look back from now (e.g., "5m", "1h", "24h")
- 'step': Data point resolution (e.g., "1m" for 1-hour duration, "5m" for 24-hour duration)

The 'query' parameter MUST use metric names that were returned by list_metrics.
  - `duration` (`string`) - Duration to look back from now (e.g., '1h', '30m', '1d', '2w') (optional)
  - `end` (`string`) - End time as RFC3339 or Unix timestamp (optional). Use `NOW` for current time.
  - `query` (`string`) **(required)** - PromQL query string using metric names verified via list_metrics
  - `start` (`string`) - Start time as RFC3339 or Unix timestamp (optional)
  - `step` (`string`) **(required)** - Query resolution step width (e.g., '15s', '1m', '1h'). Choose based on time range: shorter ranges use smaller steps.

- **show_timeseries** - Display the results as an interactive timeseries chart.

This tool works like execute_range_query but renders the results as a visual chart in the UI clients.
Use it when the user wants to see a graph or visualization of time-series data and to use visuals to provide the answer.
Use the show_timeseries as the last tool call after all the other Prometheus tool calls where finalized.

TIME PARAMETERS:
- 'duration': Look back from now (e.g., "5m", "1h", "24h")
- 'step': Data point resolution (e.g., "1m" for 1-hour duration, "5m" for 24-hour duration)
- 'title': A descriptive chart title (e.g., "API Error Rate Over Last Hour")
- 'description': An explanation of the chart's meaning or context (e.g., "Shows the rate of HTTP 5xx errors per second, broken down by pod")

The 'query' parameter MUST be a range query and must use metric names that were returned by list_metrics.
  - `description` (`string`) - Explanation of the chart's meaning or context (e.g., 'Shows the rate of HTTP 5xx errors per second, broken down by pod'). Displayed below the title when provided.
  - `duration` (`string`) - Duration to look back from now (e.g., '1h', '30m', '1d', '2w') (optional)
  - `end` (`string`) - End time as RFC3339 or Unix timestamp (optional). Use `NOW` for current time.
  - `query` (`string`) **(required)** - PromQL query string using metric names verified via list_metrics
  - `start` (`string`) - Start time as RFC3339 or Unix timestamp (optional)
  - `step` (`string`) **(required)** - Query resolution step width (e.g., '15s', '1m', '1h'). Choose based on time range: shorter ranges use smaller steps.
  - `title` (`string`) - Human-readable chart title describing what the query shows (e.g., 'API Error Rate Over Last Hour'). Displayed above the chart when provided.

- **get_label_names** - Get all label names (dimensions) available for filtering a metric.

WHEN TO USE (after calling list_metrics):
- To discover how to filter metrics (by namespace, pod, service, etc.)
- Before constructing label matchers in PromQL queries

The 'metric' parameter should use a metric name from list_metrics output.
  - `end` (`string`) - End time for label discovery as RFC3339 or Unix timestamp (optional, defaults to now)
  - `metric` (`string`) - Metric name (from list_metrics) to get label names for. Leave empty for all metrics.
  - `start` (`string`) - Start time for label discovery as RFC3339 or Unix timestamp (optional, defaults to 1 hour ago)

- **get_label_values** - Get all unique values for a specific label.

WHEN TO USE (after calling list_metrics and get_label_names):
- To find exact label values for filtering (namespace names, pod names, etc.)
- To see what values exist before constructing queries

The 'metric' parameter should use a metric name from list_metrics output.
  - `end` (`string`) - End time for label value discovery as RFC3339 or Unix timestamp (optional, defaults to now)
  - `label` (`string`) **(required)** - Label name (from get_label_names) to get values for
  - `metric` (`string`) - Metric name (from list_metrics) to scope the label values to. Leave empty for all metrics.
  - `start` (`string`) - Start time for label value discovery as RFC3339 or Unix timestamp (optional, defaults to 1 hour ago)

- **get_series** - Get time series matching selectors and preview cardinality.

WHEN TO USE (optional, after calling list_metrics):
- To verify label filters match expected series before querying
- To check cardinality and avoid slow queries

CARDINALITY GUIDANCE:
- <100 series: Safe
- 100-1000: Usually fine
- >1000: Add more label filters

The selector should use metric names from list_metrics output.
  - `end` (`string`) - End time for series discovery as RFC3339 or Unix timestamp (optional, defaults to now)
  - `matches` (`string`) **(required)** - PromQL series selector using metric names from list_metrics
  - `start` (`string`) - Start time for series discovery as RFC3339 or Unix timestamp (optional, defaults to 1 hour ago)

- **get_alerts** - Get alerts from Alertmanager.

WHEN TO USE:
- START HERE when investigating issues: if the user asks about things breaking, errors, failures, outages, services being down, or anything going wrong in the cluster
- When the user mentions a specific alert name - use this tool to get the alert's full labels (namespace, pod, service, etc.) which are essential for further investigation with other tools
- To see currently firing alerts in the cluster
- To check which alerts are active, silenced, or inhibited
- To understand what's happening before diving into metrics or logs

INVESTIGATION TIP: Alert labels often contain the exact identifiers (pod names, namespaces, job names) needed for targeted queries with prometheus tools.

FILTERING:
- Use 'active' to filter for only active alerts (not resolved)
- Use 'silenced' to filter for silenced alerts
- Use 'inhibited' to filter for inhibited alerts
- Use 'filter' to apply label matchers (e.g., "alertname=HighCPU")
- Use 'receiver' to filter alerts by receiver name

All filter parameters are optional. Without filters, all alerts are returned.
  - `active` (`boolean`) - Filter for active alerts only (true/false, optional)
  - `filter` (`string`) - Label matchers to filter alerts (e.g., 'alertname=HighCPU', optional)
  - `inhibited` (`boolean`) - Filter for inhibited alerts only (true/false, optional)
  - `receiver` (`string`) - Receiver name to filter alerts (optional)
  - `silenced` (`boolean`) - Filter for silenced alerts only (true/false, optional)
  - `unprocessed` (`boolean`) - Filter for unprocessed alerts only (true/false, optional)

- **get_silences** - Get silences from Alertmanager.

WHEN TO USE:
- To see which alerts are currently silenced
- To check active, pending, or expired silences
- To investigate why certain alerts are not firing notifications

FILTERING:
- Use 'filter' to apply label matchers to find specific silences

Silences are used to temporarily mute alerts based on label matchers. This tool helps you understand what is currently silenced in your environment.
To create, change, or expire a silence, use create_silence, update_silence, or delete_silence.
  - `filter` (`string`) - Label matchers to filter silences (e.g., 'alertname=HighCPU', optional)

- **create_silence** - Create an Alertmanager silence that mutes matching alerts.

WHEN TO USE:
- The user asks to silence or mute an alert or set of alerts
- Operator-managed or GitOps-managed rules cannot be edited; mute notifications with a silence instead

BEFORE CALLING:
- Call get_alerts (and get_silences) so matchers are specific. Prefer alertname plus namespace and other labels from the firing alert.
- Tell the user which label matchers will apply and for how long. Wait for explicit agreement.
- alertname alone silences every instance of that alert name.

PARAMETERS:
- comment is required.
- Provide labels (equality map) and/or matchers. At least one matcher is required after combining them.
- duration defaults to 2h when endsAt is omitted. Do not set both duration and endsAt.
- createdBy defaults to obs-mcp if omitted.
  - `comment` (`string`) **(required)** - Reason for the silence. Required on create; optional on update (keeps the existing comment).
  - `createdBy` (`string`) - Who created the silence. Defaults to obs-mcp if omitted.
  - `duration` (`string`) - How long the silence lasts from startsAt (for example 2h). Default 2h when endsAt is omitted. Do not set together with endsAt.
  - `endsAt` (`string`) - Silence end time. Do not set together with duration.
  - `labels` (`object`) - Equality matchers as a label map (for example alertname=Watchdog, namespace=app). Combined with matchers.
  - `matchers` (`array`) - Alertmanager matchers. Use with or instead of labels. alertname alone mutes every instance of that alert.
  - `startsAt` (`string`) - Silence start time (RFC3339, Unix, NOW, or NOW±duration). Defaults to now.

- **update_silence** - Update an existing Alertmanager silence (POST /api/v2/silences with silence_id).

WHEN TO USE:
- Extend, shorten, or retarget a silence returned by get_silences
- silence_id is required (UUID)

Omitted comment, createdBy, matchers/labels, and times keep the existing silence values.
duration replaces endsAt relative to startsAt.
Explain the change and wait for the user to agree before calling.
  - `comment` (`string`) - Reason for the silence. Required on create; optional on update (keeps the existing comment).
  - `createdBy` (`string`) - Who created the silence. Omitted on update keeps the existing createdBy.
  - `duration` (`string`) - How long the silence lasts from startsAt (for example 2h). Omitted on update keeps the existing endsAt unless duration or endsAt is set. Do not set together with endsAt.
  - `endsAt` (`string`) - Silence end time. Do not set together with duration. Omitted on update keeps the existing endsAt unless duration is set.
  - `labels` (`object`) - Equality matchers as a label map (for example alertname=Watchdog, namespace=app). Combined with matchers.
  - `matchers` (`array`) - Alertmanager matchers. Use with or instead of labels. alertna

[TRUNCATED — view full content on GitHub]
