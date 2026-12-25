---
name: "mcp-server-kubernetes"
description: "Typescript implementation of Kubernetes cluster operations for pods, deployments, services."
description_tr: "Kubernetes kümesi işlemleri için pod, deployment ve service yönetimini sağlayan TypeScript uygulaması."
category: "Cloud Platforms"
repo: "Flux159/mcp-server-kubernetes"
stars: 1622
url: "https://github.com/Flux159/mcp-server-kubernetes"
body_length: 19827
license: "MIT"
language: "TypeScript"
homepage: "https://www.npmjs.com/package/mcp-server-kubernetes"
body_tr: |-
  # MCP Server Kubernetes
  
  [![CI](https://github.com/Flux159/mcp-server-kubernetes/actions/workflows/ci.yml/badge.svg)](https://github.com/yourusername/mcp-server-kubernetes/actions/workflows/ci.yml)
  [![Language](https://img.shields.io/github/languages/top/Flux159/mcp-server-kubernetes)](https://github.com/yourusername/mcp-server-kubernetes)
  [![Bun](https://img.shields.io/badge/runtime-bun-orange)](https://bun.sh)
  [![Kubernetes](https://img.shields.io/badge/kubernetes-%23326ce5.svg?style=flat&logo=kubernetes&logoColor=white)](https://kubernetes.io/)
  [![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=flat&logo=docker&logoColor=white)](https://www.docker.com/)
  [![Stars](https://img.shields.io/github/stars/Flux159/mcp-server-kubernetes)](https://github.com/Flux159/mcp-server-kubernetes/stargazers)
  [![Issues](https://img.shields.io/github/issues/Flux159/mcp-server-kubernetes)](https://github.com/Flux159/mcp-server-kubernetes/issues)
  [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/Flux159/mcp-server-kubernetes/pulls)
  [![Last Commit](https://img.shields.io/github/last-commit/Flux159/mcp-server-kubernetes)](https://github.com/Flux159/mcp-server-kubernetes/commits/main)
  [![Trust Score](https://archestra.ai/mcp-catalog/api/badge/quality/Flux159/mcp-server-kubernetes)](https://archestra.ai/mcp-catalog/flux159__mcp-server-kubernetes)
  [![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/Flux159/mcp-server-kubernetes)
  
  <p align="center">
    
  </p>
  
  Bir Kubernetes kümesine bağlanabilen ve onu yönetebilen MCP Server'ı. Kubeconfig'i öncelik sırasına göre birden fazla kaynaktan yüklemeyi destekler.
  
  https://github.com/user-attachments/assets/f25f8f4e-4d04-479b-9ae0-5dac452dd2ed
  
  <a href="https://glama.ai/mcp/servers/w71ieamqrt"></a>
  
  ## Kurulum & Kullanım
  
  ### Ön Koşullar
  
  Bu MCP server'ını herhangi bir araçla kullanmadan önce şunlara sahip olduğunuzdan emin olun:
  
  1. kubectl yüklü ve PATH'inizde olmalı
  2. Yapılandırılmış context'lere sahip geçerli bir kubeconfig dosyası
  3. kubectl için yapılandırılmış bir Kubernetes kümesine erişim (örn. minikube, Rancher Desktop, GKE, vb.)
  4. Helm v3 yüklü ve PATH'inizde olmalı (Tiller gerekli değildir). Helm kullanmayı planlamıyorsanız isteğe bağlı.
  
  Kümenize bağlanıp bağlanamadığınızı kontrol etmek için bir terminalde `kubectl get pods` komutunu çalıştırabilirsiniz.
  
  Varsayılan olarak, server kubeconfig'i `~/.kube/config` konumundan yükler. Ek kimlik doğrulama seçenekleri için (ortam değişkenleri, özel yollar, vb.), [ADVANCED_README.md](https://github.com/Flux159/mcp-server-kubernetes/blob/HEAD/ADVANCED_README.md) dosyasına bakın.
  
  ### Claude Code
  
  Built-in komutunu kullanarak MCP server'ını Claude Code'a ekleyin:
  
  ```bash
  claude mcp add kubernetes -- npx mcp-server-kubernetes
  ```
  
  Bu otomatik olarak server'ı Claude Code MCP ayarlarında yapılandıracaktır.
  
  ### Claude Desktop
  
  Claude Desktop yapılandırma dosyanıza aşağıdaki yapılandırmayı ekleyin:
  
  ```json
  {
    "mcpServers": {
      "kubernetes": {
        "command": "npx",
        "args": ["mcp-server-kubernetes"]
      }
    }
  }
  ```
  
  ### Claude Desktop Connector via mcpb
  
  MCP Server Kubernetes ayrıca [mcpb](https://github.com/anthropics/mcpb) (eski adı dxt) uzantısı olarak da mevcuttur. Claude Desktop'ta Ayarlar (`Mac'te Cmd+,`) -> Uzantılar -> Uzantılara Gözat bölümüne gidip mcp-server-kubernetes'i bulun ve yükleyin. kubectl komut satırı ve kubeconfig'inizi otomatik olarak yükleyecek ve kullanacaktır.
  
  Manuel olarak kurmak için, en son [Release](https://github.com/Flux159/mcp-server-kubernetes/releases) bölümüne gidip .mcpb dosyasını indirebilirsiniz.
  
  ### VS Code
  
  [![Install Kubernetes MCP in VS Code](https://img.shields.io/badge/Install%20Kubernetes%20MCP%20in%20VS%20Code-blue?logo=visualstudiocode)](https://github.com/Flux159/mcp-server-kubernetes/tree/HEAD/vscode:mcp/install?%7B%22name%22%3A%20%22kubernetes%22%2C%20%22type%22%3A%20%22stdio%22%2C%20%22command%22%3A%20%22npx%22%2C%20%22args%22%3A%20%5B%22mcp-server-kubernetes%22%5D%7D)
  
  VS Code entegrasyonu için, Model Context Protocol'ü destekleyen uzantılarla bu server'ı kullanabilirsiniz:
  
  1. Uyumlu bir MCP uzantısını yükleyin (Claude Dev veya benzeri MCP istemcileri gibi)
  2. Uzantıyı bu server'ı kullanacak şekilde yapılandırın:
  
  ```json
  {
    "mcpServers": {
      "kubernetes": {
        "command": "npx",
        "args": ["mcp-server-kubernetes"],
        "description": "Kubernetes cluster management and operations"
      }
    }
  }
  ```
  
  ### Cursor
  
  Cursor, MCP server'larını AI entegrasyonu aracılığıyla destekler. Server'ı Cursor MCP yapılandırmanıza ekleyin:
  
  ```json
  {
    "mcpServers": {
      "kubernetes": {
        "command": "npx",
        "args": ["mcp-server-kubernetes"]
      }
    }
  }
  ```
  
  Server otomatik olarak mevcut kubectl context'ine bağlanacaktır. AI asistanına pod'larınızı listelemesini veya test deployment'ı oluşturmasını isteyerek bağlantıyı doğrulayabilirsiniz.
  
  ## mcp-chat ile Kullanım
  
  [mcp-chat](https://github.com/Flux159/mcp-chat) MCP server'ları ile etkileşim kurmak için bir CLI sohbet istemcisidir. Kubernetes server'ı ile etkileşim kurmak için kullanabilirsiniz.
  
  ```shell
  npx mcp-chat --server "npx mcp-server-kubernetes"
  ```
  
  Alternatif olarak, yukarıdaki mevcut Claude Desktop yapılandırma dosyanızı geçebilirsiniz (Linux doğru yolu geçmelidir):
  
  Mac:
  
  ```shell
  npx mcp-chat --config "~/Library/Application Support/Claude/claude_desktop_config.json"
  ```
  
  Windows:
  
  ```shell
  npx mcp-chat --config "%APPDATA%\Claude\claude_desktop_config.json"
  ```
  
  ## Gemini CLI
  
  [Gemini CLI](https://geminicli.com/) MCP server'larını uzantılar olarak yüklemenize izin verir. Bir shell'den bu repo'ya işaret ederek uzantıyı yükleyin:
  
  ```shell
  gemini extensions install https://github.com/Flux159/mcp-server-kubernetes
  ```
  
  ## Özellikler
  
  - [x] Kubernetes kümesine bağlanma
  - [x] Kaynakları yönetmek için birleştirilmiş kubectl API
    - `kubectl_get` ile kaynakları alın veya listeleyin
    - `kubectl_describe` ile kaynakları açıklayın
    - `kubectl_get` ile kaynakları listeleyin
    - `kubectl_create` ile kaynaklar oluşturun
    - `kubectl_apply` ile YAML manifest'lerini uygulayın
    - `kubectl_delete` ile kaynakları silin
    - `kubectl_logs` ile logları alın
    - `kubectl_context` ile kubectl context'lerini yönetin
    - `explain_resource` ile Kubernetes kaynakları açıklayın
    - `list_api_resources` ile API kaynaklarını listeleyin
    - `kubectl_scale` ile kaynakları ölçeklendirin
    - `kubectl_patch` ile bir kaynağın alanını güncelleyin
    - `kubectl_rollout` ile deployment rollout'larını yönetin
    - `kubectl_generic` ile herhangi bir kubectl komutunu çalıştırın
    - `ping` ile bağlantıyı doğrulayın
  - [x] Gelişmiş işlemler
    - `kubectl_scale` ile deployment'ları ölçeklendirin (eski `scale_deployment` yerine geçer)
    - `port_forward` ile pod'lara ve service'lere port iletişim kurun
    - Helm işlemlerini çalıştırın
      - Chart'ları yükleyin, güncelleyin ve kaldırın
      - Özel değerler, repository'ler ve sürümler için destek
      - Kimlik doğrulama sorunlarını aşmak için template tabanlı yükleme (`helm_template_apply`)
      - Kimlik doğrulama sorunlarını aşmak için template tabanlı kaldırma (`helm_template_uninstall`)
    - Pod temizleme işlemleri
      - Sorunlu pod'ları (`cleanup_pods`) durumlarında temizleyin: Evicted, ContainerStatusUnknown, Completed, Error, ImagePullBackOff, CrashLoopBackOff
    - Node yönetimi işlemleri
      - Bakım ve ölçeklendirme işlemleri için node'ları cordon'lama, draining ve uncordoning yapın (`node_management`)
  - [x] Sorun Giderme Prompt'u (`k8s-diagnose`)
    - Bir anahtar kelime ve isteğe bağlı namespace temelinde pod'lar için sistematik bir Kubernetes sorun giderme akışı sunun.
  - [x] Kümeler için salt okunur ve create/update-only erişim için yıkıcı olmayan mod
  - [x] Güvenlik için secrets maskeleme (`kubectl get secrets` komutlarında hassas verileri maskeleyin, logları etkilemeyin)
  - [x] **OpenTelemetry Gözlenebilirlik** (isteğe bağlı)
    - Tüm tool çağrıları için dağıtılmış izleme
    - Jaeger, Tempo, Grafana veya herhangi bir OTLP backend'ine dışa aktarma
    - Yapılandırılabilir sampling stratejileri
    - Zengin span özellikleri (tool adı, süre, K8s context, hatalar)
    - Ayrıntılar için [docs/OBSERVABILITY.md](https://github.com/Flux159/mcp-server-kubernetes/blob/HEAD/docs/OBSERVABILITY.md) bölümüne bakın
  
  ## Gözlenebilirlik
  
  MCP Kubernetes server'ı kapsamlı gözlenebilirlik için isteğe bağlı **OpenTelemetry entegrasyonu** içerir. Bu özellik varsayılan olarak devre dışıdır ve ortam değişkenleri veya Helm yapılandırması aracılığıyla etkinleştirilebilir.
  
  ### Hızlı Başlangıç
  
  Ortam değişkenleriyle gözlenebilirliği etkinleştirin:
  
  ```bash
  export ENABLE_TELEMETRY=true
  export OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4317
  
  npx mcp-server-kubernetes
  ```
  
  ### Nelerin İzlendiği
  
  - **Tüm tool çağrıları**: kubectl_get, kubectl_apply, kubectl_logs, vb.
  - **Çalışma süresi**: Her işlemin ne kadar sürdüğü
  - **Başarı/başarısızlık durumu**: Otomatik hata izlemesi
  - **Kubernetes context**: Namespace, context, kaynak türü
  - **Zengin metadata**: Host, process ve özel özellikler
  
  ### Desteklenen Backend'ler
  
  Herhangi bir OTLP uyumlu backend ile çalışır:
  - **Jaeger** (açık kaynak)
  - **Grafana Tempo** (açık kaynak)
  - **Grafana Cloud** (ticari)
  - **Datadog**, **New Relic**, **Honeycomb**, **Lightstep**, **AWS X-Ray**
  
  ### Yapılandırma
  
  Aşağıdaki ayarlar dahil kapsamlı belgeler için **[docs/OBSERVABILITY.md](https://github.com/Flux159/mcp-server-kubernetes/blob/HEAD/docs/OBSERVABILITY.md)** bölümüne bakın:
  - Yapılandırma seçenekleri
  - Dağıtım örnekleri (Kubernetes, Helm, Claude Code)
  - Sampling stratejileri
  - Üretim en iyi uygulamaları
  - Sorun giderme kılavuzu
  
  ### Jaeger ile Örnek
  
  ```bash
  # Jaeger'ı başlatın
  docker run -d --name jaeger \
    -e COLLECTOR_OTLP_ENABLED=true \
    -p 16686:16686 \
    -p 4317:4317 \
    jaegertracing/all-in-one:latest
  
  # Telemetry'i etkinleştirin
  export ENABLE_TELEMETRY=true
  export OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4317
  export OTEL_TRACES_SAMPLER=always_on
  
  # Server'ı çalıştırın
  npx mcp-server-kubernetes
  
  # İzlemeleri görüntüleyin: http://localhost:16686
  ```
  
  ## Prompt'lar
  
  MCP Kubernetes server'ı yaygın tanı işlemleri konusunda yardımcı olmak için özel prompt'lar içerir.
  
  ### /k8s-diagnose Prompt'u
  
  Bu prompt Kubernetes pod'ları için sistematik bir sorun giderme akışı sunmuştur. İlgili pod'ları tanımlamak için bir `keyword` ve araştırmayı daraltmak için isteğe bağlı bir `namespace` kabul eder.
  Prompt'un çıktısı sorun giderme akışında size rehberlik edecek, sorunları tanımlamak, kanıt toplamak ve iyileştirme adımlarını önermek için yönergeler sağlayacaktır.
  
  ## Yerel Geliştirme
  
  [bun'ın yüklü](https://bun.sh/docs/installation) olduğundan emin olun. Repo'yu klonlayın ve bağımlılıkları yükleyin:
  
  ```bash
  git clone https://github.com/Flux159/mcp-server-kubernetes.git
  cd mcp-server-kubernetes
  bun install
  ```
  
  ### Geliştirme İş Akışı
  
  1. Server'ı geliştirme modunda başlatın (dosya değişikliklerini izleyin):
  
  ```bash
  bun run dev
  ```
  
  2. Unit test'lerini çalıştırın:
  
  ```bash
  bun run test
  ```
  
  3. Projeyi derleyin:
  
  ```bash
  bun run build
  ```
  
  4. [Inspector](https://github.com/modelcontextprotocol/inspector) ile Yerel Test
  
  ```bash
  npx @modelcontextprotocol/inspector node dist/index.js
  # Terminal'de Inspector bağlantısı için diğer yönergeleri izleyin
  ```
  
  5. Claude Desktop ile yerel test
  
  ```json
  {
    "mcpServers": {
      "mcp-server-kubernetes": {
        "command": "node",
        "args": ["/path/to/your/mcp-server-kubernetes/dist/index.js"]
      }
    }
  }
  ```
  
  6. [mcp-chat](https://github.com/Flux159/mcp-chat) ile yerel test
  
  ```bash
  bun run chat
  ```
  
  ## Katkıda Bulunma
  
  Ayrıntılar için [CONTRIBUTING.md](https://github.com/Flux159/mcp-server-kubernetes/blob/HEAD/CONTRIBUTING.md) dosyasına bakın.
  
  ## Gelişmiş
  
  ### Yıkıcı Olmayan Mod
  
  Server'ı tüm yıkıcı işlemleri devre dışı bırakan yıkıcı olmayan modda çalıştırabilirsiniz (pod'ları silin, deployment'ları silin, namespace'leri silin, vb.):
  
  ```shell
  ALLOW_ONLY_NON_DESTRUCTIVE_TOOLS=true npx mcp-server-kubernetes
  ```
  
  Yıkıcı olmayan mod ile Claude Desktop yapılandırması için:
  
  ```json
  {
    "mcpServers": {
      "kubernetes-readonly": {
        "command": "npx",
        "args": ["mcp-server-kubernetes"],
        "env": {
          "ALLOW_ONLY_NON_DESTRUCTIVE_TOOLS": "true"
        }
      }
    }
  }
  ```
  
  ### Yıkıcı Olmayan Modda Mevcut Komutlar
  
  Tüm salt okunur ve kaynak oluşturma/güncelleme işlemleri kullanılabilir kalır:
  
  - Kaynak Bilgisi: `kubectl_get`, `kubectl_describe`, `kubectl_logs`, `explain_resource`, `list_api_resources`
  - Kaynak Oluşturma/Değiştirme: `kubectl_apply`, `kubectl_create`, `kubectl_scale`, `kubectl_patch`, `kubectl_rollout`
  - Helm İşlemleri: `install_helm_chart`, `upgrade_helm_chart`, `helm_template_apply`, `helm_template_uninstall`
  - Bağlantı: `port_forward`, `stop_port_forward`
  - Context Yönetimi: `kubectl_context`
  
  ### Yıkıcı Olmayan Modda Devre Dışı Bırakılan Komutlar
  
  Aşağıdaki yıkıcı işlemler devre dışıdır:
  
  - `kubectl_delete`: Herhangi bir Kubernetes kaynağını silme
  - `uninstall_helm_chart`: Helm chart'larını kaldırma
  - `cleanup`: Yönetilen kaynakların temizlenmesi
  - `cleanup_pods`: Sorunlu pod'ları temizleme
  - `node_management`: Node yönetimi işlemleri (node'ları drain edebilir)
  - `kubectl_generic`: Genel kubectl komut erişimi (yıkıcı işlemler içerebilir)
  
  Ek gelişmiş özellikler için, [ADVANCED_README.md](https://github.com/Flux159/mcp-server-kubernetes/blob/HEAD/ADVANCED_README.md) dosyasına ve ayrıca `helm_install`, `helm_template_apply`, node yönetimi ve pod temizliği hakkında spesifik bilgiler için [docs](https://github.com/Flux159/mcp-server-kubernetes/tree/main/docs) klasörüne bakın.
  
  ## Mimari
  
  Devin tarafından oluşturulan daha derinlemesine bir mimari genel bakış için bu [DeepWiki bağlantısına](https://deepwiki.com/Flux159/mcp-server-kubernetes) bakın.
  
  Bu bölüm MCP Kubernetes server'ının yüksek düzey mimarisini açıklar.
  
  ### İstek Akışı
  
  Aşağıdaki sıra diyagramı isteklerin sistem aracılığıyla nasıl aktığını göstermektedir:
  
  ```mermaid
  sequenceDiagram
      participant Client
      participant Transport as Transport Layer
      participant Server as MCP Server
      participant Filter as Tool Filter
      participant Handler as Request Handler
      participant K8sManager as KubernetesManager
      participant K8s as Kubernetes API
  
      Note over Transport: StdioTransport or<br>SSE Transport
  
      Client->>Transport: Send Request
      Transport->>Server: Forward Request
  
      alt Tools Request
          Server->>Filter: Filter available tools
          Note over Filter: Remove destructive tools<br>if in non-destructive mode
          Filter->>Handler: Route to tools handler
  
          alt kubectl operations
              Handler->>K8sManager: Execute kubectl operation
              K8sManager->>K8s: Make API call
          else Helm operations
              Handler->>K8sManager: Execute Helm operation
              K8sManager->>K8s: Make API call
          else Port Forward operations
              Handler->>K8sManager: Set up port forwarding
              K8sManager->>K8s: Make API call
          end
  
          K8s-->>K8sManager: Return result
          K8sManager-->>Handler: Process response
          Handler-->>Server: Return tool result
      else Resource Request
          Server->>Handler: Route to resource handler
          Handler->>K8sManager: Get resource data
          K8sManager->>K8s: Query API
          K8s-->>K8sManager: Return data
          K8sManager-->>Handler: Format response
          Handler-->>Server: Return resource data
      end
  
      Server-->>Transport: Send Response
      Transport-->>Client: Return Final Response
  ```
  
  Devin tarafından oluşturulan daha derinlemesine bir mimari genel bakış için bu [DeepWiki bağlantısına](https://deepwiki.com/Flux159/mcp-server-kubernetes) bakın.
  
  ## Yeni sürüm yayınlama
  
  [Sürümler sayfasına](https://github.com/Flux159/mcp-server-kubernetes/releases) gidin, "Yeni Sürümü Taslaklayın"ı tıklayın, "Etiket Seç"i tıklayın ve "v{major}.{minor}.{patch}" semver formatını kullanarak yeni bir sürüm numarası yazarak yeni bir etiket oluşturun. Ardından sürüm başlığını "Release v{major}.{minor}.{patch}" olarak yazın ve gerekirse açıklamayı/değişiklikleri ekleyin ve "Sürümü Yayınla"yı tıklayın.
  
  Bu yeni bir etiket oluşturacak ve cd.yml workflow'u aracılığıyla yeni bir sürüm derlemesini tetikleyecektir. Başarıyla tamamlandıktan sonra yeni sürüm [npm](https://www.npmjs.com/package/mcp-server-kubernetes) üzerinde yayınlanacaktır. Package.json sürümünü manuel olarak güncellemeye gerek yoktur, çünkü workflow otomatik olarak package.json dosyasındaki sürüm numarasını güncelleyecek ve main'e bir commit gönderecektir.
  
  ## Planlanmayan
  
  Kümeleri kubectx'e ekleme.
  
  ## Yıldız Tarihi
  
  [![Star History Chart](https://api.star-history.com/svg?repos=Flux159/mcp-server-kubernetes&type=Date)](https://www.star-history.com/#Flux159/mcp-server-kubernetes&Date)
  
  ## 🖊️ Atıf
  
  Bu repo'yu yararlı bulursanız lütfen atıf yapın:
  
  ```
  @software{Patel_MCP_Server_Kubernetes_2024,
  author = {Patel, Paras and Sonwalkar, Suyog},
  month = jul,
  title = {{MCP Server Kubernetes}},
  url = {https://github.com/Flux159/mcp-server-kubernetes},
  version = {2.5.0},
  year = {2024}
  }
  ```
---

# MCP Server Kubernetes

[![CI](https://github.com/Flux159/mcp-server-kubernetes/actions/workflows/ci.yml/badge.svg)](https://github.com/yourusername/mcp-server-kubernetes/actions/workflows/ci.yml)
[![Language](https://img.shields.io/github/languages/top/Flux159/mcp-server-kubernetes)](https://github.com/yourusername/mcp-server-kubernetes)
[![Kubernetes](https://img.shields.io/badge/kubernetes-%23326ce5.svg?style=flat&logo=kubernetes&logoColor=white)](https://kubernetes.io/)
[![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=flat&logo=docker&logoColor=white)](https://www.docker.com/)
[![Stars](https://img.shields.io/github/stars/Flux159/mcp-server-kubernetes)](https://github.com/Flux159/mcp-server-kubernetes/stargazers)
[![Issues](https://img.shields.io/github/issues/Flux159/mcp-server-kubernetes)](https://github.com/Flux159/mcp-server-kubernetes/issues)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/Flux159/mcp-server-kubernetes/pulls)
[![Last Commit](https://img.shields.io/github/last-commit/Flux159/mcp-server-kubernetes)](https://github.com/Flux159/mcp-server-kubernetes/commits/main)

<p align="center">
  
</p>

MCP Server that can connect to a Kubernetes cluster and manage it. Supports loading kubeconfig from multiple sources in priority order.

https://github.com/user-attachments/assets/f25f8f4e-4d04-479b-9ae0-5dac452dd2ed

## Installation & Usage

### Prerequisites

Before using this MCP server with any tool, make sure you have:

1. kubectl installed and in your PATH
2. A valid kubeconfig file with contexts configured
3. Access to a Kubernetes cluster configured for kubectl (e.g. minikube, Rancher Desktop, GKE, etc.)
4. Helm v3 installed and in your PATH (no Tiller required). Optional if you don't plan to use Helm.

You can verify your connection by running `kubectl get pods` in a terminal to ensure you can connect to your cluster without credential issues.

By default, the server loads kubeconfig from `~/.kube/config`. For additional authentication options (environment variables, custom paths, etc.), see [ADVANCED_README.md](https://github.com/Flux159/mcp-server-kubernetes/blob/HEAD/ADVANCED_README.md).

### Claude Code

Add the MCP server to Claude Code using the built-in command:

```bash
claude mcp add kubernetes -- npx mcp-server-kubernetes
```

This will automatically configure the server in your Claude Code MCP settings.

### Codex

Add the MCP server to [Codex CLI](https://developers.openai.com/codex/cli/) using the built-in command:

```bash
codex mcp add kubernetes -- npx mcp-server-kubernetes
```

This registers the server globally in `~/.codex/config.toml` and makes its tools available in all Codex sessions.

### Claude Desktop

Add the following configuration to your Claude Desktop config file:

```json
{
  "mcpServers": {
    "kubernetes": {
      "command": "npx",
      "args": ["mcp-server-kubernetes"]
    }
  }
}
```

### Claude Desktop Connector via mcpb

MCP Server Kubernetes is also available as a [mcpb](https://github.com/anthropics/mcpb) (formerly dxt) extension. In Claude Desktop, go to Settings (`Cmd+,` on Mac) -> Extensions -> Browse Extensions and scroll to find mcp-server-kubernetes in the modal. Install it & it will install & utilize kubectl via command line & your kubeconfig.

To manually install, you can also get the .mcpb by going to the latest [Release](https://github.com/Flux159/mcp-server-kubernetes/releases) and downloading it.

### VS Code

[![Install Kubernetes MCP in VS Code](https://img.shields.io/badge/Install%20Kubernetes%20MCP%20in%20VS%20Code-blue?logo=visualstudiocode)](https://github.com/Flux159/mcp-server-kubernetes/tree/HEAD/vscode:mcp/install?%7B%22name%22%3A%20%22kubernetes%22%2C%20%22type%22%3A%20%22stdio%22%2C%20%22command%22%3A%20%22npx%22%2C%20%22args%22%3A%20%5B%22mcp-server-kubernetes%22%5D%7D)

VS Code has built-in MCP support. Use the one-click install button above, or add the server to `.vscode/mcp.json` in your workspace (or to your user `mcp.json` via **MCP: Open User Configuration**):

```json
{
  "servers": {
    "kubernetes": {
      "type": "stdio",
      "command": "npx",
      "args": ["mcp-server-kubernetes"]
    }
  }
}
```

### Cursor

Cursor supports MCP servers through its AI integration. Add the server to `~/.cursor/mcp.json` (global) or `.cursor/mcp.json` (project):

```json
{
  "mcpServers": {
    "kubernetes": {
      "command": "npx",
      "args": ["mcp-server-kubernetes"]
    }
  }
}
```

The server will automatically connect to your current kubectl context. You can verify the connection by asking the AI assistant to list your pods or create a test deployment.

### Muse Code

[Muse Code](https://dev.meta.ai/docs/muse-code/extending#mcp) reads MCP servers from the `mcp_servers` block of `~/.config/muse/settings.json`. The file must include `"schema_version": 1`:

```json
{
  "schema_version": 1,
  "mcp_servers": {
    "kubernetes": {
      "transport": "stdio",
      "command": "npx",
      "args": ["mcp-server-kubernetes"]
    }
  }
}
```

To connect over Streamable HTTP instead, first start the server in HTTP mode (it serves `/mcp` on port `3000` by default; see [Streamable HTTP Transport](https://github.com/Flux159/mcp-server-kubernetes/tree/HEAD/ADVANCED_README.md#streamable-http-transport)):

```bash
ENABLE_UNSAFE_STREAMABLE_HTTP_TRANSPORT=1 npx mcp-server-kubernetes
```

Then point Muse Code at that endpoint with the `streamable_http` transport (`headers` is optional):

```json
{
  "schema_version": 1,
  "mcp_servers": {
    "kubernetes": {
      "transport": "streamable_http",
      "url": "http://localhost:3000/mcp",
      "mode": "optional"
    }
  }
}
```

`"mode": "optional"` lets Muse Code start with a warning if the HTTP server isn't running, instead of aborting.

Start a new Muse Code session after editing the file, then run `/mcp` to confirm the `kubernetes` server and its tools are connected.

## Usage with mcp-chat

[mcp-chat](https://github.com/Flux159/mcp-chat) is a CLI chat client for MCP servers. You can use it to interact with the Kubernetes server.

```shell
npx mcp-chat --server "npx mcp-server-kubernetes"
```

Alternatively, pass it your existing Claude Desktop configuration file from above (Linux should pass the correct path to config):

Mac:

```shell
npx mcp-chat --config "~/Library/Application Support/Claude/claude_desktop_config.json"
```

Windows:

```shell
npx mcp-chat --config "%APPDATA%\Claude\claude_desktop_config.json"
```

## Features

- [x] Connect to a Kubernetes cluster
- [x] Unified kubectl API for managing resources
  - Get or list resources with `kubectl_get`
  - Describe resources with `kubectl_describe`
  - List resources with `kubectl_get`
  - Create resources with `kubectl_create`
  - Apply YAML manifests with `kubectl_apply`
  - Delete resources with `kubectl_delete`
  - Get logs with `kubectl_logs`
  - Manage kubectl contexts with `kubectl_context`
  - Explain Kubernetes resources with `explain_resource`
  - List API resources with `list_api_resources`
  - Scale resources with `kubectl_scale`
  - Update field(s) of a resource with `kubectl_patch`
  - Manage deployment rollouts with `kubectl_rollout`
  - Execute any kubectl command with `kubectl_generic`
  - Verify connection with `ping`
- [x] Advanced operations
  - Scale deployments with `kubectl_scale` (replaces legacy `scale_deployment`)
  - Port forward to pods and services with `port_forward`
  - Run Helm operations
    - Install, upgrade, and uninstall charts
    - Support for custom values, repositories, and versions
    - Template-based installation (`helm_template_apply`) to bypass authentication issues
    - Template-based uninstallation (`helm_template_uninstall`) to bypass authentication issues
  - Pod cleanup operations
    - Clean up problematic pods (`cleanup_pods`) in states: Evicted, ContainerStatusUnknown, Completed, Error, ImagePullBackOff, CrashLoopBackOff
  - Node management operations
    - Cordoning, draining, and uncordoning nodes (`node_management`) for maintenance and scaling operations
- [x] Troubleshooting Prompt (`k8s-diagnose`)
  - Guides through a systematic Kubernetes troubleshooting flow for pods based on a keyword and optional namespace.
- [x] Non-destructive mode for read and create/update-only access to clusters
- [x] Secrets masking for security (masks sensitive data in `kubectl get secrets` commands, does not affect logs)
- [x] **OpenTelemetry Observability** (opt-in)
  - Distributed tracing for all tool calls
  - Export to Jaeger, Tempo, Grafana, or any OTLP backend
  - Configurable sampling strategies
  - Rich span attributes (tool name, duration, K8s context, errors)
  - See [docs/OBSERVABILITY.md](https://github.com/Flux159/mcp-server-kubernetes/blob/HEAD/docs/OBSERVABILITY.md) for details

## Observability

The MCP Kubernetes server includes optional **OpenTelemetry integration** for comprehensive observability. This feature is disabled by default and can be enabled via environment variables or Helm configuration.

### Quick Start

Enable observability with environment variables:

```bash
export ENABLE_TELEMETRY=true
export OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4317

npx mcp-server-kubernetes
```

### What Gets Traced

- **All tool calls**: kubectl_get, kubectl_apply, kubectl_logs, etc.
- **Execution duration**: How long each operation takes
- **Success/failure status**: Automatic error tracking
- **Kubernetes context**: Namespace, context, resource type
- **Rich metadata**: Host, process, and custom attributes

### Backends Supported

Works with any OTLP-compatible backend:
- **Jaeger** (open source)
- **Grafana Tempo** (open source)
- **Grafana Cloud** (commercial)
- **Datadog**, **New Relic**, **Honeycomb**, **Lightstep**, **AWS X-Ray**

### Configuration

See **[docs/OBSERVABILITY.md](https://github.com/Flux159/mcp-server-kubernetes/blob/HEAD/docs/OBSERVABILITY.md)** for comprehensive documentation including:
- Configuration options
- Deployment examples (Kubernetes, Helm, Claude Code)
- Sampling strategies
- Production best practices
- Troubleshooting guide

### Example with Jaeger

```bash
# Start Jaeger
docker run -d --name jaeger \
  -e COLLECTOR_OTLP_ENABLED=true \
  -p 16686:16686 \
  -p 4317:4317 \
  jaegertracing/all-in-one:latest

# Enable telemetry
export ENABLE_TELEMETRY=true
export OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4317
export OTEL_TRACES_SAMPLER=always_on

# Run server
npx mcp-server-kubernetes

# View traces: http://localhost:16686
```

## Prompts

The MCP Kubernetes server includes specialized prompts to assist with common diagnostic operations.

### /k8s-diagnose Prompt

This prompt provides a systematic troubleshooting flow for Kubernetes pods. It accepts a `keyword` to identify relevant pods and an optional `namespace` to narrow the search.
The prompt's output will guide you through an autonomous troubleshooting flow, providing instructions for identifying issues, collecting evidence, and suggesting remediation steps.

## Troubleshooting

### `spawnSync kubectl ENOENT` on macOS (Claude Desktop / GUI apps)

If `kubectl` works in your terminal but the server fails with an error like:

```
Failed to execute kubectl get command: ... spawnSync kubectl ENOENT
```

the server process cannot find `kubectl` in its `PATH`. This is common on macOS: GUI
applications (such as Claude Desktop) do not inherit the `PATH` from your shell profile
(`~/.zshrc`, `~/.bashrc`), so a `kubectl` installed in `/usr/local/bin` or
`/opt/homebrew/bin` is invisible to the bundled extension — even though `which kubectl`
works in a terminal.

Either of the following resolves it:

- **Run it as a local MCP server via the developer config** instead of the bundled
  extension. The developer config lets you set `env` for the server (see
  [Advanced](#advanced)), which inherits a fuller environment.
- **Set an explicit `PATH`** for the server in your client config so it includes the
  directory that contains `kubectl` (for example `/usr/local/bin` or
  `/opt/homebrew/bin`):

  ```json
  {
    "mcpServers": {
      "kubernetes": {
        "command": "npx",
        "args": ["mcp-server-kubernetes"],
        "env": {
          "PATH": "/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin"
        }
      }
    }
  }
  ```

The same applies to `helm` if you use Helm operations: make sure its directory is on the
`PATH` you pass to the server.

## Local Development

Make sure that you have [bun installed](https://bun.sh/docs/installation). Clone the repo & install dependencies:

```bash
git clone https://github.com/Flux159/mcp-server-kubernetes.git
cd mcp-server-kubernetes
bun install
```

### Development Workflow

1. Start the server in development mode (watches for file changes):

```bash
bun run dev
```

2. Run unit tests:

```bash
bun run test
```

3. Build the project:

```bash
bun run build
```

4. Local Testing with [Inspector](https://github.com/modelcontextprotocol/inspector)

```bash
npx @modelcontextprotocol/inspector node dist/index.js
# Follow further instructions on terminal for Inspector link
```

5. Local testing with Claude Desktop

```json
{
  "mcpServers": {
    "mcp-server-kubernetes": {
      "command": "node",
      "args": ["/path/to/your/mcp-server-kubernetes/dist/index.js"]
    }
  }
}
```

6. Local testing with [mcp-chat](https://github.com/Flux159/mcp-chat)

```bash
bun run chat
```

## Contributing

See the [CONTRIBUTING.md](https://github.com/Flux159/mcp-server-kubernetes/blob/HEAD/CONTRIBUTING.md) file for details.

## Advanced

### Non-Destructive Mode

You can run the server in a non-destructive mode that disables all destructive operations (delete pods, delete deployments, delete namespaces, etc.):

```shell
ALLOW_ONLY_NON_DESTRUCTIVE_TOOLS=true npx mcp-server-kubernetes
```

For Claude Desktop configuration with non-destructive mode:

```json
{
  "mcpServers": {
    "kubernetes-non-destructive": {
      "command": "npx",
      "args": ["mcp-server-kubernetes"],
      "env": {
        "ALLOW_ONLY_NON_DESTRUCTIVE_TOOLS": "true"
      }
    }
  }
}
```

### Commands Available in Non-Destructive Mode

All read-only and resource creation/update operations remain available:

- Resource Information: `kubectl_get`, `kubectl_describe`, `kubectl_logs`, `explain_resource`, `list_api_resources`
- Resource Creation/Modification: `kubectl_apply`, `kubectl_create`, `kubectl_scale`, `kubectl_patch`, `kubectl_rollout`
- Helm Operations: `install_helm_chart`, `upgrade_helm_chart`, `helm_template_apply`, `helm_template_uninstall`
- Connectivity: `port_forward`, `stop_port_forward`
- Context Management: `kubectl_context`

### Commands Disabled in Non-Destructive Mode

The following destructive operations are disabled:

- `kubectl_delete`: Deleting any Kubernetes resources
- `uninstall_helm_chart`: Uninstalling Helm charts
- `cleanup`: Cleanup of managed resources
- `cleanup_pods`: Cleaning up problematic pods
- `node_management`: Node management operations (can drain nodes)
- `kubectl_generic`: General kubectl command access (may include destructive operations)
- `exec_in_pod`: Arbitrary command execution inside a pod (can read service-account tokens and change state)

For additional advanced features, see the [ADVANCED_README.md](https://github.com/Flux159/mcp-server-kubernetes/blob/HEAD/ADVANCED_README.md) and also the [docs](https://github.com/Flux159/mcp-server-kubernetes/tree/main/docs) folder for specific information on `helm_install`, `helm_template_apply`, node management & pod cleanup.

### Read-Only Mode

For strictly read-only access (no create, update, or delete), run the server with
`ALLOW_ONLY_READONLY_TOOLS=true`. Unlike non-destructive mode — which still allows
create/update operations such as `kubectl_apply`, `kubectl_scale`, and Helm install/upgrade —
read-only mode exposes only the 8 read-only tools and blocks every write operation:

```shell
ALLOW_ONLY_READONLY_TOOLS=true npx mcp-server-kubernetes
```

For Claude Desktop configuration with read-only mode:

```json
{
  "mcpServers": {
    "kubernetes-readonly": {
      "command": "npx",
      "args": ["mcp-server-kubernetes"],
      "env": {
        "ALLOW_ONLY_READONLY_TOOLS": "true"
      }
    }
  }
}
```

### Commands Available in Read-Only Mode

Only the following read-only operations are available:

- `kubectl_get`
- `kubectl_describe`
- `kubectl_logs`
- `kubectl_context`
- `kubectl_reconnect`
- `explain_resource`
- `list_api_resources`
- `ping`

## Architecture

See this [DeepWiki link](https://deepwiki.com/Flux159/mcp-server-kubernetes) for a more indepth architecture overview created by Devin.

This section describes the high-level architecture of the MCP Kubernetes server.

### Request Flow

The sequence diagram below illustrates how requests flow through the system:

```mermaid
sequenceDiagram
    participant Client
    participant Transport as Transport Layer
    participant Server as MCP Server
    participant Filter as Tool Filter
    participant Handler as Request Handler
    participant K8sManager as KubernetesManager
    participant K8s as Kubernetes API

    Note over Transport: StdioTransport or<br>SSE Transport

    Client->>Transport: Send Request
    Transport->>Server: Forward Request

    alt Tools Request
        Server->>Filter: Filter available tools
        Note over Filter: Remove destructive tools<br>if in non-destructive mode
        Filter->>Handler: Route to tools handler

        alt kubectl operations
            Handler->>K8sManager: Execute kubectl operation
            K8sManager->>K8s: Make API call
        else Helm operations
            Handler->>K8sManager: Execute Helm operation
            K8sManager->>K8s: Make API call
        else Port Forward operations
            Handler->>K8sManager: Set up port forwarding
            K8sManager->>K8s: Make API call
        end

        K8s-->>K8sManager: Return result
        K8sManager-->>Handler: Process response
        Handler-->>Server: Return tool result
    else Resource Request
        Server->>Handler: Route to resource handler
        Handler->>K8sManager: Get resource data
        K8sManager->>K8s: Query API
        K8s-->>K8sManager: Return data
        K8sManager-->>Handler: Format response
        Handler-->>Server: Return resource data
    end

    Server-->>Transport: Send Response
    Transport-->>Client: Return Final Response
```

See this [DeepWiki link](https://deepwiki.com/Flux159/mcp-server-kubernetes) for a more indepth architecture overview created by Devin.

## Publishing new release

Go to the [releases page](https://github.com/Flux159/mcp-server-kubernetes/releases), click on "Draft New Release", click "Choose a tag" and create a new tag by typing out a new version number using "v{major}.{minor}.{patch}" semver format. Then, write a release title "Release v{major}.{minor}.{patch}" and description / changelog if necessary and click "Publish Release".

This will create a new tag which will trigger a new release build via the cd.yml workflow. Once successful, the new release will be published to [npm](https://www.npmjs.com/package/mcp-server-kubernetes). Note that there is no need to update the package.json version manually, as the workflow will automatically update the version number in the package.json file & push a commit to main.

## Not planned

Adding clusters to kubectx.

## Star History

<a href="https://github.com/Flux159/rust-star-history">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Flux159/mcp-server-kubernetes/star-history/star-history-dark.svg">
    
  </picture>
</a>

## 🖊️ Cite

If you find this repo useful, please cite:

```
@software{Patel_MCP_Server_Kubernetes_2024,
author = {Patel, Paras and Sonwalkar, Suyog},
month = jul,
title = {{MCP Server Kubernetes}},
url = {https://github.com/Flux159/mcp-server-kubernetes},
version = {2.5.0},
year = {2024}
}
```
