---
name: "tdd"
description_en: "Test-driven development. Use when the user wants to build features or fix bugs test-first, mentions \"red-green-refactor\", or wants integration tests."
description_tr: "Test-driven development yaklaşımıyla kırmızı-yeşil-refactor döngüsünü uygulayın. Kullanıcı TDD ile özellik geliştirmek veya hata düzeltmek istediğinde, \"red-green-refactor\" metodundan bahsettiğinde, entegrasyon testleri veya test-first geliştirme talep ettiğinde kullanın."
category: "Design"
repo: "mattpocock/skills"
stars: 357430
url: "https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/tdd/SKILL.md"
path: "skills/engineering/tdd/SKILL.md"
is_collection: false
body_length: 3735
has_scripts: false
has_references: false
has_examples: false
related_files: ["mocking.md", "tests.md"]
body_tr: |-
  # Test-Driven Development
  
  ## Felsefe
  
  **Temel ilke**: Testler davranışı public interface'ler üzerinden doğrulamalı, implementasyon detaylarından değil. Kod tamamen değişebilir; testler değişmemeli.
  
  **İyi testler** entegrasyon tarzındadır: real kod yollarını public API'ler üzerinden çalıştırırlar. Sistemin _ne_ yaptığını, _nasıl_ yaptığını değil, anlatırlar. İyi bir test bir specification gibi okunur - "user geçerli cart ile checkout yapabilir" tam olarak hangi kabiliyetin var olduğunu söyler. Bu testler refactor'ları survive ederler çünkü iç yapıya umursamazlar.
  
  **Kötü testler** implementasyona bağlıdır. Internal collaborator'ları mock ederler, private method'ları test ederler, veya external araçlar üzerinden doğrularlar (örneğin interface'i kullanmak yerine doğrudan database sorgulama). Uyarı işareti: test refactor yaptığında kırılır ama davranış değişmemiş. Eğer internal bir function'ı rename ettiğinizde testler fail olursa, bu testler implementasyonu test ediyordu, davranışı değil.
  
  Örnekler için [tests.md](https://github.com/mattpocock/skills/blob/HEAD/tests.md)'ye ve mocking yönergeleri için [mocking.md](https://github.com/mattpocock/skills/blob/HEAD/mocking.md)'ye bak.
  
  ## Anti-Pattern: Horizontal Slices
  
  **YAPMAYINIZ tüm testleri önce yazıp, sonra tüm implementasyonu yazınız.** Bu "horizontal slicing" - RED'i "tüm testleri yaz" ve GREEN'i "tüm kodu yaz" olarak almak.
  
  Bu **çöp testler** üretir:
  
  - Toplu yazılan testler _hayal edilen_ davranışı test eder, _gerçek_ davranışı değil
  - Sonunda şeylerin _şekli_ni test edersiniz (data structure'lar, function signature'ları) user-facing davranıştan ziyade
  - Testler gerçek değişikliklere duyarsız hale gelir - davranış kırıldığında pass eder, davranış iyiyken fail eder
  - Headlight'larınızı aşarsınız, implementasyonu anlamadan test structure'a commit etmiş olursunuz
  
  **Doğru yaklaşım**: Tracer bullet'lar via vertical slices. Bir test → bir implementasyon → tekrarlayın. Her test önceki döngüden öğrendiklerinize cevap verir. Kodu az önce yazdığınız için, tam olarak hangi davranışın önemli olduğunu ve nasıl doğrulanacağını bilirsiniz.
  
  ```
  YANLIŞ (horizontal):
    RED:   test1, test2, test3, test4, test5
    GREEN: impl1, impl2, impl3, impl4, impl5
  
  DOĞRU (vertical):
    RED→GREEN: test1→impl1
    RED→GREEN: test2→impl2
    RED→GREEN: test3→impl3
    ...
  ```
  
  ## İş Akışı
  
  ### 1. Planlama
  
  Codebase'i keşfederken, proje'nin domain glossary'sini kullanın ki test isimleri ve interface vocabulary'si projenin diline uygun olsun, ve dokunduğunuz alandaki ADR'lere saygı gösterin.
  
  Herhangi bir kod yazmadan önce:
  
  - [ ] User ile ne interface değişikliklerinin gerekli olduğunu onaylayın
  - [ ] User ile hangi davranışları test edeceğinizi onaylayın (önceliklendir)
  - [ ] [Deep modules](https://github.com/mattpocock/skills/blob/HEAD/deep-modules.md) için fırsatları belirleyin (küçük interface, derin implementasyon)
  - [ ] [Testability](https://github.com/mattpocock/skills/blob/HEAD/interface-design.md) için interface'leri tasarlayın
  - [ ] Test edecek davranışları listeleyin (implementasyon adımlarını değil)
  - [ ] User onayını plana alın
  
  Sorun: "Public interface neye benzemeli? Hangi davranışlar test etmek için en önemli?"
  
  **Her şeyi test edemezsiniz.** User ile tam olarak hangi davranışların en önemli olduğunu onaylayın. Test çabasını kritik yollar ve karmaşık logic'e odaklayın, her olası edge case'e değil.
  
  ### 2. Tracer Bullet
  
  SİSTEM hakkında BİR şeyi doğrulayan BİR test yazın:
  
  ```
  RED:   İlk davranış için test yaz → test fail eder
  GREEN: Geçirmek için minimal kod yaz → test pass eder
  ```
  
  Bu sizin tracer bullet'ınız - yolun end-to-end çalıştığını kanıtlar.
  
  ### 3. İnkremental Loop
  
  Kalan her davranış için:
  
  ```
  RED:   Sonraki test yaz → fail eder
  GREEN: Geçirmek için minimal kod → pass eder
  ```
  
  Kurallar:
  
  - Bir test anda
  - Sadece mevcut testi geçirmek için yeterli kod
  - Gelecek testleri öngörmeyin
  - Testleri observable davranışa odaklı tutun
  
  ### 4. Refactor
  
  Tüm testler pass ettikten sonra, [refactor adaylarına](https://github.com/mattpocock/skills/blob/HEAD/refactoring.md) bakın:
  
  - [ ] Duplication'ı extract edin
  - [ ] Module'ları derinleştirin (complexity'yi basit interface'lerin arkasına taşıyın)
  - [ ] SOLID ilkelerini doğal yerlere uygulayın
  - [ ] Yeni kodun existing kod hakkında neler ortaya çıkardığını düşünün
  - [ ] Her refactor adımından sonra testleri çalıştırın
  
  **RED iken asla refactor yapmayınız.** Önce GREEN'e ulaşın.
  
  ## Her Döngü İçin Checklist
  
  ```
  [ ] Test davranışı anlatır, implementasyonu değil
  [ ] Test sadece public interface kullanır
  [ ] Test internal refactor'ı survive ederdi
  [ ] Kod bu test için minimal
  [ ] Spekulatif feature eklenmedi
  ```
---

# Test-Driven Development

TDD is the red → green loop. This skill is the reference that makes that loop produce tests worth keeping: what a good test is, where tests go, the anti-patterns, and the rules of the loop. Every section applies on every cycle: consult them before and during the loop, not after.

When exploring the codebase, read `GLOSSARY.md` (if it exists) so test names and interface vocabulary match the project's domain language, and respect ADRs in the area you're touching.

## What a good test is

Tests verify behavior through public interfaces, not implementation details. Code can change entirely; tests shouldn't. A good test reads like a specification: "user can checkout with valid cart" tells you exactly what capability exists, and it survives refactors because it doesn't care about internal structure.

See [tests.md](https://github.com/mattpocock/skills/blob/HEAD/tests.md) for examples and [mocking.md](https://github.com/mattpocock/skills/blob/HEAD/mocking.md) for mocking guidelines.

## Seams: where tests go

A **seam** is the public boundary you test at: the interface where you observe behavior without reaching inside. Tests live at seams, never against internals.

**Test only at pre-agreed seams.** Before writing any test, write down the seams under test and confirm them with the user. No test is written at an unconfirmed seam. You can't test everything, so agreeing the seams up front is how testing effort lands on the critical paths and complex logic instead of every edge case.

Ask: "What's the public interface, and which seams should we test?" Give each proposed seam a one-line note on what it catches and what it misses.

When the shape of that interface is itself in question (how deep the module is, where the seam belongs, what the interface should expose), call the Skill tool with "codebase-design" for the vocabulary. It is the shared source of the module, interface, depth, seam, adapter, leverage and locality terms, and it is a reference to consult, not a session to run.

## Anti-patterns

- **Implementation-coupled**: mocks internal collaborators, tests private methods, or verifies through a side channel (querying the database instead of using the interface). The tell: the test breaks when you refactor but behavior hasn't changed.
- **Tautological**: the assertion recomputes the expected value the way the code does (`expect(add(a, b)).toBe(a + b)`, a snapshot derived by hand the same way, a constant asserted equal to itself), so it passes by construction and can never disagree with the code. Expected values must come from an independent source of truth: a known-good literal, a worked example, the spec.
- **Mock drift**: a boundary mock returns, raises or writes something the real dependency never would, so the test passes against behaviour that doesn't exist. Take the mock's behaviour from an independent source of truth too: a recorded response, the dependency's docs or types, a contract test.
- **Horizontal slicing**: writing all tests first, then all implementation. Bulk tests verify _imagined_ behavior: you test the _shape_ of things rather than user-facing behavior, the tests go insensitive to real changes, and you commit to test structure before understanding the implementation. Work in **vertical slices** instead: one test → one implementation → repeat, each test a **tracer bullet** that responds to what the last cycle taught you.

## Rules of the loop

- **Red before green.** Write the failing test first, then only enough code to pass it. Don't anticipate future tests or add speculative features.
- **One slice at a time.** One seam, one test, one minimal implementation per cycle.
- **Refactoring is not part of the loop.** It belongs to the review stage (see the `code-review` skill), not the red → green implementation cycle.
