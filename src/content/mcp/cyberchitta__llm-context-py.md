---
name: "llm-context.py"
description: "Share code context with LLMs via MCP or clipboard"
description_tr: "LLM'lerle kod bağlamını MCP veya pano aracılığıyla paylaş"
category: "File Systems"
repo: "cyberchitta/llm-context.py"
stars: 308
url: "https://github.com/cyberchitta/llm-context.py"
body_length: 5704
license: "Apache-2.0"
language: "Python"
homepage: "https://www.cyberchitta.cc/articles/llm-ctx-why.html"
body_tr: |-
  # LLM Context
  
  [![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
  [![PyPI version](https://img.shields.io/pypi/v/llm-context.svg)](https://pypi.org/project/llm-context/)
  [![Downloads](https://static.pepy.tech/badge/llm-context/week)](https://pepy.tech/project/llm-context)
  
  **LLM geliştirme iş akışları için akıllı bağlam yönetimi.** İlgili proje dosyalarını akıllı seçim ve kurallı filtreleme aracılığıyla anında paylaşın.
  
  ## Sorun
  
  LLM sohbetlerine doğru bağlamı aktarmak sürtünmeye neden olur:
  
  - İlgili dosyaları el ile bulmak ve kopyalamak zaman kaybettiriyor
  - Çok fazla bağlam token limitine çarparken, çok az bağlam önemli detayları kaçırıyor
  - AI'nin ek dosya talepleri el ile alınmasını gerektiriyor
  - Geliştirme seansları sırasında nelerin değiştiğini takip etmek zor
  
  ## Çözüm
  
  llm-context, birleştirilebilir kurallar aracılığıyla odaklanmış, göreve özel proje bağlamı sağlar.
  
  **Chat arayüzleri kullanan insanlar için:**
  ```bash
  lc-select   # Akıllı dosya seçimi
  lc-context  # Biçimlendirilmiş bağlamı panoya kopyala
  # Yapıştır ve çalış - AI, MCP aracılığıyla ek dosyalara erişebilir
  ```
  
  **CLI erişimine sahip AI ajanları için:**
  ```bash
  lc-preview tmp-prm-auth    # Kuralın doğru dosyaları seçtiğini doğrula
  lc-context tmp-prm-auth    # Alt ajan için odaklanmış bağlam al
  ```
  
  **Sohbetteki AI ajanları için (MCP araçları):**
  - `lc_outlines` - Geçerli kuraldan özet bağlam oluştur
  - `lc_preview` - Kuralı kullanmadan önce etkinliğini doğrula
  - `lc_missing` - İstek üzerine belirli dosyaları/uygulamaları getir
  
  > **Not**: Bu proje, birkaç Claude Sonnet (3.5, 3.6, 3.7, 4.0) ve Grok (3, 4) ile işbirliğinde geliştirilmiştir ve geliştirme sırasında kod paylaşmak için LLM Context'in kendisi kullanılmıştır. Tüm kod @restlessronin tarafından yoğun şekilde elle düzenlenmiştir.
  
  ## Kurulum
  
  ```bash
  uv tool install "llm-context>=0.6.0"
  ```
  
  ### Ajanlar İçin (Claude Code becerisi)
  
  Bir ajan olarak llm-context'i görev bağlamlarını düzenlemede yardımcı olması için ayarlıyorsanız, bunu proje başına bir kez çalıştırın:
  
  ```bash
  uv tool install "llm-context>=0.6.0"   # lc-* komutlarını global olarak kurar
  cd <project-root>
  lc-init                                # .llm-context/ oluşturur, lc-curate-context becerisini .claude/skills/ dosyasına kopyalar
  ```
  
  `lc-init` sonrasında, `lc-curate-context` becerisi bu projenin Claude Code seansında yüklenir. Minimal bir görev kuralı oluşturmayı ve bağlam oluşturmadan önce `lc-preview` ile doğrulamayı öğretir.
  
  Daha yeni bir beceri sürümü almak için `uv tool upgrade llm-context` komutunu çalıştırın ve `lc-init` komutunu yeniden çalıştırın — beceri dosyalarını yerinde günceller.
  
  ## Hızlı Başlangıç
  
  ### İnsan İş Akışı (Pano)
  
  ```bash
  # Tek seferlik kurulum
  cd your-project
  lc-init
  
  # Günlük kullanım
  lc-select
  lc-context
  # LLM sohbetinize yapıştırın
  ```
  
  ### MCP Entegrasyonu (Önerilen)
  
  Claude Desktop config dosyasına ekleyin (`~/Library/Application Support/Claude/claude_desktop_config.json`):
  
  ```jsonc
  {
    "mcpServers": {
      "llm-context": {
        "command": "uvx",
        "args": ["--from", "llm-context", "lc-mcp"]
      }
    }
  }
  ```
  
  Claude Desktop'ı yeniden başlatın. Artık AI, manuel kopyalama olmadan sohbetler sırasında ek dosyalara erişebilir.
  
  ### Ajan İş Akışı (CLI)
  
  Shell erişimine sahip AI ajanları, odaklanmış bağlamlar oluşturmak için llm-context kullanırlar:
  
  ```bash
  # Ajan kod tabanını araştırır
  lc-outlines
  
  # Ajan belirli görev için odaklanmış kural oluşturur
  # (Beceri veya lc-rule-instructions aracılığıyla)
  
  # Ajan kuralı doğrular
  lc-preview tmp-prm-oauth-task
  
  # Ajan alt görev için bağlamı kullanır
  lc-context tmp-prm-oauth-task
  ```
  
  ### Ajan İş Akışı (MCP)
  
  Sohbet ortamlarındaki AI ajanları MCP araçlarını kullanırlar:
  
  ```bash
  # Kod tabanı yapısını keşfet
  lc_outlines(root_path, rule_name)
  
  # Kural etkinliğini doğrula  
  lc_preview(root_path, rule_name)
  
  # Belirli dosyaları/uygulamaları getir
  lc_missing(root_path, param_type, data, timestamp)
  ```
  
  ## Temel Kavramlar
  
  ### Kurallar: Görev Özgü Bağlam Tanımlayıcıları
  
  Kurallar, bir görev için hangi bağlamın sağlanacağını açıklayan YAML+Markdown dosyalarıdır:
  
  ```yaml
  ---
  description: "API kimlik doğrulamasında hata ayıkla"
  compose:
    filters: [lc/flt-no-files]
    excerpters: [lc/exc-base]
  also-include:
    full-files: ["/src/auth/**", "/tests/auth/**"]
  ---
  Kimlik doğrulama sistemi ve ilgili testlere odaklanın.
  ```
  
  ### Beş Kural Kategorisi
  
  - **Prompt Kuralları (`prm-`)**: Proje bağlamları oluştur (örn. `lc/prm-developer`)
  - **Filter Kuralları (`flt-`)**: Dosya içermesini kontrol et (örn. `lc/flt-base`, `lc/flt-no-files`)
  - **Talimat Kuralları (`ins-`)**: Yönergeler sağla (örn. `lc/ins-developer`)
  - **Stil Kuralları (`sty-`)**: Kodlama standartlarını uygula (örn. `lc/sty-python`)
  - **Özet Kuralları (`exc-`)**: İçerik çıkarmayı yapılandır (örn. `lc/exc-base`)
  
  ### Kural Oluşturma
  
  Daha basit kurallardan karmaşık kurallar oluşturun:
  
  ```yaml
  ---
  instructions: [lc/ins-developer, lc/sty-python]
  compose:
    filters: [lc/flt-base, project-filters]
    excerpters: [lc/exc-base]
  ---
  ```
  
  ## Temel Komutlar
  
  | Komut                | Amaç                                     |
  | -------------------- | ---------------------------------------- |
  | `lc-init`            | Proje yapılandırmasını başlat            |
  | `lc-select`          | Geçerli kurala göre dosyaları seç       |
  | `lc-context`         | Bağlam oluştur ve kopyala                |
  | `lc-context -p`      | Prompt talimatlarını dahil et            |
  | `lc-context -m`      | Ayrı ileti olarak biçimlendir            |
  | `lc-context -nt`     | Araçsız (manuel iş akışı)                |
  | `lc-set-rule <name>` | Aktif kuralı değiştir                    |
  | `lc-preview <rule>`  | Kural seçimini ve boyutunu doğrula       |
  | `lc-outlines`        | Kod yapısı özetlerini al                 |
  | `lc-missing`         | Dosyaları/uygulamaları getir (manuel MCP) |
  
  ## AI Destekli Kural Oluşturma
  
  AI'nin odaklanmış, göreve özel kurallar oluşturmasına yardımcı olun. Ortamınıza bağlı olarak iki yaklaşım:
  
  ### Claude Becerisi (İnteraktif, Claude Desktop/Code)
  
  **Nasıl çalışır**: Global beceri sizi etkileşimli olarak kurallar oluşturmada rehberlik eder. Gerektiğinde MCP araçlarını kullanarak kod tabanınızı inceler.
  
  **Kurulum**:
  ```bash
  lc-init  # Beceriyi ~/.claude/skills/ dosyasına kurar
  # Claude Desktop veya Claude Code'u yeniden başlat
  ```
  
  **Kullanım**:
  ```bash
  # 1. Proje bağlamını paylaş
  lc-context  # Herhangi bir kural - genel bakış dahil
  
  # 2. Claude'a yapıştır, sonra sor:
  # "Kimlik doğrulamayı JWT'ye yeniden yapılandırmak için bir kural oluştur"
  # "Ödeme işleminde hata ayıklamak için bir kurala ihtiyacım var"
  ```
  
  Claude şunları yapacak:
  1. Zaten bağlamda bulunan proje genel görünümünü kullan
  2. Gerektiğinde `lc-missing` aracılığıyla belirli dosyaları incele
  3. Kapsam hakkında açıklayıcı sorular sor
  4. Optimize edilmiş kural oluştur (`tmp-prm-<task>.md`)
  5. Doğrulama talimatlarını sağla
  
  **Beceri belgelendirmesi** (kademeli olarak açıklanır):
  - `Skill.md` - Hızlı iş akışı, karar desenleri
  - `PATTERNS.md` - Yaygın kural desenleri
  - `SYNTAX.md` - Ayrıntılı referans
  - `EXAMPLES.md` - Tam açıklamalar
  - `TROUBLESHOOTING.md` - Sorun çözme
  
  ### Talimat Kuralları (Her Yerde Çalışır)
  
  **Nasıl çalışır**: Kapsamlı kural oluşturma belgelendirmesini bağlama yükle, herhangi bir LLM ile çalış.
  
  **Kullanım**:
  ```bash
  # 1. Framework'ü yükle
  lc-set-rule lc/prm-rule-create
  lc-select
  lc-context -nt
  
  # 2. Herhangi bir LLM'ye yapıştır
  # "OAuth entegrasyonu eklemek için bir kurala ihtiyacım var"
  
  # 3. LLM framework kullanarak odaklanmış kural oluşturur
  
  # 4. Yeni kuralı kullan
  lc-set-rule tmp-prm-oauth
  lc-select
  lc-context
  ```
  
  **Dahil edilen belgelendirme**:
  - `lc/ins-rule-intro` - Giriş ve genel bakış
  - `lc/ins-rule-framework` - Tam karar framework'ü
  
  ### Karşılaştırma
  
  | Yön                       | Beceri                          | Talimat Kuralları        |
  | ------------------------- | ------------------------------- | ------------------------ |
  | **Kurulum**               | `lc-init` ile otomatik          | Zaten mevcut             |
  | **Etkileşim**             | İnteraktif, `lc-missing` kullanır | Statik belgelendirme     |
  | **Dosya incelemesi**      | MCP aracılığıyla otomatik       | Manuel veya AI aracılığıyla |
  | **En uygun**              | Claude Desktop/Code             | Herhangi bir LLM, herhangi bir ortam |
  | **Güncellemeler**         | Sürüm yükseltmeleriyle otomatik | Kurallara yerleştirilmiş |
  
  Her ikisi de ilk olarak proje bağlamını paylaşmayı gerektirir. Her ikisi de eşdeğer sonuçlar üretir.
  
  ## Proje Özelleştirmesi
  
  ### Temel Filterler Oluştur
  
  ```bash
  cat > .llm-context/rules/flt-repo-base.md << 'EOF'
  ---
  description: "Depoya özgü hariç tutmalar"
  compose:
    filters: [lc/flt-base]
  gitignores:
    full-files: ["*.md", "/tests", "/node_modules"]
    excerpted-files: ["*.md", "/tests"]
  ---
  EOF
  ```
  
  ### Geliştirme Kuralı Oluştur
  
  ```bash
  cat > .llm-context/rules/prm-code.md << 'EOF'
  ---
  description: "Ana geliştirme kuralı"
  instructions: [lc/ins-developer, lc/sty-python]
  compose:
    filters: [flt-repo-base]
    excerpters: [lc/exc-base]
  ---
  Ek projeye özel yönergeler ve bağlam.
  EOF
  
  lc-set-rule prm-code
  ```
  
  ## Dağıtım Desenleri
  
  Biçimi LLM ortamınıza göre seçin:
  
  | Desen                 | Komut            | Kullanım Durumu            |
  | --------------------- | ---------------- | -------------------------- |
  | Sistem İletisi        | `lc-context -p`  | AI Studio, vb.             |
  | Tek Kullanıcı İletisi | `lc-context -p -m` | Grok, vb.                |
  | Ayrı İletiler         | `lc-prompt` + `lc-context -m` | Esnek yerleştirme |
  | Proje Dosyaları (dahil) | `lc-context`   | Claude Projects, vb.       |
  | Proje Dosyaları (aranabilir) | `lc-context -m` | Bağlama zorla |
  
  Ayrıntılar için [Dağıtım Desenleri](https://github.com/cyberchitta/llm-context.py/tree/HEAD/docs/user-guide.md#deployment-patterns) bölümüne bakın.
  
  ## Temel Özellikler
  
  - **Akıllı Seçim**: Kurallar otomatik olarak uygun dosyaları içerir/hariç tutar
  - **Bağlam Doğrulaması**: Oluşturmadan önce boyutu ve seçimi önizle
  - **Kod Özetleme**: Token'ları azaltırken yapı çıkart (15+ dil)
  - **MCP Entegrasyonu**: AI manuel müdahale olmadan ek dosyalara erişir
  - **Birleştirilebilir Kurallar**: Yeniden kullanılabilir desenlerdeki karmaşık bağlamlar oluştur
  - **AI Destekli Oluşturma**: İnteraktif beceri veya belgelendirme tabanlı yaklaşımlar
  - **Ajan Dostu**: Otonom çalışma için CLI ve MCP arayüzleri
  
  ## Yaygın İş Akışları
  
  ### Günlük Geliştirme (İnsan)
  
  ```bash
  lc-set-rule prm-code
  lc-select
  lc-context
  # Sohbete yapıştır - AI gerekirse MCP aracılığıyla daha fazla dosyaya erişir
  ```
  
  ### Odaklanmış Görev (İnsan veya Ajan)
  
  ```bash
  # İlk olarak proje bağlamını paylaş
  lc-context
  
  # Sonra odaklanmış kural oluştur:
  # Beceri aracılığıyla: "Şu için bir kural oluştur: [görev]"
  # Talimatlar aracılığıyla: lc-set-rule lc/prm-rule-create && lc-context -nt
  
  # Doğrula ve kullan
  lc-preview tmp-prm-task
  lc-context tmp-prm-task
  ```
  
  ### Ajan Bağlam Sağlaması (CLI)
  
  ```bash
  # Ajan kural etkinliğini doğrular
  lc-preview tmp-prm-refactor-auth
  
  # Ajan alt ajan için bağlam oluşturur
  lc-context tmp-prm-refactor-auth > /tmp/context.md
  # Alt ajan bağlamı okur ve görevi yürütür
  ```
  
  ### Ajan Bağlam Sağlaması (MCP)
  
  ```python
  # Ajan kuralı doğrular
  preview = lc_preview(root_path="/path/to/project", rule_name="tmp-prm-task")
  
  # Ajan bağlam oluşturur
  context = lc_outlines(root_path="/path/to/project")
  
  # Ajan gerektiğinde ek dosyaları getirir
  files = lc_missing(root_path, "f", "['/proj/src/auth.py']", timestamp)
  ```
  
  ## Yol Biçimi
  
  Tüm yollar proje adı ön eki ile proje göreceli biçimini kullanır:
  
  ```
  /{project-name}/src/module/file.py
  /{project-name}/tests/test_module.py
  ```
  
  Bu, yol çakışmaları olmadan çok projeli bağlam oluşturmayı sağlar.
  
  **Kurallarda**, desenleri ön ek olmadan proje göreceli dosyalardır:
  ```yaml
  also-include:
    full-files:
      - "/src/auth/**"      # ✓ Doğru
      - "/myproject/src/**" # ✗ Yanlış - proje adını ekleme
  ```
  
  ## Daha Fazla Bilgi
  
  - **[Kullanıcı Kılavuzu](https://github.com/cyberchitta/llm-context.py/blob/HEAD/docs/user-guide.md)** - Örneklerle tam belgelendirme
  - **[Tasarım Felsefesi](https://www.cyberchitta.cc/articles/llm-ctx-why.html)** - llm-context'in neden var olduğu
  - **[Gerçek Dünya Örnekleri](https://www.cyberchitta.cc/articles/full-context-magic.html)** - Tam bağlamı etkili şekilde kullanma
  
  ## Lisans
  
  Apache Lisansı, Sürüm 2.0. Ayrıntılar için [LICENSE](https://github.com/cyberchitta/llm-context.py/tree/HEAD/LICENSE) dosyasına bakın.
---

# LLM Context

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![PyPI version](https://img.shields.io/pypi/v/llm-context.svg)](https://pypi.org/project/llm-context/)
[![Downloads](https://static.pepy.tech/badge/llm-context/week)](https://pepy.tech/project/llm-context)

**Context curation your coding agent does for itself.** `lc-init` installs a skill that teaches the agent to work out which files a task actually needs, write that down as a composable rule, check the rule against the codebase, and pack the result — for its own context, for a chat you paste into, or for a sub-agent it dispatches.

Getting the right context into an LLM is friction-heavy: finding and copying files by hand wastes time, too much context hits token limits, too little misses what matters, and follow-up file requests mean more manual fetching. The usual answers are to send everything, or to have a person curate by hand. A rule describes the selection once, and it is a thing an agent can author, verify and reuse — the tooling handles packing, follow-up fetches, and change tracking.

## Documentation lives in the skill

The full documentation is the **`lc-curate-context` skill**, installed into your project by `lc-init`. It is written to be read by an agent, and it is the only copy — this README is a landing page, not a manual.

| File | Contents |
| --- | --- |
| `SKILL.md` | Writing a rule; the workflow; packing for a sub-agent |
| `COMMANDS.md` | CLI and MCP reference, including output routing |
| `SYNTAX.md` | Rule file schema and every field |
| `PATTERNS.md` | Reusable rule shapes |
| `EXAMPLES.md` | Worked examples |
| `TROUBLESHOOTING.md` | Failure cases |

Find them at `.claude/skills/lc-curate-context/` after `lc-init`. In Claude Code the skill loads automatically; elsewhere, read the files directly.

## Installation

```bash
uv tool install "llm-context>=0.6.0"
cd <project-root>
lc-init          # creates .llm-context/, installs the skill into .claude/skills/
```

Upgrading: `uv tool upgrade llm-context`, then any `lc-*` command refreshes the skill, rules and templates in place.

## Three ways to use it

**Your coding agent, curating for itself** — this is the primary path. After `lc-init` the agent has the `lc-curate-context` skill, so "get me focused context for the auth refactor" becomes a rule it writes and verifies without you naming files.

```bash
lc-preview -r tmp-prm-auth    # what does this rule actually select?
```

`lc-preview` reports the exact file lists, the size, and — via the code graph — files defining symbols the selection uses but does not include. That last section is how the agent catches the module it forgot, before spending a turn on a wrong answer.

**A sub-agent, via a pipe** — a dispatcher writes the prompt, llm-context supplies the files.

```bash
lc-context -r tmp-prm-auth -a | claude -p 'Your task here'
```

`-r` routes output to stdout; without it `lc-context` copies to the clipboard, so a pipe or redirect gets nothing but log lines. These commands take no bare positional rule name — always `-r`. `-a` renders the pack's fetch instructions as shell commands the child runs itself, so from the repo root it can call `lc-missing` against the pack's timestamp for anything left out. See `SKILL.md` "Packing for a Sub-Agent".

**A chat, via MCP or the clipboard** — for models that aren't driving a terminal.

```jsonc
{
  "mcpServers": {
    "llm-context": {
      "command": "uvx",
      "args": ["--from", "llm-context", "lc-mcp"]
    }
  }
}
```

With MCP the model pulls files it wasn't given and notices ones that changed underneath it, through `lc_missing`, `lc_changed`, `lc_outlines` and `lc_preview`. Without it, `lc-select` then `lc-context` puts the pack on your clipboard to paste anywhere.

## Rules in one minute

A rule is YAML frontmatter plus optional markdown:

```yaml
---
description: "Debug API authentication"
compose:
  filters: [lc/flt-no-files]
  excerpters: [lc/exc-base]
also-include:
  full-files: ["/src/auth/**", "/tests/auth/**"]
---
Focus on the authentication system and its tests.
```

You rarely write one by hand — the skill does, and `lc-preview` is how it checks its work. Rules compose, and are named by category: `prm-` produces a context, `flt-` controls file inclusion, `ins-` supplies guidelines, `sty-` enforces coding standards, `exc-` configures excerpting. Files you expect to edit go in `full-files`; supporting code goes in `excerpted-files`, where it is reduced to signatures and definitions. See `SYNTAX.md` and `PATTERNS.md`.

## What a generated context contains

Complete contents for full files, structural excerpts for the rest, a filtered file listing marking what is and isn't included, and a timestamp that `lc-missing` and `lc-changed` resolve against.

A pack is always partial — the listing is filtered by your `.gitignore` files and by the rule before anything is marked excluded, so files can exist that it never mentions. The header reports how many files are full, outlined and excerpted, so a consumer can check what it actually received rather than trusting the rule.

## Learn More

- [Design Philosophy](https://www.cyberchitta.cc/articles/llm-ctx-why.html) — why llm-context exists
- [Real-world Examples](https://www.cyberchitta.cc/articles/full-context-magic.html) — using full context effectively

## License

Apache License, Version 2.0. See [LICENSE](https://github.com/cyberchitta/llm-context.py/tree/HEAD/LICENSE) for details.

---

Developed in collaboration with several Claude models and Groks, using LLM Context itself to share code during development. All code is heavily human-curated by [@restlessronin](https://github.com/restlessronin).
