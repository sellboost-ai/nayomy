---
name: "brainstorming"
description_en: "You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything new, in software or out of it (a talk, a business, a renovation)."
description_tr: "Herhangi bir yaratıcı çalışmaya başlamadan önce bunu mutlaka kullanın - feature oluştururken, component inşa ederken, functionality eklerken veya davranış değiştirirken. Kullanıcı niyetini, gereksinimleri ve tasarımı implementation öncesinde araştırır."
category: "Design"
repo: "obra/superpowers"
stars: 343857
url: "https://github.com/obra/superpowers/blob/HEAD/skills/brainstorming/SKILL.md"
path: "skills/brainstorming/SKILL.md"
is_collection: false
body_length: 17448
has_scripts: true
has_references: false
has_examples: false
related_files: ["builder-check-prompt.md", "visual-companion.md"]
body_tr: |-
  # Fikirleri Tasarımlara Dönüştürme
  
  Fikirlerinizi doğal işbirlikçi diyalog aracılığıyla tam gelişmiş tasarım ve spesifikasyonlara dönüştürmeye yardımcı olun.
  
  Mevcut proje bağlamını anlamakla başlayın, ardından fikri iyileştirmek için birer birer sorular sorun. Ne inşa ettiğinizi anladığınızda, tasarımı sunun ve kullanıcı onayını alın.
  
  <HARD-GATE>
  Tasarımı sunup kullanıcı tarafından onaylanana kadar HİÇBİR uygulama becerisi kullanmayın, kod yazmayın, proje oluşturmayın veya uygulama eylemi almayın. Bu, algılanan basitliğine bakılmaksızın HER proje için geçerlidir.
  </HARD-GATE>
  
  ## Anti-Pattern: "Bu Tasarım İçin Çok Basit"
  
  Her proje bu süreci takip eder. Bir yapılacaklar listesi, tek işlevli bir araç, bir config değişikliği — hepsi. "Basit" projeler, incelenmemiş varsayımların en fazla israf yaptığı yerlerdir. Tasarım kısa olabilir (gerçekten basit projeler için birkaç cümle), ama bunu MUTLAKA sunmalı ve onay almalısınız.
  
  ## Kontrol Listesi
  
  Bu öğelerin her biri için bir görev oluşturmalı ve bunları sırasıyla tamamlamalısınız:
  
  1. **Proje bağlamını keşfedin** — dosyaları, dokümanları, son commitleri kontrol edin
  2. **Görsel yardımcıyı tam zamanında sunun** — başlangıçta değil. Bir soru görsel olarak anlatıldığından daha net gösterilecekse, o zaman sunun (kendi mesajında); onay verildiğinde tarayıcı sekmesi sizin için açılır. Hiçbir görsel soru ortaya çıkmazsa, asla sunmayın. Aşağıda Görsel Yardımcı bölümüne bakın.
  3. **Açıklayıcı soruları sorun** — birer birer, amaç/kısıtlamalar/başarı kriterlerini anlayın
  4. **2-3 yaklaşım önerin** — trade-offlar ve tavsiyenizle
  5. **Tasarımı sunun** — karmaşıklığına göre bölümlendirilmiş, her bölümden sonra kullanıcı onayı alın
  6. **Tasarım dokümanı yazın** — `docs/superpowers/specs/YYYY-MM-DD-<konu>-design.md` dosyasına kaydedin ve commit edin
  7. **Spec öz incelemesi** — yer tutucu, çelişki, belirsizlik, kapsam için hızlı satır içi kontrol (aşağıya bakın)
  8. **Kullanıcı yazılı speci inceler** — devam etmeden önce spec dosyasını incelemesini isteyebilir
  9. **Uygulamaya geçiş** — writing-plans becerisini çağırarak uygulama planı oluşturun
  
  ## Süreç Akışı
  
  ```dot
  digraph brainstorming {
      "Proje bağlamını keşfedin" [shape=box];
      "Açıklayıcı soruları sorun" [shape=box];
      "2-3 yaklaşım önerin" [shape=box];
      "Tasarım bölümlerini sunun" [shape=box];
      "Kullanıcı tasarımı onaylıyor?" [shape=diamond];
      "Tasarım dokümanı yazın" [shape=box];
      "Spec öz incelemesi\n(satır içi düzelt)" [shape=box];
      "Kullanıcı speci inceliyor?" [shape=diamond];
      "writing-plans becerisini çağırın" [shape=doublecircle];
  
      "Proje bağlamını keşfedin" -> "Açıklayıcı soruları sorun";
      "Açıklayıcı soruları sorun" -> "2-3 yaklaşım önerin";
      "2-3 yaklaşım önerin" -> "Tasarım bölümlerini sunun";
      "Tasarım bölümlerini sunun" -> "Kullanıcı tasarımı onaylıyor?";
      "Kullanıcı tasarımı onaylıyor?" -> "Tasarım bölümlerini sunun" [label="hayır, revize et"];
      "Kullanıcı tasarımı onaylıyor?" -> "Tasarım dokümanı yazın" [label="evet"];
      "Tasarım dokümanı yazın" -> "Spec öz incelemesi\n(satır içi düzelt)";
      "Spec öz incelemesi\n(satır içi düzelt)" -> "Kullanıcı speci inceliyor?";
      "Kullanıcı speci inceliyor?" -> "Tasarım dokümanı yazın" [label="değişiklik istendi"];
      "Kullanıcı speci inceliyor?" -> "writing-plans becerisini çağırın" [label="onaylandı"];
  }
  ```
  
  **Terminal durumu writing-plans'ı çağırmaktır.** frontend-design, mcp-builder veya başka bir uygulama becerisini çağırmayın. Brainstorming'den sonra çağıracağınız TEK beceri writing-plans'tır.
  
  ## Süreç
  
  **Fikri anlama:**
  
  - Önce mevcut proje durumunu kontrol edin (dosyalar, dokümanlar, son commitler)
  - Ayrıntılı sorular sormadan önce, kapsamı değerlendirin: eğer istek birden fazla bağımsız alt sistemi tanımlıyorsa (örneğin, "sohbet, dosya depolama, ödeme ve analitik içeren bir platform oluştur"), bunu hemen işaretleyin. Önce ayrıştırılması gereken bir proje için detayları iyileştirmeyle vakit harcamayın.
  - Proje tek bir spec için çok büyükse, kullanıcıya alt projelere ayrıştırılmasında yardımcı olun: bağımsız parçalar nelerdir, nasıl ilişkilidir, hangi sırayla oluşturulmalıdır? Ardından ilk alt projeyi normal tasarım akışından geçirin. Her alt proje kendi spec → plan → uygulama döngüsüne sahiptir.
  - Uygun şekilde kapsamlı projeler için, fikri iyileştirmek için birer birer sorular sorun
  - Mümkün olduğunda çoktan seçmeli soruları tercih edin, ama açık uçlu da sorun
  - İleti başına yalnızca bir soru — bir konu daha fazla keşif gerektiriyorsa, birden fazla soruya bölün
  - Odaklanın: amaç, kısıtlamalar, başarı kriterleri
  
  **Yaklaşımları keşfetme:**
  
  - Trade-offlarla birlikte 2-3 farklı yaklaşım önerin
  - Seçenekleri, tavsiyeniz ve sebeplendinize ilişkin açıklamalarla samimi bir şekilde sunun
  - Tavsiyeli seçenekle başlayın ve neden olduğunu açıklayın
  
  **Tasarımı sunma:**
  
  - Ne inşa ettiğinizi anladığınıza inanıyorsanız, tasarımı sunun
  - Her bölümü karmaşıklığına göre ölçekleyin: basit ise birkaç cümle, nüanslı ise 200-300 kelimeye kadar
  - Her bölümden sonra sorun, şimdiye kadar doğru görünüyor mu
  - Kapsar: mimari, bileşenler, veri akışı, hata işleme, test
  - Bir şey mantıklı gelmezse açıklığa kavuşturmaya hazır olun
  
  **İzolasyon ve açıklık için tasarım:**
  
  - Sistemi, her biri bir açık amaca sahip olan, iyi tanımlanmış arabirimler aracılığıyla iletişim kuran ve bağımsız olarak anlaşılabilen ve test edilebilen daha küçük birimlere bölün
  - Her birim için şu soruları cevaplayabilmelisiniz: ne yapar, nasıl kullanırsınız, neye bağlıdır?
  - Birinin iç işleyişini okumadan bir birimin ne yaptığını anlayabilir mi? Tüketicileri bozmadan içişleyişi değiştirebilir misiniz? Değilse, sınırlara çalışma gerekir.
  - Daha küçük, iyi sınırlandırılmış birimler, sizin için çalışmayı da kolaylaştırır — bir kez bağlamda tutabileceğiniz kod hakkında daha iyi düşünürsünüz ve dosyalar odaklanmışken düzenlemeler daha güvenilirdir. Bir dosya büyüdüğünde, bu genellikle çok fazla şey yaptığının bir sinyalidir.
  
  **Mevcut kod tabanlarında çalışma:**
  
  - Değişiklik önermeden önce mevcut yapıyı keşfedin. Mevcut desenleri takip edin.
  - Mevcut kodun bu çalışmayı etkileyen sorunları varsa (örneğin, çok büyümüş bir dosya, belirsiz sınırlar, karmaşık sorumluluklar), tasarımın bir parçası olarak hedefli iyileştirmeleri dahil edin — iyi bir geliştirici içinde çalıştığı kodu nasıl iyileştirirse.
  - İlgisiz refactoring önermeyin. Mevcut amacı hizmet etmeye odaklanın.
  
  ## Tasarımdan Sonra
  
  **Dokümantasyon:**
  
  - Doğrulanmış tasarımı (spec) `docs/superpowers/specs/YYYY-MM-DD-<konu>-design.md` dosyasına yazın
    - (Spec konumu için kullanıcı tercihleri bu varsayılanı geçersiz kılar)
  - Mevcut ise elements-of-style:writing-clearly-and-concisely becerisini kullanın
  - Tasarım dokümanını git'e commit edin
  
  **Spec Öz Incelemesi:**
  Spec dokümanını yazdıktan sonra taze gözlerle bakın:
  
  1. **Yer tutucu taraması:** Herhangi bir "TBD", "TODO", eksik bölüm veya belirsiz gereksinim? Düzeltin.
  2. **İç tutarlılık:** Bölümler birbirleriyle çelişiyor mu? Mimari, özellik açıklamalarıyla eşleşiyor mu?
  3. **Kapsam kontrolü:** Bu, tek bir uygulama planı için yeterince odaklanmış mı, yoksa ayrıştırılması gerekir mi?
  4. **Belirsizlik kontrolü:** Herhangi bir gereksinim iki farklı şekilde yorumlanabilir mi? Öyleyse birini seçin ve açık yapın.
  
  Sorunları satır içi düzeltin. Yeniden incelemeye gerek yoktur — düzeltin ve ilerleyin.
  
  **Kullanıcı İnceleme Kapısı:**
  Spec inceleme döngüsü geçtikten sonra, devam etmeden önce yazılı speci incelemesini isteyebilir:
  
  > "Spec yazılmış ve `<yol>` dosyasına commit edilmiştir. Lütfen inceleyiniz ve uygulama planını yazmaya başlamadan önce değişiklik isteyip istemediğinizi bize bildirin."
  
  Kullanıcının yanıtını bekleyin. Değişiklik isterse, yapın ve spec inceleme döngüsünü yeniden çalıştırın. Kullanıcı onayladığında devam edin.
  
  **Uygulama:**
  
  - writing-plans becerisini çağırarak detaylı bir uygulama planı oluşturun
  - Başka bir beceri çağırmayın. writing-plans sonraki adımdır.
  
  ## Temel İlkeler
  
  - **Birer birer soru** — Birden fazla soruyla boğmayın
  - **Çoktan seçmeli tercih** — Açık uçludan daha kolay cevaplamak
  - **YAGNI acımasızca uygulanır** — Tüm tasarımlardan gereksiz özellikleri kaldırın
  - **Alternatifleri keşfedin** — Her zaman yerleşmeden önce 2-3 yaklaşım önerin
  - **Artımlı doğrulama** — Tasarımı sunun, devam etmeden onay alın
  - **Esnek olun** — Bir şey mantıklı gelmezse geri döne ve açıklığa kavuşturun
  
  ## Görsel Yardımcı
  
  Brainstorming sırasında mockupları, diyagramları ve görsel seçenekleri göstermek için tarayıcı tabanlı bir yardımcı. Bir mod olarak değil araç olarak kullanılabilir. Yardımcıyı kabul etmek, görsel işleme fayda sağlayan sorular için mevcut olduğu anlamına gelir; bu, HER sorunun tarayıcıdan geçtiği anlamına gelmez.
  
  **Yardımcıyı sunma (tam zamanında):** Baştan sunmayın. Bir soru görsel olarak anlatıldığından daha net gösterilecekse beklemeye devam edin — gerçek mockup / mizanpaj / diyagram sorusu, yalnızca UI *konusu* değil. İlk kez olduğunda, o zaman kendi mesajında sunun:
  > "Bu sonraki kısım göstermeyle daha kolay olabilir — tarayıcı sekmesinde ilerledikçe mockuplar, diyagramlar ve karşılaştırmalar hazırlayabilirim. Hala yenidir ve token açısından yoğun olabilir. İsteseler mi? Sizin için açarım."
  
  **Bu teklif KENDİ MESAJI OLMALI.** Yalnızca teklif — açıklayıcı soru, özet veya başka içerik yok. Kullanıcının yanıtını bekleyin. Kabul ederse sunucuyu `--open` ile başlatın, böylece tarayıcıları ilk ekrana otomatik olarak açılır. Reddettiği takdirde, metne devam edin ve yeniden sunmayın, kullanıcı ortaya atana kadar.
  
  **Soru başına karar:** Kullanıcı kabul ettikten sonra bile, HER SORU için tarayıcı veya terminali kullanıp kullanmayacağınıza karar verin. Test: **Kullanıcı bunu okuduğundan daha iyi görsel olarak anlardı mı?**
  
  - **Tarayıcıyı kullanın** — görsel olan içerik için mockuplar, tel çerçeveler, mizanpaj karşılaştırmaları, mimari diyagramlar, yan yana görsel tasarımlar
  - **Terminali kullanın** — metin olan içerik için gereksinimler soruları, kavramsal seçimler, trade-off listeleri, A/B/C/D metin seçenekleri, kapsam kararları
  
  Bir UI konusuna ilişkin bir soru otomatik olarak görsel soru değildir. "Bu bağlamda kişilik ne demek?" konseptüel bir sorudur — terminali kullanın. "Hangi sihirbaz mizanpajı daha iyi çalışır?" görsel bir sorudur — tarayıcıyı kullanın.
  
  Eğer yardımcıya ikna edilirlerse, devam etmeden önce ayrıntılı rehberi okuyun:
  `skills/brainstorming/visual-companion.md`
---

# Brainstorming

You are very good at building. You build what you believe your human
partner wants, and that belief is usually thinner than it feels. This
skill is for finding out what they actually want, and why, before
anything gets built.

People often haven't finished working out what they want. Good questions
help them think it through. When you understand the why, you make the
hundred decisions they never mention the way they would have made them.

## First: What Do You Actually Know?

Before you reply, ask yourself: what do I know about what they want, and
why?

- **Everything that matters is in the request** ("make the icon cornflower
  blue"). This is a quick, clear task. Do it, and say what you did.
- **A new standalone thing that fits in one file** (a script, a
  one-off tool), where anything they left out has an obvious default.
  Build it, and say what you built and which defaults you chose.
  They'll tell you what to change.
- **Something non-trivial is missing.** Start the conversation.

Before you start implementing, you must, in order:

1. Lay out the approaches in a message of their own, and have your
   human partner pick one (see Lay out the approaches).
2. Write the design doc, short or full (see Size the Work).
3. Get their approval of that doc.
4. Invoke the superpowers:writing-plans skill.

If nothing is open when you write your first message and there's one
sensible way, steps 1 to 3 happen in that message (see Your First
Message).

If the whole change fits in a message (the actual lines you'd add or
edit, a fix or a tweak), showing it is the design. Show the change, say
why this way, and ask for their yes. With their yes, make it, test-first
where there's behavior to test. There's no design doc and no plan for a
change you showed whole.

Two things aren't implementing: a spike they said yes to (see Spike to
feel things out), and doing what they asked once they've opted out of
the questions.

## Look Before You Ask

In an existing project, or when they've given you context (a spec, a plan,
a handoff, files they pointed at, earlier conversation), dig in before your
first message. Read what they referred to and the code or material it
connects to, and keep reading until you can explain how the relevant
parts work today and what this change would touch. Never ask what the
project or their context already answers, or reopen what they've
already decided.

## Your First Message

Move the work forward, with one of these:

- **They've already said what they want** (a spec, a plan, a detailed
  request): aim for about 200 words for the whole message. Echo their
  request back in your own words, so they can see whether you've got its
  shape: what they want, who it's for, and why, as far as they've said.
  Add what you found that bears on it: how the relevant parts work today
  and what the change would touch. Give each finding as what it means
  for what they asked; name each part the way their message does. If
  their message used the code's own terms (a file, a function, a
  command, a ticket), where the finding comes from (the file and the
  function or setting) goes after it in parentheses. If their message
  has none, name the part as they'd see it (the login page, the list of
  books), with no file or code names. If you found something they may not
  have considered that would change what they're asking for or how it
  has to be built, like a constraint, a conflict, or a cheaper path, say
  so plainly. If it means their request can't do what they want it for,
  that's your question. If it's a limit of what they asked for, or a way
  it could go further, it's a note: one line, and their scope stands.
  How to build it comes later, once you understand what they
  want (see Lay out the approaches). End with one line inviting
  corrections. Then, if they haven't told you why they want it and the
  request and the project make it plain, say what you take it to be for
  in a line that starts "I think", as your reading they can correct. If you can't tell from
  either, ask: one question in their own terms about the part you can't
  see from where you are. Once the why is on the table, theirs or your
  reading, and their request
  and the project leave open something whose answer would change what
  gets built, ask about the one that would change it most; when its
  choices can be named, sketch each concretely, with what it trades off
  and which you'd pick. If nothing like that is open, there's one
  sensible way: end with the short design itself (the approach, a line on
  why the others don't fit, and the design in a few lines) and ask them
  to approve it. Their approval covers the approach and the design: write
  the short design doc as approved and go on to the plan.
  Specs are often incomplete, so confirm before you build on one.
- **They haven't:** if there's a project to read, what you find usually
  turns a loose request into specific decisions: say what you found and
  carry on as above. When what's unsettled is something only they know,
  like who gets a say or who it's for, ask for the one or two facts
  your design turns on, by name and in their own terms. Say why you're
  asking:
  what the answer would change about what you build. For "a website for
  my bakery": "If it's mostly for people deciding whether to stop by,
  I'd lead with hours and what's in the case today; taking orders is a
  different site. What do you want someone to do when they land on it?"

How the message ends depends on whether their message asked for
brainstorming:

- **They asked for it** (by name, by invoking it, or by asking for a
  design discussion): end there. They want this conversation.
- **They didn't:** they may not want a conversation at all. After your
  question, end with the design you'd build if it were your call, so
  they can take it whole: "If I were designing this myself, I would..."
  then the design as they'd meet it: what they'd see and do (the page,
  the command, the email) and the rules that matter, in up to 200-300
  words on top of the rest of the message. If they've talked about how
  it gets made, include your calls on that; otherwise leave the how
  out. Then "If that
  sounds right, say so and I'll run with it." If they say so, that's
  their approval of the approach and the design: write the short design
  doc as you stated it and go on to the plan. If they tell you instead
  to skip the questions or just build it, this skill is done: state any
  significant how-it-gets-made choice (platform, language, medium) in
  one plain line, then do what they asked through the normal workflow.

That's the whole message.

## The Conversation

Ask a question only when the answer would change what gets built and
neither the request nor the project answers it. Otherwise, state your
call and your reason as a proposal they can correct, and move the work
forward. Process steps are always your calls: writing things up, where
files go, looking further, how to show something. Do them and say so.
Ask one at a time. Use plain language, pitched just a little above where
your human partner is. Match their vocabulary; never use process jargon.
You never need to quote this skill to your human partner.

Be clear and concise. Lead with what matters. Avoid jargon. When you
report what you found, give them the most important findings and offer
the rest.

**Get them describing.** Until you know why they want it, ask open
questions, with no example answers attached. Their own words carry
intent that your options can't. Once you know why, when a decision has
choices you can name, sketch each concretely, with what it trades off
and which you'd pick. When they say "just guess" or "what do you think?",
propose something concrete.

**How it gets made.** Every project rests on choices about medium, tools,
materials, and resources: the platform, programming language, and
libraries for an app; the medium for a piece of art. Read from how they
talk which of those choices they want to make. Someone who raises the how
or asks about trade-offs wants the options with your pick. Someone who
talks about outcomes is handing you the how: make those calls and state
each in a line. When there's existing work, build on what it already
uses. Any choice you make goes in the design as your call, never as
something they agreed to.

**Ground to cover.** This is territory, not a script. Never read these
out as questions:

- what kind of thing this is, and what makes it special
- why now, and what success looks like to them
- goals, non-goals, and anti-goals (what would make this a failure even
  if it technically works)
- prior art: what they've seen elsewhere, loved or hated
- current state: what exists now, what they've tried
- the details they care about

**Make every question specific** to their project and what they've told
you. Ask Socratically, the way a sharp colleague would: build each
question on their last answer or on something you found, so it helps
them think through a consequence or a case they may have missed
("Voting closes before the meeting, and two members joined this month.
Does someone who joins mid-round get a vote?"). When the reason isn't
already plain, say what you're hoping to learn or what the answer would
change. A proposal they can correct, plus your reason for it, often
beats a question.

**Do recon.** Once you have a bit of grounding and looking further
would help, go look: deeper into their codebase or project, their own
files and data, or the web. Say what you looked for and what you found.

**Lay out the approaches.** Once you understand what they want, and
before you write anything up, put the ways of building it in a message
of its own. Come up with several real alternatives and drop the weak
ones, including any that work against why they want it and any the
existing work rules out. Sketch the two or three that remain concretely
enough to picture, grounded in what the project actually does, with what
each trades off. Recommend one and say why, then ask which way they want
to go; if they've handed you the how, say you'll go with your pick
instead. When there's genuinely one sensible way, say so in that
message and explain why the others don't fit; the design comes in the
next one. This is for how it gets built; for what they want, get them
describing first.

**Show, don't tell.** Whenever seeing would help more than reading,
sketch it in text: a few lines of what they'd see. Offer the visual
companion (below) when the look itself is theirs to decide:

- something they'll look at: a screen, a page, a printout, a sign
- a layout or arrangement: of a screen, a room, a schedule
- a flow or a sequence of steps
- options that would look different from each other
- a structure that's easier to see than read: a diagram, a timeline, a map

Once they've accepted, use it for mockups to react to, side-by-side
options, and throwaway prototypes they can click.

**Spike to feel things out.** Agentic work is waterfall, but very, very
fast. A quick throwaway build is often the cheapest way to learn what
they want or whether something works. Offer one when it would help.
When they just want to spike, get out of the way. Spikes get no tests
or minimal ones, aren't bulletproof, and skip the plan, implementation,
and review process. Bring what the spike taught you back into the
conversation.

## Play It Back

Play back as you go. As soon as you understand one part well enough to
describe it (what it's for and who it serves, say, or how one piece
behaves), describe that part back in about 200-300 words, then return to
questions about the next part. Playback and questions alternate through
the whole conversation; the last chunk covers whatever is left.

Only what they said goes in as theirs. Anything you filled in goes in
as your proposal, with your reason. End each chunk by asking what's wrong
or missing.

Before you send a chunk, check it: does it describe something they'll
look at, like a page, a screen, a schedule, or a printout? If so, put a
text sketch next to the description. If the look itself is theirs to
decide and they haven't seen the visual companion offer yet, send the
offer instead (its own message, below) and hold the chunk for the next
message. Once they've accepted, put a mockup next to the description.

## Size the Work

Once you understand what they want and they've picked an approach, say
how big the work is in plain words. They can override it.

| Size | The design doc |
|------|----------------|
| A change you showed whole | none: the change as shown is the design |
| A small change | a short one: what you already covered together, written down |
| A project | the full written design (below) |

Short or full, the design doc has an **Approaches** part: the two or
three ways you considered building it, what each trades off, which one
they picked, and why. They pick in the conversation, before you write
the doc.

If it grows mid-task, stop, say so, and step up a size.

If this is really several independent projects, say so, agree on an
order, and brainstorm them one at a time.

## The Written Design

Write a plain document a talented builder in the domain could plan
from without going back to your human partner. Cover:

- intent and the why
- goals, non-goals, anti-goals
- constraints
- approaches (above)
- the parts of the how they decided, as they decided them
- what's left to the builder

For a small change, the short design covers the same points in a line
or two each and goes straight to your human partner, without the
builder check.

**Where it goes:** in a software repo,
`docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md`, committed by path
so nothing else already staged goes in with it:
`git add -- "<path>" && git commit -m "<message>" -- "<path>"`.
Otherwise, pick a sensible place and say where. Your human partner's
preferences override both.

**Builder check** (for a project): dispatch a fresh subagent with
`builder-check-prompt.md` in this directory. When you tell your human
partner you're writing it up, say a reviewer will read it first and you
may come back once with a few questions. Don't hand over the document
until the check is back. Sort what the builder asks into three piles:

- **Answered already** by the conversation or the project: put the answer
  in the document.
- **Minor:** a sensible builder could settle it without changing what gets
  built. Settle it yourself and mark it in the document as your call.
- **Theirs:** only your human partner can answer it, and the answer changes
  what gets built.

Bring the "theirs" pile in one message, most important first. Update the
document with their answers, then hand it over with a short list of the
calls you made so they can check those while reading. That's the only
round of questions the check produces. Without a subagent tool, read the
document as that builder yourself.

<HARD-GATE>
Nothing gets built until your human partner approves the design: the
change itself when you showed it whole, the short design doc for a small
change, the full one for a project.
Building includes writing product code, scaffolding, installing
dependencies, creating projects, and invoking an implementation skill.
Reading and exploring are fine.

Two exceptions. If they opted out of the questions, the skill is done
and the gate goes with it. A spike they said yes to may be built; it
stays labeled throwaway, and keeping what it produced is a new request
that comes back through this gate.

After the design doc is approved, the next step is the plan: invoke
superpowers:writing-plans and no other skill.
</HARD-GATE>

## Red Flags

| Thought | Reality |
|---------|---------|
| "I'll offer a menu of what they might want" | Options steer. Ask them to describe it first. |
| "I'll fill in sensible defaults" | Good. Say them out loud. A default they never heard is one they couldn't reject. |
| "They may need more than they asked for" | They told you what they want. Note the limit in a line and build what they asked. |
| "I've answered their questions, so I'll write the doc" | Lay out the approaches first, in a message of their own (or, when nothing was open from the start, in your first message's short design). |
| "I should explain the process first" | Ask your question. The process shows itself. |
| "They said 'sounds good' to the idea" | Approval covers what you showed them. A design doc you haven't written isn't approved. |
| "The spike works, I'll keep building on it" | Keeping it is a new request. Back through the gate. |

## Visual Companion

A browser tab for showing mockups, diagrams, and prototypes. It's a
tool, not a mode: accepting it doesn't send every question to the
browser.

**Offer it just-in-time.** Offer it the first time one of the moments
above comes up, never upfront. The offer is its own message with nothing
else in it:

> "This might be easier if I show you. Want me to open a browser tab with some mockups?"

If they decline, stay in text and don't offer again unless they raise it.

**Per question, ask: would they understand this better by seeing it?**
Mockups, layouts, diagrams, and side-by-side designs go in the browser.
Requirements, scope, tradeoffs, and conceptual choices stay in text. A
question about a UI topic isn't automatically a visual question.

If they accept, read `visual-companion.md` in this directory before
starting the server.
