---
name: "wanaku"
description: "The Wanaku MCP Router is a SSE-based MCP server that provides an extensible routing engine that allows integrating your enterprise systems with AI agents."
description_tr: "Wanaku MCP Router, SSE tabanlı bir MCP sunucusu olup, AI ajanlarını kurumsal sistemlerinizle entegre etmenizi sağlayan genişletilebilir bir routing engine sunmaktadır."
category: "Other Tools and Integrations"
repo: "wanaku-ai/wanaku"
stars: 139
url: "https://github.com/wanaku-ai/wanaku"
body_length: 5526
license: "Apache-2.0"
language: "Rust"
homepage: "https://wanaku.ai"
body_tr: |-
  # Wanaku - Her şeyi birleştiren bir MCP Router
  
  [![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://github.com/wanaku-ai/wanaku/tree/HEAD/LICENSE)
  [![Build](https://img.shields.io/github/actions/workflow/status/wanaku-ai/wanaku/build.yml?branch=main)](https://github.com/wanaku-ai/wanaku/actions)
  [![Release](https://img.shields.io/github/v/release/wanaku-ai/wanaku)](https://github.com/wanaku-ai/wanaku/releases)
  
  Wanaku MCP Router, [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) tarafından desteklenen yapay zeka uygulamaları için bir routerdir.
  
  Bu protokol, uygulamaların LLM'lere nasıl bağlam sağladığını standardize eden açık bir protokoldür.
  
  Proje adı, Güney Amerika'ya özgü bir devekuşungillerden olan [Guanaco](https://en.wikipedia.org/wiki/Guanaco) kelimesinin kökünden gelir.
  
  ## Temel Özellikler
  
  - **Birleştirilmiş Erişim** - AI ajanları için merkezi routing ve kaynak yönetimi
  - **MCP-to-MCP Köprüsü** - Diğer MCP sunucuları için gateway veya proxy görevi görebilir
  - **Kapsamlı Bağlantı** - 300+ Apache Camel bileşeninden yararlanarak entegrasyon sağlar
  - **Varsayılan Olarak Güvenli** - Keycloak aracılığıyla yerleşik authentication ve authorization (isteğe bağlı — auth olmadan çalışabilir)
  - **Kubernetes Doğal** - OpenShift ve Kubernetes dağıtımları için birinci sınıf destek
  - **Genişletilebilir Mimari** - Özel tool ve kaynak sağlayıcıları eklemeyi kolaylaştırır
  - **Çoklu Namespace Desteği** - Tool ve kaynakları izole namespace'ler arasında organize edin
  
  ## Hızlı Başlangıç
  
  [![Getting Started With Wanaku](https://img.youtube.com/vi/-fuNAo2j4SA/0.jpg)](https://www.youtube.com/watch?v=-fuNAo2j4SA)
  
  ### Wanaku CLI Kurulumu
  
  > **Not:** Wanaku'yu çalıştırmak için Java 21 veya üstü gereklidir.
  
  ```shell
  # JBang aracılığıyla kur (Java 21+ gerekli)
  jbang app install wanaku@wanaku-ai/wanaku
  
  # Veya releases sayfasından en son binary'i indir
  # https://github.com/wanaku-ai/wanaku/releases
  ```
  
  ### Temel Kullanım
  
  ```shell
  # Wanaku router'ına kimlik doğrulaması yap
  wanaku auth login --url http://localhost:8080
  
  # Mevcut tool'ları listele
  wanaku tools list
  
  # Yeni bir tool ekle
  wanaku tools add --uri http://example.com/api --service http
  
  # Mevcut kaynakları listele
  wanaku resources list
  ```
  
  Tüm kurulum ve konfigürasyon talimatları için [Kullanım Kılavuzu](https://github.com/wanaku-ai/wanaku/blob/HEAD/docs/usage.md)'na bakın.
  
  ## Belgeler
  
  Çoğu kullanıcı için **[Wanaku Belgeleri](https://wanaku.ai/docs/)** web sitesi önerilen başlangıç noktasıdır. Kararlı sürümler için kurulum, konfigürasyon ve kullanımı kapsar.
  
  Aşağıdaki belgeler proje üzerinde çalışan geliştiriciler için hazırlanmıştır ve yayınlanmamış özellikler veya devam eden değişiklikleri içerebilir:
  
  - **[Kullanım Kılavuzu](https://github.com/wanaku-ai/wanaku/blob/HEAD/docs/usage.md)** - Kurulum, dağıtım ve CLI kullanımı
  - **[Mimari](https://github.com/wanaku-ai/wanaku/blob/HEAD/docs/architecture.md)** - Sistem mimarisi ve bileşenleri
  - **[Derleme](https://github.com/wanaku-ai/wanaku/blob/HEAD/docs/building.md)** - Projeyi derle ve paketele
  - **[Katkıda Bulunma](https://github.com/wanaku-ai/wanaku/blob/HEAD/CONTRIBUTING.md)** - Katkı yönergeleri
  - **[Konfigürasyon](https://github.com/wanaku-ai/wanaku/blob/HEAD/docs/configurations.md)** - Konfigürasyon referansı
  - **[Güvenlik](https://github.com/wanaku-ai/wanaku/blob/HEAD/SECURITY.md)** - Güvenlik politikası ve en iyi uygulamalar
  
  ## Topluluk
  
  - [GitHub Issues](https://github.com/wanaku-ai/wanaku/issues) - Bug raporları ve özellik istekleri
  - [Discussions](https://github.com/wanaku-ai/wanaku/discussions) - Soru sorun ve fikirlerinizi paylaşın
  - [Örnekler](https://github.com/wanaku-ai/wanaku-examples) - Örnek yetenekler ve entegrasyonlar
  
  ## Lisans
  
  Bu proje Apache 2.0 Lisansı altında lisanslanmıştır - detaylar için [LICENSE](https://github.com/wanaku-ai/wanaku/tree/HEAD/LICENSE) dosyasına bakın.
---

# Wanaku — A Governed Action Proxy for AI Agents

[Documentation](https://wanaku.ai/docs/latest/) · [Releases](https://github.com/wanaku-ai/wanaku/releases) · [Discussions](https://github.com/wanaku-ai/wanaku/discussions)

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://github.com/wanaku-ai/wanaku/tree/HEAD/LICENSE)
[![Build](https://img.shields.io/github/actions/workflow/status/wanaku-ai/wanaku/main-build.yml?branch=main)](https://github.com/wanaku-ai/wanaku/actions)
[![Release](https://img.shields.io/github/v/release/wanaku-ai/wanaku)](https://github.com/wanaku-ai/wanaku/releases)

Wanaku is a governed action proxy for AI agents. It sits between agents and the systems they act on, intercepting
[Model Context Protocol (MCP)](https://modelcontextprotocol.io/) tool calls, agent-to-agent messages, and inference
traffic. Before version 0.2.0, the project was named Wanaku MCP Router.

Wanaku supports open standards for AI agents and provides first-class integration with enterprise frameworks,
including [Apache Camel](https://camel.apache.org/) and [Quarkus](https://quarkus.io/). For example, integration
developers build Apache Camel routes and use Wanaku's [Camel Integration Capability](https://github.com/wanaku-ai/camel-integration-capability)
to publish them as tools. Agents call those tools with parameters, but Wanaku runs the work. Agents never access backend
systems directly. The proxy enforces policy, identity, data controls, and audit requirements.

The project name comes from the origin of [guanaco](https://en.wikipedia.org/wiki/Guanaco), a camelid native to South America.

## Key Features

- **Agent Isolation** — Agents call tools through Wanaku; they never reach backend systems directly
- **Policy Enforcement** — LLM-powered evaluators + WASM action scripts classify, filter, and block tool calls in the proxy layer
- **Identity & Auth** — Authentication and authorization via oauth2-proxy and Keycloak, enforced before actions reach backends
- **Tool Discovery** — Auto-discover tools from upstream MCP servers; integration developers publish Camel routes as tools
- **Namespace Isolation** — Organize tools and resources across isolated namespaces per team, tenant, or environment
- **Extensible Architecture** — Feature crates, a composable filter pipeline, and Admin UI plugins
- **Admin Dashboard** — Web UI for managing tools, resources, prompts, and forwards
- **Container-Ready** — Multi-arch images (x86_64, aarch64) published automatically

## Quick Start

### Install

On Linux or macOS with Apple Silicon, use this command to install the latest stable release.

```bash
curl -fsSL https://raw.githubusercontent.com/wanaku-ai/wanaku/main/get-wanaku.sh | bash
```

The installer puts `wanaku-server` in `$HOME/bin`.

This README describes the Rust-based Wanaku server. The releases up to v0.2.0 contain the Java-based Wanaku, which is deprecated. To move from it, read [Migrate from Classic Wanaku](https://github.com/wanaku-ai/wanaku/blob/HEAD/docs/get-started/migration-from-classic.md).

Other install methods are available. You can download the archive manually, use a container image, run Wanaku as a systemd service, or deploy it on Kubernetes or OpenShift. Read the [Quickstart](https://github.com/wanaku-ai/wanaku/blob/HEAD/docs/get-started/quickstart.md) for the details of each method.

Run `wanaku-server`. Open <http://localhost:8080> to see the dashboard:

![Wanaku Dashboard](https://raw.githubusercontent.com/wanaku-ai/wanaku/HEAD/docs/imgs/wanaku-dashboard.png)

If you prefer a text interface, you may also download and use the Wanaku CLI from the [Wanaku Barn](https://github.com/wanaku-ai/wanaku-barn) project.

## Documentation

The documentation for the latest release is on the [Wanaku website](https://wanaku.ai/docs/latest/):

- [Get started](https://wanaku.ai/docs/latest/get-started/): install Wanaku, run your first governed MCP proxy, and learn the architecture.
- [Deploy and operate](https://wanaku.ai/docs/latest/operate/): run Wanaku on Kubernetes, persist state, add authentication, and secure the deployment.
- [Connect agents and backends](https://wanaku.ai/docs/latest/connect/): proxy A2A traffic, inference requests, and semantic routers.
- [Govern agent actions](https://wanaku.ai/docs/latest/govern/): control agent actions with posture, action policies, evaluators, credentials, and audit.
- [Extend Wanaku](https://wanaku.ai/docs/latest/extend/): write evaluator actions, feature crates, and Admin UI plugins.
- [Reference](https://wanaku.ai/docs/latest/reference/): environment variables, configuration files, ports, and the management API.

The [`docs/`](https://github.com/wanaku-ai/wanaku/blob/HEAD/docs/index.md) folder of this repository holds the pages for the version in development. The website publishes them at [/docs/next/](https://wanaku.ai/docs/next/).

To learn Wanaku step by step, follow the [guided tutorial](https://wanaku.ai/docs/demos/). To contribute, read [CONTRIBUTING.md](https://github.com/wanaku-ai/wanaku/blob/HEAD/CONTRIBUTING.md). To report a vulnerability, read [SECURITY.md](https://github.com/wanaku-ai/wanaku/blob/HEAD/SECURITY.md).

## Community

- [GitHub Issues](https://github.com/wanaku-ai/wanaku/issues) - Bug reports and feature requests
- [Discussions](https://github.com/wanaku-ai/wanaku/discussions) - Ask questions and share ideas

## Related Projects

- [Wanaku Barn](https://github.com/wanaku-ai/wanaku-barn/) — Utilities for the Wanaku project: OpenShift/Kubernetes operator, CLI client, etc
- [Camel Integration Capability](https://github.com/wanaku-ai/camel-integration-capability/) — Build Apache Camel routes and publish them as tools that agents can call through Wanaku

## License

This project is licensed under the Apache 2.0 License - see the [LICENSE](https://github.com/wanaku-ai/wanaku/tree/HEAD/LICENSE) file for details.
