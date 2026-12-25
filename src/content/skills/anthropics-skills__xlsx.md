---
name: "xlsx"
description_en: "Use this skill any time a spreadsheet file is the primary input or output. This means any task where the user wants to: open, read, edit, or fix an existing .xlsx, .xlsm, .xltx, .csv, or .tsv file (e.g., adding columns, computing formulas, formatting, charting, cleaning messy data); create a new spreadsheet from scratch or from other data sources; or convert between tabular file formats. Trigger e"
description_tr: "Bu skill'i spreadsheet dosyası ana input veya output olduğu her durumda kullanın. Buna şu görevler dahildir: mevcut .xlsx, .xlsm, .csv veya .tsv dosyalarını açma, okuma, düzenleme veya düzeltme (sütun ekleme, formül hesaplama, biçimlendirme, grafik oluşturma, veri temizleme gibi); sıfırdan veya diğer veri kaynaklarından yeni spreadsheet oluşturma; ya da tabular dosya formatları arasında dönüştürme işlemleri."
category: "Document"
repo: "anthropics/skills"
stars: 212203
url: "https://github.com/anthropics/skills/blob/HEAD/skills/xlsx/SKILL.md"
path: "skills/xlsx/SKILL.md"
is_collection: false
body_length: 8692
has_scripts: true
has_references: false
has_examples: false
related_files: []
body_tr: |-
  # Çıktılar için Gereksinimler
  
  ## Tüm Excel dosyaları
  
  ### Profesyonel Yazı Tipi
  - Kullanıcı tarafından aksi belirtilmedikçe tüm çıktılarda tutarlı, profesyonel bir yazı tipi (örn. Arial, Times New Roman) kullanın
  
  ### Sıfır Formula Hatası
  - Her Excel modeli SIFIR formula hatası (#REF!, #DIV/0!, #VALUE!, #N/A, #NAME?) ile teslim edilMELİDİR
  
  ### Mevcut Şablonları Koru (şablonları güncelleme sırasında)
  - Dosyaları değiştirirken mevcut biçimi, stili ve kuralları TAMAMEN eşleştirmek için çalışın
  - Yerleşik desenlere sahip dosyalara standartlaştırılmış biçimlendirme uygulamayın
  - Mevcut şablon kuralları HER ZAMAN bu yönergeleri geçersiz kılar
  
  ## Finansal modeller
  
  ### Renk Kodlama Standartları
  Aksi belirtilmedikçe veya mevcut şablon tarafından
  
  #### Endüstri Standart Renk Kuralları
  - **Mavi yazı (RGB: 0,0,255)**: Sabit kodlanmış girdiler ve kullanıcıların senaryolar için değiştireceği sayılar
  - **Siyah yazı (RGB: 0,0,0)**: TÜM formüller ve hesaplamalar
  - **Yeşil yazı (RGB: 0,128,0)**: Aynı çalışma kitabı içindeki diğer çalışma sayfalarından çekilen bağlantılar
  - **Kırmızı yazı (RGB: 255,0,0)**: Diğer dosyalara giden harici bağlantılar
  - **Sarı arka plan (RGB: 255,255,0)**: Dikkat gerektiren önemli varsayımlar veya güncellenmesi gereken hücreler
  
  ### Sayı Biçimlendirme Standartları
  
  #### Gerekli Biçim Kuralları
  - **Yıllar**: Metin dizesi olarak biçimlendir (örn. "2024" değil "2.024")
  - **Para Birimi**: $#,##0 biçimini kullan; başlıklarda HER ZAMAN birimleri belirt ("Revenue ($mm)")
  - **Sıfırlar**: Tüm sıfırları "-" olarak göstermek için sayı biçimlendirmesini kullan, yüzdeler dahil (örn. "$#,##0;($#,##0);-")
  - **Yüzdeler**: Varsayılan olarak 0.0% biçimini kullan (bir ondalık)
  - **Katları**: Değerleme katları için 0.0x olarak biçimlendir (EV/EBITDA, P/E)
  - **Negatif sayılar**: Eksi -123 değil parantez (123) kullan
  
  ### Formula Oluşturma Kuralları
  
  #### Varsayımlar Yerleşimi
  - TÜM varsayımları (büyüme oranları, marjlar, katlar vb.) ayrı varsayım hücrelerine yerleştir
  - Formüllerde sabit kodlanmış değerler yerine hücre referansları kullan
  - Örnek: =B5*1.05 yerine =B5*(1+$B$6) kullan
  
  #### Formula Hata Önleme
  - Tüm hücre referanslarının doğru olduğunu doğrula
  - Aralıklarda off-by-one hatalarını kontrol et
  - Tüm projeksiyon dönemleri arasında tutarlı formüller sağla
  - Sınır durumlarıyla test et (sıfır değerler, negatif sayılar)
  - İstemeden döngüsel referans olmadığını doğrula
  
  #### Sabit Kodlar için Belgelendirme Gereksinimleri
  - Yorum veya hücreler yanında (tablo sonundaysa). Biçim: "Source: [System/Document], [Date], [Specific Reference], [URL if applicable]"
  - Örnekler:
    - "Source: Company 10-K, FY2024, Page 45, Revenue Note, [SEC EDGAR URL]"
    - "Source: Company 10-Q, Q2 2025, Exhibit 99.1, [SEC EDGAR URL]"
    - "Source: Bloomberg Terminal, 8/15/2025, AAPL US Equity"
    - "Source: FactSet, 8/20/2025, Consensus Estimates Screen"
  
  # XLSX oluşturma, düzenleme ve analiz
  
  ## Genel Bakış
  
  Bir kullanıcı sizi bir .xlsx dosyası oluşturması, düzenlemesi veya analiz etmesi isteyebilir. Farklı görevler için kullanabileceğiniz farklı araçlar ve iş akışları vardır.
  
  ## Önemli Gereksinimler
  
  **Formula Yeniden Hesaplaması için LibreOffice Gerekli**: `scripts/recalc.py` betiğini kullanarak formülleri yeniden hesaplamak için LibreOffice'in kurulu olduğunu varsayabilirsiniz. Betik ilk çalıştırıldığında LibreOffice'i otomatik olarak yapılandırır; bu, Unix soketlerinin kısıtlı olduğu sandbox ortamlarını da içerir (`scripts/office/soffice.py` tarafından işlenir)
  
  ## Verileri okuma ve analiz etme
  
  ### pandas ile veri analizi
  Veri analizi, görselleştirme ve temel işlemler için güçlü veri işleme yetenekleri sağlayan **pandas**'ı kullan:
  
  ```python
  import pandas as pd
  
  # Excel oku
  df = pd.read_excel('file.xlsx')  # Varsayılan: ilk sayfa
  all_sheets = pd.read_excel('file.xlsx', sheet_name=None)  # Tüm sayfalar sözlük olarak
  
  # Analiz et
  df.head()      # Verileri ön izle
  df.info()      # Sütun bilgileri
  df.describe()  # İstatistikler
  
  # Excel yaz
  df.to_excel('output.xlsx', index=False)
  ```
  
  ## Excel Dosya İş Akışları
  
  ## KRİTİK: Formüller Kullan, Sabit Kodlanmış Değerler Değil
  
  **Python'da değerleri hesapladıktan sonra sabit olarak kodlamak yerine HER ZAMAN Excel formülleri kullan.** Bu, elektronik tablonun dinamik ve güncellenebilir kalmasını sağlar.
  
  ### ❌ YANLIŞ - Hesaplanan Değerleri Sabit Kodlamak
  ```python
  # Kötü: Python'da hesaplama ve sonucu sabit kodlamak
  total = df['Sales'].sum()
  sheet['B10'] = total  # 5000 sabit kodlar
  
  # Kötü: Python'da büyüme oranını hesaplamak
  growth = (df.iloc[-1]['Revenue'] - df.iloc[0]['Revenue']) / df.iloc[0]['Revenue']
  sheet['C5'] = growth  # 0.15 sabit kodlar
  
  # Kötü: Ortalama için Python hesaplaması
  avg = sum(values) / len(values)
  sheet['D20'] = avg  # 42.5 sabit kodlar
  ```
  
  ### ✅ DOĞRU - Excel Formülleri Kullanmak
  ```python
  # İyi: Excel'in toplamı hesaplamasını sağla
  sheet['B10'] = '=SUM(B2:B9)'
  
  # İyi: Büyüme oranı Excel formülü olarak
  sheet['C5'] = '=(C4-C2)/C2'
  
  # İyi: Excel işlevini kullanarak ortalama
  sheet['D20'] = '=AVERAGE(D2:D19)'
  ```
  
  Bu tüm hesaplamalara uygulanır - toplamlar, yüzdeler, oranlar, farklar vb. Elektronik tablo, kaynak veriler değiştiğinde yeniden hesaplayabilmelidir.
  
  ## Yaygın İş Akışı
  1. **Aracı seç**: Veriler için pandas, formüller/biçimlendirme için openpyxl
  2. **Oluştur/Yükle**: Yeni çalışma kitabı oluştur veya mevcut dosyayı yükle
  3. **Değiştir**: Veri, formül ve biçimlendirme ekle/düzenle
  4. **Kaydet**: Dosyaya yaz
  5. **Formülleri yeniden hesapla (FORMÜLLER KULLANIYOR İSE ZORUNLU)**: scripts/recalc.py betiğini kullan
     ```bash
     python scripts/recalc.py output.xlsx
     ```
  6. **Doğrula ve hataları düzelt**: 
     - Betik hata detaylarıyla birlikte JSON döndürür
     - Eğer `status` "errors_found" ise, belirli hata türleri ve konumları için `error_summary`'yi kontrol et
     - Tanımlanan hataları düzelt ve yeniden hesapla
     - Düzeltilmesi gereken yaygın hatalar:
       - `#REF!`: Geçersiz hücre referansları
       - `#DIV/0!`: Sıfıra bölme
       - `#VALUE!`: Formülde yanlış veri türü
       - `#NAME?`: Tanınmayan formül adı
  
  ### Yeni Excel dosyaları oluşturma
  
  ```python
  # Formüller ve biçimlendirme için openpyxl kullan
  from openpyxl import Workbook
  from openpyxl.styles import Font, PatternFill, Alignment
  
  wb = Workbook()
  sheet = wb.active
  
  # Veri ekle
  sheet['A1'] = 'Hello'
  sheet['B1'] = 'World'
  sheet.append(['Row', 'of', 'data'])
  
  # Formül ekle
  sheet['B2'] = '=SUM(A1:A10)'
  
  # Biçimlendirme
  sheet['A1'].font = Font(bold=True, color='FF0000')
  sheet['A1'].fill = PatternFill('solid', start_color='FFFF00')
  sheet['A1'].alignment = Alignment(horizontal='center')
  
  # Sütun genişliği
  sheet.column_dimensions['A'].width = 20
  
  wb.save('output.xlsx')
  ```
  
  ### Mevcut Excel dosyalarını düzenleme
  
  ```python
  # Formülleri ve biçimlendirmeyi korumak için openpyxl kullan
  from openpyxl import load_workbook
  
  # Mevcut dosyayı yükle
  wb = load_workbook('existing.xlsx')
  sheet = wb.active  # veya belirli sayfa için wb['SheetName']
  
  # Birden çok sayfa ile çalışma
  for sheet_name in wb.sheetnames:
      sheet = wb[sheet_name]
      print(f"Sheet: {sheet_name}")
  
  # Hücreleri değiştir
  sheet['A1'] = 'New Value'
  sheet.insert_rows(2)  # 2. konuma satır ekle
  sheet.delete_cols(3)  # 3. sütunu sil
  
  # Yeni sayfa ekle
  new_sheet = wb.create_sheet('NewSheet')
  new_sheet['A1'] = 'Data'
  
  wb.save('modified.xlsx')
  ```
  
  ## Formülleri yeniden hesaplama
  
  openpyxl tarafından oluşturulan veya değiştirilen Excel dosyaları formülleri dizeler olarak içerir ancak hesaplanan değerler içermez. Formülleri yeniden hesaplamak için sağlanan `scripts/recalc.py` betiğini kullan:
  
  ```bash
  python scripts/recalc.py <excel_file> [timeout_seconds]
  ```
  
  Örnek:
  ```bash
  python scripts/recalc.py output.xlsx 30
  ```
  
  Betik:
  - İlk çalıştırmada LibreOffice makrosunu otomatik olarak ayarlar
  - Tüm sayfalardaki tüm formülleri yeniden hesaplar
  - TÜM hücreleri Excel hataları (#REF!, #DIV/0!, vb.) açısından tarar
  - Detaylı hata konumları ve sayıları ile JSON döndürür
  - Linux ve macOS'ta çalışır
  
  ## Formula Doğrulama Kontrol Listesi
  
  Formüllerin doğru çalıştığından emin olmak için hızlı kontroller:
  
  ### Temel Doğrulama
  - [ ] **2-3 örnek referansı test et**: Tam modeli oluşturmadan önce doğru değerleri çektiklerini doğrula
  - [ ] **Sütun eşlemesi**: Excel sütunlarının eşleştiğinden emin ol (örn. sütun 64 = BL, BK değil)
  - [ ] **Satır ofseti**: Excel satırlarının 1-indexlenmiş olduğunu hatırla (DataFrame satır 5 = Excel satır 6)
  
  ### Yaygın Tuzaklar
  - [ ] **NaN işleme**: `pd.notna()` ile null değerleri kontrol et
  - [ ] **Sağ taraftaki sütunlar**: FY verileri genellikle 50+ sütunlardadır
  - [ ] **Çoklu eşleşmeler**: Sadece ilkini değil tüm oluşumları ara
  - [ ] **Sıfıra bölme**: Formüllerde `/` kullanmadan önce paydaları kontrol et (#DIV/0!)
  - [ ] **Yanlış referanslar**: Tüm hücre referanslarının amaçlanan hücreleri gösterdiğini doğrula (#REF!)
  - [ ] **Çapraz sayfa referansları**: Sayfaları bağlamak için doğru biçimi kullan (Sheet1!A1)
  
  ### Formula Test Stratejisi
  - [ ] **Küçük başla**: Formülleri yaygın olarak uygulamadan önce 2-3 hücrede test et
  - [ ] **Bağımlılıkları doğrula**: Formüllerde referans verilen tüm hücrelerin var olduğunu kontrol et
  - [ ] **Sınır durumlarını test et**: Sıfır, negatif ve çok büyük değerleri ekle
  
  ### scripts/recalc.py Çıktısını Yorumlama
  Betik hata detaylarıyla JSON döndürür:
  ```json
  {
    "status": "success",           // veya "errors_found"
    "total_errors": 0,              // Toplam hata sayısı
    "total_formulas": 42,           // Dosyadaki formül sayısı
    "error_summary": {              // Sadece hata bulunursa mevcut
      "#REF!": {
        "count": 2,
        "locations": ["Sheet1!B5", "Sheet1!C10"]
      }
    }
  }
  ```
  
  ## En İyi Uygulamalar
  
  ### Kütüphane Seçimi
  - **pandas**: Veri analizi, toplu işlemler ve basit veri dışa aktarma için en iyi
  - **openpyxl**: Karmaşık biçimlendirme, formüller ve Excel'e özgü özellikler için en iyi
  
  ### openpyxl ile Çalışma
  - Hücre indeksleri 1-tabanlıdır (row=1, column=1 A1 hücresini ifade eder)
  - Hesaplanan değerleri okumak için `data_only=True` kullan: `load_workbook('file.xlsx', data_only=True)`
  - **Uyarı**: `data_only=True` ile açılır ve kaydedilirse, formüller kalıcı olarak değerlerle değiştirilir
  - Büyük dosyalar için: Okuma için `read_only=True` veya yazma için `write_only=True` kullan
  - Formüller korunur ancak değerlendirilmez - değerleri güncellemek için scripts/recalc.py kullan
  
  ### pandas ile Çalışma
  - Çıkarım sorunlarını önlemek için veri türlerini belirt: `pd.read_excel('file.xlsx', dtype={'id': str})`
  - Büyük dosyalar için, belirli sütunları oku: `pd.read_excel('file.xlsx', usecols=['A', 'C', 'E'])`
  - Tarihleri uygun şekilde işle: `pd.read_excel('file.xlsx', parse_dates=['date_column'])`
  
  ## Kod Stili Yönergeleri
  **ÖNEMLİ**: Excel işlemleri için Python kodu oluştururken:
  - Gereksiz yorumlar olmadan minimal, özlü kod yazın
  - Ayrıntılı değişken adlarından ve gereksiz işlemlerden kaçının
  - Gereksiz print ifadelerinden kaçının
  
  **Excel dosyaları için**:
  - Karmaşık formüllere veya önemli varsayımlara sahip hücrelere açıklamalar ekleyin
  - Sabit kodlanmış değerler için veri kaynağını belgeleyin
  - Önemli hesaplamaları ve model bölümlerini açıklamalar ekleyin
---

# XLSX creation, editing, and analysis

| Task | Approach |
|---|---|
| **Create** or **edit** with formulas/formatting | `openpyxl` — see gotchas below |
| **Bulk data** in or out | `pandas` (`read_excel`, `to_excel`) |
| **Quick look** at a sheet | `markitdown file.xlsx` — `## SheetName` per sheet; reads `.xlsm` too. No cell coordinates, so don't plan edits from it |
| **Read** a model (formulas *and* values) | two `load_workbook` passes — see gotchas |

> `openpyxl`, `pandas`, and `markitdown` are preinstalled — do not run `pip install` first; write the script and import directly. Only if an import fails (or the `markitdown` command is missing): `pip install` the missing package.

> Script paths below are relative to this skill's directory.

## Requirements for every output

- **Professional font** (Arial, Times New Roman) throughout, unless the user says otherwise.
- **Zero formula errors.** Never ship while `recalc.py` reports `errors_found`; the one exception is under `not_computed` below. If you think an error predates you, prove it: load the *original* with `data_only=True` and look at that cell. An error you introduced looks exactly like one you inherited.
- **Use formulas, never hardcoded results.** Write `sheet['B10'] = '=SUM(B2:B9)'`, not the Python-computed total. The sheet must recalculate when its inputs change.
- **Follow the user's spec literally.** Exact tab names, exact column headers, and the formula they spelled out. A redesign that computes something else fails, however elegant.
- **Document every assumption and hardcoded number** where the reader will see it — a cell comment, or an adjacent cell at a table's end. Cite a real source when one exists (`Source: Company 10-K, FY2024, Page 45, Revenue Note, [SEC EDGAR URL]`); when the number came from the user, say so plainly.
- **A workbook *you create* for someone to fill in** needs a short legend naming which cells to edit, and one example row of realistic values showing the expected format. Never add such a row to a file you were asked to edit.
- **Editing an existing file: match its conventions exactly.** They override every guideline here. Find its designated input cells first — a distinct font color, fill, or shading marks them — write only there, and leave every existing formula untouched.

## Recalculate (mandatory whenever the file contains formulas)

openpyxl writes formulas as strings with **no cached values**. Until you recalculate, every
formula cell reads back as `None` to anything reading cached values — `pandas`,
`load_workbook(data_only=True)`, and most previewers.

```bash
python scripts/recalc.py output.xlsx [timeout_seconds]   # default 30
```

LibreOffice computes the formulas **on a copy**, only their values go into your file, and you get JSON:
`status` (`success` | `errors_found`), `total_formulas`, `total_errors`, and an
`error_summary` naming up to 100 cells per error type (`locations_truncated` says how many it
withheld — trust `total_errors`, not the length of the list). Fix what it names and run it
again. **JSON with an `error` key instead of a `status` means nothing was recalculated**, and
only that case exits non-zero — `errors_found` exits 0, so never treat a clean exit as a clean
workbook.

**A green recalc proves your formulas *evaluate*, not that they are *right*.** An off-by-one
range or a reference to the wrong row yields a clean, error-free file with wrong numbers.
Write 2–3 formulas first and check they pull the values you expect, before building out a grid.

**`not_computed` lists formulas LibreOffice cannot evaluate, even on `success`**: a function it lacks
(`_xlfn.XLOOKUP`, `_xlfn.LET`…) or a link to another workbook (`='[1]Returns Analysis'!$B$2`). They
keep what they held: after an openpyxl save, nothing until Excel opens it. For their numbers sooner,
read the original with `data_only=True`; keep the formulas. A sound formula depending on a listed one,
directly or not, reports `#NAME?` too: leave it and tell the user. A cell that tests one
(`IFERROR(B1,0)`) gets LibreOffice's fallback, and a kept value may be stale: say so. After editing
sheet XML, delete each changed formula's `<v>`: a mistake that keeps its value is listed, not reported.

## Choosing formulas that survive verification

LibreOffice implements fewer functions than Excel, and a formula it cannot evaluate has no value
until Excel opens the file.

- **Prefer Excel-2007-era functions** — `SUMIFS`, `INDEX`, `MATCH`, `IFERROR`, `SUMPRODUCT` — which need no prefix.
- **Six post-2007 functions work, but only with an `_xlfn.` prefix**, because openpyxl writes your formula into the XML verbatim and Excel stores post-2007 names prefixed (its UI hides the prefix): `_xlfn.TEXTJOIN`, `_xlfn.CONCAT`, `_xlfn.IFS`, `_xlfn.SWITCH`, `_xlfn.MAXIFS`, `_xlfn.MINIFS`. Written bare, each yields `#NAME?`.
- **Never use `XLOOKUP`, `XMATCH`, `SORT`, `FILTER`, `UNIQUE`, or `SEQUENCE`.** The runtime's LibreOffice cannot evaluate them, and one that can fills only the top-left cell of their result, since an openpyxl-written file has no spill metadata. Use `INDEX`/`MATCH` for lookups, and sort, filter, and de-duplicate in Python before writing the cells.
- A missing `)` is reported as `unbalanced brackets`. Too few arguments (`=ROUND(A1)`) is not: LibreOffice returns a value, and Excel may offer to repair the file.

## openpyxl gotchas

- **Reading a model takes two loads.** `data_only=True` yields cached values with the formulas gone; the default yields formula strings with no values. One pass cannot give you both.
- **`data_only=True` is destructive if you save.** That workbook has no formulas left, so saving replaces every one with a literal — permanently.
- **`data_only=True` on a file openpyxl just wrote returns `None` everywhere** — run `recalc.py` first. (A formula whose result is `""` also reads back as `None`.)
- **Merged cells: write the top-left anchor only.** Every other cell in the range is a `MergedCell` whose `.value` is read-only.
- **`.xlsm` loses its macros unless you pass `keep_vba=True`** to `load_workbook`.
- **A sheet name containing a space must be quoted** in a cross-sheet reference: `='Assumptions Inputs'!$B$5`. Unquoted, it evaluates to `#VALUE!`.
- **Saving an upload drops its text boxes, shapes and slicers.** First search `xl/drawings/` for `<xdr:sp ` (with the space) and look for an `xl/slicers/` part; if found, tell the user or edit the sheet XML directly.
- **Nothing mends a malformed workbook**: an unclosed quote in a number format (`'0.00 "USD'`), a defined name starting with `=`, or duplicate or empty table headers are saved as written, and Excel may offer to repair the file.
- **Partly bold or italic cell text is flattened** unless `load_workbook(rich_text=True)`; such a `.value` is then a `CellRichText`, not a `str`.
- **Every new formula needs its own `number_format`** (date, %, currency): nothing infers it, so a date shows as `45337` and 30% as `0.3`.
- **On every new chart set `chart.roundedCorners = False`, `.overlay = False` on its legend and on each title you gave it (`chart.legend`, `chart.title`, `chart.x_axis.title`…), and, if it has axes (not pie or doughnut), `chart.x_axis.delete = False` and `chart.y_axis.delete = False`**, or Excel may draw the title or legend over the plot, round the frame, or draw no axes.
- **With a `DateAxis`, set `chart.y_axis.crossAx = 500`**, or Excel may offer to repair the file.

## Financial models

Unless the user says otherwise, or the existing file already does something else.

**Color:** blue text (`0,0,255`) for hardcoded inputs and scenario levers · black for formulas ·
green (`0,128,0`) for links to another sheet · red (`255,0,0`) for links to another file ·
yellow fill (`255,255,0`) for key assumptions and cells the user should fill in.

**Numbers:** currency `$#,##0`, with the unit named in the header (`Revenue ($mm)`) · zeros
render as `-`, including in percentages (`$#,##0;($#,##0);-`) · negatives in parentheses ·
percentages `0.0%`, **stored as fractions** (`0.15` renders `15.0%`; storing `15` renders
`1500.0%`) · valuation multiples `0.0x` · years as text (`"2024"`, never `2,024`).

**Structure:** every assumption in its own labeled cell, referenced by the formulas that use it
(`=B5*(1+$B$6)`, never `=B5*1.05`) · formulas consistent across every projection period, since a
lone edited cell mid-row is the commonest silent error · guard denominators that can be zero.

## Dependencies

`openpyxl`, `pandas`, `markitdown` (pip, preinstalled — install only if an import fails or the command is missing) · LibreOffice (`soffice`, auto-configured for sandboxed environments via `scripts/office/soffice.py`)
