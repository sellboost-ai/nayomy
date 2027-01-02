---
name: "mcpvault"
description: "Universal AI bridge for Obsidian vaults using MCP. Provides safe read/write access to notes with 11 comprehensive methods for vault operations including search, batch operations, tag management, and frontmatter handling. Works with Claude, ChatGPT, and any MCP-compatible AI assistant."
description_tr: "Obsidian vault'larınız için evrensel bir AI köprüsü sunan MCP tabanlı araç. Notlarınıza güvenli okuma/yazma erişimi sağlar ve arama, toplu işlemler, etiket yönetimi ile frontmatter işleme gibi 11 kapsamlı işlem sunur. Claude, ChatGPT ve tüm MCP uyumlu AI asistanlarıyla çalışır."
category: "Knowledge & Memory"
repo: "bitbonsai/mcpvault"
stars: 1783
url: "https://github.com/bitbonsai/mcpvault"
body_length: 28907
license: "MIT"
language: "TypeScript"
body_tr: |-
  <div align="center">
    
  </div>
  
  # MCPVault
  
  Obsidian kasalarınız için Model Context Protocol (MCP) standardını kullanan evrensel bir AI köprüsü. Herhangi bir MCP-uyumlu AI asistanını bilgi tabanınıza bağlayın - Claude, ChatGPT ve gelecekteki AI araçlarıyla çalışır. Bu sunucu notlarınıza güvenli okuma/yazma erişimi sağlarken YAML frontmatter'ının bozulmasını önler.
  
  <div align="center">
    
  [https://mcpvault.org](https://mcpvault.org)
  
  [Changelog](https://github.com/bitbonsai/mcpvault/blob/HEAD/CHANGELOG.md)
  
  </div>
  
  <div align="center">
  
  [![GitHub Stars](https://img.shields.io/github/stars/bitbonsai/mcpvault?style=flat&logo=github&logoColor=white&color=9065ea&labelColor=262626)](https://github.com/bitbonsai/mcpvault)
  [![npm version](https://img.shields.io/npm/v/%40bitbonsai%2Fmcpvault?style=flat&logo=npm&logoColor=white&color=9065ea&labelColor=262626)](https://www.npmjs.com/package/@bitbonsai/mcpvault)
  [![npm downloads](https://img.shields.io/endpoint?url=https%3A%2F%2Fmcpvault.org%2Fapi%2Fdownloads.json&style=flat&logo=npm&logoColor=white&color=9065ea&labelColor=262626)](https://www.npmjs.com/package/@bitbonsai/mcpvault)
  [![GitHub Sponsors](https://img.shields.io/github/sponsors/BitBonsai?style=flat&logo=github&logoColor=white&color=9065ea&labelColor=262626)](https://github.com/sponsors/bitbonsai)
  [![Ko-Fi](https://img.shields.io/badge/Ko--fi-Support%20Me-9065ea?style=flat&logo=ko-fi&logoColor=white&labelColor=262626)](https://ko-fi.com/bitbonsai)
  [![Liberapay](https://img.shields.io/badge/Liberapay-Weekly%20Support-9065ea?style=flat&logo=liberapay&logoColor=white&labelColor=262626)](https://liberapay.com/bitbonsai/)
  
  </div>
  
  ## Evrensel Uyumluluk
  
  Claude Desktop, Claude Code, ChatGPT Desktop (Enterprise+), OpenCode, Gemini CLI, OpenAI Codex, IntelliJ IDEA 2025.1+, Cursor IDE, Windsurf IDE ve MCP standardını benimseyen gelecekteki AI platformları dahil olmak üzere herhangi bir MCP-uyumlu AI asistanıyla çalışır.
  
  https://github.com/user-attachments/assets/657ac4c6-1cd2-4cc3-829f-fd095a32f71c
  
  ## Hızlı Başlangıç (5 dakika)
  
  1. **Node.js runtime'ını kurun:**
  
     ```bash
     # https://nodejs.org adresinden indirin (v18.0.0 veya daha yeni)
     # veya nvm, brew, apt, vb. gibi bir paket yöneticisi kullanın
     ```
  
  2. **Sunucuyu test edin:**
  
     Yayınlanmış paketi kullanıyorsanız:
  
     ```bash
     npx @modelcontextprotocol/inspector npx @bitbonsai/mcpvault@latest /path/to/your/vault
     ```
  
  3. **AI istemcinizi yapılandırın:**
  
     **Claude Desktop** - Bunu `claude_desktop_config.json` dosyasına kopyalayın:
  
     ```json
     {
       "mcpServers": {
         "obsidian": {
           "command": "npx",
           "args": ["@bitbonsai/mcpvault@latest", "/path/to/your/vault"]
         }
       }
     }
     ```
  
     **Claude Code** - Bunu `~/.claude.json` dosyasına kopyalayın:
  
     ```json
     {
       "mcpServers": {
         "obsidian": {
           "command": "npx",
           "args": ["@bitbonsai/mcpvault@latest", "/path/to/your/vault"],
           "env": {}
         }
       }
     }
     ```
  
     **OpenCode** - Bunu `~/.config/opencode/opencode.json` dosyasına kopyalayın
  
     ```json
     {
       "mcp": {
         "obsidian": {
           "type": "local",
           "command": [
             "npx",
             "@bitbonsai/mcpvault@latest",
             "/path/to/your/vault/"
           ],
           "enabled": true
         }
       }
     }
     ```
  
     `/path/to/your/vault` kısmını gerçek Obsidian kasa yolunuzla değiştirin.
  
     Diğer platformlar için, aşağıdaki [detaylı yapılandırma rehberlerine](#ai-client-configuration) bakın.
  
  4. **AI'ınızla test edin:**
     - "Obsidian kasam'da dosyaları listele"
     - "Benim 'proje-fikirler.md' adlı notumu oku"
     - "Bugünün tarihi ile yeni bir not oluştur"
  
  **Başarı göstergeleri:** AI'ınız kasanızdan dosyaları listeleyebilmeli ve notları okuyabilmelidir.
  
  ## Neden MCPVault?
  
  ### Evrensel AI Uyumluluğu
  
  Açık Model Context Protocol standardı üzerine kurulu MCPVault, hiçbir AI sağlayıcısına kilitli değildir. Daha fazla AI asistanı MCP'yi benimledikçe, bu araçtaki yatırımınız daha değerli hale gelir. Bugün Claude ve ChatGPT ile çalışıyor - yarın ortaya çıkacak hangi AI araçlarıyla çalışacağı bilinmiyor.
  
  ### Bilgi Tabanınızı Gelecek Prooflaştırın
  
  Her AI şirketinin Obsidian entegrasyonları geliştirmesini beklemek yerine, MCPVault herhangi bir MCP-uyumlu asistanla çalışan evrensel bir adaptör sağlar. Bir araç, sonsuz olasılıklar.
  
  ### Açık Standart, Kilitlenme Yok
  
  MCP bir açık protokoldür. Herhangi bir özel satıcı veya platforma bağlı değilsiniz. Notlarınız sizin kalır, herhangi bir uyumlu AI asistanı aracılığıyla erişilebilir.
  
  ## Özellikler
  
  - ✅ AST-aware güncellemeleriyle gray-matter kullanarak güvenli frontmatter ayrıştırma ve doğrulama, değiştirilmemiş alanlar için ham biçimlendirmeyi korur
  - ✅ `.obsidian` dizinini ve diğer sistem dosyalarını hariç tutmak için yol filtreleme
  - ✅ **Tam MCP araç seti**: 14 metod tüm vault işlemlerini kapsar
    - Dosya işlemleri: `read_note`, `write_note`, `patch_note`, `delete_note`, `move_note`, `move_file`
    - Dizin işlemleri: `list_directory`
    - Toplu işlemler: `read_multiple_notes`
    - Arama: `search_notes` çok sözcüklü eşleştirme ve BM25 uygunluk yeniden sıralanması ile
    - Meta veri: `get_frontmatter`, `update_frontmatter`, `get_notes_info`, `get_vault_stats`
    - Tag yönetimi: `manage_tags` (ekleme, kaldırma, listeleme)
  - ✅ Yazma modları: esnek içerik düzenlemesi için `overwrite`, `append`, `prepend`
  - ✅ Tag yönetimi: notlara tag ekleme, kaldırma ve listeleme
  - ✅ Kazaları önlemek için onay gerektiren güvenli silme
  - ✅ Girişlerdeki boşluğu işlemek için otomatik yol kısaltması
  - ✅ Node.js runtime ile TypeScript desteği (yürütme için tsx kullanarak)
  - ✅ Kapsamlı hata işleme ve doğrulama
  - ✅ **Token-optimized yanıtlar**: minified alan adları ve kompakt JSON ile 40-60% daha küçük yanıtlar (v0.6.3+)
  - ✅ **İsteğe bağlı güzel yazdırma**: İnsan tarafından okunabilir hata ayıklama için `prettyPrint: true` ayarlayın
  - ✅ **Performans optimize edilmiş**: Gereksiz token tüketimi yok, büyük kasalar için verimli
  - ✅ **Sıfır bağımlılık**: Obsidian eklentisi gerekli değil, herhangi bir kasa yapısıyla çalışır
  
  ## Ön Koşullar
  
  - [Node.js](https://nodejs.org) runtime (v18.0.0 veya daha yeni)
  - Bir Obsidian kasası (`.md`, `.markdown`, `.txt`, `.base` veya `.canvas` dosyaları içeren yerel dizin)
  - MCP-uyumlu AI istemcisi (Claude Desktop, ChatGPT Desktop, Claude Code, vb.)
  
  ## Kurulum
  
  ### Son Kullanıcılar İçin (Önerilir)
  
  Kurulum gerekli değil! `npx` ile doğrudan çalıştırın:
  
  ```bash
  npx @bitbonsai/mcpvault@latest /path/to/your/obsidian/vault
  ```
  
  Kasa yolunu atlarsanız, sunucu geçerli çalışma dizinini kasa kökü olarak kullanır.
  
  ### Geliştiriciler İçin
  
  1. Bu depoyu klonlayın
  2. Doğru Node.js sürümünü kullanın:
  
  ```bash
  nvm use  # .nvmrc dosyasından Node 24'ü kullanır
  ```
  
  3. npm ile bağımlılıkları kurun:
  
  ```bash
  npm install  # Corepack otomatik olarak npm 10.9.0'ı kullanır
  ```
  
  4. MCP inspector ile yerel olarak test edin:
  
  ```bash
  npx @modelcontextprotocol/inspector npm start /path/to/your/vault
  ```
  
  **Pro ipucu:** AI istemcileriyle yapılandırmadan önce tüm sunucu işlevselliğini test etmek için MCP Inspector'ı kullanın:
  
  ```bash
  # Kolay erişim için genel olarak kurun
  npm install -g @modelcontextprotocol/inspector
  
  # Herhangi bir kasa ile test edin
  mcp-inspector npx @bitbonsai/mcpvault@latest /path/to/your/vault
  ```
  
  ## Kullanım
  
  ### Sunucuyu Çalıştırma
  
  **Son kullanıcılar:**
  
  ```bash
  npx @bitbonsai/mcpvault@latest
  npx @bitbonsai/mcpvault@latest /path/to/your/obsidian/vault
  npx @bitbonsai/mcpvault@latest ./Vault
  ```
  
  **Geliştiriciler:**
  
  ```bash
  npm start
  npm start /path/to/your/obsidian/vault
  npm start ./Vault
  ```
  
  ### AI İstemcisi Yapılandırması
  
  #### Claude Desktop
  
  Claude Desktop yapılandırma dosyanıza ekleyin:
  
  **Tek Kasa:**
  
  ```json
  {
    "mcpServers": {
      "obsidian": {
        "command": "npx",
        "args": [
          "@bitbonsai/mcpvault@latest",
          "/Users/yourname/Documents/MyVault"
        ]
      }
    }
  }
  ```
  
  **Birden Fazla Kasa:**
  
  ```json
  {
    "mcpServers": {
      "obsidian-personal": {
        "command": "npx",
        "args": [
          "@bitbonsai/mcpvault@latest",
          "/Users/yourname/Documents/PersonalVault"
        ]
      },
      "obsidian-work": {
        "command": "npx",
        "args": [
          "@bitbonsai/mcpvault@latest",
          "/Users/yourname/Documents/WorkVault"
        ]
      }
    }
  }
  ```
  
  **Yapılandırma Dosyası Konumları:**
  
  - **macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
  - **Windows:** `C:\Users\{username}\AppData\Roaming\Claude\claude_desktop_config.json`
  - **Linux:** `~/.config/Claude/claude_desktop_config.json`
  
  _Bunu Claude Desktop → Ayarlar → Geliştirici → Yapılandırmayı Düzenle aracılığıyla da erişebilirsiniz_
  
  #### ChatGPT Desktop
  
  **Gereksinimler:** ChatGPT Enterprise, Education veya Team aboneliği (bireysel Plus kullanıcıları için kullanılamaz)
  
  ChatGPT, Deep Research ve geliştirici modu aracılığıyla MCP kullanır. Yapılandırma ChatGPT arayüzü aracılığıyla yapılır:
  
  1. ChatGPT geliştirici moduna erişin (beta özellik)
  2. Yerleşik MCP istemcisi aracılığıyla MCP sunucularını yapılandırın
  3. Kuruluşunuz için özel konektörler oluşturun
  
  _Not: ChatGPT Desktop'ın MCP entegrasyonu şu anda kurumsal aboneliklerle sınırlıdır ve dosya tabanlı yapılandırmadan farklı bir kurulum süreci kullanır._
  
  #### Claude Code
  
  Claude Code `.claude.json` yapılandırma dosyasını kullanır:
  
  **Kullanıcı kapsamlı (önerilir):**
  `~/.claude.json` dosyasını düzenleyin:
  
  ```json
  {
    "mcpServers": {
      "obsidian": {
        "command": "npx",
        "args": ["@bitbonsai/mcpvault@latest", "/path/to/your/vault"],
        "env": {}
      }
    }
  }
  ```
  
  **Proje kapsamlı:**
  Projenizde `.claude.json` dosyasını düzenleyin veya projeler bölümüne ekleyin:
  
  ```json
  {
    "projects": {
      "/path/to/your/project": {
        "mcpServers": {
          "obsidian": {
            "command": "npx",
            "args": ["@bitbonsai/mcpvault@latest", "/path/to/your/vault"]
          }
        }
      }
    }
  }
  ```
  
  **Claude Code CLI kullanarak:**
  
  ```bash
  claude mcp add obsidian --scope user npx @bitbonsai/mcpvault /path/to/your/vault
  ```
  
  #### Goose Desktop
  
  Goose Desktop ayarlarında **Özel uzantı ekle**'ye tıklayın ve komut alanına şunu ekleyin:
  
  ```bash
  npx @bitbonsai/mcpvault@latest /path/to/your/vault
  ```
  
  #### Diğer MCP-Uyumlu İstemciler (2025)
  
  **Onaylı MCP Desteği:**
  
  - **IntelliJ IDEA 2025.1+** - Yerel MCP istemcisi desteği
  - **Cursor IDE** - Yerleşik MCP uyumluluğu
  - **Windsurf IDE** - Tam MCP entegrasyonu
  - **Zed, Replit, Codeium, Sourcegraph** - Geliştirme aşamasında
  - **Microsoft Copilot Studio** - Tek tıklık sunucu bağlantılarıyla yerel MCP desteği
  
  Çoğu modern MCP istemcisi benzer JSON yapılandırma desenleri kullanır. Tam kurulum talimatları için lütfen belirli istemcinizin belgelerine bakın.
  
  ### Örnekler
  
  #### AI asistanınızdan notlarınız hakkında soru sorun:
  
  - "Obsidian kasam'da hangi dosyalar var?"
  - "Benim 'proje-fikirler.md' adlı notumu oku"
  - "Başlığında 'AI' olan tüm notları göster"
  
  #### AI asistanınızdan not yönetimi konusunda yardım alın:
  
  - "Bugünün tarihi ile frontmatter'da 'toplantı-notları.md' adlı yeni bir not oluştur"
  - "Bugünün günlük girişini günlük notuma ekle"
  - "Acil bir görevi yapılacaklar listemimin başına ekle"
  - "Benim görev notuma 'proje' ve 'acil' etiketlerini ekle"
  - "Araştırma notundaki tüm etiketleri listele"
  - "Tamamlanmış makalemin 'taslak' etiketini kaldır"
  - "Benim 'Projeler' klasöründeki tüm markdown dosyalarını listele"
  - "Eski taslak notu 'taslak-fikirler.md' sil (onay ile)"
  
  #### Gelişmiş Kullanım Durumları:
  
  - **Bilgi Sentezi**: "Geçen ay 'makine-öğrenmesi' etiketiyle etiketlenmiş tüm araştırma notlarımı özetleyin"
  - **Proje Yönetimi**: "Tüm proje notlarındaki durumu 'tamamlandı' olarak güncelleyin ve bugünün tarihini ekleyin"
  - **İçerik Analizi**: "'API tasarımı'ndan bahseden tüm notları bulun ve kapsamlı bir rehber oluşturun"
  - **Akıllı Tagleme**: "Etiketlenmemiş notlarımı gözden geçirin ve içeriğe dayalı uygun etiketler öneriniz"
  
  ## Sorun Giderme
  
  ### Yaygın Sorunlar
  
  #### "command not found: npx"
  
  - **Çözüm:** [nodejs.org](https://nodejs.org) adresinden Node.js runtime'ı kurun
  - **Alternatif:** Genel yüklemeyi kullanın: `npm install -g @bitbonsai/mcpvault`
  
  #### Yollar doğru görünse bile "File not found"
  
  - **Neden:** Sunucu yanlış kasa kökünü kullanıyor
  - **Çözüm:** Ya komutunu kasa dizininden çalıştırın ya da kasa yolunu açıkça iletin
  
  #### "Permission denied" hataları
  
  - **Neden:** Yetersiz dosya sistemi izinleri
  - **Çözüm:** Kasa dizininin kullanıcınız tarafından okunabilir/yazılabilir olduğundan emin olun
  
  #### "Path traversal not allowed"
  
  - **Neden:** Kasanın dışında dosyalara erişmeye çalışma
  - **Çözüm:** Tüm dosya yolları kasa köküne göre relatif olmalıdır
  
  #### AI istemcisi sunucuyu tanımıyor
  
  1. Yapılandırma dosyası yolunun OS'iniz için doğru olup olmadığını kontrol edin
  2. JSON sözdiziminin geçerli olup olmadığını kontrol edin (bir JSON doğrulayıcı kullanın)
  3. Yapılandırma değişikliklerinden sonra AI istemcinizi yeniden başlatın
  4. Hata iletileri için AI istemcinizin günlüklerini kontrol edin
  5. AI istemcinizin MCP (Model Context Protocol) destekleyip desteklemediğini doğrulayın
  
  #### ".obsidian dosyaları hala görünüyor"
  
  - **Beklenen:** Yol filtresi otomatik olarak `.obsidian/**` modellerini hariç tutar
  - **Hala görüyorsanız:** Filtre güvenlik için tasarlandığı şekilde çalışıyor
  
  ### Debug Modu
  
  Hata günlüğü ile çalıştırın:
  
  ```bash
  npx @bitbonsai/mcpvault /path/to/vault 2>debug.log
  ```
  
  ### Yardım Alma
  
  - GitHub'da [bir sorun açın](https://github.com/bitbonsai/mcpvault/issues)
  - İşletim sisteminizi, Node.js sürümünü ve hata iletilerini ekleyin
  - Kasa dizin yapısını sağlayın (hassas içerik olmadan)
  
  ## Test
  
  Test paketini çalıştırın:
  
  ```bash
  npm test
  ```
  
  ## API Metodları
  
  ### `read_note`
  
  Kasadan ayrıştırılmış frontmatter ile bir notu okuyun.
  
  **İstek:**
  
  ```json
  {
    "name": "read_note",
    "arguments": {
      "path": "project-ideas.md",
      "prettyPrint": false
    }
  }
  ```
  
  **Yanıt (tokenler için optimize edilmiş):**
  
  ```json
  {
    "fm": {
      "title": "Project Ideas",
      "tags": ["projects", "brainstorming"],
      "created": "2023-01-15T10:30:00.000Z"
    },
    "content": "# Project Ideas\n\n## AI Tools\n- MCP server for Obsidian\n- Voice note transcription\n\n## Web Apps\n- Task management system"
  }
  ```
  
  **Yanıt (prettyPrint: true ile):**
  
  ```json
  {
    "fm": {
      "title": "Project Ideas",
      "tags": ["projects", "brainstorming"],
      "created": "2023-01-15T10:30:00.000Z"
    },
    "content": "# Project Ideas\n\n## AI Tools\n- MCP server for Obsidian\n- Voice note transcription\n\n## Web Apps\n- Task management system"
  }
  ```
  
  ### `write_note`
  
  İsteğe bağlı frontmatter ve yazma modu ile kasaya bir notu yazın.
  
  **Yazma Modları:**
  
  - `overwrite` (varsayılan): Tüm dosya içeriğini değiştir
  - `append`: İçeriği mevcut dosyanın sonuna ekle
  - `prepend`: İçeriği mevcut dosyanın başına ekle
  
  **İstek (Üzerine Yazma):**
  
  ```json
  {
    "name": "write_note",
    "arguments": {
      "path": "meeting-notes.md",
      "content": "# Team Meeting\n\n## Agenda\n- Project updates\n- Next milestones",
      "frontmatter": {
        "title": "Team Meeting Notes",
        "date": "2023-12-01",
        "tags": ["meetings", "team"]
      },
      "mode": "overwrite"
    }
  }
  ```
  
  **İstek (Ekleme):**
  
  ```json
  {
    "name": "write_note",
    "arguments": {
      "path": "daily-log.md",
      "content": "\n\n## 3:00 PM Update\n- Completed project review\n- Started new feature",
      "mode": "append"
    }
  }
  ```
  
  **Yanıt:**
  
  ```json
  {
    "message": "Successfully wrote note: meeting-notes.md (mode: overwrite)"
  }
  ```
  
  ### `patch_note`
  
  Tüm dosyayı yeniden yazmadan varolan bir notu içindeki tam bir dizgiyi etkili bir şekilde değiştirin.
  
  **İstek:**
  
  ```json
  {
    "name": "patch_note",
    "arguments": {
      "path": "meeting-notes.md",
      "oldString": "- Next milestones",
      "newString": "- Next milestones (owner: Alex)",
      "replaceAll": false
    }
  }
  ```
  
  **Yanıt (başarı):**
  
  ```json
  {
    "success": true,
    "path": "meeting-notes.md",
    "message": "Successfully replaced 1 occurrence",
    "matchCount": 1
  }
  ```
  
  **Yanıt (replaceAll=false ile birden fazla eşleşme):**
  
  ```json
  {
    "success": false,
    "path": "meeting-notes.md",
    "message": "Found 3 occurrences of the string. Use replaceAll=true to replace all occurrences, or provide a more specific string to match exactly one occurrence.",
    "matchCount": 3
  }
  ```
  
  ### `list_directory`
  
  Kasada dosya ve dizinleri listeleyin.
  
  Not: bu, not araçlarının hala only note files (`.md`, `.markdown`, `.txt`, `.base`, `.canvas`) üzerinde çalışırken AI asistanlarının kasa yapısını görmesini sağlamak için `pdf`, `png`, `jpg` gibi not olmayan dosya adlarını da içerir.
  
  **İstek:**
  
  ```json
  {
    "name": "list_directory",
    "arguments": {
      "path": "Projects",
      "prettyPrint": false
    }
  }
  ```
  
  **Yanıt (optimize edilmiş):**
  
  ```json
  {
    "dirs": ["AI-Tools", "Web-Development"],
    "files": ["project-template.md", "roadmap.md"]
  }
  ```
  
  ### `delete_note`
  
  Kasadan bir notu silin (güvenlik için onay gerekir).
  
  **İstek:**
  
  ```json
  {
    "name": "delete_note",
    "arguments": {
      "path": "old-draft.md",
      "confirmPath": "old-draft.md",
      "trashMode": "local"
    }
  }
  ```
  
  **Yanıt (Başarı):**
  
  ```json
  {
    "success": true,
    "path": "old-draft.md",
    "message": "Successfully moved note to vault trash: old-draft.md"
  }
  ```
  
  **Çöp modları:**
  - `none` (varsayılan): kalıcı silme
  - `local`: kasa içinde `.trash` klasörüne taşı, klasör yapısını koru
  - `system`: işletim sistemi çöpüne/geri dönüşüm kutusuna taşı
  
  **Yanıt (Onay Başarısız):**
  
  ```json
  {
    "success": false,
    "path": "old-draft.md",
    "message": "Deletion cancelled: confirmation path does not match. For safety, both 'path' and 'confirmPath' must be identical."
  }
  ```
  
  **⚠️ Güvenlik Notu:** `confirmPath` parametresi silme işlemini gerçekleştirmek için `path` parametresiyle tam olarak eşleşmelidir. Bu, yanlışlıkla silinmeleri önler.
  
  ### `get_frontmatter`
  
  Tam içeriği okumadan bir nottan sadece frontmatter'ı çıkarın.
  
  **İstek:**
  
  ```json
  {
    "name": "get_frontmatter",
    "arguments": {
      "path": "project-ideas.md",
      "prettyPrint": false
    }
  }
  ```
  
  **Yanıt (optimize edilmiş, frontmatter'ı doğrudan döndürür):**
  
  ```json
  {
    "title": "Project Ideas",
    "tags": ["projects", "brainstorming"],
    "created": "2023-01-15T10:30:00.000Z"
  }
  ```
  
  ### `manage_tags`
  
  Bir nottaki etiketleri ekleyin, kaldırın veya listeleyin. Etiketler frontmatter'da yönetilir ve satır içi etiketler algılanır.
  
  **İstek (Etiketleri Listele):**
  
  ```json
  {
    "name": "manage_tags",
    "arguments": {
      "path": "research-notes.md",
      "operation": "list"
    }
  }
  ```
  
  **İstek (Etiket Ekle):**
  
  ```json
  {
    "name": "manage_tags",
    "arguments": {
      "path": "research-notes.md",
      "operation": "add",
      "tags": ["machine-learning", "ai", "important"]
    }
  }
  ```
  
  **İstek (Etiket Kaldır):**
  
  ```json
  {
    "name": "manage_tags",
    "arguments": {
      "path": "research-notes.md",
      "operation": "remove",
      "tags": ["draft", "temporary"]
    }
  }
  ```
  
  **Yanıt:**
  
  ```json
  {
    "path": "research-notes.md",
    "operation": "add",
    "tags": ["research", "ai", "machine-learning", "important"],
    "success": true,
    "message": "Successfully added tags"
  }
  ```
  
  ### `search_notes`
  
  Çok sözcüklü eşleştirme ve BM25 uygunluk yeniden sıralanması ile kasada notları içerik veya frontmatter'da arayın.
  
  **İstek:**
  
  ```json
  {
    "name": "search_notes",
    "arguments": {
      "query": "machine learning",
      "limit": 5,
      "searchContent": true,
      "searchFrontmatter": false,
      "caseSensitive": false,
      "prettyPrint": false
    }
  }
  ```
  
  **Yanıt (optimize edilmiş, kısaltılmış alan adları ile):**
  
  ```json
  [
    {
      "p": "ai-research.md",
---

<div align="center">  </div>

# MCPVault

[![MCP Toplist](https://mcptoplist.com/badge/glama%2Fbitbonsai%2Fmcpvault.svg)](https://mcptoplist.com/server/glama%2Fbitbonsai%2Fmcpvault)

A local MCP server that lets compatible clients read, search, and edit notes in an Obsidian vault. MCPVault works directly with vault files, restricts file operations to the configured vault root, and preserves formatting for unchanged frontmatter fields.

<div align="center">
  
[https://mcpvault.org](https://mcpvault.org)

[Changelog](https://github.com/bitbonsai/mcpvault/blob/HEAD/CHANGELOG.md)

</div>

<div align="center">

[![GitHub Stars](https://img.shields.io/github/stars/bitbonsai/mcpvault?style=flat&logo=github&logoColor=white&color=9065ea&labelColor=262626)](https://github.com/bitbonsai/mcpvault) [![npm version](https://img.shields.io/npm/v/%40bitbonsai%2Fmcpvault?style=flat&logo=npm&logoColor=white&color=9065ea&labelColor=262626)](https://www.npmjs.com/package/@bitbonsai/mcpvault) [![npm downloads](https://img.shields.io/endpoint?url=https%3A%2F%2Fmcpvault.org%2Fapi%2Fdownloads.json&style=flat&logo=npm&logoColor=white&color=9065ea&labelColor=262626)](https://www.npmjs.com/package/@bitbonsai/mcpvault) [![Ko-Fi](https://img.shields.io/badge/Ko--fi-Support%20Me-9065ea?style=flat&logo=ko-fi&logoColor=white&labelColor=262626)](https://ko-fi.com/bitbonsai)

</div>

## Supported clients

Configuration examples are available for Claude Desktop, Claude Code, ChatGPT Desktop (Enterprise+), OpenCode, Gemini CLI, OpenAI Codex, IntelliJ IDEA 2025.1+, Cursor, Windsurf, and Ontheia. Other clients can use MCPVault if they support local stdio MCP servers.

https://github.com/user-attachments/assets/657ac4c6-1cd2-4cc3-829f-fd095a32f71c

## Quick start

1. **Install Node.js runtime:**

   ```bash
   # Download from https://nodejs.org (v22.12.0 or later)
   # or use a package manager like nvm, brew, apt, etc.
   ```

2. **Test the server:**

   If using the published package:

   ```bash
   npx @modelcontextprotocol/inspector npx @bitbonsai/mcpvault@latest /path/to/your/vault
   ```

3. **Configure your AI client:**

   **Claude Desktop** - Copy this to `claude_desktop_config.json`:

   ```json
   {
     "mcpServers": {
       "obsidian": {
         "command": "npx",
         "args": ["@bitbonsai/mcpvault@latest", "/path/to/your/vault"]
       }
     }
   }
   ```

   **Claude Code** - Copy this to `~/.claude.json`:

   ```json
   {
     "mcpServers": {
       "obsidian": {
         "command": "npx",
         "args": ["@bitbonsai/mcpvault@latest", "/path/to/your/vault"],
         "env": {}
       }
     }
   }
   ```

   **OpenCode** - Copy this to `~/.config/opencode/opencode.json`

   ```json
   {
     "mcp": {
       "obsidian": {
         "type": "local",
         "command": [
           "npx",
           "@bitbonsai/mcpvault@latest",
           "/path/to/your/vault/"
         ],
         "enabled": true
       }
     }
   }
   ```

   Replace `/path/to/your/vault` with your actual Obsidian vault path.

   For other platforms, see [detailed configuration guides](#ai-client-configuration) below.

4. **Test with your AI:**
   - "List files in my Obsidian vault"
   - "Read my note called 'project-ideas.md'"
   - "Create a new note with today's date"

To verify the connection, ask your client to list MCPVault tools or read a known note.

## How it connects

An MCP client starts MCPVault as a local stdio process and passes the vault path. MCPVault exposes the same tools to each supported client, so the server is not tied to one AI provider. Obsidian does not need to be running, and no Obsidian plugin is required.

## Features

- AST-aware frontmatter updates preserve formatting for unchanged YAML fields.
- Path checks block traversal, external symlinks by default, dotfiles, `.obsidian`, `.git`, and `node_modules`.
- Eighteen MCP tools cover note and file operations:
  - File operations: `read_note`, `write_note`, `patch_note`, `delete_note`, `move_note`, `move_file`
  - Partial reads: `get_note_outline`, `read_note_lines`
  - Directory and batch reads: `list_directory`, `read_multiple_notes`
  - Search: `search_notes` with multi-word matching and BM25 reranking
  - Metadata and tags: `get_frontmatter`, `update_frontmatter`, `get_notes_info`, `get_vault_stats`, `manage_tags`, `list_all_tags`
  - Wiki links: `wiki_link` resolves names and returns alternative paths when a name is ambiguous
- `write_note` supports overwrite, append, and prepend modes.
- `delete_note` and `move_file` require matching confirmation paths.
- Path arguments are trimmed before validation.
- Search and batch tools return compact fields by default; set `prettyPrint: true` for expanded output.
- The package exports TypeScript declarations and public types.
- MCPVault requires no Obsidian plugin.

## Prerequisites

- [Node.js](https://nodejs.org) runtime (v22.12.0 or later)
- An Obsidian vault (local directory with `.md`, `.markdown`, `.txt`, `.base`, or `.canvas` files)
- MCP-compatible AI client (Claude Desktop, ChatGPT Desktop, Claude Code, etc.)

## Installation

### For end users

`npx` downloads and runs the package:

```bash
npx @bitbonsai/mcpvault@latest /path/to/your/obsidian/vault
```

If you omit the vault path, the server uses your current working directory as the vault root.

### For developers

1. Clone this repository
2. Use the correct Node.js version:

```bash
nvm use  # Uses Node 24 from .nvmrc
```

3. Install dependencies with npm:

```bash
npm install  # Corepack automatically uses npm 10.9.0
```

4. Test locally with MCP inspector:

```bash
npx @modelcontextprotocol/inspector npm start /path/to/your/vault
```

Use MCP Inspector to test the server before adding it to a client:

```bash
# Install globally for easier access
npm install -g @modelcontextprotocol/inspector

# Test with any vault
mcp-inspector npx @bitbonsai/mcpvault@latest /path/to/your/vault
```

## Usage

### Running the Server

**End users:**

```bash
npx @bitbonsai/mcpvault@latest
npx @bitbonsai/mcpvault@latest /path/to/your/obsidian/vault
npx @bitbonsai/mcpvault@latest ./Vault
```

**Developers:**

```bash
npm start
npm start /path/to/your/obsidian/vault
npm start ./Vault
```

### AI Client Configuration

#### Claude Desktop

Add to your Claude Desktop configuration file:

**Single Vault:**

```json
{
  "mcpServers": {
    "obsidian": {
      "command": "npx",
      "args": [
        "@bitbonsai/mcpvault@latest",
        "/Users/yourname/Documents/MyVault"
      ]
    }
  }
}
```

**Multiple Vaults:**

```json
{
  "mcpServers": {
    "obsidian-personal": {
      "command": "npx",
      "args": [
        "@bitbonsai/mcpvault@latest",
        "/Users/yourname/Documents/PersonalVault"
      ]
    },
    "obsidian-work": {
      "command": "npx",
      "args": [
        "@bitbonsai/mcpvault@latest",
        "/Users/yourname/Documents/WorkVault"
      ]
    }
  }
}
```

**Read-only mode:**

Add `--read-only` after the vault path to expose only read tools. Mutating tools are omitted from discovery and rejected if called directly.

```json
{
  "mcpServers": {
    "obsidian-read-only": {
      "command": "npx",
      "args": [
        "@bitbonsai/mcpvault@latest",
        "/Users/yourname/Documents/ResearchVault",
        "--read-only"
      ]
    }
  }
}
```

The CLI also accepts `--read-only true` and `--read-only=true` for configuration systems that require explicit values. Omit the option, or set it to `false`, to keep normal read/write access.

**Following symlinks:**

Add `--follow-symlinks` to include linked files and directories in vault scans and allow access to external notes through their vault paths. For example, if `Shared` links to an external folder, use `Shared/Plan.md` to read its `Plan.md`. External targets remain read-only.

The default is `false`. The CLI also accepts `--follow-symlinks true` and `--follow-symlinks=true`. In code, use `createServer(vaultPath, { followSymlinks: true })`.

**Disable individual tools**

To keep `write_note` and `patch_note` available while blocking deletion and moves, run

```bash
npx @bitbonsai/mcpvault ./Vault --disable-tools delete_note,move_note,move_file
```

All tools are enabled by default. Disabled tools disappear from discovery and direct calls return an error. Use `--disable-tools LIST` or `--disable-tools=LIST` with comma-separated, case-sensitive names. You can repeat the flag. Empty entries and unknown names stop the server at startup.

Restrictions add up. For example, `--read-only --disable-tools search_notes` blocks all mutations and also disables `search_notes`. Disabling one tool does not restrict other tools with overlapping capabilities (for example, `read_multiple_notes` and `wiki_link` still read notes if only `read_note` is disabled, and `write_note` can still overwrite a note's contents if `delete_note` is disabled).

**Default search and vault-walk exclusions:**

Repeat `--exclude <subtree>` to hide vault-relative folders from `search_notes`, `list_directory`, `get_vault_stats`, `list_all_tags`, `wiki_link`, and `move_note` backlink scans in every session. Per-call `excludePaths` add to these defaults. Direct read and write tools remain available for excluded paths.

```json
"args": [
  "@bitbonsai/mcpvault@latest",
  "/Users/yourname/Documents/ResearchVault",
  "--exclude", "Archive",
  "--exclude", "Snapshots/Old"
]
```

MCPVault does not read Obsidian's `.obsidian/app.json`; exclusions stay explicit in the MCP server configuration.

**Configuration File Locations:**

- **macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows:** `C:\Users\{username}\AppData\Roaming\Claude\claude_desktop_config.json`
- **Linux:** `~/.config/Claude/claude_desktop_config.json`

_You can also access this through Claude Desktop → Settings → Developer → Edit Config_

#### ChatGPT Desktop

**Requirements:** ChatGPT Enterprise, Education, or Team subscription (not available for individual Plus users)

ChatGPT uses MCP through Deep Research and developer mode. Configuration is done through the ChatGPT interface:

1. Access ChatGPT developer mode (beta feature)
2. Configure MCP servers through the built-in MCP client
3. Create custom connectors for your organization

_Note: ChatGPT Desktop's MCP integration is currently limited to enterprise subscriptions and uses a different setup process than file-based configuration._

#### Claude Code

Claude Code uses `.claude.json` configuration file:

**User-scoped (recommended):** Edit `~/.claude.json`:

```json
{
  "mcpServers": {
    "obsidian": {
      "command": "npx",
      "args": ["@bitbonsai/mcpvault@latest", "/path/to/your/vault"],
      "env": {}
    }
  }
}
```

**Project-scoped:** Edit `.claude.json` in your project or add to the projects section:

```json
{
  "projects": {
    "/path/to/your/project": {
      "mcpServers": {
        "obsidian": {
          "command": "npx",
          "args": ["@bitbonsai/mcpvault@latest", "/path/to/your/vault"]
        }
      }
    }
  }
}
```

**Using Claude Code CLI:**

```bash
claude mcp add obsidian --scope user npx @bitbonsai/mcpvault /path/to/your/vault
```

#### Goose Desktop

On Goose Desktop settings, click **Add custom extension**, and on the command field add:

```bash
npx @bitbonsai/mcpvault@latest /path/to/your/vault
```

#### Other MCP-Compatible Clients (2025)

**Confirmed MCP Support:**

- **IntelliJ IDEA 2025.1+** - Native MCP client support
- **Cursor IDE** - Built-in MCP compatibility
- **Windsurf IDE** - Full MCP integration
- **[Ontheia](https://ontheia.ai)** - Self-hosted, open-source AI agent platform
- **Zed, Replit, Codeium, Sourcegraph** - In development
- **Microsoft Copilot Studio** - Native MCP support with one-click server connections

Most modern MCP clients use similar JSON configuration patterns. Refer to your specific client's documentation for exact setup instructions.

### Examples

#### Ask your AI assistant about your notes:

- "What files are in my Obsidian vault?"
- "Read my note called 'project-ideas.md'"
- "Show me all notes with 'AI' in the title"

#### Have your AI assistant help with note management:

- "Create a new note called 'meeting-notes.md' with today's date in the frontmatter"
- "Append today's journal entry to my daily note"
- "Prepend an urgent task to my todo list"
- "Add the tags 'project' and 'urgent' to my task note"
- "List all tags in my research note"
- "Remove the 'draft' tag from my completed article"
- "List all markdown files in my 'Projects' folder"
- "Delete the old draft note 'draft-ideas.md' (with confirmation)"

#### Example workflows

- "Summarize my research notes tagged with 'machine-learning' from the last month"
- "Update the status in my project notes to 'completed' and add today's date"
- "Find notes that mention 'API design' and draft a guide from them"
- "Review my untagged notes and suggest tags based on their content"

## Troubleshooting

### Common Issues

#### "command not found: npx"

- **Solution:** Install Node.js runtime from [nodejs.org](https://nodejs.org)
- **Alternative:** Use global install: `npm install -g @bitbonsai/mcpvault`

#### "File not found" when paths look correct

- **Cause:** The server is using the wrong vault root
- **Solution:** Either run the command from your vault directory or pass the vault path explicitly

#### "Permission denied" errors

- **Cause:** Insufficient file system permissions
- **Solution:** Ensure the vault directory is readable/writable by your user

#### "Path traversal not allowed"

- **Cause:** Trying to access files outside the vault
- **Solution:** All file paths must be relative to the vault root

#### AI client not recognizing the server

1. Check the configuration file path is correct for your OS
2. Ensure JSON syntax is valid (use a JSON validator)
3. Restart your AI client after configuration changes
4. Check your AI client's logs for error messages
5. Verify your AI client supports MCP (Model Context Protocol)

#### ".obsidian files still showing up"

- **Expected:** The path filter automatically excludes `.obsidian/**` patterns
- **If still seeing them:** The filter is working as designed for security

### Debug Mode

Run with error logging:

```bash
npx @bitbonsai/mcpvault /path/to/vault 2>debug.log
```

### Getting Help

- [Open an issue](https://github.com/bitbonsai/mcpvault/issues) on GitHub
- Include your OS, Node.js version, and error messages
- Provide the vault directory structure (without sensitive content)

## Testing

Run the test suite:

```bash
npm test
```

## API Methods

### `read_note`

Read a note from the vault with parsed frontmatter.

**Request:**

```json
{
  "name": "read_note",
  "arguments": {
    "path": "project-ideas.md",
    "prettyPrint": false
  }
}
```

**Compact response:**

```json
{
  "fm": {
    "title": "Project Ideas",
    "tags": ["projects", "brainstorming"],
    "created": "2023-01-15T10:30:00.000Z"
  },
  "content": "# Project Ideas\n\n## AI Tools\n- MCP server for Obsidian\n- Voice note transcription\n\n## Web Apps\n- Task management system"
}
```

**Response (with prettyPrint: true):**

```json
{
  "fm": {
    "title": "Project Ideas",
    "tags": ["projects", "brainstorming"],
    "created": "2023-01-15T10:30:00.000Z"
  },
  "content": "# Project Ideas\n\n## AI Tools\n- MCP server for Obsidian\n- Voice note transcription\n\n## Web Apps\n- Task management system"
}
```

### `write_note`

Write a note to the vault with optional frontmatter and write mode.

**Write Modes:**

- `overwrite` (default): Replace entire file content
- `append`: Add content to the end of existing file
- `prepend`: Add content to the beginning of existing file

**Request (Overwrite):**

```json
{
  "name": "write_note",
  "arguments": {
    "path": "meeting-notes.md",
    "content": "# Team Meeting\n\n## Agenda\n- Project updates\n- Next milestones",
    "frontmatter": {
      "title": "Team Meeting Notes",
      "date": "2023-12-01",
      "tags": ["meetings", "team"]
    },
    "mode": "overwrite"
  }
}
```

**Request (Append):**

```json
{
  "name": "write_note",
  "arguments": {
    "path": "daily-log.md",
    "content": "\n\n## 3:00 PM Update\n- Completed project review\n- Started new feature",
    "mode": "append"
  }
}
```

**Response:**

```json
{
  "message": "Successfully wrote note: meeting-notes.md (mode: overwrite)"
}
```

### `patch_note`

Replace an exact string inside an existing note without rewriting the full file.

**Request:**

```json
{
  "name": "patch_note",
  "arguments": {
    "path": "meeting-notes.md",
    "oldString": "- Next milestones",
    "newString": "- Next milestones (owner: Alex)",
    "replaceAll": false
  }
}
```

**Response (success):**

```json
{
  "success": true,
  "path": "meeting-notes.md",
  "message": "Successfully replaced 1 occurrence",
  "matchCount": 1
}
```

**Response (multiple matches with replaceAll=false):**

```json
{
  "success": false,
  "path": "meeting-notes.md",
  "message": "Found 3 occurrences of the string. Use replaceAll=true to replace all occurrences, or provide a more specific string to match exactly one occurrence.",
  "matchCount": 3
}
```

### `list_directory`

List files and directories in the vault.

Note: this includes non-note filenames (for example `pdf`, `png`, `jpg`) so AI assistants can see vault structure, but note tools like `read_note` and `write_note` still operate on note files only (`.md`, `.markdown`, `.txt`, `.base`, `.canvas`).

**Request:**

```json
{
  "name": "list_directory",
  "arguments": {
    "path": "Projects",
    "prettyPrint": false
  }
}
```

**Compact response:**

```json
{
  "dirs": ["AI-Tools", "Web-Development"],
  "files": ["project-template.md", "roadmap.md"]
}
```

### `delete_note`

Delete a note from the vault (requires confirmation for safety).

**Request:**

```json
{
  "name": "delete_note",
  "arguments": {
    "path": "old-draft.md",
    "confirmPath": "old-draft.md",
    "trashMode": "local"
  }
}
```

**Response (Success):**

```json
{
  "success": true,
  "path": "old-draft.md",
  "message": "Successfully moved note to vault trash: old-draft.md"
}
```

**Trash modes:**
- `none` (default): permanent delete
- `local`: move to `.trash` inside the vault, preserving folder structure
- `system`: move to the OS trash/recycle bin

**Response (Confirmation Failed):**

```json
{
  "success": false,
  "path": "old-draft.md",
  "message": "Deletion cancelled: confirmation path does not match. For safety, both 'path' and 'confirmPath' must be identical."
}
```

**Confirmation:** `confirmPath` must exactly match `path` before deletion proceeds.

### `get_frontmatter`

Extract only the frontmatter from a note without reading the full content.

**Request:**

```json
{
  "name": "get_frontmatter",
  "arguments": {
    "path": "project-ideas.md",
    "prettyPrint": false
  }
}
```

**Compact response, returning frontmatter directly:**

```json
{
  "title": "Project Ideas",
  "tags": ["projects", "brainstorming"],
  "created": "2023-01-15T10:30:00.000Z"
}
```

### `manage_tags`

Add, remove, or list tags in a note. Tags are managed in the frontmatter and inline tags are detected.

**Request (List Tags):**

```json
{
  "name": "manage_tags",
  "arguments": {
    "path": "research-notes.md",
    "operation": "list"
  }
}
```

**Request (Add Tags):**

```json
{
  "name": "manage_tags",
  "arguments": {
    "path": "research-notes.md",
    "operation": "add",
    "tags": ["machine-learning", "ai", "important"]
  }
}
```

**Request (Remove Tags):**

```json
{
  "name": "manage_tags",
  "arguments": {
    "path": "research-notes.md",
    "operation": "remove",
    "tags": ["draft", "temporary"]
  }
}
```

**Response:**

```json
{
  "path": "research-notes.md",
  "operation": "add",
  "tags": ["research", "ai", "machine-learning", "important"],
  "success": true,
  "message": "Successfully added tags"
}
```

### `search_notes`

Search for notes in the vault by content or frontmatter with multi-word matching and BM25 relevance reranking.

**Request:**

```json
{
  "name": "search_notes",
  "arguments": {
    "query": "machine learning",
    "limit": 5,
    "searchContent": true,
    "searchFrontmatter": false,
    "caseSensitive": false,
    "prettyPrint": false
  }
}
```

**Compact response:**

```json
[
  {
    "p": "ai-research.md",
    "t": "AI Research Notes",
    "ex": "...machine learning...",
    "mc": 2,
    "ln": 15,
    "uri": "obsidian://open?path=%2FUsers%2Fme%2FMyVault%2Fai-research"
  }
]
```

**Field names:**

- `p` = path
- `t` = title
- `ex` = excerpt (21 chars context)
- `mc` = match count
- `ln` = line number
- `uri` = Obsidian deep link for quick opening

### `move_note`

Move or rename a note in the vault (`.md`, `.markdown`, `.txt`, `.base`, `.canvas`).

**Request:**

```json
{
  "name": "move_note",
  "arguments": {
    "oldPath": "drafts/article.md",
    "newPath": "published/article.md",
    "overwrite": false
  }
}
```

**Response:**

```json
{
  "success": true,
  "oldPath": "drafts/article.md",
  "newPath": "published/article.md",
  "message": "Successfully moved note from drafts/article.md to published/article.md. 1 note still links to the old path (linkedFrom).",
  "linkedFrom": ["Index.md"]
}
```

Set `"updateLinks": true` to repair unambiguous wikilinks after the move. `linksUpdated` lists changed notes, `linkedFrom` lists notes still needing repair, and `linkUpdateFailures` lists failed edits. If the move succeeded, repair those notes separately rather than retrying the move. An incomplete scan prevents all rewrites. External notes are never modified.

By default, `move_note` reports wikilinks without rewriting them. In this example, `[[drafts/article]]` needs repair, but `[[article]]` still works. `linkedFrom` lists each affected Markdown file once. `ambiguousLinksSkipped` lists files with bare links that could refer to another note of the same name.

The scan skips excluded subtrees and symlinks. `backlinkScanIncomplete: true` means the move succeeded but the scan could not check every eligible file. Results may be partial.

### `move_file`

Move or rename any file in the vault with binary-safe file operations (file-only; not recursive directory moves). For safety, this tool requires confirmation of both source and destination paths.

**Request:**

```json
{
  "name": "move_file",
  "arguments": {
    "oldPath": "Miro/attachments/Pasted image 20250812140124.png",
    "newPath": "assets/images/Pasted image 20250812140124.png",
    "confirmOldPath": "Miro/attachments/Pasted image 20250812140124.png",
    "confirmNewPath": "assets/images/Pasted image 20250812140124.png",
    "overwrite": false
  }
}
```

**Response:**

```json
{
  "success": true,
  "oldPath": "Miro/attachments/Pasted image 20250812140124.png",
  "newPath": "assets/images/Pasted image 20250812140124.png",
  "message": "Successfully moved file from Miro/attachments/Pasted image 20250812140124.png to assets/images/Pasted image 20250812140124.png"
}
```

**Confirmation:** `confirmOldPath` must match `oldPath`, and `confirmNewPath` must match `newPath`.

### `read_multiple_notes`

Read multiple notes in a batch (maximum 10 files).

**Request:**

```json
{
  "name": "read_multiple_notes",
  "arguments": {
    "paths": ["note1.md", "note2.md", "note3.md"],
    "includeContent": true,
    "includeFrontmatter": true,
    "prettyPrint": false
  }
}
```

**Compact response:**

```json
{
  "ok": [
    {
      "path": "note1.md",
      "frontmatter": { "title": "Note 1" },
      "content": "# Note 1\n\nContent here..."
    }
  ],
  "err": [{ "path": "note2.md", "error": "File not found" }]
}
```

**Field names:**

- `ok` = successful reads
- `err` = failed reads

### `update_frontmatter`

Update frontmatter of a note without changing content.

**Request:**

```json
{
  "name": "update_frontmatter",
  "arguments": {
    "path": "research-note.md",
    "frontmatter": {
      "status": "completed",
      "updated": "2025-09-23"
    },
    "merge": true
  }
}
```

**Response:**

```json
{
  "message": "Successfully updated frontmatter for: research-note.md"
}
```

### `get_notes_info`

Get metadata for notes without reading full content.

**Request:**

```json
{
  "name": "get_notes_info",
  "arguments": {
    "paths": ["note1.md", "note2.md"],
    "prettyPrint": false
  }
}
```

**Compact response, returning an array directly:**

```json
[
  {
    "path": "note1.md",
    "size": 1024,
    "modified": 1695456000000,
    "hasFrontmatter": true
  },
  { "path": "note2.md", "error": "File not found: note2.md" }
]
```

Each requested path gets one entry. A path that is missing or access-denied comes back as `{ path, error }` instead of metadata.

### `get_vault_stats`

Get high-level vault statistics without reading note contents.

**Request:**

```json
{
  "name": "get_vault_stats",
  "arguments": {
    "recentCount": 5,
    "prettyPrint": false
  }
}
```

**Compact response:**

```json
{
  "notes": 1248,
  "folders": 76,
  "size": 18349210,
  "recent": [
    {
      "path": "Daily/2026-02-27.md",
      "modified": 1772188800000,
      "size": 2814
    }
  ]
}
```

### `list_all_tags`

List every tag in the vault with its count, from frontmatter `tags` and inline `#hashtags`, sorted by count. Both parameters are optional. `minCount` drops tags used fewer times than the given number. `limit` keeps only the first N tags after that. Each must be a positive integer. Leave both out to get every tag.

**Request:**

```json
{
  "name": "list_all_tags",
  "arguments": {
    "minCount": 2,
    "limit": 20,
    "prettyPrint": false
  }
}
```

**Response:**

```json
[{"tag": "project", "count": 12}, {"tag": "status/active", "count": 5}]
```

## Security boundaries

MCPVault applies these checks before file operations:

### Path Security

- **Path Traversal Protection:** Direct traversal and absolute paths outside the vault are blocked
- **Relative Path Enforcement:** Paths are normalized and restricted to the vault directory
- **Symbolic Link Safety:** External targets are blocked by default. `--follow-symlinks` allows access through vault links while retaining restricted-path and note-extension checks

### File Filtering

- **Automatic Exclusions:** `.obsidian`, `.git`, `node_modules`, and system files are filtered
- **Extension Whitelist:** Only `.md`, `.markdown`, `.txt`, `.base`, and `.canvas` files are accessible by default
- **Hidden File Protection:** Dot files and system directories are automatically excluded

### Content Validation

- **YAML Frontmatter Validation:** Frontmatter is parsed and validated before writing
- **Function/Symbol Prevention:** Dangerous JavaScript objects are blocked from frontmatter
- **Data Type Checking:** Only safe data types (strings, numbers, arrays, objects) allowed

### Best Practices

- **Least Privilege:** Server only accesses the specified vault directory
- **Read-Only Mode:** Run with `--read-only` for sensitive vaults; mutating tools are hidden and rejected
- **Backup Recommended:** Always backup your vault before using write operations
- **Network Isolation:** Server uses stdio transport (no network exposure)

### What's NOT Protected

- **File Content:** The server can read/write any allowed file content
- **Vault Structure:** Directory structure is visible to AI assistants
- **File Metadata:** Creation times, file sizes, etc. are accessible

Only grant write access to clients and conversations you trust. Use `--read-only` when the client does not need to modify notes.

## Architecture

- `server.ts` - MCP server entry point
- `src/cli.ts` - CLI option parsing for vault path, read-only mode, and default exclusions
- `src/createServer.ts` - MCP tool registration, request routing, and discovery defaults
- `src/frontmatter.ts` - YAML frontmatter handling with gray-matter, preserving formatting and CRLF line endings; executable JavaScript frontmatter stays inert as note content
- `src/filesystem.ts` - File operations with path validation
- `src/pathfilter.ts` - Directory and file filtering
- `src/search.ts` - Note search functionality with content and frontmatter support
- `src/uri.ts` - Obsidian URI generation for deep links
- `src/types.ts` - TypeScript type definitions
- `scripts/release.mjs` - Repository release command with readiness checks and explicit publishing authorization

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and add tests
4. Ensure all tests pass: `npm test`
5. Submit a pull request

Maintainers: run `npm run release` from prepared `main` to create the GitHub Release that triggers npm publishing. Add `-- --yes` for approved automation, or `-- --check` for a read-only preview. See [RELEASING.md](https://github.com/bitbonsai/mcpvault/blob/HEAD/RELEASING.md).

## License

MIT
