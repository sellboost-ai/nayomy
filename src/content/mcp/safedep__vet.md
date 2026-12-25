---
name: "vet"
description: "vet-mcp checks open source packages—like those suggested by AI coding tools—for vulnerabilities and malicious code. It supports npm and PyPI, and runs locally via Docker or as a standalone binary for fast, automated vetting."
description_tr: "vet-mcp, yapay zeka kodlama araçları tarafından önerilen npm ve PyPI paketleri gibi açık kaynak paketleri güvenlik açıkları ve kötü amaçlı kodlar açısından kontrol eder. Docker üzerinde veya bağımsız bir binary olarak yerel olarak çalışarak hızlı ve otomatik doğrulama sağlar."
category: "Security"
repo: "safedep/vet"
stars: 1138
url: "https://github.com/safedep/vet"
body_length: 8878
license: "Apache-2.0"
language: "Go"
homepage: "https://safedep.io"
body_tr: |-
  <p align="center">
    <a href="https://safedep.io">
      <picture>
        <source srcset="docs/assets/vet-banner-dark.svg" media="(prefers-color-scheme: dark)">
        <source srcset="docs/assets/vet-banner-light.svg" media="(prefers-color-scheme: light)">
        
      </picture>
    </a>
  </p>
  
  <div align="center">
    <p>
      <a href="#hızlı-başlangıç"><strong>Hızlı Başlangıç</strong></a> •
      <a href="https://docs.safedep.io/"><strong>Dokümantasyon</strong></a> •
      <a href="#topluluk--destek"><strong>Topluluk</strong></a>
    </p>
  </div>
  
  <div align="center">
  
  [![Go Report Card](https://goreportcard.com/badge/github.com/safedep/vet)](https://goreportcard.com/report/github.com/safedep/vet)
  [![License](https://img.shields.io/github/license/safedep/vet)](https://github.com/safedep/vet/blob/main/LICENSE)
  [![Release](https://img.shields.io/github/v/release/safedep/vet)](https://github.com/safedep/vet/releases)
  [![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/safedep/vet/badge)](https://api.securityscorecards.dev/projects/github.com/safedep/vet)
  [![SLSA 3](https://slsa.dev/images/gh-badge-level3.svg)](https://slsa.dev)
  [![CodeQL](https://github.com/safedep/vet/actions/workflows/codeql.yml/badge.svg?branch=main)](https://github.com/safedep/vet/actions/workflows/codeql.yml)
  
  [![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/safedep/vet)
  
  </div>
  
  ---
  
  > [!NOTE]
  > `vet` Agent Skills için özel modu destekler.
  > GitHub repository'de barındırılan bir Agent Skill'i taramak için `vet scan --agent-skill <owner/repo>` komutunu çalıştırın.
  
  ## Neden vet?
  
  > **Modern yazılımın %70-90'ı açık kaynaklı koddur** — nasıl güvenli olduğunu bilebilirsiniz?
  
  Geleneksel SCA araçları sizi CVE gürültüsüne boğar. **vet** farklı bir yaklaşım sunar:
  
  - **Shadow AI discovery** — Çeşitli araçlar ve konfigürasyonlar arasında AI araç kullanım sinyalleri keşfedin
  - **Malware'i göndermeden yakalayın** — Statik ve dinamik davranış analizi ile sıfır gün tespiti (SafeDep Cloud erişimi gerekir)
  - **Vulnerability gürültüsünü azaltın** — Gerçek kod kullanımını analiz ederek yalnızca önemli riskleri ortaya çıkarın
  - **Politikayı kod olarak zorunlu kılın** — Güvenlik, lisans ve kalite gereksinimlerini [CEL](https://cel.dev/) ifadeleri olarak tanımlayın
  - **CI/CD entegrasyonu** — CI/CD'de sıfır yapılandırmalı güvenlik koruma
  
  Açık kaynak için ücretsiz. Hosted SaaS [SafeDep](https://safedep.io) adresinde mevcuttur.
  
  ## Hızlı Başlangıç
  
  **Saniyeler içinde kurun:**
  
  ```bash
  # macOS & Linux
  brew install safedep/tap/vet
  
  # npm kullanarak
  npm install -g @safedep/vet
  ```
  
  veya [önceden derlenmiş binary](https://github.com/safedep/vet/releases) indirin
  
  **Hemen başlayın:**
  
  ```bash
  # Bağımlılıklarınızda malware taraması yapın
  vet scan -D . --malware-query
  
  # Kritik açıklıklarda CI'yi başarısız kılın
  vet scan -D . --filter 'vulns.critical.exists(p, true)' --filter-fail
  
  # Gelişmiş malware tespiti için API anahtarı alın
  vet cloud quickstart
  ```
  
  ## Mimari
  
  `vet` bir pipeline mimarisini izler: **readers** çeşitli kaynaklardan (dizinler, repositoryler, container image'ları, SBOM'lar) package manifest'lerini alır, **enrichers** her package'ı SafeDep Cloud'dan gelen vulnerability, malware ve scorecard verileriyle zenginleştirir, **CEL policy engine** güvenlik politikalarını zenginleştirilmiş verilere karşı değerlendirir ve **reporters** SARIF, JSON ve Markdown gibi formatlarda eyleme geçirilebilir çıkış üretir.
  
  <details>
  <summary>Mimari diyagramını görüntüle</summary>
  
  ```mermaid
  graph TB
      subgraph "OSS Ecosystem"
          R1[npm Registry]
          R2[PyPI Registry]
          R3[Maven Central]
          R4[Other Registries]
      end
  
      subgraph "SafeDep Cloud"
          M[Continuous Monitoring]
          A[Real-time Code Analysis<br/>Malware Detection]
          T[Threat Intelligence DB<br/>Vulnerabilities • Malware • Scorecard]
      end
  
      subgraph "vet CLI"
          S[Source Repository<br/>Scanner]
          P[CEL Policy Engine]
          O[Reports & Actions<br/>SARIF/JSON/CSV]
      end
  
      R1 -->|New Packages| M
      R2 -->|New Packages| M
      R3 -->|New Packages| M
      R4 -->|New Packages| M
      M -->|Behavioral Analysis| A
      A -->|Malware Signals| T
  
      S -->|Query Package Info| T
      T -->|Security Intelligence| S
      S -->|Analysis Results| P
      P -->|Policy Decisions| O
  
      style M fill:#7CB9E8,stroke:#5A8DB8,color:#1a1a1a
      style A fill:#E8A87C,stroke:#B88A5A,color:#1a1a1a
      style T fill:#7CB9E8,stroke:#5A8DB8,color:#1a1a1a
      style S fill:#90C695,stroke:#6B9870,color:#1a1a1a
      style P fill:#E8C47C,stroke:#B89B5A,color:#1a1a1a
      style O fill:#B8A3D4,stroke:#9478AA,color:#1a1a1a
  ```
  
  </details>
  
  ## Temel Özellikler
  
  ### **Kötü Amaçlı Package Tespiti**
  
  [SafeDep Cloud](https://docs.safedep.io/cloud/malware-analysis) tarafından desteklenen kötü amaçlı package'lara karşı gerçek zamanlı koruma.
  Açık kaynak projeleri için ücretsiz. Aktif kod analizi ile sıfır günlük malware'i tespit eder.
  
  ### **Vulnerability Analizi**
  
  Dependency scannerlarından farklı olarak, `vet` sizi gürültü ile boğmak yerine **gerçek kod kullanımınızı** analiz ederek gerçek riskleri önceliklendirmektedir.
  Detaylar için [dependency usage evidence](https://docs.safedep.io/vet/guides/dependency-usage-identification) bölümüne bakın.
  
  ### **Politika Kod Olarak**
  
  CEL ifadeleri kullanarak bağlama özgü gereksinimleri zorunlu kılmak için güvenlik politikaları tanımlayın:
  
  ```bash
  # Kritik CVE'leri olan package'ları engelleyin
  vet scan --filter 'vulns.critical.exists(p, true)' --filter-fail
  
  # Lisans uyumluluğunu zorunlu kılın
  vet scan --filter 'licenses.contains_license("GPL-3.0")' --filter-fail
  
  # Minimum OpenSSF Scorecard puanlarını gerekli kılın
  vet scan --filter 'scorecard.scores.Maintained < 5' --filter-fail
  ```
  
  ### **Multi-Ekosistem Desteği**
  
  Package yöneticileri: **npm**, **PyPI**, **Maven**, **Go**, **Ruby**, **Rust**, **PHP**
  Container image'ları: **Docker**, **OCI**
  SBOM formatları: **CycloneDX**, **SPDX**
  Kaynak repositoryleri: **GitHub**, **GitLab**
  
  ## Kötü Amaçlı Package Tespiti
  
  **Aktif tarama ve davranış analizi ile kötü amaçlı package'lara karşı gerçek zamanlı koruma.**
  
  ### Hızlı Kurulum
  
  ```bash
  # Gelişmiş tarama için tek seferlik kurulum
  vet cloud quickstart
  
  # Aktif tarama ile malware'i tarayın (API anahtarı gerekli)
  vet scan -D . --malware
  
  # Bilinen kötü amaçlı package'ları sorgulayın (API anahtarı gerekli değil)
  vet scan -D . --malware-query
  ```
  
  **Örnek tespitler:**
  
  - [MAL-2025-3541: express-cookie-parser](https://safedep.io/malicious-npm-package-express-cookie-parser/)
  - [MAL-2025-4339: eslint-config-airbnb-compat](https://safedep.io/digging-into-dynamic-malware-analysis-signals/)
  - [MAL-2025-4029: ts-runtime-compat-check](https://safedep.io/digging-into-dynamic-malware-analysis-signals/)
  
  **Temel güvenlik özellikleri:**
  
  - Bilinen malware veritabanlarına karşı gerçek zamanlı analiz
  - Statik ve dinamik analiz kullanarak davranış analizi
  - Aktif kod tarama ile sıfır gün koruması
  - Yüksek etki bulguları için insan kontrolü triajı
  - Şeffaflık için genel [analiz günlüğü](https://vetpkg.dev/mal)
  
  ### Gelişmiş Kullanım
  
  ```bash
  # Özelleştirilmiş taramalar
  vet scan --vsx --malware                    # VS Code uzantıları
  vet scan -D .github/workflows --malware     # GitHub Actions
  vet scan --image nats:2.10 --malware        # Container image'ları
  
  # Belirli package'ları analiz edin
  vet inspect malware --purl pkg:npm/nyc-config@10.0.0
  ```
  
  ## Üretime Hazır Entegrasyonlar
  
  ### GitHub Actions
  
  CI/CD'de sıfır yapılandırmalı güvenlik koruma:
  
  ```yaml
  - uses: safedep/vet-action@v1
    with:
      policy: ".github/vet/policy.yml"
  ```
  
  [vet-action](https://github.com/safedep/vet-action) dokümantasyonuna bakın.
  
  ### GitLab CI
  
  [vet CI Component](https://docs.safedep.io/vet/guides/gitlab-dependency-scanning) ile enterprise taraması:
  
  ```yaml
  include:
    - component: gitlab.com/safedep/ci-components/vet/scan@main
  ```
  
  ### Container Entegrasyonu
  
  Container image'ımızı kullanarak `vet`'i her yerde çalıştırın:
  
  ```bash
  docker run --rm -v $(pwd):/app ghcr.io/safedep/vet:latest scan -D /app --malware
  ```
  
  ## Kurulum
  
  ### Homebrew (Önerilen)
  
  ```bash
  brew install safedep/tap/vet
  ```
  
  ### npm
  
  ```bash
  npm install @safedep/vet
  ```
  
  ### Doğrudan İndirme
  
  Önceden derlenmiş binary'ler için [releases](https://github.com/safedep/vet/releases) sayfasına bakın.
  
  ### Go Install
  
  ```bash
  go install github.com/safedep/vet@latest
  ```
  
  ### Container Image
  
  ```bash
  # Hızlı test
  docker run --rm ghcr.io/safedep/vet:latest version
  
  # Yerel dizin taraması
  docker run --rm -v $(pwd):/workspace ghcr.io/safedep/vet:latest scan -D /workspace
  ```
  
  ### Kurulumu Doğrulayın
  
  ```bash
  vet version
  # Sürüm ve derleme bilgilerini görüntülemelidir
  ```
  
  ## Gelişmiş Özellikler
  
  **Kapsamlı dokümantasyonumuzda daha fazla bilgi edinin:**
  
  - **[AI Kullanım Keşfi](https://github.com/safedep/vet/blob/HEAD/docs/ai-discovery.md)** - Çeşitli araçlar ve konfigürasyonlar arasında AI araç kullanım sinyalleri keşfedin
  - **[AI Agent Modu](https://github.com/safedep/vet/blob/HEAD/docs/agent.md)** - vet'i bir AI agent olarak çalıştırın
  - **[MCP Server](https://github.com/safedep/vet/blob/HEAD/docs/mcp.md)** - AI destekli kod analizi için vet'i bir MCP sunucusu olarak çalıştırın
  - **[Raporlama](https://github.com/safedep/vet/blob/HEAD/docs/reporting.md)** - SARIF, JSON, CSV, HTML, Markdown formatları
  - **[SBOM Desteği](https://docs.safedep.io/vet/guides/cyclonedx-sbom)** - CycloneDX, SPDX içe aktarma/dışa aktarma
  - **[Query Modu](https://docs.safedep.io/cloud/quickstart#query-your-data)** - Bir kez tarayın, birçok kez analiz edin
  - **[GitHub Entegrasyonu](https://docs.safedep.io/)** - Repository ve organization taraması
  - **[GitHub Actions Pinning](https://github.com/safedep/vet/blob/HEAD/docs/github-actions-pinning.md)** - Tedarik zinciri saldırılarını önlemek için GitHub Actions'ı commit SHA'larına sabitleyin
  
  ## Gizlilik
  
  `vet` ürünü iyileştirmek için anonim kullanım telemetrisi toplar. **Kodunuz ve package bilgileriniz asla iletilmez.**
  
  ```bash
  # Telemetriyi devre dışı bırakın (isteğe bağlı)
  export VET_DISABLE_TELEMETRY=true
  ```
  
  ## Topluluk & Destek
  
  <div align="center">
  
  ### Topluluğa Katılın
  
  [![Discord](https://img.shields.io/discord/1090352019379851304?color=7289da&label=Discord&logo=discord&logoColor=white)](https://rebrand.ly/safedep-community)
  [![GitHub Discussions](https://img.shields.io/badge/GitHub-Discussions-green?logo=github)](https://github.com/safedep/vet/discussions)
  [![Twitter Follow](https://img.shields.io/twitter/follow/safedepio?style=social)](https://twitter.com/safedepio)
  
  </div>
  
  ### Yardım Alın & Fikirlerinizi Paylaşın
  
  - **[İnteraktif Öğretici](https://killercoda.com/safedep/scenario/101-intro)** - vet'i uygulamalı olarak öğrenin
  - **[Tam Dokümantasyon](https://docs.safedep.io/)** - Kapsamlı rehberler
  - **[Discord Topluluğu](https://rebrand.ly/safedep-community)** - Gerçek zamanlı destek
  - **[Issue Tracker](https://github.com/safedep/vet/issues)** - Bug raporları ve feature istekleri
  - **[Katkı Rehberi](https://github.com/safedep/vet/blob/HEAD/CONTRIBUTING.md)** - Geliştirmeye katılın
  
  ---
  
  <div align="center">
  
  ### Star Geçmişi
  
  [![Star History Chart](https://api.star-history.com/svg?repos=safedep/vet&type=Date)](https://star-history.com/#safedep/vet&Date)
  
  ### Açık Kaynak Üzerine Kurulmuş
  
  vet, dev devlerin omuzlarında durur:
  
  [OSV](https://osv.dev) • [OpenSSF Scorecard](https://securityscorecards.dev/) • [SLSA](https://slsa.dev/) • [OSV-SCALIBR](https://github.com/google/osv-scalibr) • [Syft](https://github.com/anchore/syft)
  
  ---
  
  <p><strong>Tedarik zincirinizi bugün güvenli hale getirin. Repo'ya yıldız verin ve başlayın!</strong></p>
  
  [SafeDep](https://safedep.io) ve açık kaynak topluluğu tarafından sevgiyle oluşturuldu
  
  </div>
---

<p align="center">
  <a href="https://safedep.io">
    <picture>
      <source srcset="docs/assets/vet-banner-dark.svg" media="(prefers-color-scheme: dark)">
      <source srcset="docs/assets/vet-banner-light.svg" media="(prefers-color-scheme: light)">
      
    </picture>
  </a>
</p>

<p align="center">
  <strong>Find malicious packages, vulnerabilities and risky CI workflows before they reach production.</strong>
</p>

<div align="center">

[![Release](https://img.shields.io/github/v/release/safedep/vet?include_prereleases&filter=v2.*&label=v2)](https://github.com/safedep/vet/releases)
[![Build](https://img.shields.io/github/actions/workflow/status/safedep/vet/release-edge.yml?branch=v2&label=build)](https://github.com/safedep/vet/actions/workflows/release-edge.yml)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/safedep/vet/badge)](https://scorecard.dev/viewer/?uri=github.com/safedep/vet)
[![License](https://img.shields.io/github/license/safedep/vet)](https://github.com/safedep/vet/tree/HEAD/LICENSE)
[![Discord](https://img.shields.io/discord/1090352019379851304?label=Discord&logo=discord&logoColor=white)](https://discord.gg/kAGEj25dCn)

[Install](https://github.com/safedep/vet/blob/HEAD/docs/install.md) • [Docs](https://github.com/safedep/vet/blob/HEAD/docs/README.md) • [Commands](https://github.com/safedep/vet/blob/HEAD/docs/cmd/README.md) • [Policy](https://github.com/safedep/vet/blob/HEAD/docs/policy.md) • [Discord](https://discord.gg/kAGEj25dCn)

</div>

> [!NOTE]
> This branch is vet v2, in alpha. vet v1 is on [`main`](https://github.com/safedep/vet/tree/main)
> and stays the latest release. The [v2.0.0 release notes](https://github.com/safedep/vet/blob/HEAD/docs/release-notes/v2.0.0.md) map each
> v1 command and flag to v2.

## Why vet

Your dependencies, your GitHub Actions workflows and your AI agent configs run code that you did
not write. vet finds the risk in them.

- **Malicious packages.** vet checks each package against SafeDep Threat Intel. Threat Intel
  analyzes new package versions when the registries publish them.
- **Known vulnerabilities**, with the fixed version to upgrade to.
- **Risky workflows.** Dangerous triggers, template injection, exposed secrets and actions with no
  pinned commit SHA.
- **Lockfile tampering and fresh versions.** Entries from an untrusted registry, and versions
  inside the cooldown window.
- **Policy as code.** Rules in CEL decide when a scan fails. You can test a rule on a saved scan.
- **AI and crypto inventory.** vet lists the AI libraries and the crypto algorithms that your code
  calls, and writes a CycloneDX xBOM and CBOM.

vet needs no account and sends no source code.

## Quick start

```bash
brew install --cask safedep/tap/vet@edge
vet scan
```

<p align="center">
  
</p>

```bash
vet scan --fail-on high                         # exit 1 on a high or critical finding
vet scan --base-ref origin/main --fail-on high  # report only what a pull request changes
vet report show --report sarif=vet.sarif        # write SARIF from the saved scan, with no new scan
```

## Install

| Channel | Command |
| --- | --- |
| Homebrew | `brew install --cask safedep/tap/vet@edge` |
| mise | `mise use -g 'github:safedep/vet[prerelease=true]@2'` |
| Go | `go install github.com/safedep/vet/v2/cmd/vet@latest` |
| Container | `docker run --rm -v "$PWD:/src" -w /src ghcr.io/safedep/vet:v2-latest scan` |

mise installs a release one day after its publication. [install.md](https://github.com/safedep/vet/blob/HEAD/docs/install.md) has the
command for the newest build, the release binaries and the build attestations.

## What vet scans

| Target | Example |
| --- | --- |
| A directory (the default) | `vet scan`, `vet scan ./service` |
| A git repository | `vet scan https://github.com/safedep/vet` |
| A container image | `vet scan oci://alpine:3.20`, `vet scan image.tar` |
| An SBOM (CycloneDX or SPDX) | `vet scan sbom.cdx.json` |
| One package | `vet scan pkg:npm/express@4.19.2` |
| The tools on this machine | `vet endpoint audit` |

vet reads the lockfiles and manifests of npm, PyPI, Go, Maven, Gradle, Cargo, RubyGems, NuGet,
Packagist, Pub and more. It also reads the GitHub Actions workflows, the AI agent configs and the
model files (GGUF, safetensors, pickle and chat templates) of the target. It does not install or run
any of them. Controls turn this data into findings. See
[controls.md](https://github.com/safedep/vet/blob/HEAD/docs/controls.md).

## Policy

A policy decides when a scan fails. Save this file as `vet-policy.yml`:

```yaml
version: 2
rules:
  - id: no-malware
    description: A malicious or suspicious package fails the build.
    when: finding.family == "malware"
    action: fail
  - id: no-workflow-injection
    when: finding.control_id in ["dangerous-trigger", "template-injection"]
    action: fail
  - id: no-critical-vulnerability
    when: finding.control_id == "vulnerability" && finding.severity == "critical"
    action: fail
  - id: new-dependency-age
    description: A pull request cannot add a version that is less than 14 days old.
    when: package.change == "ADDED" && has(package.days_since_publish) && package.days_since_publish < 14
    action: fail
suppressions:
  - purl: pkg:npm/lodash@4.17.20
    reason: The upgrade to 4.18.1 is in pull request 42.
    expires: 2026-12-31
```

Test it on the last scan, with no new scan. Then apply it to a pull request:

```bash
vet report show last --policy vet-policy.yml
vet scan --base-ref origin/main --policy vet-policy.yml
```

After its expiry date, the suppression no longer hides the finding. Read
[policy.md](https://github.com/safedep/vet/blob/HEAD/docs/policy.md) for the rule fields, more rules and the
[Agent Skill](https://github.com/safedep/vet/blob/HEAD/.claude/skills/vet-policy-authoring/SKILL.md) that writes a policy for you.

## Use cases

- **Pull request check.** The [vet GitHub Action](https://github.com/safedep/vet/blob/HEAD/docs/github-action.md) comments on a pull
  request that adds a package, a workflow or a finding, and fails the check on an attack. `vet ci init` adds it to a repository.
- **CI gate.** Exit codes, SARIF for GitHub code scanning, GitLab and Bitbucket reports. See
  [ci.md](https://github.com/safedep/vet/blob/HEAD/docs/ci.md).
- **Pull request review.** `--base-ref` reports only the packages and workflows that a change adds.
- **xBOM and CBOM.** A CycloneDX 1.7 inventory of the AI libraries and the crypto that your code
  uses. See [inventory.md](https://github.com/safedep/vet/blob/HEAD/docs/inventory.md).
- **AI agents.** vet finds Claude Code and other agents, and then writes JSON and never prompts.
- **Endpoint audit.** `vet endpoint audit` lists the AI tools, MCP servers, editor extensions and
  installed packages on a developer machine, and checks them for malware.

## Documentation

| Page | Read it for |
| --- | --- |
| [Install](https://github.com/safedep/vet/blob/HEAD/docs/install.md) | All channels and how to verify a release |
| [Commands](https://github.com/safedep/vet/blob/HEAD/docs/cmd/README.md) | Every command, its flags and its exit codes |
| [Controls](https://github.com/safedep/vet/blob/HEAD/docs/controls.md) | The controls and their options |
| [Policy](https://github.com/safedep/vet/blob/HEAD/docs/policy.md) | Rules, suppressions and the gate |
| [Output](https://github.com/safedep/vet/blob/HEAD/docs/output.md) | Report formats, saved scans and configuration |
| [CI and AI agents](https://github.com/safedep/vet/blob/HEAD/docs/ci.md) | GitHub Actions, GitLab, Bitbucket and agent mode |
| [Inventory](https://github.com/safedep/vet/blob/HEAD/docs/inventory.md) | Code usage, AI and crypto, xBOM and CBOM |

## Privacy

vet sends the identity of each package (its ecosystem, name and version) to SafeDep to get the data
about it. vet sends no source code and no file content. SafeDep has no data about Hugging Face models yet, so
vet does not send the name of a model today. A later version can send it when SafeDep checks models.

With credentials, `vet endpoint audit` also sends the inventory of the machine to SafeDep Cloud: the
AI tools, MCP servers, skills and extensions, their config paths, and the user name of each home
directory. On macOS and Linux, vet also sends the uid of each home directory. An MCP server record
holds its command, its arguments and its URL with known secrets redacted, and the names of its
variables and headers, never their values.
`plugins.cloud-inventory.enabled: false` turns this off. You can also turn it off in the SafeDep
cloud config (`cloud.yml`) with `cloud.enabled: false`, `tools.vet.cloud: false` or
`use_cases.inventory.enabled: false`. See [endpoint-audit.md](https://github.com/safedep/vet/blob/HEAD/docs/cmd/endpoint-audit.md).

## Community

- Ask questions and share ideas on [Discord](https://discord.gg/kAGEj25dCn) or in
  [GitHub Discussions](https://github.com/safedep/vet/discussions).
- Report a bug in the [issue tracker](https://github.com/safedep/vet/issues).
- Read the [contributing guide](https://github.com/safedep/vet/blob/HEAD/CONTRIBUTING.md) before you open a pull request.

vet also runs in the cloud. [SafeDep Cloud](https://safedep.io/) runs vet on your repositories, with
no infrastructure to manage. With credentials, `vet endpoint audit` sends the AI tools, MCP servers
and extensions of each machine to SafeDep Cloud.

<a href="https://github.com/safedep/vet/graphs/contributors">
  
</a>
