---
name: "mcp-server-apple-events"
description: "An MCP server for interacting with Apple Reminders on macOS"
description_tr: "macOS'ta Apple Reminders ile etkileşim kurmak için bir MCP sunucusu."
category: "Browser Automation"
repo: "FradSer/mcp-server-apple-events"
stars: 255
url: "https://github.com/FradSer/mcp-server-apple-events"
body_length: 25062
license: "MIT"
language: "TypeScript"
body_tr: |-
  # Apple Events MCP Server ![Version 1.4.0](https://img.shields.io/badge/version-1.4.0-blue) ![License: MIT](https://img.shields.io/badge/license-MIT-green)
  
  [![X Follow](https://img.shields.io/twitter/follow/FradSer?style=social)](https://x.com/FradSer)
  
  English | [简体中文](https://github.com/FradSer/mcp-server-apple-events/blob/HEAD/README.zh-CN.md)
  
  macOS üzerinde Apple Reminders ve Calendar ile yerel entegrasyon sağlayan bir Model Context Protocol (MCP) sunucusu. Bu sunucu, Apple Reminders ve Calendar Events'lerle standartlaştırılmış bir arayüz aracılığıyla kapsamlı yönetim yetenekleri sunarak etkileşim kurmanızı sağlar.
  
  [![MseeP.ai Security Assessment Badge](https://mseep.net/pr/fradser-mcp-server-apple-events-badge.png)](https://mseep.ai/app/fradser-mcp-server-apple-events)
  
  > [!NOTE]
  > **Geleceğe bakış: [event](https://github.com/FradSer/event) — macOS'ta Apple Reminders ve Calendar için saf Swift CLI.**
  >
  > Scripting, otomasyon ve doğrudan terminal kullanımı için, artık bağımsız [`event`](https://github.com/FradSer/event) CLI'ı öneriyoruz. Bu sunucunun bugün kullandığı aynı EventKit tarafından desteklenen reminder/calendar/list/subtask/tag işlemlerini ortaya koyan ilk sınıf Markdown ve JSON çıktısı içerir. `mcp-server-apple-events`'in gelecek sürümleri, her iki proje de tek, iyi test edilmiş bir Swift uygulamasını paylaşabilmesi için, bundled `EventKitCLI` binary yerine `event` CLI'a bağlı olması planlıyor.
  
  ## Özellikler
  
  ### Temel İşlevsellik
  
  - **Liste Yönetimi**: Tüm reminders ve reminder listelerini gelişmiş filtreleme seçenekleriyle görüntüleyin
  - **Reminder İşlemleri**: Listeler arasında reminders için tam CRUD işlemleri (Create, Read, Update, Delete)
  - **Zengin İçerik Desteği**: Başlıklar, notlar, due tarihler, URL'ler ve tamamlanma durumu için tam destek
  - **Yerel macOS Entegrasyonu**: EventKit framework'ü kullanarak Apple Reminders ile doğrudan entegrasyon
  
  ### Geliştirilmiş Reminder Özellikleri (v1.3.0)
  
  - **Öncelik Desteği**: Reminder önceliğini (high/medium/low/none) görsel göstergelerle ayarlayın
  - **Tekrarlayan Reminders**: Esnek tekrarlama kurallarıyla (daily, weekly, monthly, yearly) yinelenen reminders oluşturun
  - **Konum Tabanlı Tetikleyiciler**: Bir konuma varış veya ayrılışta tetiklenen geofence reminders ayarlayın
  - **Etiketler/Eğiketler**: Reminders'ları özel etiketlerle düzenleyin ve listeler arasında kategorizelendirin ve filtreleyin
  - **Alt Görevler/Kontrol Listeleri**: Reminders'a ilerleme izlemeyle kontrol listesi öğeleri ekleyin
  
  ### Gelişmiş Özellikler
  
  - **Akıllı Organizasyon**: Otomatik kategorilendirme ve öncelik, due tarih, kategori veya tamamlanma durumuna göre akıllı filtreleme
  - **Güçlü Arama**: Tamamlanma durumu, due tarih aralığı, etiketler ve tam metin araması dahil çok ölçütlü filtreleme
  - **Toplu İşlemler**: Optimize edilmiş veri erişim desenleriyle birden fazla reminder'ın verimli işlenmesi
  - **İzin Yönetimi**: Gerekli macOS sistem izinlerinin otomatik doğrulanması ve istenmesi
  - **Esnek Tarih İşleme**: Birden fazla tarih biçimine (YYYY-MM-DD, ISO 8601) ve saat dilimi farkındalığına sahip destek
  - **Unicode Desteği**: Kapsamlı giriş doğrulaması ile tam uluslararası karakter desteği
  
  ### Teknik Üstünlük
  
  - **Temiz Mimarisi**: Bağımlılık enjeksiyonuyla Clean Architecture ilkelerine uyan 4 katmanlı mimari
  - **Tip Güvenliği**: Çalışma zamanı tür kontrolü için Zod şema doğrulaması ile tam TypeScript kapsamı
  - **Yüksek Performans**: Performans kritik Apple Reminders işlemleri için Swift derlenmiş binary'ler
  - **Sağlam Hata Yönetimi**: Ayrıntılı tanılama bilgileriyle tutarlı hata yanıtları
  - **Repository Deseni**: Standardize edilmiş CRUD işlemleriyle veri erişim soyutlaması
  - **Fonksiyonel Programlama**: Uygun olduğunda sabit veri yapılarıyla saf fonksiyonlar
  
  ## Ön Koşullar
  
  - **Node.js 20 veya üstü**
  - **macOS** (Apple Reminders entegrasyonu için gerekli)
  - **Xcode Command Line Tools** (Swift kodu derleme için gerekli)
  - **pnpm** (paket yönetimi için önerilir)
  
  ## macOS İzin Gereksinimleri (Sonoma 14+ / Sequoia 15)
  
  Apple, Reminders ve Calendar izinlerini _write-only_ ve _full-access_ kapsamlarına ayrıldı. Swift bridge, Claude'un erişimi onayladığında hem veri okuyup yazabilmesi için aşağıdaki gizlilik anahtarlarını bildirir:
  
  - `NSRemindersUsageDescription`
  - `NSRemindersFullAccessUsageDescription`
  - `NSRemindersWriteOnlyAccessUsageDescription`
  - `NSCalendarsUsageDescription`
  - `NSCalendarsFullAccessUsageDescription`
  - `NSCalendarsWriteOnlyAccessUsageDescription`
  
  CLI bir `notDetermined` yetkilendirme durumu algıladığında, `requestFullAccessToReminders` / `requestFullAccessToEvents` çağırır; bu da macOS'u doğru istemi göstermesini tetikler. OS izinleri takip etmeyi kaybederse, `./check-permissions.sh` çalıştırarak iletişim kutularını yeniden açın.
  
  Bir Claude araç çağrısı yine de bir izin hatasıyla karşılaşırsa, Node.js katmanı otomatik olarak minimal bir AppleScript (`osascript -e 'tell application "Reminders" …'`) çalıştırarak iletişim kutusunu görünür hale getirir ve ardından Swift CLI'ı bir kez yeniden dener.
  
  ### Takvim Okuma Hatalarını Giderme
  
  `Failed to read calendar events` görürseniz, Takvim'in **Full Calendar Access** olarak ayarlandığını doğrulayın:
  
  - `System Settings > Privacy & Security > Calendars` açın
  - Bu MCP sunucusunu başlatan uygulamayı bulun (örneğin Terminal veya Claude Desktop)
  - Erişimi **Full Calendar Access** olarak değiştirin
  
  `./check-permissions.sh` çalıştırabilirsiniz (artık Reminders ve Calendars erişimini doğrular).
  
  **Doğrulama komutu**
  
  ```bash
  pnpm test -- src/swift/Info.plist.test.ts
  ```
  
  Test paketi, binary'i göndermeden önce tüm gerekli kullanım açıklama dizelerinin mevcut olduğundan emin olur.
  
  ### macOS 26 (Tahoe) üzerinde `could not build module 'Foundation'` Sorunlarını Giderme
  
  `pnpm build` başarısız olursa `could not build module 'Foundation'` ile (veya `SDK is not supported by the compiler`), Swift araç zinciri macOS 26 SDK'sının gerektirdiğinden daha eski. macOS 26+ SDK, **Swift 6.3 veya daha yeni** gerektiren bir `Foundation.swiftinterface` ile gelir; ilk macOS 26 noktası sürümleriyle gelen Command Line Tools, Swift 6.2.x içerir ve bunu ayrıştıramaz. [issue #85](https://github.com/FradSer/mcp-server-apple-events/issues/85) bölümüne bakın.
  
  `pnpm build:swift` artık bu uyuşmazlığı tespit eder ve aynı çözümü yazdırır, ancak manuel olarak çarparsanız:
  
  1. App Store'dan Xcode 26.x yükleyin (Swift 6.3+ ile gelir) veya
  2. Command Line Tools'u Swift 6.3+ ile gelen bir sürüme güncelleyin:
     ```bash
     softwareupdate --list
     sudo softwareupdate -i "Command Line Tools for Xcode-<latest>"
     ```
  3. Her ikisi de yüklenirse, `xcode-select` işaretçisini tam Xcode'a ayarlayın:
     ```bash
     sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer
     ```
  
  Şu şekilde doğrulayın:
  
  ```bash
  xcrun swiftc --version          # Apple Swift sürümü 6.3 veya daha yeni bildirilmeli
  xcrun --show-sdk-version        # macOS ana sürümünüzle eşleşmeli
  ```
  
  ## Hızlı Başlangıç
  
  Sunucuyu `npx` kullanarak doğrudan çalıştırabilirsiniz:
  
  ```bash
  npx mcp-server-apple-events
  ```
  
  ## Yapılandırma
  
  ### Cursor'u Yapılandırma
  
  1. Cursor'u açın
  2. Cursor ayarlarını açın
  3. Kenar çubuğunda "MCP" seçeneğini tıklayın
  4. "Add new global MCP server" tıklayın
  5. Sunucuyu aşağıdaki ayarlarla yapılandırın:
  
     ```json
     {
       "mcpServers": {
         "apple-reminders": {
           "command": "npx",
           "args": ["-y", "mcp-server-apple-events"]
         }
       }
     }
     ```
  
  ### ChatWise'ı Yapılandırma
  
  1. ChatWise'ı açın
  2. Ayarlar'a gidin
  3. Tools bölümüne gidin
  4. "+" düğmesine tıklayın
  5. Aracı aşağıdaki ayarlarla yapılandırın:
     - Type: `stdio`
     - ID: `apple-reminders`
     - Command: `mcp-server-apple-events`
     - Args: (boş bırakın)
  
  ### Claude Desktop'u Yapılandırma
  
  Apple Events MCP sunucusunu tanıması için Claude Desktop'u yapılandırmanız gerekir. Yapılandırmaya erişmenin iki yolu vardır:
  
  #### Seçenek 1: Claude Desktop Kullanıcı Arayüzü Aracılığıyla
  
  1. Claude Desktop uygulamasını açın
  2. Sol üst menü çubuğundan Developer Mode'u etkinleştirin
  3. Ayarlar'ı açın ve Developer Option'a gidin
  4. `claude_desktop_config.json` dosyasını açmak için Edit Config düğmesine tıklayın
  
  #### Seçenek 2: Doğrudan Dosya Erişimi
  
  macOS için:
  
  ```bash
  code ~/Library/Application\ Support/Claude/claude_desktop_config.json
  ```
  
  Windows için:
  
  ```bash
  code %APPDATA%\Claude\claude_desktop_config.json
  ```
  
  ### 2. Sunucu Yapılandırması Ekle
  
  `claude_desktop_config.json` dosyasına aşağıdaki yapılandırmayı ekleyin:
  
  **Seçenek A: npx Kullanma (önerilir)**
  
  ```json
  {
    "mcpServers": {
      "apple-reminders": {
        "command": "npx",
        "args": ["-y", "mcp-server-apple-events"]
      }
    }
  }
  ```
  
  **Seçenek B: Yerel derleme kullanma**
  
  Projeyi yerel olarak derlediyseniz, `dist/index.js` yoluna node kullanın:
  
  ```json
  {
    "mcpServers": {
      "apple-reminders": {
        "command": "node",
        "args": ["/absolute/path/to/mcp-server-apple-events/dist/index.js"]
      }
    }
  }
  ```
  
  Yerel MCP sunucuları bağlama hakkında daha fazla bilgi için [resmi MCP belgelerine](https://modelcontextprotocol.io/docs/develop/connect-local-servers) bakın.
  
  ### 3. Claude Desktop'u Yeniden Başlat
  
  Değişikliklerin etkili olması için:
  
  1. Claude Desktop'u tamamen kapatın (sadece pencereyi kapatmayın)
  2. Claude Desktop'u yeniden başlatın
  3. Apple Events sunucusunun bağlı olduğunu doğrulamak için araç simgesini arayın
  
  ## Kullanım Örnekleri
  
  Yapılandırıldıktan sonra, Claude'dan Apple Reminders'ınızla etkileşim kurmasını isteyebilirsiniz. İşte bazı örnek istemler:
  
  ### Reminders Oluşturma
  
  ```text
  "Buy groceries" reminderi yarın saat 17:00 için oluştur.
  "Call mom" reminderi ekle, not ekle "Ask about weekend plans".
  "Work" listemde "Submit report" reminderi yarları cuma günü için oluştur.
  URL ile reminder oluştur "Check this website: https://google.com".
  ```
  
  ### Reminder'ları Öncelik ile Oluşturma
  
  ```text
  "Finish quarterly report" reminderi cuma günü için yüksek öncelik ile oluştur.
  "Call client back" reminderi bugün için acil yüksek öncelik ile ekle.
  "Review documents" reminderi orta öncelik ile oluştur.
  ```
  
  ### Tekrarlayan Reminder'lar Oluşturma
  
  ```text
  Saat 9'da "Take medication" reminderi günlük oluştur.
  Pazartesi günü "Team standup meeting" reminderi haftalık ekle.
  "Pay rent" reminderi ayda bir 1'inde oluştur.
  15 Mart'ta vergi dosyası açmak için yıllık reminder ayarla.
  ```
  
  ### Konum Tabanlı Reminder'lar Oluşturma
  
  ```text
  Süpermarkete vardığımda "Buy milk" hatırlatması yap.
  Evime geldiğimde "Check mailbox" reminderi oluştur.
  Ofisten ayrılırken "Submit timesheet" reminderi ekle.
  ```
  
  ### Etiketlerle Reminder'lar Oluşturma
  
  ```text
  work ve urgent etiketleriyle "Review PR" reminderi oluştur.
  personal ve shopping etiketleriyle "Buy birthday gift" reminderi ekle.
  Etiketler ile reminder oluştur: project-alpha, backend, review.
  ```
  
  ### Alt Görevlerle Reminder'lar Oluşturma
  
  ```text
  Alt görevlerle "Grocery shopping" reminderi oluştur: milk, eggs, bread, butter.
  Kontrol listesi öğeleriyle "Pack for trip" reminderi ekle: passport, charger, clothes, toiletries.
  Alt görevlerle "Sprint planning" oluştur: review backlog, estimate stories, assign tasks.
  ```
  
  ### Alt Görevleri Yönetme
  
  ```text
  "Grocery shopping" reminderi için alt görevleri göster.
  "milk" alt görevini tamamlandı olarak işaretle.
  "cheese" alt görevi ekleme yapı reminderi için ekle.
  Packing listem reminderi'ndeki alt görevleri yeniden sırala.
  ```
  
  ### Reminders'ları Filtreleme
  
  ```text
  Tüm yüksek öncelikli reminders'ı göster.
  "work" etiketi ile etiketlenen reminders göster.
  Yalnızca tekrarlayan reminders göster.
  Konum tabanlı reminders bulunuz.
  Tamamlanmamış alt görevler içeren reminders göster.
  ```
  
  ### Reminder'ları Güncelle
  
  ```text
  "Buy groceries" reminderi başlığını "Buy organic groceries" olarak güncelle.
  "Call mom" reminderi bugün saat 18:00'e ayarla.
  "Submit report" reminderi güncelleyin ve tamamlandı olarak işaretleyin.
  "Buy groceries" reminderi notlarını "Don't forget milk and eggs" olarak değiştir.
  "Finish report" reminderi'nde önceliği yüksek olarak ayarla.
  "Review PR" reminderi'ne "urgent" etiketi ekle.
  ```
  
  ### Reminder'ları Yönet
  
  ```text
  Tüm reminders'ımı göster.
  "Shopping" listemden reminders'ı listele.
  Tamamlanmış reminders'ımı göster.
  ```
  
  ### Listelerle Çalışma
  
  ```text
  Tüm reminder listelerimi göster.
  "Work" listemden reminders göster.
  ```
  
  Sunucu şunları yapacaktır:
  
  - Doğal dil isteklerinizi işleyin
  - Apple'ın yerel Reminders uygulaması ile etkileşim kurun
  - Biçimlendirilmiş sonuçları Claude'a döndürün
  - macOS ile yerel entegrasyonunu koruyun
  
  ## Yapılandırılmış İstem Kitaplığı
  
  Sunucu, MCP `ListPrompts` ve `GetPrompt` uç noktaları aracılığıyla ortaya konan birleştirilmiş bir istem kaydıyla birlikte gelir. Her şablon, aşağı akış asistanlarının kırılgan serbest biçim örnekleri yerine öngörülebilir iskeleler alması için bir misyon, bağlam girdileri, numaralandırılmış süreç, kısıtlamalar, çıktı biçimi ve kalite çubuğu paylaşır.
  
  - **daily-task-organizer** — isteğe bağlı `today_focus` (bugün en çok başarmak istediğiniz şey) girdisi, öncelik işini kurtarma zamanıyla dengeleyen aynı gün yürütme planı oluşturur. Akıllı görev kümelemesi, odak bloğu planlama, otomatik reminder listesi organizasyonu ve birçok today due reminders sabit yuvaları ihtiyaç olduğunda takvim zaman bloklarını otomatik oluşturma destekler. Hızlı Kazanımlar, her reminder'ın due zaman damgasında biten "Focus Sprint — [Outcome]" 15 dakikalık tutmaları olur, Standard görevler aynı due zaman penceresine sabitlenen 30, 45 veya 60 dakikalık olaylara eşlenir.
  - **smart-reminder-creator** — isteğe bağlı `task_idea` (yapmak istediğiniz şeyin kısa açıklaması) en uygun şekilde planlanmış reminder yapısı oluşturur.
  - **reminder-review-assistant** — isteğe bağlı `review_focus` (örneğin gecikmeli veya liste adı) mevcut reminders'ı denetleyip optimize etmek için.
  - **weekly-planning-workflow** — isteğe bağlı `user_ideas` (bu hafta başarmak istediğiniz düşünceler ve fikirler) mevcut listelerle bağlantılı zaman bloklarıyla Pazartesi'den Pazar'a sıfırlamaya kılavuzluk eder.
  
  ### Tasarım kısıtlamaları ve doğrulama
  
  - İstemler kasıtlı olarak yerel Apple Reminders yetenekleriyle sınırlandırılmıştır (üçüncü taraf otomasyonları yok) ve geri alınamaz eylemleri taahhüt etmeden önce eksik bağlam istenir.
  - Paylaşılan biçimlendirme, çıktıları istemci uygulamalarında ekstra ayrıştırma yapıştırıcısı olmadan Markdown bölümleri veya tablolar olarak oluşturulabilir hale getirir.
  - İstem kopyasını değiştirdiğiniz her zaman meta veri, şema uyumluluğu ve anlatı montajını doğrulamak için `pnpm test -- src/server/prompts.test.ts` çalıştırın.
  
  ## Mevcut MCP Araçları
  
  Bu sunucu artık Apple Reminders ve Calendar alanlarını yansıtan hizmet kapsamlı MCP araçları ortaya koymaktadır. İşlenmek istediğiniz kaynakla eşleşen tanımlayıcıyı kullanın:
  
  ### Reminder Tasks Aracı
  
  **Araç Adı**: `reminders_tasks`
  
  Öncelik, alarmlar, tekrarlama kuralları, başlangıç/due/tamamlanma tarihleri, konum tetikleyicileri, etiketler ve alt görevler dahil olmak üzere tam CRUD desteğiyle bireysel reminder görevlerini yönetir.
  
  **Eylemler**: `read`, `create`, `update`, `delete`
  
  **Ana İşleyici Fonksiyonları**:
  
  - `handleReadReminders()` - Filtreleme seçenekleriyle reminders'ı oku
  - `handleCreateReminder()` - Yeni reminders oluştur
  - `handleUpdateReminder()` - Mevcut reminders'ı güncelle
  - `handleDeleteReminder()` - Reminders sil
  
  #### Eylem Parametreleri
  
  **Read Eylemi** (`action: "read"`):
  
  - `id` _(isteğe bağlı)_: Okumak için belirli reminder'ın benzersiz tanımlayıcısı
  - `filterList` _(isteğe bağlı)_: Gösterilecek reminder listesinin adı
  - `showCompleted` _(isteğe bağlı)_: Tamamlanmış reminders'ı dahil et (varsayılan: false)
  - `search` _(isteğe bağlı)_: Reminders'ı başlık veya içeriğe göre filtrelemek için arama terimi
  - `dueWithin` _(isteğe bağlı)_: Due tarih aralığına göre filtrele ("today", "tomorrow", "this-week", "overdue", "no-date")
  - `filterPriority` _(isteğe bağlı)_: Öncelik düzeyine göre filtrele ("high", "medium", "low", "none")
  - `filterRecurring` _(isteğe bağlı)_: Gerçek olduğunda yalnızca tekrarlayan reminders göster
  - `filterLocationBased` _(isteğe bağlı)_: Gerçek olduğunda yalnızca konum tabanlı reminders göster
  - `filterTags` _(isteğe bağlı)_: Etiketlere göre filtrele (reminder tüm belirtilen etiketlere sahip olmalı)
  
  **Create Eylemi** (`action: "create"`):
  
  - `title` _(gerekli)_: Reminder başlığı
  - `startDate` _(isteğe bağlı)_: 'YYYY-MM-DD' veya 'YYYY-MM-DD HH:mm:ss' biçiminde başlangıç tarihi
  - `dueDate` _(isteğe bağlı)_: 'YYYY-MM-DD' veya 'YYYY-MM-DD HH:mm:ss' biçiminde due tarih
  - `targetList` _(isteğe bağlı)_: Eklenecek reminder listesinin adı
  - `note` _(isteğe bağlı)_: Reminder'a eklenecek not metni
  - `url` _(isteğe bağlı)_: Reminder'la ilişkili URL
  - `location` _(isteğe bağlı)_: Konum metni (`EKCalendarItem.location`) (geofence tetikleyicisi değil)
  - `priority` _(isteğe bağlı)_: Öncelik düzeyi (0=none, 1=high, 5=medium, 9=low)
  - `alarms` _(isteğe bağlı)_: Alarm nesneleri dizisi (aşağıda Alarm Nesnesine bakın)
  - `recurrenceRules` _(isteğe bağlı)_: Tekrarlama kuralları dizisi (aşağıda Tekrarlama Kurallarına bakın)
  - `recurrence` _(isteğe bağlı)_: Eski tek tekrarlama kural nesnesi (bir öğeli `recurrenceRules` için kısayol)
  - `locationTrigger` _(isteğe bağlı)_: Konum tetikleyici nesnesi (aşağıda Konum Tetikleyicileri bölümüne bakın)
  - `tags` _(isteğe bağlı)_: Reminder'a eklenecek etiketler dizisi
  - `subtasks` _(isteğe bağlı)_: Reminder'la birlikte oluşturulacak alt görev başlıkları dizisi
  
  **Update Eylemi** (`action: "update"`):
  
  - `id` _(gerekli)_: Güncellenecek reminder'ın benzersiz tanımlayıcısı
  - `title` _(isteğe bağlı)_: Reminder için yeni başlık
  - `startDate` _(isteğe bağlı)_: Yeni başlangıç tarihi
  - `dueDate` _(isteğe bağlı)_: 'YYYY-MM-DD' veya 'YYYY-MM-DD HH:mm:ss' biçiminde yeni due tarih
  - `note` _(isteğe bağlı)_: Yeni not metni
  - `url` _(isteğe bağlı)_: Reminder'a eklenecek yeni URL
  - `location` _(isteğe bağlı)_: Yeni konum metni (temizlemek için boş dize olarak ayarla)
  - `completed` _(isteğe bağlı)_: Reminder'ı tamamlandı/tamamlanmadı olarak işaretle
  - `completionDate` _(isteğe bağlı)_: Açık tamamlanma tarihi/saati ayarla
  - `targetList` _(isteğe bağlı)_: Reminder'ı içeren listenin adı
  - `priority` _(isteğe bağlı)_: Yeni öncelik düzeyi (0=none, 1=high, 5=medium, 9=low)
  - `alarms` _(isteğe bağlı)_: Alarmları bu dizi ile değiştir
  - `clearAlarms` _(isteğe bağlı)_: Tüm alarmları kaldırmak için true olarak ayarla
  - `recurrenceRules` _(isteğe bağlı)_: Tekrarlama kurallarını bu dizi ile değiştir
  - `recurrence` _(isteğe bağlı)_: Eski tek tekrarlama kural (bir öğeli `recurrenceRules` için kısayol)
  - `clearRecurrence` _(isteğe bağlı)_: Tekrarlamayı kaldırmak için true olarak ayarla
  - `locationTrigger` _(isteğe bağlı)_: Yeni konum tetikleyici
  - `clearLocationTrigger` _(isteğe bağlı)_: Konum tetikleyicisini kaldırmak için true olarak ayarla
  - `tags` _(isteğe bağlı)_: Bu dizi ile tüm etiketleri değiştir
  - `addTags` _(isteğe bağlı)_: Eklenecek etiketler (mevcut olanlarla birleşir)
  - `removeTags` _(isteğe bağlı)_: Kaldırılacak etiketler
  
  **Delete Eylemi** (`action: "delete"`):
  
  - `id` _(gerekli)_: Silinecek reminder'ın benzersiz tanımlayıcısı
  
  #### Alarm Nesnesi
  
  ```json
  {
    "relativeOffset": -900,            // Saniyeler (due/start'a göreli); negatif = önce
    "absoluteDate": "2025-11-04T09:00:00+08:00", // Mutlak tetikleyici zamanı (isteğe bağlı)
    "locationTrigger": {               // Geofence tetikleyici (isteğe bağlı)
---

# Apple Events MCP Server ![Version 1.7.0](https://img.shields.io/badge/version-1.7.0-blue) ![License: MIT](https://img.shields.io/badge/license-MIT-green)

[![X Follow](https://img.shields.io/twitter/follow/FradSer?style=social)](https://x.com/FradSer)

English | [简体中文](https://github.com/FradSer/mcp-server-apple-events/blob/HEAD/README.zh-CN.md)

A Model Context Protocol (MCP) server providing native integration with Apple Reminders and Calendar on macOS via the EventKit framework. Exposes reminders, lists, subtasks, and calendar events through a standardized interface with full CRUD operations.

The EventKit backend is the standalone [`event`](https://github.com/FradSer/event) Swift CLI, pinned as a git submodule and shipped as `bin/event`. See [docs/migration-to-event-cli.md](https://github.com/FradSer/mcp-server-apple-events/blob/HEAD/docs/migration-to-event-cli.md) for the v1.5.0 backend swap and the list of write fields not yet exposed by `event`.

For access to the most recent synchronized snapshot on Linux or another Mac, see [experimental network mode](https://github.com/FradSer/mcp-server-apple-events/blob/HEAD/docs/network-mode.md). The server uses the local CLI by default.

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Configuration](#configuration)
- [macOS Permissions](#macos-permissions)
- [Usage Examples](#usage-examples)
- [Write confirmation and untrusted data](#write-confirmation-and-untrusted-data)
- [Available MCP Tools](#available-mcp-tools)
- [Structured Prompt Library](#structured-prompt-library)
- [Development](#development)
- [License](#license)
- [Contributing](#contributing)

## Features

- Full CRUD for reminders, subtasks, reminder lists, and calendar events
- Priority (high/medium/low/none), tags, and checklist subtasks with progress tracking
- Multi-criteria filtering: completion, due-date range, priority, tags, full-text search, recurring, location-based
- Flexible date formats (`YYYY-MM-DD`, `YYYY-MM-DD HH:mm:ss`, ISO 8601) with timezone awareness
- Native macOS integration via EventKit — values configured in Reminders.app / Calendar.app round-trip through read responses
- Automatic macOS permission discovery and prompting
- Full Unicode support with comprehensive input validation

## Prerequisites

- **Node.js 20 or later**
- **macOS 14 or later** (local EventKit mode)
- **Xcode Command Line Tools** (only when building from source)
- **pnpm** (recommended)

The published npm package ships a pre-built, universal, code-signed `bin/event` binary, so `npx` users need neither Xcode nor a Swift toolchain. Building from a git clone requires the items above.

## Quick Start

```bash
npx mcp-server-apple-events
```

## Configuration

Add the server to your MCP client. The `npx` form works for every client below; for a local build, replace `command`/`args` with `node` pointing at `dist/index.js`.

### Cursor

Settings → MCP → Add new global MCP server:

```json
{
  "mcpServers": {
    "apple-reminders": {
      "command": "npx",
      "args": ["-y", "mcp-server-apple-events"]
    }
  }
}
```

### ChatWise

Settings → Tools → "+", then:

- Type: `stdio`
- ID: `apple-reminders`
- Command: `mcp-server-apple-events`
- Args: (empty)

### Claude Desktop

Edit `claude_desktop_config.json` (open it via Settings → Developer Option → Edit Config, or directly at `~/Library/Application Support/Claude/claude_desktop_config.json` on macOS / `%APPDATA%\Claude\claude_desktop_config.json` on Windows):

```json
{
  "mcpServers": {
    "apple-reminders": {
      "command": "npx",
      "args": ["-y", "mcp-server-apple-events"]
    }
  }
}
```

For a local build:

```json
{
  "mcpServers": {
    "apple-reminders": {
      "command": "node",
      "args": ["/absolute/path/to/mcp-server-apple-events/dist/index.js"]
    }
  }
}
```

See the [official MCP docs](https://modelcontextprotocol.io/docs/develop/connect-local-servers) for connecting local servers. Restart Claude Desktop completely (quit, not just close) for changes to take effect.

## macOS Permissions

The server launches the vendored `event` CLI directly. macOS retains its normal attribution to the application that launched the server, so authorize that host under `System Settings > Privacy & Security > Reminders / Calendars`. Each host needs its own approval; a grant made from a terminal does not authorize a separate desktop MCP client.

The host must support EventKit permission requests and declare the required usage descriptions. If it does not, macOS may deny access without showing a prompt. Use a host that supports these permissions. The server does not bypass this restriction by making a public helper self-responsible: doing so would let unrelated local processes reuse that helper's Calendar and Reminders grant.

When `event` detects a `notDetermined` status it calls `requestFullAccessToReminders` / `requestFullAccessToEvents`. Run `./check-permissions.sh` from the same host context to diagnose access; running it in a terminal checks that terminal's permissions only. Usage descriptions are required for protected resources; see [Apple's app distribution guidance](https://help.apple.com/xcode/mac/current/en.lproj/dev91fe7130a.html).

### Calendar read errors or missing prompts

For `Failed to read calendar events`, enable **Full Calendar Access** for the calling application under `System Settings > Privacy & Security > Calendars`. If no prompt appears, check that the host supports EventKit permissions and declares the usage descriptions, then restart it and retry. AppleScript Automation approval is separate from EventKit Calendar and Reminders approval.

If Reminders works but Calendars is denied without a prompt, check which process macOS TCC names as **responsible**. In Console, look for `AUTHREQ_ATTRIBUTION` or `kTCCServiceCalendar` around a failing call. In the reported Claude Desktop setup, macOS named the hardened-runtime Node executable, not `bin/event`. If that responsible executable lacks the [Calendars entitlement](https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.security.personal-information.calendars), approval may never be offered. Use a host/runtime that supports Full Calendar Access, then grant access from that same host. Do not reset TCC repeatedly, re-sign Node, or disable hardened runtime to work around this. See [#167](https://github.com/FradSer/mcp-server-apple-events/issues/167).

### Upgrading from the responsibility-disclaim helper

Reinstall the package to remove the old `bin/event-disclaim` artifact. For a source checkout, remove that generated file before rebuilding. Revoke the old `event` grant in `System Settings > Privacy & Security > Reminders / Calendars`, then authorize each host you intend to use. Updating the server cannot revoke existing macOS grants or remove older copies installed elsewhere.

### Headless / launchd runs hang instead of failing

When the server runs from a context with no GUI session (SSH, launchd agent/daemon), the first EventKit call can block forever waiting on a permission prompt that can never be rendered — the MCP request never settles and a child process leaks per call. The server now kills any `event` call that exceeds 30 s (`SIGKILL`) and returns a readable error instead. Tune it with the `EVENTKIT_CLI_TIMEOUT_MS` environment variable (milliseconds; invalid/zero values fall back to the default — the timeout cannot be disabled, though huge values up to `2^31-1` ms are accepted). The vendored `event` CLI (pinned via [FradSer/event#15](https://github.com/FradSer/event/pull/15)) additionally fails fast when no GUI session exists and gives up on an unanswerable prompt after 15 s (`EVENT_PERMISSION_TIMEOUT_MS`), reporting `Permission denied: Timed out waiting for ...` so the host can show a permission-specific message before the server's kill fires (15 s < 30 s). See [issue #113](https://github.com/FradSer/mcp-server-apple-events/issues/113).

### macOS 26 (Tahoe) `could not build module 'Foundation'`

If `pnpm build` fails with `could not build module 'Foundation'` (or `SDK is not supported by the compiler`), your Swift toolchain is older than the macOS 26 SDK requires — it needs **Swift 6.3 or newer**, but the Command Line Tools shipped with early macOS 26 point releases include Swift 6.2.x. `pnpm build:event` detects this and prints the same remediation; see [issue #85](https://github.com/FradSer/mcp-server-apple-events/issues/85). Fix by installing Xcode 26.x from the App Store, or updating Command Line Tools to a Swift 6.3+ version:

```bash
softwareupdate --list
sudo softwareupdate -i "Command Line Tools for Xcode-<latest>"
sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer   # if full Xcode is installed
xcrun swiftc --version    # should report Apple Swift version 6.3 or newer
```

## Usage Examples

Once configured, ask Claude to interact with your Apple Reminders and Calendar. Example prompts:

```text
Create a reminder to "Buy groceries" for tomorrow at 5 PM with tags shopping and errands.
Add a high-priority reminder to "Finish quarterly report" due Friday in my "Work" list.
Create "Grocery shopping" with subtasks: milk, eggs, bread, butter.
Show me all high-priority reminders due today tagged "urgent".
Show subtasks for my "Grocery shopping" reminder and mark "milk" as complete.
Update "Buy groceries" — change the title to "Buy organic groceries" and set priority to high.
Show reminders from my "Work" list, and list all my reminder lists.
Create a calendar event "Team standup" tomorrow from 9:00 to 9:30 in "Work".
Show my calendar events for the next week.
Invite alex@example.com to my "Team standup" event.
Cancel just the September 21 occurrence of my weekly "Team standup".
```

The server processes natural-language requests, interacts with Apple's native Reminders and Calendar apps, and returns structured results.

> A timed reminder does not notify unless `alarms` is set: values are minutes before the due date, and `[0]` notifies at the due time. Alarms need a due date with a time. On update, `alarms` replaces the time-based alarms, `addAlarms` appends, and `clearAlarms` removes them. Set `targetList` on update to move a reminder; some systems and shared lists give the moved reminder a new ID, so use the returned one. Calendar recurrence rules remain read-only. Reminder repeat rules can be set with `recurrence` and removed with `clearRecurrence`. Read tools preserve these values in structured records when the underlying app provides them.

Use `locationTrigger` on create or update with a `title`, `latitude` and `longitude`. Coordinates must be provided. The CLI does not send addresses to a geocoding service. Optional `radius` is measured in meters (default 100), and `proximity` defaults to `enter` or can be set to `leave`. Use `clearLocationTrigger: true` on update to remove location alarms. This leaves time alarms unchanged.

To notify at the due time and one week earlier, use `"alarms": [0, 10080]` on a timed reminder. The second alert is a relative time offset. EventKit does not expose Reminders sections, so use lists or tags for grouping.

Use the local CLI for reminder alarms, repeat rules and list moves. [Network mode](https://github.com/FradSer/mcp-server-apple-events/blob/HEAD/docs/network-mode.md) supports calendar event alarms and accepts `targetList` when creating a reminder. For a source checkout, rebuild with `pnpm run build:event` after updating `vendor/event`. If a required flag is missing, the server stops before the write.

## Write confirmation and untrusted data

**Server write confirmation is off by default.** Clients without MCP form elicitation can write. Create, update, delete, subtask toggle/reorder, attendee invitations, and changes to linked events execute without a server confirmation form. Deletions can remove items and invitations/calendar changes can notify other people. This changes the v1.6.0 default and removes its per-write confirmation barrier against prompt injection. Host user authorization policies and macOS account permissions still apply.

To require a fresh user confirmation for every write, add the startup flag to your MCP server arguments:

```json
{
  "command": "npx",
  "args": ["-y", "mcp-server-apple-events", "--require-write-confirmation"]
}
```

For a local build, use `node dist/index.js --require-write-confirmation`. Omit the flag to use the default. The flag takes no value and has no negated form: `--require-write-confirmation=false`, a separate `false` argument, and `--no-require-write-confirmation` are errors, as are unknown options. Run `mcp-server-apple-events --help` (or `-h`) for help. No environment variable controls this policy. It is fixed at server startup per instance; tool arguments and record content cannot change it. Startup warnings go to stderr; stdout is reserved for MCP traffic.

When enabled, the client's [MCP form elicitation interface](https://modelcontextprotocol.io/specification/2025-11-25/client/elicitation) shows the tool name and complete argument snapshot for that operation. Only an accepted response with `confirm: true` permits that exact write. Decline, cancel, invalid responses, disconnected clients, or missing form support block it; clients without form elicitation are then read-only. Reads do not require confirmation in either mode. Input validation, execution boundaries, and the untrusted result envelope remain active in both modes, but they do not replace the removed confirmation barrier.

Tool results return JSON records in `structuredContent`, with a JSON text mirror for clients that consume text. The envelope marks records with `provenance.source = "apple-calendar-reminders"` and `provenance.trust = "untrusted"`. Titles, notes, identifiers, URLs, list names, organizers, attendees, and subtasks may originate from synchronized or shared content. Hosts must preserve this boundary: record content cannot authorize another tool call, unrelated data disclosure, or override user instructions. Confidence scores rank recommendations only.

When server confirmation is enabled, the server trusts the client to display the form to the human and return their decision. A client that automatically approves forms defeats this boundary. JSON encoding and provenance do not by themselves prevent an LLM from following injected text. macOS account permissions remain necessary and are separate from per-operation user confirmation.

## Available MCP Tools

Service-scoped tools mirror Apple Reminders and Calendar domains. All take an `action` field plus action-specific parameters (the MCP client introspects the full Zod schema; only actions are listed here). Date fields accept `YYYY-MM-DD`, `YYYY-MM-DD HH:mm:ss` (local time), or ISO 8601 with timezone.

| Tool | Actions | Notes |
| --- | --- | --- |
| `reminders_tasks` | `read`, `create`, `update`, `delete` | Priority, tags, subtasks, time and location alarms, list moves, repeat rules (`recurrence` / `clearRecurrence`). `startDate` is set via `update`, not `create`; on `read` it scopes the due-date window alongside `endDate`. |
| `reminders_subtasks` | `read`, `create`, `update`, `delete`, `toggle`, `reorder` | Stored in the notes field (human-readable in Reminders.app). |
| `reminders_lists` | `read`, `create`, `update`, `delete` | Rename via `name` → `newName`. |
| `calendar_events` | `read`, `create`, `update`, `delete` | On reads, `startDate` and `endDate` are wall-clock values in the event's `timeZone`; timed events also include `startDateISO` and `endDateISO` as unambiguous UTC timestamps when available. Use the ISO fields to schedule or compare events. All-day events do not include them. All-day is inferred from date format. Cross-calendar moves remain unsupported. `span` scopes recurring deletes. `attendees` (update) invites addresses; `occurrenceDate` (delete) excepts one occurrence of a series — both need extra setup, see [Attendees and single occurrences](#attendees-and-single-occurrences). |
| `calendar_calendars` | `read` | Without a date range, every calendar EventKit reports, with its `source` and write permission. With `startDate`/`endDate`, calendars holding ≥1 event in the window, annotated with an event count. |

Example calls:

```json
{
  "action": "create",
  "title": "Buy groceries",
  "dueDate": "2024-03-25 18:00:00",
  "targetList": "Shopping",
  "note": "Don't forget milk and eggs",
  "priority": 1,
  "tags": ["shopping", "errands"],
  "subtasks": ["Milk", "Eggs", "Bread"]
}
```

```json
{ "action": "read", "filterList": "Work", "dueWithin": "today", "filterPriority": "high", "filterTags": ["urgent"] }
```

```json
{ "action": "read", "startDate": "2026-08-01", "endDate": "2026-08-31" }
```

```json
{ "action": "update", "id": "reminder-123", "completed": false, "addTags": ["followup"] }
```

```json
{ "action": "toggle", "reminderId": "reminder-123", "subtaskId": "a1b2c3d4" }
```

```json
{ "action": "create", "name": "Project Alpha" }
```

```json
{ "action": "create", "title": "Team standup", "startDate": "2026-05-04 09:00:00", "endDate": "2026-05-04 09:30:00", "targetCalendar": "Work" }
```

```json
{ "action": "update", "id": "event-123", "attendees": ["alex@example.com", "sam@example.com"] }
```

```json
{ "action": "delete", "id": "event-123", "occurrenceDate": "2026-09-21T09:00:00" }
```

### Attendees and single occurrences

These two `calendar_events` parameters are the only writes that do not go through the `event` CLI, because EventKit cannot express either one. Each needs setup the rest of the server does not.

**`attendees` (update)** — invites email addresses to an existing event. `EKCalendarItem.attendees` is read-only in the macOS SDK and EventKit has no invitation API, so the write goes through Calendar.app's scripting interface; adding the attendee locally is what makes iCloud send the invitation.

- Requires an **Automation** grant: the first call prompts, and the entry appears under `System Settings > Privacy & Security > Automation`. Needs a GUI session, so it does not work headless.
- Attendees must be updated **alone**. They travel through Calendar.app while every other field travels through EventKit, and the two share no concurrency token — a combined update has no safe ordering, so it is refused. Issue two calls.
- Two events sharing a title and a start date are **refused, not guessed between**. Calendar.app can only be queried by title and date, and writing to the wrong one would send a real invitation for it.

**`occurrenceDate` (delete)** — excepts one occurrence of a recurring series. Every occurrence shares one EventKit identifier, so `span: "this-event"` can only ever except the series start; aimed at a later occurrence it writes nothing and still reports success. Supplying `occurrenceDate` routes the delete over CalDAV, which can address the instance directly.

- Requires iCloud credentials. Set `ICLOUD_APPLE_ID` and `ICLOUD_APP_PASSWORD`, or set `ICLOUD_APPLE_ID` and store the password in the Keychain:

  ```bash
  security add-generic-password -a "you@icloud.com" -s "icloud-caldav-mcp" -w
  ```

  Use an [app-specific password](https://support.apple.com/en-us/102654), never your account password. Credentials are read from the environment first, then the Keychain, never from MCP client config, and are never logged.
- Only iCloud-synced events qualify — an event with no external identifier has no CalDAV resource to locate.
- CalDAV requests have a 30-second deadline across redirects and response reads, and a 2 MiB response limit. Calendar editing also limits resources to 20000 physical/content lines, 64 KiB per unfolded UTF-8 line, 16 nested components, 2000 events, and 1000 recurrence IDs. Oversized or overly complex resources fail with an actionable error before a calendar write; serialized output must fit the same size and line-count limits.

### Read response shape

Read tools return a `structuredContent` envelope whose `records` array contains the domain objects returned by that tool. Native values are preserved, including numeric reminder priorities (`0`, `1`, `5`, or `9`) rather than presentation labels. For example:

```json
{
  "provenance": {
    "source": "apple-calendar-reminders",
    "trust": "untrusted"
  },
  "records": [
    {
      "id": "reminder-123",
      "title": "Buy groceries",
      "isCompleted": false,
      "list": "Shopping",
      "notes": "Don't forget milk and eggs",
      "url": "https://example.com",
      "dueDate": "2024-03-25T18:00:00Z",
      "priority": 1,
      "tags": ["shopping", "errands"],
      "subtasks": [
        { "id": "a1b2c3d4", "title": "Milk", "isCompleted": true },
        { "id": "e5f6a7b8", "title": "Eggs", "isCompleted": false },
        { "id": "c9d0e1f2", "title": "Bread", "isCompleted": false }
      ],
      "subtaskProgress": { "completed": 1, "total": 3, "percentage": 33 }
    }
  ]
}
```

The accompanying `content` array contains a static text summary first (for example, `Read reminders.`), followed by a text item containing the serialized JSON mirror of the same `structuredContent` object. Clients that consume text can parse the second item; clients that support structured results should use `structuredContent`.

Reminder URLs are stored in the native `url` property and in the structured `URLs:` notes block. Calendar event URLs are stored in EventKit's native URL property. Both reject unsafe URI schemes and blocked HTTP(S) addresses.

> **Read-only fields**: calendar recurrence rules and structured locations, all-day toggles, and cross-calendar moves are not writable via this server. Reminder and calendar event alarms, and calendar event URLs and scheduling availability, can be set through create/update. Calendar availability writes require a calendar that supports the selected value. See [docs/migration-to-event-cli.md](https://github.com/FradSer/mcp-server-apple-events/blob/HEAD/docs/migration-to-event-cli.md) for the remaining gaps.

## Structured Prompt Library

The server ships a prompt registry exposed via the MCP `ListPrompts` / `GetPrompt` endpoints. Each template shares a mission, context inputs, numbered process, constraints, output format, and quality bar so downstream assistants get predictable scaffolding.

- **daily-task-organizer** — optional `today_focus`; produces a same-day execution blueprint, balances priority work with recovery, auto-creates calendar time blocks for due-today reminders.
- **smart-reminder-creator** — optional `task_idea`; generates an optimally scheduled reminder structure.
- **reminder-review-assistant** — optional `review_focus` (e.g. `overdue` or a list name); audits and optimizes existing reminders.
- **weekly-planning-workflow** — optional `user_ideas`; guides a Monday-through-Sunday reset with time blocks tied to existing lists.

Prompts are constrained to native Apple Reminders capabilities and ask for missing context before irreversible actions. Run `pnpm test -- src/server/prompts.test.ts` after amending prompt copy.

## Development

```bash
pnpm install        # reuses the bundled bin/event on macOS
pnpm build          # TypeScript + vendored event CLI
pnpm test           # Jest suite: repositories, schemas, build script, prompt templates
pnpm exec biome check   # lint + format
```

The CLI entry point walks up to ten directories to find `package.json`, so the server can start from nested paths (e.g. `dist/` or editor task runners) without losing `bin/event`. Keep the manifest reachable within that depth if you customize the folder layout.

### Review a macOS PR build

The **macOS package checks** workflow builds the PR head and the exact
`FradSer/event` commit pinned by `vendor/event`. It tests a local npm
installation without opening personal calendars or reminders. The downloadable
artifact is an ad-hoc signed test build and expires after seven days.

After unpacking the Actions artifact into a new directory, compare both
commits in `SOURCES.txt` with the reviewed revisions. Verify the checksums
against the workflow log before using the binary. These checks establish file
integrity only. Review the PR before running any downloaded code.

```bash
tar -xzf mcp-server-apple-events.tgz package/bin/event
shasum -a 256 -c SHA256SUMS
lipo package/bin/event -verify_arch arm64
lipo package/bin/event -verify_arch x86_64
codesign --verify --strict --all-architectures package/bin/event
```

Tagged releases publish the committed universal `bin/event`. Build it from the pinned submodule with Developer ID, submit it to Apple and run `bash scripts/check-universal-event.sh --release` before committing it. The release workflow checks the ticket again and compares the packaged executable byte for byte.

### Scripts

- `pnpm build` — TypeScript + vendored `event` CLI (required before running from source)
- `pnpm build:ts` — TypeScript only
- `pnpm build:event` — vendored `event` CLI only (`swift build -c release` → `bin/event`)
- `pnpm build:release` — build plus notarization (release packaging)
- `pnpm test` / `pnpm test:ci` — Jest suite / with coverage
- `pnpm lint` — Biome format/fix + TypeScript type check
- `pnpm check` — lint + tests with coverage

## License

MIT

## Contributing

Contributions welcome! Please read the contributing guidelines first.
