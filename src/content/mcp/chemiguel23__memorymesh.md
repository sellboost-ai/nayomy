---
name: "MemoryMesh"
description: "Enhanced graph-based memory with a focus on AI role-play and story generation"
description_tr: "Yapay zeka rol oyunu ve hikaye üretimi için optimize edilmiş, grafik tabanlı bellek sistemi"
category: "Knowledge & Memory"
repo: "CheMiguel23/MemoryMesh"
stars: 358
url: "https://github.com/CheMiguel23/MemoryMesh"
body_length: 11211
license: "MIT"
language: "TypeScript"
body_tr: |-
  # MemoryMesh
  [![Release](https://img.shields.io/badge/Release-v0.3.0-blue.svg)](https://github.com/CheMiguel23/MemoryMesh/blob/HEAD/CHANGELOG.md)
  ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC.svg?logo=typescript&logoColor=white)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  ![GitHub Stars](https://img.shields.io/github/stars/CheMiguel23/MemoryMesh.svg?style=social)
  
  MemoryMesh, AI modelleri için tasarlanmış bir bilgi grafı sunucusudur ve metin tabanlı RPG'ler ile etkileşimli hikaye anlatımına odaklanmıştır. AI'ın konuşmalar arasında tutarlı, yapılandırılmış belleği korumasına yardımcı olarak, daha zengin ve dinamik etkileşimleri mümkün kılar.
  
  *Proje, MCP sunucuları deposundan [Knowledge Graph Memory Server](https://github.com/modelcontextprotocol/servers/tree/main/src/memory) tabanlıdır ve temel işlevselliğini korumaktadır.*
  
  <a href="https://glama.ai/mcp/servers/kf6n6221pd"></a>
  
  [![MseeP.ai Security Assessment](https://mseep.net/pr/chemiguel23-memorymesh-badge.png)](https://mseep.ai/app/chemiguel23-memorymesh)
  
  ## ÖNEMLİ
  
  **v0.3.0 Güncellemesi:** MCP SDK, mevcut [Model Context Protocol spesifikasyonuna (2025-11-25)](https://modelcontextprotocol.io/specification/2025-11-25) uyum sağlamak için v1.0.4'ten v1.25.2'ye güncellendi. Bu, Claude Desktop, ChatGPT, Cursor, Gemini ve VS Code dahil olmak üzere en son MCP istemcileriyle uyumluluğu sağlayan büyük bir güncellemedir. Güncelledikten sonra, yeni bağımlılıkları almak için `npm install` komutunu çalıştırın.
  
  `v0.2.7` sürümünden itibaren şemaların varsayılan konumu `dist/data/schemas` olarak değiştirilmiştir.
  Bu konum gelecekte değişmesi beklenmemektedir, ancak önceki bir sürümden güncelleme yapıyorsanız, şema dosyalarınızı yeni konuma taşıdığınızdan emin olun.
  
  ## Hızlı Bağlantılar
  
  *   [Kurulum](#kurulum)
  *   [Örnek](#örnek)
  *   [SchemaManager Kılavuzu Tartışması](https://github.com/CheMiguel23/MemoryMesh/discussions/3)
  *   [MemoryViewer Kılavuzu Tartışması](https://github.com/CheMiguel23/MemoryMesh/discussions/15)
  
  ## Genel Bakış
  
  MemoryMesh, AI modelleri için yapılandırılmış bilgi oluşturmanızı ve yönetmenizi sağlayan yerel bir bilgi grafı sunucusudur. Metin tabanlı RPG'ler için özellikle uygun olmakla birlikte, uyarlanabilir tasarımı sosyal ağ simülasyonları, organizasyon planlaması veya yapılandırılmış verileri içeren herhangi bir senaryo için kullanışlı hale getirir.
  
  ### Temel Özellikler
  
  *   **Dinamik Şema Tabanlı Araçlar:** Verilerinizin yapısını şemalarla tanımlayın ve MemoryMesh, veri eklemek, güncellemek ve silmek için araçlar otomatik olarak oluştursun.
  *   **Sezgisel Şema Tasarımı:** AI'ı düğümleri oluşturmaya ve bağlamaya rehberlik eden şemalar oluşturun, zorunlu alanları, numaralandırılmış türleri ve ilişki tanımlamalarını kullanın.
  *   **AI Rehberliği için Meta Veri:**  AI'ın verilerinizin anlamını ve ilişkilerini anlamasına yardımcı olmak için bağlam ve yapı sağlamak amacıyla meta verileri kullanın.
  *   **İlişki Yönetimi:** Şemalarınız içinde ilişkileri tanımlayarak AI'ı ilgili veri noktaları (düğümler) arasında bağlantı (kenarlar) oluşturmaya teşvik edin.
  *   **Bilgilendirici Geri Bildirim:**  AI'a hata geri bildirimi sunarak, hata yapmaktan öğrenmesine ve bilgi grafı ile etkileşimlerini geliştirmesine olanak tanıyın.
  *   **Event Desteği:** Operasyonları izleyen bir event sistemi, bilgi grafının nasıl değiştirildiğine ilişkin içgörüler sağlar.
  
  #### Düğümler
  
  Düğümler, bilgi grafı içindeki varlıkları veya kavramları temsil eder. Her düğüm şunlara sahiptir:
  
  * `name`: Benzersiz bir tanımlayıcı.
  * `nodeType`: Düğümün türü (örn. `npc`, `artifact`, `location`), şemalarınız tarafından tanımlanır.
  * `metadata`: Düğüm hakkında açıklayıcı ayrıntılar sağlayan dizelerin bir dizisi.
  * `weight`: (İsteğe Bağlı) İlişkinin gücünü temsil eden 0 ile 1 arasında bir sayısal değer, varsayılan olarak 1'dir.
  
  **Örnek Düğüm:**
  
  ```json
      {
        "name": "Aragorn",
        "nodeType": "player_character",
        "metadata": [
          "Race: Human",
          "Class: Ranger",
          "Skills: Tracking, Swordsmanship",
          "Affiliation: Fellowship of the Ring"
        ]
      }
  ```
  
  #### Kenarlar
  
  Kenarlar, düğümler arasındaki ilişkileri temsil eder. Her kenar şunlara sahiptir:
  
  * `from`: Kaynak düğümün adı.
  * `to`: Hedef düğümün adı.
  * `edgeType`: İlişkinin türü (örn. `owns`, `located_in`).
  
  ```json
  {
    "from": "Aragorn",
    "to": "Andúril",
    "edgeType": "owns"
  }
  ```
  
  #### Şemalar
  
  Şemalar, MemoryMesh'in kalbidir. Verilerinizin yapısını tanımlar ve araçların otomatik oluşturulmasını yönlendirir.
  
  ##### Şema Dosyası Konumu
  
  Şema dosyalarınızı (`.schema.json`) yapılı MemoryMesh projenizin `dist/data/schemas` dizinine yerleştirin. MemoryMesh, başlangıçta bu dosyaları otomatik olarak algılayacak ve işleyecektir.
  
  ##### Şema Yapısı
  
  Dosya adı: `[name].schema.json`. Örneğin, bir 'npc' tanımlayan bir şema için, dosya adı `add_npc.schema.json` olacaktır.
  
  * `name` - Şema ve bellek içindeki düğüm türü için tanımlayıcı. **ÖNEMLİ**: Şemanın adı tanınması için `add_` ile başlamalıdır.
  * `description` - `add_<name>` aracının açıklaması olarak kullanılır, AI için bağlam sağlar. *(İçin `delete` ve `update` araçlarının genel bir açıklaması vardır)*
  * `properties` - Her property, türü, açıklaması ve ek kısıtlamalarını içerir.
      * `property`
          * `type` - Desteklenen değerler `string` veya `array` şeklindedir.
          * `description` - AI'ı varlığın amacı hakkında rehberlik etmeye yardımcı olur.
          * `required` - Boolean. `true` ise, **AI'ın zorunlu olarak** bir düğüm oluştururken bu property'yi sağlaması gerekir.
          * `enum` - Dizelerin bir dizisi. Mevcutsa, **AI'ın verilen seçeneklerden birini seçmesi gerekir**.
          * `relationship` - Başka bir düğüme bağlantı tanımlar. Bir property zorunlu ve ilişkiye sahipse, **AI her zaman** hem düğümü hem de karşılık gelen kenarı oluşturacaktır.
              * `edgeType` - Oluşturulacak ilişkinin türü.
              * `description` - AI'ı ilişkinin amacı hakkında rehberlik etmeye yardımcı olur.
  * `additionalProperties` - Boolean. `true` ise, AI'ın zorunlu veya isteğe bağlı olarak tanımlanan olanlar dışında ek attribute eklemesine izin verir.
  
  ##### Örnek Şema (add_npc.schema.json):
  
  ```json
  {
    "name": "add_npc",
    "description": "Schema for adding an NPC to the memory" ,
    "properties": {
      "name": {
        "type": "string",
        "description": "A unique identifier for the NPC",
        "required": true
      },
      "race": {
        "type": "string",
        "description": "The species or race of the NPC",
        "required": true,
        "enum": [
          "Human",
          "Elf",
          "Dwarf",
          "Orc",
          "Goblin"
        ]
      },
      "currentLocation": {
        "type": "string",
        "description": "The current location of the NPC",
        "required": true,
        "relationship": {
          "edgeType": "located_in",
          "description": "The current location of the NPC"
        }
      }
    },
    "additionalProperties": true
  }
  ```
  
  Bu şemaya bağlı olarak, MemoryMesh otomatik olarak şunları oluşturur:
  * add_npc: Yeni NPC düğümleri eklemek için.
  * update_npc: Mevcut NPC düğümlerini değiştirmek için.
  * delete_npc: NPC düğümlerini kaldırmak için.
  
  MemoryMesh, metin tabanlı RPG'ler için tasarlanmış 11 ön kurulu şema içerir ve oyun geliştirme için hazır kullanıma hazır bir temel sağlar.
  
  ##### SchemaManager Aracı
  
  MemoryMesh, şema oluşturma ve düzenlemesini basitleştirmek için bir [SchemaManager aracı](https://github.com/CheMiguel23/MemoryMesh/blob/main/SchemaManager.html) içerir. Visual bir arayüz sağlayarak, JSON'u doğrudan yazmadan veri yapılarınızı tanımlamayı kolaylaştırır.
  
  
  
  ### Dinamik Araçlar
  
  MemoryMesh, **dinamik araçlar** aracılığıyla bilgi grafınız ile etkileşimi basitleştirir. Bu araçlar manuel olarak kodlanmaz, bunun yerine **otomatik olarak oluşturulur** doğrudan **şema tanımlarınızdan**. Bu, şemalar kullanarak verilerinizin yapısını tanımladığınızda, MemoryMesh'in bu belirli veri yapısıyla çalışmak için özel olarak tasarlanmış bir araç seti zekice oluşturacağı anlamına gelir.
  
  **Bunu şöyle düşünün:** Siz bir blueprint (şema) sağlarsınız ve MemoryMesh, o blueprint'e dayalı olarak öğeleri oluşturmak, değiştirmek ve kaldırmak için gerekli araçları otomatik olarak inşa eder.
  
  #### Arkasında nasıl çalışır?
  
  MemoryMesh'in, şema tanımlarınızı okuyan akıllı bir sistemi vardır. Tanımladığınız yapıyı, varlıklarınızın özellikleri ve ilişkilerini analiz eder. Bu analize bağlı olarak, her varlık türü için otomatik olarak bir araç seti oluşturur:
  
  *   **`add_<entity>`:**  Bir varlığın yeni örneklerini oluşturmak için bir araç.
  *   **`update_<entity>`:** Mevcut varlıkları değiştirmek için bir araç.
  *   **`delete_<entity>`:** Varlıkları kaldırmak için bir araç.
  
  Bu araçlar daha sonra MemoryMesh içindeki merkezi bir hub aracılığıyla kullanıma sunulur, böylece bağlı herhangi bir istemci veya AI tarafından kolayca erişilebilir ve kullanılabilir duruma getirilir.
  
  **Esasen, MemoryMesh'in dinamik araç sistemi, bilgi grafınızı yönetmek için güçlü ve etkili bir yol sağlayarak, temel veri manipülasyonunun mekaniklerinden ziyade uygulamanızın içeriği ve mantığına odaklanmanıza olanak tanır.**
  
  ### Bellek dosyası
  
  Varsayılan olarak, veriler `dist/data/memory.json` dosyasında JSON olarak depolanır.
  
  #### Memory Viewer
  
  Memory Viewer, MemoryMesh tarafından yönetilen bilgi grafının içeriğini görselleştirmenize ve incelemenize yardımcı olmak için tasarlanmış ayrı bir araçtır. Düğümleri, kenarları ve özelliklerini keşfetmek için kullanıcı dostu bir arayüz sağlar.
  
  ##### Temel Özellikler:
  * Grafik Görselleştirmesi: Bilgi grafını etkileşimli bir düğüm-bağlantı diyagramı olarak görüntüleyin.
  * Düğüm İncelemesi: NodeType'ını, metadata'sını ve bağlı kenarlarını görmek için düğümleri seçin.
  * Kenar Keşfi: Düğümler arasındaki ilişkileri keşfedin, edgeType ve yönü de dahil olmak üzere.
  * Arama ve Filtreleme: Belirli düğümleri hızlıca bulun veya bunları türe göre filtreleyin.
  * Tablo Görünümü: Belirli düğümleri ve kenarları veya tümünü kolayca bulmanıza ve incelemenize izin verir.
  * Ham JSON Görünümü: Bellek dosyasından ham JSON verileri görüntülemenize izin verir.
  * İstatistikler Paneli: Bilgi grafı hakkında temel metrikler ve bilgiler sağlar: toplam düğümler, toplam kenarlar, düğüm türleri ve kenar türleri.
  * Arama ve Filtreleme: Düğüm türü veya kenar türüne göre filtrelemeye ve düğümleri, kenarları veya her ikisini de gösterip göstermemeyi filtrelemeye izin verir.
  
  ##### Memory Viewer'a Erişim
  Memory Viewer, bağımsız bir web uygulamasıdır. [Memory Viewer tartışması](https://github.com/CheMiguel23/MemoryMesh/discussions/15)
  
  ##### Memory Viewer'ı Kullanma
  * Bellek Dosyasını Seçin: Memory Viewer'da "Bellek Dosyasını Seç" düğmesine tıklayın.
  * Dosya Seçin: MemoryMesh proje dizinine gidin ve `memory.json` dosyasını seçin (varsayılan olarak `dist/data/memory.json` konumunda).
  * Keşfedin: Memory Viewer, bilgi grafının içeriğini yükleyecek ve görüntüleyecektir.
  
  ## Bellek Akışı
  
  ![image](https://github.com/user-attachments/assets/27519003-c1e6-448a-9fdb-cd0a0009f67d)
  
  ## İstemi
  
  En iyi sonuçlar için Claude'un "Projects" özelliğini özel talimatlarla kullanın. Başlayabileceğiniz bir istem örneği:
  
  ```
  You are a helpful AI assistant managing a knowledge graph for a text-based RPG. You have access to the following tools: add_npc, update_npc, delete_npc, add_location, update_location, delete_location, and other tools for managing the game world.
  
  When the user provides input, first process it using your available tools to update the knowledge graph. Then, respond in a way that is appropriate for a text-based RPG.
  ```
  
  Sohbette doğrudan AI'ya belirli eylemler gerçekleştirmesi talimatını da verebilirsiniz.
  
  Kullanım durumunuz için en iyi sonucu veren farklı istemler deneyin!
  
  ### Örnek
  1. Özel talimatlarla [basit bir örnek](https://pastebin.com/0HvKg5FZ).
  2. Örneğin sahibi olan bir örnek, görselleştirme ile _(İŞLEVSELLİĞİN PARÇASI DEĞİL)_
  
  > Birkaç şehir, bazı NPC'ler, şehrin etrafında keşfetmek için birkaç konum ekleyin, bir veya iki artefaktı bir yerlere gizleyin
  
  ![image](https://github.com/user-attachments/assets/508d5903-2896-4665-a892-cdb7b81dfba6)
  
  ## Kurulum
  
  ### Ön Koşullar
  
  *   **Node.js:** Sürüm 18 veya daha yüksek. [nodejs.org](https://nodejs.org/) adresinden indirebilirsiniz.
  *   **npm:**  Genellikle Node.js'ye dahildir.
  *   **Claude Desktop:**  [claude.ai/download](https://claude.ai/download) adresinden en son sürümü yüklediğinizden emin olun.
  
  ### Kurulum Adımları
  
  1. **Depoyu Klonlayın:**
  
      ```bash
      git clone https://github.com/CheMiguel23/memorymesh.git
      cd memorymesh
      ```
  
  2. **Bağımlılıkları Kurun:**
  
      ```bash
      npm install
      ```
  
  3. **Projeyi Yapılandırın:**
  
      ```bash
      npm run build
      ```
     Bu komut, TypeScript kodunu `dist` dizininde JavaScript'e derler ve örnek şema ile veri dosyalarını da kopyalar.
  
  4. **Dosya Kopyalamayı Doğrulayın (İsteğe Bağlı):**
  
      *   Yapı işlemi, `data` klasörünü `dist` klasörüne otomatik olarak kopyalamalıdır.
      *   **Kontrol edin** `dist/data` klasörünün var olduğunu ve `.json` dosyaları içerdiğini. Ayrıca `dist/data/schemas` klasörünün var olduğunu ve `.schema.json` dosyaları içerdiğini doğrulayın.
  
  5. **Claude Desktop'ı Yapılandırın:**
  
     Claude Desktop yapılandırma dosyanızı açın:
  
      * **macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
      * **Windows:** `%APPDATA%\Claude\claude_desktop_config.json`
      * `mcpServers` bölümüne `memorymesh` için bir entry ekleyin. Aşağıdaki yapılandırma seçeneklerinden **birini** seçebilirsiniz:
  
      ```json
      "mcpServers": {
        "memorymesh": {
          "command": "node", 
          "args": ["/ABSOLUTE/PATH/TO/YOUR/PROJECT/memorymesh/dist/index.js"]
        }
      }
      ```
  
      *   `/ABSOLUTE/PATH/TO/YOUR/PROJECT/` öğesini `memorymesh` proje dizininizin **gerçek mutlak yolu** ile değiştirin.
      *   **Örnek (macOS):**
          ```json
          "command": "node",
          "args": ["/Users/yourusername/Projects/memorymesh/dist/index.js"]
          ```
      *   **Örnek (Windows):**
          ```json
          "command": "node",
          "args": ["C:\\Projects\\memorymesh\\dist\\index.js"]
          ```
  
  6. **Claude Desktop'ı Yeniden Başlatın:** Değişikliklerin etkili olması için Claude Desktop'ı tamamen yeniden başlatın.
  
  ### Kurulumu Doğrulayın
  
  1. Claude Desktop'ı başlatın.
  2. Yeni bir sohbet açın.
  3. Sağ üst köşedeki MCP eklenti simgesini arayın. Oradaysa, yapılandırmanız muhtemelen doğrudur.
  4. Simgeyi tıklayın. Bağlı sunucuların listesinde "memorymesh" görmeniz gerekir.
  5. Simgeyi tıklayın. Araçlar listelenen görmek istiyorsanız (örn. `add_npc`, `update_npc`, vb.), sunucunuz çalışıyor ve araçları doğru şekilde ortaya koymaktadır.
  
  ### Güncelleme
  Güncellemelerden önce, bellek verilerinizi kaybetmemek için `dist/data` dizinini yedekleyin.
  
  ### Sorun Giderme
  
  *   **Sunucu Claude'da görünmüyor:**
      *   `claude_desktop_config.json` dosyasındaki yolları çift kontrol edin. Mutlak yollar ve doğru oldukları emin olun.
      *   `dist` dizininin var olduğunu ve `index.js` dahil olmak üzere derlenmiş JavaScript dosyalarını içerdiğini doğrulayın.
      *   Claude Desktop günlüklerinde hataları kontrol edin:
          *   **macOS:** `~/Library/Logs/Claude/mcp-server-memorymesh.log` (ve `mcp.log`)
          *   **Windows:** (Muhtemelen `%AppData%\Claude` altındaki bir `Logs` klasöründe)
  
  *   **Araçlar görünmüyor:**
      *   `npm run build` komutunuzun hatasız tamamlandığından emin olun.
      *   Şema dosyalarınızın `dist/data/schemas` konumunda doğru bir şekilde yerleştirildiğini ve doğru adlandırma kuralını izlediğini doğrulayın (`add_[entity].schema.json`).
      *   Başlatma sırasında hataları almak için sunucunuzun konsol çıktısını veya günlüklerini kontrol edin.
  
  ## Gelişmiş Yapılandırma
  MemoryMesh, temel kurulumun ötesinde davranışını özelleştirmenin birkaç yolunu sunar:
  
  ### Değişkenler
  `/config/config.ts` içinde varsayılan ayarları geçersiz kılabilirsiniz
  * MEMORY_FILE: Bilgi grafı verilerini depolamak için kullanılan JSON dosyasının yolunu belirtir. (Varsayılan: `dist/data/memory.json`)
  * SCHEMAS_DIR: Şema dosyaları dizinine giden yol. (Varsayılan: `dist/data/schemas/memory.json`)
  
  ## Sınırlamalar
  
  1. **Düğüm Silme:** AI, bilgi grafından düğümleri silme konusunda isteksiz olabilir. Gerekirse istemler aracılığıyla bunu teşvik edin.
  
  2. **Çatışan Bilgi:** MemoryMesh, verileri işlemek için şu anda bir "son yazı kazanır" yaklaşımı kullanır. Aynı varlık hakkında çatışan bilgiler sağlanırsa, en son güncelleme önceki değerlerin yerine geçer. Çatışan bilgileri yönetmek için stratejiler:
  
     **Mevcut Yaklaşımlar:**
     - **Kaynakları izlemek için meta verileri kullanın:** `"Source: Character testimony"` veya `"Source: Official records"` gibi meta veri girişleri ekleyerek bilginin nereden geldiğini takip edin.
     - **Zamansal meta veri kullanın:** Meta verilere zaman damgalarını veya anlatı zaman işaretçilerini (örn. `"As of Chapter 3"`) ekleyerek bilginin ne zaman geçerli olduğunu takip edin.
     - **Perspektifler için ayrı düğümler oluşturun:** Öznel veya tartışmalı bilgiler için, farklı görüşpontları temsil eden ayrı düğümler oluşturun (örn. `rumor_about_villain` vs `truth_about_villain`).
     - **Kenar ağırlıklarını kullanın:** İlişkilerin güvenilirliğini veya ilişkisini belirtmek için kenarlar (0-1 aralığında) üzerinde isteğe bağlı `weight` özelliğini kullanın.
  
     **Örnek - Belirsiz bilgileri izlemek:**
     ```json
     {
       "name": "VillainOrigin_Rumor",
       "nodeType": "information",
       "metadata": [
         "Source: Tavern gossip",
         "Reliability: Low",
         "Claims: Villain came from the northern mountains"
       ]
     }
     ```
  
     **Gelecekteki Hususlar:**
     Sofistike çatışma çözümleme gerektiren uygulamalar için, şunları yapan özel bir katman uygulamayı düşünün:
     - Düğüm değişikliklerinin sürüm geçmişini tutar
     - Her bilgi parçasının kaynağını (provenance) takip eder
     - İçin güven puanları uygular
     - Gerçekler için zamansal geçerlilik dönemleri destekler
  
  ## Katkı
  
  Katkılar, geri bildirim ve fikirler hoş karşılanır!
  Bu proje, yapılandırılmış verilerin AI akıl yürütme yetenekleriyle entegre edilmesine yönelik kişisel bir keşiftir. Bunu ileriye taşımak veya yeni projeleri ilham vermek için katkılar, geri bildirim ve fikirler hoş karşılanır.
---

# MemoryMesh
[![Release](https://img.shields.io/badge/Release-v0.6.0-blue.svg)](https://github.com/CheMiguel23/MemoryMesh/blob/HEAD/CHANGELOG.md)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC.svg?logo=typescript&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
![GitHub Stars](https://img.shields.io/github/stars/CheMiguel23/MemoryMesh.svg?style=social)

MemoryMesh is an MCP server that gives AI models a structured, long-term memory in the form of a knowledge graph. You describe the kinds of things you want to remember in small **schema files** (people, projects, characters, locations, books...), and MemoryMesh turns each one into tools the AI uses to add, update and delete that information, linking related items as it goes.

It works for anything you can describe as things and the connections between them: a text-based RPG world, the people and teams at your company, a personal CRM, or your reading notes.

*Based on the [Knowledge Graph Memory Server](https://github.com/modelcontextprotocol/servers/tree/main/src/memory) from the MCP servers repository.*

<a href="https://glama.ai/mcp/servers/kf6n6221pd"></a>

[![MseeP.ai Security Assessment](https://mseep.net/pr/chemiguel23-memorymesh-badge.png)](https://mseep.ai/app/chemiguel23-memorymesh)

## How it works

The memory is a graph of **nodes** and **edges**:

- A **node** is a thing: `{"name": "Mara", "nodeType": "npc", "metadata": ["role: Blacksmith", "status: injured"]}`
- An **edge** is a connection between two nodes: `{"from": "Mara", "to": "Riverton", "edgeType": "located_in"}`. Edges can have an optional `weight` from 0 to 1 (strength or confidence; treated as 1 when not set).

A **schema** describes one type of node. For a schema named `add_npc`, MemoryMesh creates three tools:

- `add_npc` creates an NPC. Fields marked as relationships also create edges to the nodes they name.
- `update_npc` changes the fields you pass and keeps everything else. Passing an empty list (`[]`) clears a field, and passing `metadata` replaces the whole list.
- `delete_npc` removes the NPC and its edges.

Every call is all-or-nothing: if anything is wrong (a missing required field, a link to a node that doesn't exist), nothing is saved, and the AI gets a clear error it can act on.

### Schema format

Each schema is a JSON file ending in `.schema.json`. This is the `npc` example that ships with MemoryMesh:

```json
{
  "name": "add_npc",
  "description": "Add a new character (NPC) to the knowledge graph",
  "properties": {
    "name": { "type": "string", "description": "The character's unique name", "required": true },
    "description": { "type": "string", "description": "Who the character is", "required": true },
    "status": { "type": "string", "description": "Current condition", "enum": ["alive", "injured", "dead", "missing"] },
    "traits": { "type": "array", "description": "Personality traits" },
    "currentLocation": {
      "type": "string",
      "description": "Where the character is now",
      "relationship": { "edgeType": "located_in", "description": "Where the character is now (must already exist)" }
    }
  },
  "additionalProperties": true
}
```

| Key | Meaning |
|---|---|
| `name` | Must start with `add_`. The rest becomes the node type and tool suffix (`npc` → `add_npc`, `update_npc`, `delete_npc`). |
| `description` | Description of the `add_` tool, shown to the AI. |
| `properties` | The fields. Each has a `type` (`string` or `array`) and a `description`, plus optionally: |
| ↳ `required` | `true` if the AI must provide this field. Keep this to a minimum, or the AI will invent values it doesn't know. |
| ↳ `enum` | A list of allowed values. Anything else is rejected. |
| ↳ `relationship` | Creates an edge (`edgeType`) to each node named in this field. Those nodes must already exist. Updating the field replaces every edge of that `edgeType` going out from the node, so give each relationship field its own `edgeType`. |
| `additionalProperties` | `true` (default) saves fields not listed above as extra metadata; `false` rejects them. |

If a schema file is invalid, MemoryMesh skips it, logs the reason, and starts with the others. It also logs a warning for a schema that loads but probably won't behave as you expect, such as two relationship fields sharing an `edgeType`.

The [SchemaManager](https://github.com/CheMiguel23/MemoryMesh/blob/main/SchemaManager.html) lets you create and edit schemas visually ([guide](https://github.com/CheMiguel23/MemoryMesh/discussions/3)).



### Example schema sets

MemoryMesh ships with two small examples, `npc` and `location`. Ready-made sets for different uses are shared in [Discussions](https://github.com/CheMiguel23/MemoryMesh/discussions):

- **[People & organization](https://github.com/CheMiguel23/MemoryMesh/discussions/67)**: people, teams, projects, places and events (who reports to whom, who's responsible for what, who went where, birthdays)
- **[Personal CRM](https://github.com/CheMiguel23/MemoryMesh/discussions/68)**: contacts, companies, interactions and follow-ups
- **[Research & reading notes](https://github.com/CheMiguel23/MemoryMesh/discussions/69)**: sources, authors, concepts and notes
- **[RPG & storytelling](https://github.com/CheMiguel23/MemoryMesh/discussions/70)**: the full set of 11 schemas for text-based games

Feel free to share your own.

### Built-in tools

These are always available, whatever schemas you use:

| Tool | Purpose |
|---|---|
| `read_graph` | Return the whole graph |
| `search_nodes` | Find nodes that contain every word of the query in their name, type or metadata, with their direct neighbours |
| `open_nodes` | Return specific nodes by name, with their direct neighbours |
| `add_nodes`, `update_nodes`, `delete_nodes` | Work with nodes of any type. `update_nodes` can also rename a node (`newName`): its edges, and metadata of linked nodes that names it, follow |
| `add_edges`, `update_edges`, `delete_edges` | Work with edges |
| `add_metadata`, `delete_metadata` | Add or remove individual metadata entries |

## Installation

You need [Node.js](https://nodejs.org/) 22 or newer and an MCP client such as [Claude Desktop](https://claude.ai/download).

1. Download and build MemoryMesh:

   ```bash
   git clone https://github.com/CheMiguel23/MemoryMesh.git
   ```

   ```bash
   cd MemoryMesh
   ```

   ```bash
   npm install
   ```

   `npm install` also builds the project into `dist/`.

2. Add MemoryMesh to Claude Desktop. Open **Settings → Developer → Edit Config** and add:

   ```json
   {
     "mcpServers": {
       "memorymesh": {
         "command": "node",
         "args": ["/ABSOLUTE/PATH/TO/MemoryMesh/dist/index.js"]
       }
     }
   }
   ```

   On Windows, double every backslash: `"C:\\Projects\\MemoryMesh\\dist\\index.js"`.

3. Fully quit and restart Claude Desktop. MemoryMesh and its tools (`add_npc`, `read_graph`, ...) appear in the tools menu of the chat box.

### Updating

```bash
git pull
```

```bash
npm install
```

Then restart your MCP client. Updating keeps your memory file and any schemas you edited.

If your memory file is still in `dist/data/memory.json` (the old default), MemoryMesh keeps using it but logs a warning, because deleting `dist/` would delete your memory. To fix it, quit your MCP client and move the file to `.memorymesh/memory.json` in your home folder.

## Configuration

| Environment variable | What it sets | Default |
|---|---|---|
| `MEMORYMESH_MEMORY_FILE` | Path of the memory file | `.memorymesh/memory.json` in your home folder |
| `MEMORYMESH_SCHEMAS_DIR` | Folder containing `.schema.json` files | `dist/data/schemas` |

Set them in your Claude Desktop config:

```json
"memorymesh": {
  "command": "node",
  "args": ["/ABSOLUTE/PATH/TO/MemoryMesh/dist/index.js"],
  "env": {
    "MEMORYMESH_MEMORY_FILE": "/ABSOLUTE/PATH/TO/my-project/memory.json",
    "MEMORYMESH_SCHEMAS_DIR": "/ABSOLUTE/PATH/TO/my-project/schemas"
  }
}
```

Keeping your schemas and memory in a folder of your own keeps them separate from the MemoryMesh code. You can also run several MemoryMesh entries with different folders, for example one per campaign or project. Several MCP clients can also share one memory file: each change locks the file briefly, so they don't overwrite each other.

**Docker:** `docker build -t memorymesh .` then `docker run -i --rm -v memorymesh-data:/data memorymesh`. The memory file is `/data/memory.json` inside the container.

## Viewing your memory

The memory file stores one JSON object per line. The [MemoryViewer](https://github.com/CheMiguel23/MemoryMesh/blob/main/MemoryViewer.html) displays it as a searchable table with stats ([guide](https://github.com/CheMiguel23/MemoryMesh/discussions/15)): open it in Chrome or Edge, click **Select Memory File**, and pick your `memory.json`. Its path is in the first lines of the [log](#troubleshooting). The default `.memorymesh` folder is hidden on macOS and Linux: press `Cmd+Shift+.` in the macOS file dialog to show it.

## Tips

- Tell the AI what the memory is for, for example in a Claude Project's instructions: *"Use the memorymesh tools to record every person, team and project I mention, and check the graph before answering questions about them."*
- The AI can be hesitant to delete things. Ask explicitly when you want something removed.
- When information conflicts, the latest update wins. To keep both versions, record the source or date in metadata (`"source: tavern gossip"`, `"as of: chapter 3"`), or store competing claims as separate nodes.

## Troubleshooting

- **MemoryMesh doesn't appear in Claude Desktop:** check that the path in the config is absolute and points to `dist/index.js` (with doubled backslashes on Windows), and that `npm install` finished without errors.
- **Tools are missing:** check that your schema files end in `.schema.json` and that their `name` starts with `add_`.
- **Check the log**, where MemoryMesh reports which schemas it loaded and why any were skipped:
  - macOS: `~/Library/Logs/Claude/mcp-server-memorymesh.log`
  - Windows: the `logs` folder inside `%APPDATA%\Claude`

## Development

```bash
npm install     # also builds
npm test        # runs the test suite
npm run watch   # recompiles on change
```

| File | Purpose |
|---|---|
| `src/index.ts` | Entry point: loads schemas and starts the server on stdio |
| `src/server.ts` | Lists tools and routes each tool call to its handler |
| `src/tools.ts` | Definitions of the built-in tools |
| `src/schemas.ts` | Loads schema files and implements the generated `add_`/`update_`/`delete_` tools |
| `src/graph.ts` | The graph operations themselves, with input validation |
| `src/store.ts` | Reads and writes the memory file, one change at a time |
| `src/config.ts` | Paths and version |
| `src/types.ts` | Shared types |

## Contributing

Contributions, feedback, ideas and schema sets are welcome. Open an issue, start a discussion, or send a pull request.
