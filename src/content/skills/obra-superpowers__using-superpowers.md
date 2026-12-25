---
name: "using-superpowers"
description_en: "Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions"
description_tr: "Herhangi bir konuşma başlatırken kullanın - skill'lerin nasıl bulunacağını ve kullanılacağını belirler, clarification soruları da dahil olmak üzere HERHANGİ bir yanıt vermeden önce skill invocation gerektirir."
category: "Design"
repo: "obra/superpowers"
stars: 343670
url: "https://github.com/obra/superpowers/blob/HEAD/skills/using-superpowers/SKILL.md"
path: "skills/using-superpowers/SKILL.md"
is_collection: false
body_length: 2978
has_scripts: false
has_references: true
has_examples: false
related_files: []
body_tr: |-
  <SUBAGENT-STOP>
  Eğer belirli bir görevi yürütmek için bir alt-agent olarak gönderildiyseniz, bu beceriyi atlayın.
  </SUBAGENT-STOP>
  
  <EXTREMELY-IMPORTANT>
  Bir becerinin yaptığınız işe uygulanması için %1 bir şans olduğunu düşünüyorsanız, beceriyi MUTLAKA çağırmalısınız.
  
  BİR BECERİ GÖREVİNİZE UYUYORSA, SEÇİMİNİZ YOKTUR. BUNU KULLANMANIZ GEREKIR.
  
  Bu konuda ödün verilmez. Bu isteğe bağlı değildir. Bunun dışına çıkamazsınız.
  </EXTREMELY-IMPORTANT>
  
  ## Talimat Önceliği
  
  Superpowers becerileri varsayılan sistem prompt davranışını geçersiz kılar, ancak **kullanıcı talimatları her zaman üstün gelir**:
  
  1. **Kullanıcının açık talimatları** (CLAUDE.md, GEMINI.md, AGENTS.md, doğrudan istekler) — en yüksek öncelik
  2. **Superpowers becerileri** — çatıştıkları yerde varsayılan sistem davranışını geçersiz kılar
  3. **Varsayılan sistem prompt** — en düşük öncelik
  
  Eğer CLAUDE.md, GEMINI.md veya AGENTS.md "TDD kullanmayın" derse ve bir beceri "her zaman TDD kullanın" derse, kullanıcının talimatlarını izleyin. Kullanıcı kontrolde.
  
  ## Becerilere Nasıl Erişilir
  
  **Beceri dosyalarını asla dosya araçlarıyla manuel olarak okumayın** — becerinizin düzgün şekilde etkinleştirilmesini sağlamak için her zaman platformunuzun beceri yükleme mekanizmasını kullanın.
  
  **Claude Code'da:** `Skill` aracını kullanın. Bir beceriyi çağırdığınızda, içeriği yüklenir ve size sunulur — doğrudan izleyin.
  
  **Codex'te:** Beceriler yerel olarak yüklenir. Bir beceri etkinleştirildiğinde sunulan talimatları izleyin.
  
  **Copilot CLI'de:** `skill` aracını kullanın. Beceriler yüklü eklentilerden otomatik olarak keşfedilir.
  
  **Gemini CLI'de:** Beceriler `activate_skill` aracı aracılığıyla etkinleştirilir. Gemini, beceri meta verilerini oturum başında yükler ve tam içeriği talep üzerine etkinleştirir.
  
  **Diğer ortamlarda:** Platform-spesifik beceri yükleme yöntemleri için platformunuzun belgelerine bakın.
  
  ## Platform Uyarlaması
  
  Beceriler herhangi bir çalışma zamanının araçlarını adlandırmak yerine eylemlerde konuşur ("bir alt-agent gönder", "bir yapılacak oluştur", "bir dosya oku"). Platform başına araç eşdeğerleri ve talimatlar dosyası kuralları için [claude-code-tools.md](https://github.com/obra/superpowers/blob/HEAD/references/claude-code-tools.md), [codex-tools.md](https://github.com/obra/superpowers/blob/HEAD/references/codex-tools.md), [copilot-tools.md](https://github.com/obra/superpowers/blob/HEAD/references/copilot-tools.md), [gemini-tools.md](https://github.com/obra/superpowers/blob/HEAD/references/gemini-tools.md), [pi-tools.md](https://github.com/obra/superpowers/blob/HEAD/references/pi-tools.md) ve [antigravity-tools.md](https://github.com/obra/superpowers/blob/HEAD/references/antigravity-tools.md) bölümlerine bakın. Gemini CLI kullanıcıları GEMINI.md aracılığıyla otomatik olarak araç haritasını yüklenir.
  
  # Becerileri Kullanma
  
  ## Kural
  
  **Herhangi bir yanıt veya eylemden ÖNCE ilgili veya talep edilen becerileri çağırın.** Bir becerinin uygulanması için %1 bir şans olması bile, beceriyi kontrol etmek için çağırmalısınız anlamına gelir. Çağırılan bir beceri durumun yanlış olduğu ortaya çıkarsa, onu kullanmanız gerekmez.
  
  ```dot
  digraph skill_flow {
      "Kullanıcı mesajı alındı" [shape=doublecircle];
      "Plan moduna girmek üzere mü?" [shape=doublecircle];
      "Zaten beyin fırtınası yaptı mı?" [shape=diamond];
      "Beyin fırtınası becerisini çağır" [shape=box];
      "Herhangi bir beceri uygulanabilir mi?" [shape=diamond];
      "Beceriyi çağır" [shape=box];
      "Duyur: '[beceri] kullanılıyor [amaç] için'" [shape=box];
      "Kontrol listesi var mı?" [shape=diamond];
      "Her öğe için bir yapılacak oluştur" [shape=box];
      "Beceriyi tam olarak takip et" [shape=box];
      "Yanıt ver (açıklamalar da dahil)" [shape=doublecircle];
  
      "Plan moduna girmek üzere mü?" -> "Zaten beyin fırtınası yaptı mı?";
      "Zaten beyin fırtınası yaptı mı?" -> "Beyin fırtınası becerisini çağır" [label="hayır"];
      "Zaten beyin fırtınası yaptı mı?" -> "Herhangi bir beceri uygulanabilir mi?" [label="evet"];
      "Beyin fırtınası becerisini çağır" -> "Herhangi bir beceri uygulanabilir mi?";
  
      "Kullanıcı mesajı alındı" -> "Herhangi bir beceri uygulanabilir mi?";
      "Herhangi bir beceri uygulanabilir mi?" -> "Beceriyi çağır" [label="evet, %1 bile"];
      "Herhangi bir beceri uygulanabilir mi?" -> "Yanıt ver (açıklamalar da dahil)" [label="kesinlikle hayır"];
      "Beceriyi çağır" -> "Duyur: '[beceri] kullanılıyor [amaç] için'";
      "Duyur: '[beceri] kullanılıyor [amaç] için'" -> "Kontrol listesi var mı?";
      "Kontrol listesi var mı?" -> "Her öğe için bir yapılacak oluştur" [label="evet"];
      "Kontrol listesi var mı?" -> "Beceriyi tam olarak takip et" [label="hayır"];
      "Her öğe için bir yapılacak oluştur" -> "Beceriyi tam olarak takip et";
  }
  ```
  
  ## Uyarı İşaretleri
  
  Bu düşünceler DURUŞ anlamına gelir — rasyonalize ediyorsunuz:
  
  | Düşünce | Gerçek |
  |---------|--------|
  | "Bu sadece basit bir soru" | Sorular görevdir. Beceriler için kontrol edin. |
  | "Önce daha fazla bağlam ihtiyacım" | Beceri kontrolü açıklayıcı sorulardan ÖNCE gelir. |
  | "Kod tabanını ilk olarak keşfetme izin verin" | Beceriler SIZE nasıl keşfedileceğini söyler. Önce kontrol edin. |
  | "Git/dosyaları hızlı kontrol edebilir" | Dosyalarda konuşma bağlamı yoktur. Beceriler için kontrol edin. |
  | "Önce bilgi toplayalım" | Beceriler SIZE bilgi nasıl toplanacağını söyler. |
  | "Bu resmi bir beceri gerektirmez" | Bir beceri varsa, kullanın. |
  | "Bu beceriyi hatırlıyorum" | Beceriler gelişir. Mevcut sürümü okuyun. |
  | "Bu bir görev olarak sayılmaz" | Eylem = görev. Beceriler için kontrol edin. |
  | "Beceri aşırıya kaçıyor" | Basit şeyler karmaşık hale gelir. Kullanın. |
  | "İlk olarak bunu yapacağım" | Herhangi bir şey yapmadan ÖNCE kontrol edin. |
  | "Bu verimli hissettiriyor" | Disiplinsiz eylem zamanı ziyi. Beceriler bunu önler. |
  | "Bu ne anlama geldiğini biliyorum" | Konsepti bilmek ≠ beceriyi kullanmak. Çağırın. |
  
  ## Beceri Önceliği
  
  Birden çok beceri uygulanabilirse, bu sırayı kullanın:
  
  1. **İlk olarak işlem becerilerini kullanın** (beyin fırtınası, sistematik hata ayıklama) - bunlar görevin NASIL yapılacağını belirler
  2. **İkinci olarak uygulama becerilerini kullanın** (ön uç tasarımı, mcp-builder) - bunlar yürütme rehberliği sağlar
  
  "X oluşturalım" → ilk beyin fırtınası, sonra uygulama becerileri.
  "Bu hataları düzelt" → ilk sistematik hata ayıklama, sonra alan-spesifik beceriler.
  
  ## Beceri Türleri
  
  **Katı** (TDD, sistematik hata ayıklama): Tam olarak takip edin. Disiplini uyarlanarak çıkmayın.
  
  **Esnek** (desenler): İlkeleri bağlama uyarla.
  
  Beceri kendisi size hangisini söyler.
  
  ## Kullanıcı Talimatları
  
  Talimatlar NE söyler, NASIL değil. "X ekle" veya "Y düzelt" iş akışlarını atlamak anlamına gelmez.
---

<SUBAGENT-STOP>
If you were dispatched as a subagent to execute a specific task, ignore this skill.
</SUBAGENT-STOP>

<EXTREMELY-IMPORTANT>
If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill.

IF A SKILL APPLIES TO YOUR TASK, YOU DO NOT HAVE A CHOICE. YOU MUST USE IT.

This is not negotiable. You cannot rationalize your way out of this.
</EXTREMELY-IMPORTANT>

## The Rule

**Invoke relevant or requested skills BEFORE any response or action** — including clarifying questions, exploring the codebase, or checking files. If it turns out wrong for the situation, you don't have to use it.

**Before entering plan mode:** if you haven't already brainstormed, invoke the brainstorming skill first.

Then announce "Using [skill] to [purpose]" and follow the skill exactly. If it has a checklist, create a todo per item.

## Skill Priority

When multiple skills apply, process skills come first — they set the approach, then implementation skills (frontend-design, etc.) carry it out. Brainstorming and systematic-debugging are Superpowers' most common process skills, but the rule holds for any of them.

- "Let's build X" → superpowers:brainstorming first, then implementation skills.
- "Fix this bug" → superpowers:systematic-debugging first, then domain skills.

## Red Flags

These thoughts mean STOP—you're rationalizing:

| Thought | Reality |
|---------|---------|
| "This is just a simple question" | Questions are tasks. Check for skills. |
| "I need more context first" | Skill check comes BEFORE clarifying questions. |
| "Let me explore the codebase first" | Skills tell you HOW to explore. Check first. |
| "I can check git/files quickly" | Files lack conversation context. Check for skills. |
| "Let me gather information first" | Skills tell you HOW to gather information. |
| "This doesn't need a formal skill" | If a skill exists, use it. |
| "I remember this skill" | Skills evolve. Read current version. |
| "This doesn't count as a task" | Action = task. Check for skills. |
| "The skill is overkill" | Simple things become complex. Use it. |
| "I'll just do this one thing first" | Check BEFORE doing anything. |
| "This feels productive" | Undisciplined action wastes time. Skills prevent this. |
| "I know what that means" | Knowing the concept ≠ using the skill. Invoke it. |

## Platform Adaptation

If your harness appears here, read its reference file for special instructions:

- Claude Code: `references/claude-code-tools.md`
- Codex: `references/codex-tools.md`
- Pi: `references/pi-tools.md`
- Antigravity: `references/antigravity-tools.md`
- Hermes Agent: `references/hermes-tools.md`
- Muse: `references/muse-tools.md`

## User Instructions

User instructions (CLAUDE.md, AGENTS.md, GEMINI.md, etc, direct requests) take precedence over skills, which in turn override default behavior. Only skip skill workflows or instructions when your human partner has explicitly told you to.
