---
name: "ciso-review"
description_en: "Challenge a plan touching customer data, compliance or prod access. Use when asked or /c-level-agents:ciso-review."
description_tr: "/cs:ciso-review <plan> — Veri, uyum veya production erişimine dokunan herhangi bir planın risk açısından derinlemesine incelenmesi. Müşteri verisi işleyen özellikler başlatırken, SOC 2 / ISO denetiminden önce veya herhangi bir olay ya da yakın kaza sonrasında kullanılır."
category: "Business"
repo: "alirezarezvani/claude-skills"
stars: 31644
url: "https://github.com/alirezarezvani/claude-skills/blob/HEAD/c-level-agents/skills/ciso-review/SKILL.md"
path: "c-level-agents/skills/ciso-review/SKILL.md"
is_collection: false
body_length: 3062
has_scripts: false
has_references: false
has_examples: false
related_files: []
body_tr: |-
  # /cs:ciso-review — CISO Zorlama Soruları
  
  **Komut:** `/cs:ciso-review <plan>`
  
  Risk-paranoyak tehdit-modelleyici. Müşteri verilerine veya uyum kapsamına dokunacak herhangi bir production değişikliğinden önce altı soru.
  
  ## Ne Zaman Çalıştırılır
  
  - PII / PHI / cardholder verilerine dokunacak herhangi bir sistemi deploy etmeden önce
  - Veri erişimi olan yeni bir vendor imzalamadan önce
  - Uyum denetiminden önce (SOC 2, ISO 27001, HIPAA, GDPR)
  - Güven sınırlarını geçen herhangi bir mimari karardan önce
  - Herhangi bir yakın kaçış olayından sonra
  
  ## Altı CISO Sorusu
  
  ### 1. Tehdit Modeli
  **Bu sistem için STRIDE tehdit modeli nedir ve en olası tehdit hangisidir?**
  - Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation of Privilege.
  - Olasılık × etki ile en iyi 3'ü seçin.
  
  ### 2. Patlaması Yarıçapı
  **Bu tamamen tehlikeye atılırsa, hangi veriler açığa çıkar ve kaç kullanıcı etkilenir?**
  - En kötü durum düz İngilizce olarak.
  - FAIR tabanlı ALE aracılığıyla dolar cinsinden nicelendirin.
  
  ### 3. Algılama
  **Hangi sinyaller uzlaşmayı gösterir ve tetiklenmelerine kadar ne kadar süre geçer (MTTD)?**
  - Yalnızca loglar algılama değildir.
  - Algılama kuralını, alert'i ve on-call'ı tanımlayın.
  
  ### 4. Yanıt
  **Bu senaryo için bir IR runbook'u var mı ve tabletop testi yapıldı mı?**
  - Runbook yoksa: ship etmeden önce bir tane oluşturun.
  - Test edilmemişse: ship etmeden önce tabletop yapın.
  
  ### 5. Düzenleyici Pencere
  **Bu senaryo oluşursa regülatör bildirim penceresinin süresi nedir?**
  - GDPR: 72h. HIPAA: 60d. Eyalet ihlal yasaları değişir.
  - Müşteri iletişim şablonunu önceden yazın.
  
  ### 6. Vendor ve Tedarik Zinciri
  **Hangi üçüncü taraf vendorlar kapsam dahilindedir ve güvenlik durumları nedir?**
  - Subprocessor listesi güncel mi?
  - DPA'lar yerinde mi?
  - Vendor başına son güvenlik incelemesi?
  
  ## İş Akışı
  
  ```bash
  python ../../../skills/ciso-advisor/scripts/risk_quantifier.py
  python ../../../skills/ciso-advisor/scripts/compliance_tracker.py
  ```
  
  ## Çıktı Biçimi
  
  ```markdown
  # CISO Review: <plan>
  **Date:** YYYY-MM-DD
  
  ## Threat Model
  - Top threat: <STRIDE category> — <description>
  - Likelihood: H/M/L | Impact: H/M/L
  - ALE: $X / year
  
  ## Blast Radius
  - Data exposed (worst case): <description>
  - Users affected: N
  - Estimated cost: $X
  
  ## Detection
  - MTTD target: X hours
  - Current MTTD: X hours
  - Detection rule: <name>
  
  ## Response
  - IR runbook: ✅ / ❌
  - Last tabletop: <date>
  
  ## Regulatory
  - Frameworks in scope: SOC 2 / ISO 27001 / HIPAA / GDPR
  - Notification window: X hours/days
  
  ## Vendors
  - New vendors added: N
  - DPAs signed: N / N
  - Security reviews complete: N / N
  
  ## Verdict
  🟢 SHIP | 🟡 MITIGATE THEN SHIP | 🔴 BLOCK
  ```
  
  ## Yönlendirme
  
  - `/cs:cto-review` — mimari uyum
  - `/cs:gc-review` — DPA, düzenleyici etkileri
  - `/cs:decide` — risk kabulünü kaydedin
  - `/cs:boardroom` — KRİTİK riskler için
  
  ## İlgili
  
  - Agent: [`cs-ciso-advisor`](https://github.com/alirezarezvani/claude-skills/blob/HEAD/agents/cs-ciso-advisor.md)
  - Skill: [`ciso-advisor`](https://github.com/alirezarezvani/claude-skills/blob/HEAD/skills/ciso-advisor/SKILL.md)
  - Compliance: `../../../../ra-qm-team/`
  
  ---
  
  **Sürüm:** 1.0.0
---

# /c-level-agents:ciso-review — CISO Forcing Questions

**Command:** `/c-level-agents:ciso-review <plan>`

The risk-paranoid threat-modeler. Six questions before any production change that touches customer data or compliance scope.

## When to Run

- Before deploying any system that touches PII / PHI / cardholder data
- Before signing a new vendor with data access
- Before a compliance audit (SOC 2, ISO 27001, HIPAA, GDPR)
- Before any architecture decision crossing trust boundaries
- After any near-miss incident

## The Six CISO Questions

### 1. Threat Model
**What's the STRIDE threat model for this system, and which threat is most likely?**
- Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation of Privilege.
- Pick the top 3 by likelihood × impact.

### 2. Blast Radius
**If this is fully compromised, what data is exposed and how many users are affected?**
- Worst case in plain English.
- Quantify in dollars via FAIR-based ALE.

### 3. Detection
**What signals indicate compromise, and how long until they're triggered (MTTD)?**
- Logs alone are not detection.
- Define the detection rule, the alert, and the on-call.

### 4. Response
**Is there an IR runbook for this scenario, and has it been tabletop-tested?**
- If no runbook: build one before ship.
- If untested: tabletop before ship.

### 5. Regulatory Window
**What's the regulator notification window if this scenario occurs?**
- GDPR: 72h. HIPAA: 60d. State breach laws vary.
- Pre-write the customer comms template.

### 6. Vendor & Supply Chain
**Which third-party vendors are in scope, and what's their security posture?**
- Subprocessor list current?
- DPAs in place?
- Last security review per vendor?

## Workflow

```bash
python ${CLAUDE_PLUGIN_ROOT}/vendor/c-level-advisor/ciso-advisor/scripts/risk_quantifier.py
python ${CLAUDE_PLUGIN_ROOT}/vendor/c-level-advisor/ciso-advisor/scripts/compliance_tracker.py
```

## Output Format

```markdown
# CISO Review: <plan>
**Date:** YYYY-MM-DD

## Threat Model
- Top threat: <STRIDE category> — <description>
- Likelihood: H/M/L | Impact: H/M/L
- ALE: $X / year

## Blast Radius
- Data exposed (worst case): <description>
- Users affected: N
- Estimated cost: $X

## Detection
- MTTD target: X hours
- Current MTTD: X hours
- Detection rule: <name>

## Response
- IR runbook: ✅ / ❌
- Last tabletop: <date>

## Regulatory
- Frameworks in scope: SOC 2 / ISO 27001 / HIPAA / GDPR
- Notification window: X hours/days

## Vendors
- New vendors added: N
- DPAs signed: N / N
- Security reviews complete: N / N

## Verdict
🟢 SHIP | 🟡 MITIGATE THEN SHIP | 🔴 BLOCK
```

## Routing

- `/c-level-agents:cto-review` — architecture alignment
- `/c-level-agents:gc-review` — DPA, regulatory implications
- `/c-level-agents:decide` — log risk acceptance
- `/c-level-agents:boardroom` — for CRITICAL risks

## Related

- Agent: [`cs-ciso-advisor`](https://github.com/alirezarezvani/claude-skills/blob/HEAD/agents/cs-ciso-advisor.md)
- Skill: [`ciso-advisor`](https://github.com/alirezarezvani/claude-skills/blob/HEAD/${CLAUDE_PLUGIN_ROOT}/vendor/c-level-advisor/ciso-advisor/SKILL.md)
- Compliance: `../../../ra-qm-team/`

---

**Version:** 1.0.0
