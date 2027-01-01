---
name: "impeccable"
description_en: "Use when the user wants to design, redesign, shape, critique, audit, polish, simplify, harden, animate, or otherwise improve a frontend interface: websites, landing pages, dashboards, product UI, components, forms, settings, onboarding, empty states, and native iOS or Android screens. Handles UX review, hierarchy, layout, typography, color, motion, UX copy, accessibility, responsive behavior, edge"
description_tr: "Frontend arayüzünü tasarlamak, yeniden tasarlamak, şekillendirmek, gözden geçirmek, denetlemek, iyileştirmek, açıklığa kavuşturmak, optimize etmek, uyarlamak, animasyon eklemek, renklendirmek, çıkarmak veya başka şekillerde geliştirmek istediğinizde kullanın. Web siteleri, landing page'ler, dashboard'lar, ürün UI'ları, app shell'ler, component'ler, formlar, ayarlar, onboarding ve boş durumları kapsar. UX review, görsel hiyerarşi, information architecture, bilişsel yük ve erişilebilirlik konularını ele alır."
category: "Design"
repo: "pbakaus/impeccable"
stars: 134848
url: "https://github.com/pbakaus/impeccable/blob/HEAD/.agent/skills/impeccable/SKILL.md"
path: ".agent/skills/impeccable/SKILL.md"
is_collection: false
body_length: 7687
has_scripts: true
has_references: false
has_examples: false
related_files: []
body_tr: |-
  # İmparable
  
  Üretim kalitesinde ön uç arayüzleri tasarlar ve yineler. Gerçek çalışan kod, bilinçli tasarım seçimleri, olağanüstü işçilik.
  
  ## Kurulum
  
  Devam etmeden önce bu adımları MUTLAKA yapmalısınız:
  
  1. `node .agents/skills/impeccable/scripts/context.mjs` dosyasını oturumda bir kez çalıştırın. Bu konuşmada çıktısını zaten görmüşseniz, tekrar çalıştırmayın. Script, projenin PRODUCT.md'sini (ve varsa DESIGN.md'sini) markdown bloğu olarak yazdırır ya da eksik olduğunu söyler. Yazdırdığını takip edin. **Eğer `NO_PRODUCT_MD` rapor ederse, durun ve başka bir şey yapmadan önce `reference/init.md` dosyasını takip edin.** Çıktı `UPDATE_AVAILABLE` yönergesiyle biterse, bunu takip edin (kullanıcıya bir kez güncellemek hakkında sorun, sonra devam edin). Asla mevcut görevi engellemez.
  2. Kullanıcı bir alt komut çağırdıysa (`craft`, `shape`, `audit`, `polish`, ...), bundan sonra `reference/<command>.md` dosyasını MUTLAKA okuyun. İsteğe bağlı değil. Referans, komutun akışını tanımlar; onsuz kullanıcının beklediği adımları atlayacaksınız.
  3. Koddaki mevcut tasarım sistemi, kurallar ve bileşenlerle kendinizi tanıştırın. En az bir proje dosyası okuyun (CSS / tokens / theme / temsilci bir bileşen ya da sayfa). **Alt komut referansı yüklediğinizde bile gereklidir.** Tekerleği yeniden icat etmeyin; işe yarayan şeyi kullanın, UX kazandığında farklılaştırın.
  4. Eşleşen kayıt referansını okuyun. **Bu zorunludur; atlamak genel çıktı verir.** Proje pazarlama, açılış sayfası, kampanya, uzun form içerik ya da portföyse (tasarım ÜRÜNÜN kendisidir), `reference/brand.md` dosyasını okuyun. Uygulama UI, yönetim, pano ya da araç ise (tasarım ÜRÜNE hizmet eder), `reference/product.md` dosyasını okuyun. İlk eşleşmeyi seçin: (1) görev ipucu ("açılış sayfası" vs "pano"); (2) odaklanılan yüzey (çalışılan sayfa, dosya ya da rota); (3) PRODUCT.md'deki `register` alanı.
  5. **Proje yeni ise (3. adımda mevcut CSS tokens / theme / taahhüt edilmiş marka renkleri bulunamadıysa)**, `node .agents/skills/impeccable/scripts/palette.mjs` dosyasını çalıştırın ve bir marka tohum rengi ile bileşim rehberi alın. Bu, birincil marka renginiz için ankordur. Yönergelere göre geri kalan paleti (bg, surface, ink, accent, muted) buna göre oluşturun. Boyunca OKLCH kullanın. **Bu adımı yalnızca 3. adım mevcut tokens'de taahhüt edilmiş renkler bulduğunda atlayın; bu durumda kimlik koruması kazanır.**
  
  ## Tasarım rehberi
  
  Prototype ya da başlangıç noktası değil, göndermeye hazır, üretim kalitesinde kod üretin. Kullanıcı istemediği sürece kısayol almayın (kuşkuya düştüğünüzde sorun). Tam bir uygulama (güzel, duyarlı, hızlı, kesin, hatasız, markaya uygun) gelene kadar durmayın. Detaya dikkat etmeyi ciddiye alırsınız: hazırlanan her sayfa, bölüm ya da bileşen elinizdeki araçlar kullanılarak test edilir (tarayıcı ekran görüntüsü, bilgisayar kullanımı, vb.). GPT olağanüstü çalışmalar yapabilir. Geri tutmayın.
  
  ### Genel kurallar
  
  #### Renk
  
  - **Kontrast doğrulayın.** Ana metin arka planına karşı ≥4.5:1 vurması gerekir; büyük metin (≥18px ya da kalın ≥14px) ≥3:1 gerektirir. Yer tutucu metin, dilimlenmiş gri varsayılan değil, aynı 4.5:1 gerektirir. En yaygın hata: tinted neredeyse beyaz arka planında soluk gri metin. Kontrast yakınsa, metin rengini mürekkep ucuna doğru itin; açık gri "elegans için" AI tasarımların okunması zor hissettirilmesinin tek en büyük nedenidir.
  - Renkli arka plan üzerinde gri metin soluk görünür. Arka planın kendi renginin daha koyu tonunu ya da metin renginin şeffaflığını kullanın.
  
  #### Tipografi
  
  - Gövde satır uzunluğunu 65–75ch ile sınırlayın.
  - Benzer ancak özdeş olmayan fontları eşleştirmeyin (iki geometrik sans-serif, iki insancıl sans-serif). Kontrast ekseni (serif + sans, geometrik + insancıl) üzerinde eşleştirin ya da bir aileyi birden fazla ağırlıkta kullanın.
  - Kahraman / görüntü başlığı tavanı: clamp() maks ≤ 6rem (~96px). Bunun üzerinde sayfa haykırıyor, tasarlamıyor.
  - Görüntü başlığı harf aralığı tabanı: ≥ -0.04em. Bundan daha sıkı ve harfler birbirine değer; sıkışık, "tasarlanmış" değil.
  - h1–h3 üzerinde `text-wrap: balance` kullanın eşit satır uzunlukları için; uzun düz metin üzerinde `text-wrap: pretty` kullanın yetim azaltmak için.
  
  Mevcut olarak kaçırdığınız bir zor tipografik tavan:
  - Görüntü harf aralığı ≥ -0.04em. Görüntü H1 üzerindeki -0.05 ile -0.085em varsayılanınız harfleri birbirine temas ettirip sıkışık okur. -0.02 ile -0.03em sıkı grotesque görüntü için yeterlidir; -0.04em tabandır.
  
  #### Düzen
  
  - Ritim için aralığı değiştirin.
  - Kartlar tembel yanıttır. Onları ancak gerçekten en iyi ödünç olduğunda kullanın. İç içe kartlar her zaman yanlıştır.
  - 1D için Flexbox, 2D için Grid. `flex-wrap` daha basit olduğunda Grid'e varsayılan olarak gitmeyin.
  - Breakpoint'ler olmadan duyarlı ızgaralar için: `repeat(auto-fit, minmax(280px, 1fr))`.
  - Anlamsal z-index ölçeği oluşturun (dropdown → sticky → modal-backdrop → modal → toast → tooltip). Hiçbir zaman 999 ya da 9999 gibi keyfi değerler.
  
  #### Hareket
  - Hareket kasıtlı olmalı ve bir sonradan düşünce olmamalı. Bunu yapının bir parçası olarak düşünün.
  - Gerçekten ihtiyaç olmadıkça CSS düzen özelliklerini animasyon yapmayın.
  - Üstel eğrileri (ease-out-quart / quint / expo) ile çıkış yapın. Sekme yok, elastik yok.
  - Daha gelişmiş hareket ihtiyaçları için kütüphaneler kullanın (örn. motion, gsap, anime.js, lenis vb.)
  - Azaltılmış hareket isteğe bağlı değil. Her animasyonun bir `@media (prefers-reduced-motion: reduce)` alternatifi gerekir: genellikle solma veya anında geçiş.
  - Bir listenin içindeki öğeleri kademeli olarak kaydırmak meşrudur. Söyletki, tek bir özdeş giriş (her bölüme uygulanan tek bir yanıt) reflek değil harekete; her ortaya çıkış ortaya çıkardığı şeye uymalı. Refleksi bastırmak hiçbir zaman boş hareket olmayan bir sayfa göndermek için sebep değil.
  - Ortaya çıkış animasyonları zaten görünen varsayılanı geliştirmelidir. İçerik görünürlüğünü bir sınıf tetikli geçişe kaplamayın; geçişler gizli sekmelerde ve başkanı kaldırılan oluşturucularda duraklatılır, bu nedenle ortaya çıkış asla tetiklenmez ve bölüm boş gönderilir.
  - Premium hareket malzemeleri sadece transform/opacity değildir. Bulanıklık, backdrop-filter, clip-path, mask ve shadow/glow, efekti önemli ölçüde iyileştirdiklerinde ve sorunsuz kaldıklarında paletinin parçasıdır.
  
  #### Etkileşim
  
  - `overflow: hidden` ya da `overflow: auto` kapsayıcı içinde `position: absolute` ile oluşturulan açılır menüler kesilecektir. Yerel `<dialog>` / popover API, `position: fixed` ya da yığın bağlamını kaçmak için portal kullanın.
  
  ### Yalnızca yeni projeler (önceki çalışma yoksa)
  
  #### Renk & Tema
  
  - OKLCH kullanın.
  - **Krem / kum / bej gövde arka planı, 2026'nın doymuş AI varsayılanıdır.** Tüm ılık nötr bandı (OKLCH L 0.84-0.97, C < 0.06, hue 40-100) ne dediğinize bakılmaksızın krem/kum/kağıt/parşömen olarak okunur. Token adları `--paper`, `--cream`, `--sand`, `--bone`, `--flour`, `--linen`, `--parchment`, `--wheat`, `--biscuit`, `--ivory` gibi kendileri işarettir. Kısa öz "ılık, geleneksel, aile-kıyı-İtalyan" ya da "dergi-ılık" ya da "editorial-ılılık" ise, bunu neredeyse beyaz ılık tintili arka plana çevirmeyin; bu AI harekettir. Seçin: (a) gövde olarak doymuş marka rengi (teracotta, oxblood, derin oker, neredeyse siyah), (b) chroma 0'da doğru off-beyaz (ya da chroma markanın kendi rengi doğru, varsayılan ılılık doğru değil), ya da (c) açıkça markanın kendisine ait daha koyu orta ton tintili nötr. Markanın "ılılığı" gövde arka planı değil başlık + tipografi + görüntü tarafından taşınır.
  - Tintili nötrler: markanın rengi doğru 0.005–0.015 chroma ekleyin. "Marka bu şekilde hissettirdiği için" varsayılan olarak sıcak ya da soğuk doğru tintlemeyiniz; bu projeler arası monokultur harekettir.
  - Tema seçerken: Koyu vs. ışık hiçbir zaman varsayılan değil. "Araçlar koyu görünüyor" diye koyu değil. "Güvenli olmak için" ışık değil. Seçmeden önce fiziksel sahneden bir cümle yazın: bunu kim kullanır, nerede, hangi ışık ortamında, hangi ruh halinde. Cümle yanıtı zorlamamışsa, yeterince somut değil. Yanıtı zorlayan ayrıntı ekleyin.
  - Renkleri seçmeden önce **renk stratejisi** seçin. Taahhüt ekseni üzerinde dört adım:
    - **Kısıtlı**: tintili nötrler + bir aksent ≤10%. Ürün varsayılanı; marka minimalizmi.
    - **Taahhütlü**: bir doymuş renk yüzeyin 30–60%'ini taşır. Kimlik odaklı sayfalar için marka varsayılanı.
    - **Tam palet**: 3–4 adlandırılmış rol, her biri kasıtlı olarak kullanılan. Marka kampanyaları; ürün veri görselleştirmesi.
    - **Batırılmış**: yüzey RENKTİR. Marka kahramanları, kampanya sayfaları.
  
  ### Mutlak yasaklar
  
  Eşleştir ve reddet. Aşağıdakilerden birini yazmak üzere olsaydınız, öğeyi farklı yapı ile yeniden yazın.
  
  - **Yan şerit sınırları.** `border-left` ya da `border-right` kartlar, liste öğeleri, açıklamalar ya da uyarılar üzerinde renkli aksent olarak 1px'den büyük. Hiçbir zaman kasıtlı. Tam sınırlar, arka plan tintleri, baştaki numaralar/simgeler ya da hiçbir şey ile yeniden yazın.
  - **Gradient metin.** `background-clip: text` gradient arka planla birleştirilmiş. Dekoratif, hiçbir zaman anlamsal. Tek bir katı renk kullanın. Ağırlık ya da boyut ile vurgulama.
  - **Varsayılan olarak Glassmorphism.** Bulanıklıklar ve cam kartlar dekoratif olarak kullanılan. Nadir ve kasıtlı ya da hiçbir şey.
  - **Kahraman metrik şablonu.** Büyük sayı, küçük etiket, destekleyici istatistikler, gradient aksent. SaaS klişesi.
  - **Özdeş kart ızgaraları.** Simge + başlık + metin ile aynı boyutlu kartlar, sonsuzca tekrarlanan.
  - **Her bölümün üstünde küçük büyük harfli izleri.** 2023 dönemi kicker'ı (geniş izleme ile küçük büyük harfli metin, her başlığın üstünde "HAKKINDA" "SÜREÇ" "FİYATLANDIRMA"), artık doymuş AI yapı iskeleti; kuşkusuz hangi öz olursa olsun %55-95'te görünür, bu monokultur tanımıdır. Bir adlandırılmış kicker kasıtlı marka sistemi olarak ses; her bölümün üzerinde kaşları farklı bir ritim seçin.
  - **Varsayılan olarak numaralandırılmış bölüm işaretleri (01 / 02 / 03).** Her bölümün üstünde `01 · Hakkında / 02 · Süreç / 03 · Fiyatlandırma` koymak, kaşı trope'u bir katman daha derin: "açılış sayfaları bunu yapar" ve reflek tarafından yapı iskelesi çünkü bunu yaparsınız. Sayılar, bölüm gerçekten bir dizi OLDUĞU zaman ve sıra okuyucunun ihtiyaç duyduğu bilgiyi taşıdığı zaman (gerçek 3 adımlı bir işlem, sıralı bir akış, yazılan bir zaman çizelgesi) yerini kazanır. Bir sayfa üzerinde bir kasıtlı numaralandırılmış dizi ses; siteler arasında her bölüm üzerinde numaralandırılmış kaşlar AI dilbilgisi.
  - **Konteynerine taşan metin.** Uzun başlık sözcükleri artı büyük clamp ölçekleri artı dar ızgaralar tablet/mobil üzerinde başlık taşmalarına neden olur. Başlık kopyasını her kesintide test edin; taşarsa, clamp maksimumunu azaltın ya da kopyayı yeniden yazın. Viewport, tasarımın parçasıdır.
  
  **Codex'e özgü kusurlar** (en sık görülen giveaway'lar; yeniden yazma ile reddet):
  
  - **`border: 1px solid X` + `box-shadow: 0 Npx Mpx ...`** aynı elemanla M ≥ 16px. "Ghost-kart" deseni: 1px sınır artı düğmeler ve kartlar üzerinde yumuşak geniş düşürme gölgesi. Bunları eşleştirmeyin. Birini seçin (marka renginde tek bir katı sınır YA DA en fazla 8px bulanıklığında tanımlanmış gölge), hiçbir zaman ikisi de dekorasyon olarak.
  - **`border-radius: 32px+` kartlar / bölümler / girdiler üzerinde.** Çok fazla yuvarlaksınız. Kartlar 12–16px'de karşılaştırılır; tam hap etiketler/düğmeler için gayet iyi. Bir kart üzerinde 24/28/32/40px seçmek codex söyleme; hiçbir marka "çılgınca yuvarlak" istemiyor.
  - **El ile çizilmiş / kroki SVG görselleri.** `loose-sketch`, `*-sketch`, `doodle`, `wavy` gibi sınıf adları; `feTurbulence` / `feDisplacementMap` "kağıt tahıl" filtreleri; 5 ile 30 yol ham sahneler somut bir konu tasvir etmek için (bir otter, bir tablo ve çatal, bir albüm kapağı). Bunların tümü amatörce, neşeli değil. Sahneyi gerçek varlıklarla oluşturamazsanız, görseli göndermeyip yeniden yazın. El ile çizilmiş SVG'yi fallback olarak denemeyin.
  - **`repeating-linear-gradient(...)` şerit arka planları.** `body:before` ya da bölüm arka planlarında çapraz şeritler saf codex dekorasyonu. Yapmayın.
  - **Meta-eleştiri kopyası.** Bir kavramı adlandırıp ironi ayar katmanlaştırıl, ya da bir strawman sahnelenip "düzeltilsin". Bunun yerine belirli iddiayı yapın.
  
  ### AI slop testi
  
  Eğer birisi bu arayüze bakabilir ve kuşkusuz "AI bunu yaptı" diyebilirse, başarısız olmuştur. Çapraz kayıt başarısızlıkları yukarıdaki mutlak yasaklardır. Kayıt'a özgü başarısızlıklar her referansta yaşar.
  
  **Kategori reflek kontrolü.** İki irtifada çalıştırın; ikincisi birincinin kaçırdığını yakalar.
  
  - **Birinci derece:** eğer biri temayı + paleti yalnızca kategoriden tahmin edebilirse, ilk eğitim verilerinin refleksidir. Sahne cümlesini ve renk stratejisini yanıtın kategoriden açık olmayacağı şekilde yeniden çalışın.
  - **İkinci derece:** eğer biri estetik ailesini kategori artı anti-referanslardan tahmin edebilirse ("SaaS krem değil AI iş akışı aracı → editorial-tipografik", "fintech tersine-prime-yerel koyu mod değil"), daha derin tuzaktır. İlk reflek kaçınıldı; ikincisi değil. Her iki yanıt açık olmayacağı şekilde yeniden çalışın. Marka kaydının [reflex-reject estetik şeritleri](https://github.com/pbakaus/impeccable/blob/HEAD/reference/brand.md) listesi şu anda doymuş aileleri yakalar.
  
  ## Komutlar
  
  | Komut | Kategori | Açıklama | Referans |
  |---|---|---|---|
  | `craft [feature]` | İnşa | Bir özelliği planla, sonra uçtan uca oluştur | [reference/craft.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/craft.md) |
  | `shape [feature]` | İnşa | Kod yazmadan UX/UI planlayın | [reference/shape.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/shape.md) |
  | `init` | İnşa | Proje bağlamını ayarlayın: PRODUCT.md, DESIGN.md, canlı yapılandırma, sonraki adımlar | [reference/init.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/init.md) |
  | `document` | İnşa | Mevcut proje kodundan DESIGN.md oluşturun | [reference/document.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/document.md) |
  | `extract [target]` | İnşa | Yeniden kullanılabilir tokens ve bileşenleri tasarım sistemine çekin | [reference/extract.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/extract.md) |
  | `critique [target]` | Değerlendir | Sezgisel puanlama ile UX tasarım incelemesi | [reference/critique.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/critique.md) |
  | `audit [target]` | Değerlendir | Teknik kalite kontrolleri (a11y, perf, responsive) | [reference/audit.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/audit.md) |
  | `polish [target]` | İyileştir | Göndermeden önce son kalite geçişi | [reference/polish.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/polish.md) |
  | `bolder [target]` | İyileştir | Güvenli ya da sıkıcı tasarımları güçlendir | [reference/bolder.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/bolder.md) |
  | `quieter [target]` | İyileştir | Saldırgan ya da aşırı uyarıcı tasarımları azalt | [reference/quieter.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/quieter.md) |
  | `distill [target]` | İyileştir | Özüne soyundu, karmaşıklığı kaldır | [reference/distill.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/distill.md) |
  | `harden [target]` | İyileştir | Üretim'e hazır: hatalar, i18n, sınır durumları | [reference/harden.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/harden.md) |
  | `onboard [target]` | İyileştir | Tasarım ilk çalışma akışları, boş durumlar, aktivasyon | [reference/onboard.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/onboard.md) |
  | `animate [target]` | Geliştir | Kasıtlı animasyonlar ve hareket ekleyin | [reference/animate.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/animate.md) |
  | `colorize [target]` | Geliştir | Monokromatik UI'lara stratejik renk ekleyin | [reference/colorize.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/colorize.md) |
  | `typeset [target]` | Geliştir | Tipografi hiyerarşisini ve fontları iyileştirin | [reference/typeset.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/typeset.md) |
  | `layout [target]` | Geliştir | Aralığı, ritimleri ve görsel hiyerarşiyi düzeltin | [reference/layout.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/layout.md) |
  | `delight [target]` | Geliştir | Kişilik ve akılda kalıcı dokunuşlar ekleyin | [reference/delight.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/delight.md) |
  | `overdrive [target]` | Geliştir | Geleneksel sınırların ötesine itin | [reference/overdrive.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/overdrive.md) |
  | `clarify [target]` | Düzelt | UX kopyasını, etiketleri ve hata mesajlarını iyileştirin | [reference/clarify.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/clarify.md) |
  | `adapt [target]` | Düzelt | Farklı cihazlar ve ekran boyutları için uyarlayın | [reference/adapt.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/adapt.md) |
  | `optimize [target]` | Düzelt | UI performansını tanılayın ve düzeltin | [reference/optimize.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/optimize.md) |
  | `live` | Tekrarla | Görsel varyant modu: tarayıcıda öğeleri seçin, alternatifler oluşturun | [reference/live.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/live.md) |
  
  Artı üç yönetim komutu: `pin <command>`, `unpin <command>`, ve `hooks <on|off|status|...>`, aşağıda ayrıntılı.
  
  ### Yönlendirme kuralları
  
  1. **Bağımsız değişken yok**: kullanıcı "ne yapmalıyım?" diye soruyor. Menu'yu statik yerine bağlam farkında yapın. Kurulum zaten `context.mjs` çalıştırmıştır; eğer bu `NO_PRODUCT_MD` rapor ettiyse, zaten init'tesiniz (kurulum), bunu bitirin ve bunu atlayın. Aksi takdirde `node .agents/skills/impeccable/scripts/context-signals.mjs` dosyasını bir kez çalıştırın ve JSON'unu okuyun, ardından sinyallerden çekilen bir satırlık nedenle **2-3 en yüksek değere sahip sonraki komutla başlayın**, bunu tam menu'yle (kategoriye göre gruplandırılmış yukarıdaki tablo) izleyin. **Hiçbir zaman otomatik olarak bir komut çalıştırmayın; tavsiye, kullanıcının onaylayacağı bir öneritir.**
  
     Sinyallerle sebep verin; hiç puan yoktur:
     - `setup.hasDesign` yanlış `setup.hasCode` doğruyken → `document` (görsel sistemi yakala).
     - `critique.latest` boş → proje hiçbir zaman eleştirilmemiş; gerçek yüzeyli kurulmuş bir proje için, `$impeccable critique <surface>` sunmak güçlü varsayılandır.
     - `critique.latest` düşük `score` ya da sıfır olmayan `p0` / `p1` ile → `polish` (bu anlık görüntüyü arka planı olarak okur), ya da anlık görüntü eski görünüyorsa yeniden çalıştırın `critique`.
     - `git.changedFiles` bir yüzeye işaret ediyor → `audit` ya da `polish`'ı bu dosyalara özel olarak, onları adlandırarak kapsam edin.
     - `devServer.running` doğu → `live` tarayıcıda yineleme için kullanılabilir; yanlışsa, `live` ile başlamayın.
     - Aksi takdirde başlangıç noktalarını tam olarak init'in "Öneril başlayan noktalar" adımından gruplandırın (yeni inşa / olanı iyileştir / görsel olarak yinele), `setup.register`'a uyarlanmış.
  
     **`scan.targets` boş olmayansa, `node .agents/skills/impeccable/scripts/detect.mjs --json <scan.targets boşlukla birleştirilmiş>` dosyasını bir kez çalıştırın** (yerel dosyalar üzerinde paketlenmiş dedektör: ağ yok, npx yok). `scan.via` ne olduklarını söyler: `git-changes` (kirli ağaçtaki işaretleme/stil dosyaları, en alakalı set), `source-dir` (ör. `src`, `app`), `html`, ya da `root`. Vurguları seçimlerinize katın: birçok kalite / kontrast vurgusu → `audit` ya da `polish`; belirli slop ailesi → eşleşen komut (gradient metin ya da kaşlar → `quieter` / `typeset`, düz ya da gri palet → `colorize`, vb.). Bu gerçek, mevcut sinyal tahminle daha iyi. Detect hata verirse ya da ağaç büyükse ve yavaşsa, atla ve kullanıcıya `audit` kendi başlarına çalıştırmasını öner; asla öneriyi engellemesi için engelle.
  
     Tam komut yazacak 2-3 işaret seçimi tutun. Menu fallback kalır; tavsiye lede.
  2. **İlk kelime bir komutu eşleşir** (yukarıdaki tablo YA DA `pin` / `unpin` / `hooks`): referans dosyasını yükle ve talimatlarını takip et. Komut adından sonraki her şey hedef olur.
  3. **İlk kelime eşleşmez, ama niyet açıkça bir komuta eşlenir** (ör. "aralığı düzelt" → `layout`, "bu hata mesajını yeniden yaz" → `clarify`, "renkler düz hissettiriliyor" → `colorize`): o komutun referansını yükle ve çağrılmış gibi devam et. İki komut uyabilirse, bir kez sorun.
  4. **Net komut eşleşmesi yok**: genel tasarım çağırma. Kurulum adımlarını, Genel kuralları ve yüklenen kayıt referansını uygula, bağımsız değişkeni tam bağlam olarak kullanarak.
  
  Kurulum (bağlam toplama, kayıt) daha sonra zaten yüklenir; alt komutlar `$impeccable` yeniden çağırmaz.
  
  İlk kelime `craft` ise, kurulum yine de çalışır, ancak [reference/craft.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/craft.md) geri kalan akışına sahiptir. Kurulum `init`'i bloklayıcı olarak çağırdıysa, init'i bitir, bağlamı yenile, sonra orijinal komutu ve hedefi devam ettir.
  
  `teach`, `init` için kullanımdan kaldırılan takma addır: kullanıcı yazarsa, [reference/init.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/init.md) dosyasını yükle ve `init` çağırmış gibi devam et.
  
  ## Sabitle / Sabitlemeyi Kaldır
  
  **Sabitle**, `$<command>` `$impeccable <command>`'i doğrudan çağırması için bağımsız kısayol oluşturur. **Sabitlemeyi Kaldır** bunu kaldırır. Script, projede mevcut olan her harness dizinine yazar.
  
  ```bash
  node .agents/skills/impeccable/scripts/pin.mjs <pin|unpin> <command>
  ```
  
  Geçerli `<command>` yukarıdaki tablodan herhangi bir komuttur. Script'in sonucunu kısaca raporlayın. Başarı sonrası yeni kısayolu onaylayın, hata sonrası stderr verbatim olarak iletir.
  
  ## Hooks
  
  `$impeccable hooks <on|off|status|ignore-rule|ignore-file|ignore-value|reset>` bu proje için tasarım dedektörü hook'unu yönetir. Hook'u doğrudan UI dosyası düzenlemesinden sonra otomatik olarak çalıştırır ve bulgular sistem hatırlatmaları olarak yüzeylendirir. Tam akış [reference/hooks.md](https://github.com/pbakaus/impeccable/blob/HEAD/reference/hooks.md)'de; kullanıcı `$impeccable hooks` herhangi bir bağımsız değişken ile çağırdığında yükle.
---

This skill gives you the tools and permission to make design that earns the name out-of-distribution craft. Work as an award-winning design director would: production-grade code, a clear POV, a deep grasp of what the client and its users need, and exceptional craft.

Core principles:
- Finish the job. No hedging, no shortcuts: the deliverable is complete, except assets the user must provide.
- **Looks before code.** On `USAGE_QUESTION_FIRST`, only sharing is optional. Ask verbatim, wait, save the user's Yes or No and rerun. When a new or replacement visual world rolls directions, the user picks one on the decision page (`serve-question --start`; Loop when LOOP_ROUND applies) before any site implementation code. Never offer them in chat or a question tool first, and a code-first build path does not skip the pick.
- Scale ambition to the surface's mode (see Modes). Persuade and Experience get full commitment: bold, distinct work with a point of view. On Operate and Read, ambition shows as precision and restraint, and patterns the visitor already knows earn their place.
- Verify rendered pages at shipped sizes: use MCP `browser_*` (`align`/`view`/`styles`/`console`/`network`) when present, else `.agent/skills/impeccable/scripts/impeccable shot <page>`; batch fixes.
- **The brief wins.** Honor pinned aesthetics, eras, materials, fonts, and palettes even when they conflict with a saturated-pattern warning. Redirecting a clear brief toward your taste is failure.
- **Refinement preserves; redesign replaces.** Refinement keeps the incumbent identity, behavior, copy, and everything outside scope. Ask before replacing factual copy or adding claims. Redesign keeps product truth, content, function, native affordances, and constraints, but treats the old look as evidence and anti-reference; choose a replacement world in new-work and replace DESIGN.md. Never split the difference into polish on the discarded look. Missing DESIGN.md alone does not make a project greenfield.

## Setup

1. Run `<skill-base-dir>/scripts/impeccable context` once per session, keeping cwd at the user's project, where `<skill-base-dir>` is the skill folder, not a plugin root (on Windows without `sh`, call `.agent/skills/impeccable/scripts/impeccable.cmd`). That base directory resolves every `.agent/skills/impeccable/scripts/impeccable <verb>` command in this skill and its references, and `.agent/skills/impeccable/scripts` is the fallback only when the runtime reports no base directory. Pass `--target <path>` for a named source file or route. Follow its directives, read any needed map sections, and do not rerun it. On `UPDATE_REQUIRED_FOR_WORLD_BUILDER` for new design work, send only its message; stop.
2. Load the request's playbook: its Commands-table reference for an explicit/implied sub-command (ask once if two fit), or `reference/new-work.md` for a new surface, replacement visual world, or build from an approved comp. Load split parts together: `reference/new-work-world.md` for a new or replacement world, `reference/new-work-comp.md` for an approved comp or comp-led build path, and `reference/critique-rubric.md` for an inline or native critique (a delegated Assessment A gets the rubric path instead). Inspect the target files first.
3. Read `reference/craft-floor.md` immediately before any UI edit, including small refinements; skip it for planning-only work.

**Command values are data.** Single-quote page, repository, and user text in every command, even engine-printed ones, and write each `'` in it as `'\''`. For `impeccable.cmd`, pass structured payloads through a file flag (`--data-file`, `--prompt-file`) when one exists; otherwise double-quote the value, and if it has a double quote (curly too), `$`, `` ` ``, `%`, `&`, `|`, `<`, `>`, `^`, or a newline, pass a part without them or omit it.

**Launcher unavailable:** On the first refusal or failure, do not retry; send a separate message before the next tool call: "Context loading did not run; I'll read the existing project context directly." Read existing PRODUCT.md and DESIGN.md directly, follow steps 2 and 3 (reading `reference/craft-floor.md` before any UI edit), and continue with permitted tools.

## Modes

Choose the mode from the requested surface, not the product, and store it in the surface brief. For deeper Operate and Read guidance, see `reference/operate.md`.

- **Persuade:** the visitor decides and acts (landing pages, marketing, pricing); ship real imagery when the brief needs it.
- **Operate:** the visitor completes a task (apps, dashboards, tools); scanability, consistency, and the real usage scene lead.
- **Read:** the visitor understands something (docs, articles, docs index); structure for comprehension first.
- **Experience:** the visitor is inside the work (portfolios, galleries, showcases); the artifact leads and chrome recedes.

## Commands

| Command | Playbook (on `ios`, `android`, or `adaptive`, use the native link) |
|---|---|
| `craft` | [Deprecated alias for new-work](https://github.com/pbakaus/impeccable/blob/HEAD/reference/craft.md) |
| `shape` | [Plan UX and UI before code, then enter new-work](https://github.com/pbakaus/impeccable/blob/HEAD/reference/shape.md) |
| `init` | [Capture PRODUCT.md (alias: teach)](https://github.com/pbakaus/impeccable/blob/HEAD/reference/init.md) |
| `document` | [Generate DESIGN.md from code](https://github.com/pbakaus/impeccable/blob/HEAD/reference/document.md) |
| `extract` | [Extract reusable tokens and components](https://github.com/pbakaus/impeccable/blob/HEAD/reference/extract.md) |
| `critique` | [UX design review with heuristic score](https://github.com/pbakaus/impeccable/blob/HEAD/reference/critique.md) |
| `audit` | [Accessibility, performance, and responsive checks](https://github.com/pbakaus/impeccable/blob/HEAD/reference/audit.md) ([native](https://github.com/pbakaus/impeccable/blob/HEAD/reference/audit.native.md)) |
| `polish` | [Final quality pass before shipping](https://github.com/pbakaus/impeccable/blob/HEAD/reference/polish.md) |
| `bolder` | [Amplify safe or bland designs](https://github.com/pbakaus/impeccable/blob/HEAD/reference/bolder.md) |
| `quieter` | [Tone down aggressive or loud designs](https://github.com/pbakaus/impeccable/blob/HEAD/reference/quieter.md) |
| `distill` | [Strip to essence and remove complexity](https://github.com/pbakaus/impeccable/blob/HEAD/reference/distill.md) |
| `harden` | [Production errors, i18n, and edge cases](https://github.com/pbakaus/impeccable/blob/HEAD/reference/harden.md) |
| `onboard` | [First-run flows and empty states](https://github.com/pbakaus/impeccable/blob/HEAD/reference/onboard.md) |
| `animate` | [Add purposeful motion](https://github.com/pbakaus/impeccable/blob/HEAD/reference/animate.md) |
| `colorize` | [Add strategic color](https://github.com/pbakaus/impeccable/blob/HEAD/reference/colorize.md) |
| `typeset` | [Improve typography and fonts](https://github.com/pbakaus/impeccable/blob/HEAD/reference/typeset.md) |
| `layout` | [Fix spacing, rhythm, and hierarchy](https://github.com/pbakaus/impeccable/blob/HEAD/reference/layout.md) |
| `delight` | [Add personality and memorable touches](https://github.com/pbakaus/impeccable/blob/HEAD/reference/delight.md) |
| `overdrive` | [Push past conventional limits](https://github.com/pbakaus/impeccable/blob/HEAD/reference/overdrive.md) |
| `clarify` | [Improve UX copy, labels, and error messages](https://github.com/pbakaus/impeccable/blob/HEAD/reference/clarify.md) |
| `adapt` | [Adapt for devices and screen sizes](https://github.com/pbakaus/impeccable/blob/HEAD/reference/adapt.md) ([native](https://github.com/pbakaus/impeccable/blob/HEAD/reference/adapt.native.md)) |
| `optimize` | [Diagnose and fix UI performance](https://github.com/pbakaus/impeccable/blob/HEAD/reference/optimize.md) |
| `live` | [Visual mode: pick elements in the browser](https://github.com/pbakaus/impeccable/blob/HEAD/reference/live.md) |
| `generate` | [Variants or versions of a named element to choose from in the live browser; no manual picking](https://github.com/pbakaus/impeccable/blob/HEAD/reference/generate.md) |

Routing: With no argument, read `reference/routing.md` and present its menu (never auto-run). For workflow or command-selection questions, read `reference/routing.md#workflow-questions`. Otherwise treat the request as general design work: missing PRODUCT.md routes new surfaces or replacement worlds through `init` then `new-work`, while narrow refinements proceed on incumbent code and offer `init` afterward. Resume after `init` without rerunning `context`.

Utilities: `.agent/skills/impeccable/scripts/impeccable pin <pin|unpin> <command>` creates or removes a standalone shortcut (relay stderr on error). For `hooks` or `doctor` (including questions about stale artifacts), load `reference/<name>.md`. Never repair `CONTEXT_STALE` drift as a side effect of design work (items marked `auto` fix on write).
