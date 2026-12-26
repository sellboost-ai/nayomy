---
name: "decide"
description_en: "Use for /c-level-agents:decide, or right after the founder approves a boardroom memo, to log it as a durable decision."
description_tr: "/cs:decide <memo> — Bir kararı decision-logger aracılığıyla iki katmanlı belleğe kaydeder. Onaylanan memo kalıcı hale gelir; ham transkriptler referans için tutulur. Kurucu bir boardroom memosu onayladığında ve karar şirketin kalıcı belleğine geçmesi gerektiğinde kullanılır — örneğin /cs:boardroom sonlandıktan hemen sonra."
category: "Development"
repo: "alirezarezvani/claude-skills"
stars: 31644
url: "https://github.com/alirezarezvani/claude-skills/blob/HEAD/c-level-agents/skills/decide/SKILL.md"
path: "c-level-agents/skills/decide/SKILL.md"
is_collection: false
body_length: 3357
has_scripts: false
has_references: false
has_examples: false
related_files: []
body_tr: |-
  # /cs:decide — Kararı Kaydet
  
  **Komut:** `/cs:decide <memo-path>`
  
  Kurucunun kararını `decision-logger` skill'i aracılığıyla kaydeder. Bu, oturum içi müzakerenin kalıcı şirket belleğine dönüştüğü geçittir.
  
  ## Pipeline Konumu
  
  ```
  /cs:office-hours  →  /cs:brief  →  /cs:boardroom  →  /cs:decide  →  /cs:execute  →  /cs:post-mortem
                                                         ↑ burada olduğunuz yer
  ```
  
  ## İki Katmanlı Bellek Modeli
  
  `decision-logger` skill'i iki katmanı yönetir:
  
  1. **Ham transkriptler** — her boardroom oturumu, her danışmanın Aşama 2 pozisyonu, her muhalefet. `~/.claude/decisions/raw/` altında saklanır. Yalnızca referans, otomatik olarak hiçbir zaman geri beslenmiyor.
  2. **Onaylanmış kararlar** — sadece kurucunun imzaladığı notlar. `~/.claude/decisions/approved/` altında saklanır. Gelecekteki `/cs:office-hours` ve `/cs:founder-mode` çağrılarına beslenmiştir.
  
  Bu ayrım, sistemin çözülmemiş tartışmaları karar gibi "hatırlamasını" önler.
  
  ## Giriş
  
  Bir board notu dosyası (`/cs:boardroom` çıktısı).
  
  ## İş Akışı
  
  1. Memo yolunu oku
  2. Kurucunun onayına sahip olduğunu doğrula (durum: APPROVED)
  3. Yapılandırılmış karar kaydını çıkar:
     - Karar başlığı
     - Karar tarihi
     - Seçilen seçenek
     - Başarı + sonlandırma kriterleri
     - Muhalefet (korunmuş)
     - İnceleme kontrol noktası tarihi
  4. `~/.claude/decisions/approved/<YYYY-MM-DD>-<slug>.md` dosyasına ekle
  5. Ham transkript işaretçisini güncelle
  6. llm-wiki köprüsü yapılandırılmışsa, vault'a yaz (`~/company-vault/10-decisions/`)
  7. Otomatik yeniden ziyareti zamanla (90 gün)
  
  ## Çıktı Kaydı Formatı
  
  ```markdown
  # Decision: <başlık>
  **Decided:** YYYY-MM-DD
  **By:** <kurucunun adı>
  **Memo:** <boardroom notasına bağlantı>
  **Brief:** <orijinal brief'e bağlantı>
  **Review checkpoint:** YYYY-MM-DD (varsayılan 90g)
  
  ## Karar
  **Seçilen:** <seçenek>
  **Reddedilen:** <diğer seçenekler + neden olduğu bir satır>
  
  ## Başarı Kriterleri (bağlayıcı)
  - <metrik, eşik, zaman dilimi>
  
  ## Sonlandırma Kriterleri (bağlayıcı)
  - <metrik, eşik, aksiyon>
  
  ## Korunmuş Muhalefet
  - **<muhalif>:** <çözülmemiş endişe>
  - (kelimesi kelimesine korunmuş; muhalefet asla silinmiş değil)
  
  ## Sonraki Aksiyon
  - `/cs:execute` → <tarihte> 90 günlük plan gerekli
  
  ## Durum Geçmişi
  - YYYY-MM-DD: APPROVED
  ```
  
  ## Neden Muhalefet Korunmuş
  
  Onaylanmış kararlarda en büyük risk, birinin neden katılmadığını unutmaktır. Sonlandırma kriterleri tetiklendiğinde, muhalefet genellikle doğru olduğu ortaya çıkar. Bunu kelimesi kelimesine tutmak — özetlemek değil — şirketi post-mortem sırasında dürüst tutar.
  
  ## Yönlendirme
  
  - `/cs:execute <decision>` — 90 günlük planı oluştur
  - `/cs:freeze <decision> <days>` — geri döndürülemezse kilitle
  - (Otomatik zamanlanmış) `/cs:post-mortem <decision>` — 90 gün kontrol noktasında
  
  ## Eski Karar Denetimi
  
  `cs-chief-of-staff` haftalık bir eski karar denetimi çalıştırır:
  - 90 günden eski ve yeniden incelenmemiş kararlar → `/cs:post-mortem` için işaretle
  - Sonlandırma kriterleri tetiklenen kararlar → hemen işaretle
  - Temel company-context.md'si değişmiş kararlar → yeniden inceleme için işaretle
  
  ## İlişkili
  
  - Skill: [`decision-logger`](https://github.com/alirezarezvani/claude-skills/blob/HEAD/skills/decision-logger/SKILL.md)
  - Agent: [`cs-chief-of-staff`](https://github.com/alirezarezvani/claude-skills/blob/HEAD/agents/cs-chief-of-staff.md)
  - Köprü: [`../../references/llm-wiki-bridge.md`](https://github.com/alirezarezvani/claude-skills/blob/HEAD/references/llm-wiki-bridge.md)
  
  ---
  
  **Sürüm:** 1.0.0
---

# /c-level-agents:decide — Log the Decision

**Command:** `/c-level-agents:decide <memo-path>`

Logs the founder's decision via the `decision-logger` skill. This is the gate where in-session deliberation becomes durable company memory.

## Pipeline Position

```
/c-level-agents:office-hours  →  /c-level-agents:brief  →  /c-level-agents:boardroom  →  /c-level-agents:decide  →  /c-level-agents:execute  →  /c-level-agents:post-mortem
                                                       ↑ you are here
```

## Two-Layer Memory Model

The `decision-logger` skill maintains two layers:

1. **Raw transcripts** — every boardroom session, every advisor's Phase 2 position, every dissent. Stored under `~/.claude/decisions/raw/`. Reference only, never feeds back automatically.
2. **Approved decisions** — only the founder-signed memos. Stored under `~/.claude/decisions/approved/`. Feeds into future `/c-level-agents:office-hours` and `/c-level-agents:founder-mode` calls.

This split prevents the system from "remembering" unresolved debates as if they were decisions.

## Input

A board memo file (output of `/c-level-agents:boardroom`).

## Workflow

1. Read the memo path
2. Verify it has founder approval (status: APPROVED)
3. Extract structured decision record:
   - Decision title
   - Date decided
   - Option chosen
   - Success + kill criteria
   - Dissent (preserved)
   - Review checkpoint date
4. Append to `~/.claude/decisions/approved/<YYYY-MM-DD>-<slug>.md`
5. Update the raw transcript pointer
6. If llm-wiki bridge configured, write to vault (`~/company-vault/10-decisions/`)
7. Schedule auto-revisit (90 days)

## Output Record Format

```markdown
# Decision: <title>
**Decided:** YYYY-MM-DD
**By:** <founder name>
**Memo:** <link to boardroom memo>
**Brief:** <link to original brief>
**Review checkpoint:** YYYY-MM-DD (90d default)

## Decision
**Chose:** <option>
**Rejected:** <other options + one-line why>

## Success Criteria (binding)
- <metric, threshold, timeframe>

## Kill Criteria (binding)
- <metric, threshold, action>

## Preserved Dissent
- **<dissenter>:** <unresolved concern>
- (preserved verbatim; dissent never erased)

## Next Action
- `/c-level-agents:execute` → 90-day plan due <date>

## Status History
- YYYY-MM-DD: APPROVED
```

## Why Preserved Dissent

The biggest risk in approved decisions is forgetting why someone disagreed. When the kill criteria trigger, the dissent often turns out to have been correct. Preserving it verbatim — not summarized — keeps the company honest at post-mortem time.

## Routing

- `/c-level-agents:execute <decision>` — build the 90-day plan
- `/c-level-agents:freeze <decision> <days>` — lock if irreversible
- (Auto-scheduled) `/c-level-agents:post-mortem <decision>` — at 90-day checkpoint

## Stale-Decision Audit

`cs-chief-of-staff` runs a weekly stale audit:
- Decisions > 90 days without revisit → flag for `/c-level-agents:post-mortem`
- Decisions with kill criteria triggered → flag immediately
- Decisions whose company-context.md basis has changed → flag for re-examination

## Related

- Skill: [`decision-logger`](https://github.com/alirezarezvani/claude-skills/blob/HEAD/${CLAUDE_PLUGIN_ROOT}/vendor/c-level-advisor/decision-logger/SKILL.md)
- Agent: [`cs-chief-of-staff`](https://github.com/alirezarezvani/claude-skills/blob/HEAD/agents/cs-chief-of-staff.md)
- Bridge: [`../../references/llm-wiki-bridge.md`](https://github.com/alirezarezvani/claude-skills/blob/HEAD/references/llm-wiki-bridge.md)

---

**Version:** 1.0.0
