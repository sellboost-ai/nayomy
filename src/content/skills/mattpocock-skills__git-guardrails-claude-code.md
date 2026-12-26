---
name: "git-guardrails-claude-code"
description_en: "Set up Claude Code hooks to block dangerous git commands (push, reset --hard, clean, branch -D, etc.) before they execute. Use when user wants to prevent destructive git operations, add git safety hooks, or block git push/reset in Claude Code."
description_tr: "Claude Code hooks'ları kullanarak tehlikeli git komutlarını (push, reset --hard, clean, branch -D, vb.) çalıştırılmadan önce engelleyin. Kullanıcılar yıkıcı git işlemlerini önlemek, git güvenlik hooks'ları eklemek veya Claude Code'da git push/reset'i engellemek istediğinde kullanın."
category: "Development"
repo: "mattpocock/skills"
stars: 357717
url: "https://github.com/mattpocock/skills/blob/HEAD/skills/misc/git-guardrails-claude-code/SKILL.md"
path: "skills/misc/git-guardrails-claude-code/SKILL.md"
is_collection: false
body_length: 2013
has_scripts: true
has_references: false
has_examples: false
related_files: []
body_tr: |-
  # Git Guardrails Kur
  
  Claude tarafından çalıştırılmadan önce tehlikeli git komutlarını kesip engelleyen bir PreToolUse hook'u kurar.
  
  ## Hangi Komutlar Engellenir
  
  - `git push` (tüm varyantlar, `--force` dahil)
  - `git reset --hard`
  - `git clean -f` / `git clean -fd`
  - `git branch -D`
  - `git checkout .` / `git restore .`
  
  Engellendiğinde, Claude bu komutlara erişim yetkisinin olmadığını belirten bir mesaj görür.
  
  ## Adımlar
  
  ### 1. Kapsamı sorun
  
  Kullanıcıya sorun: **bu proje için** (`.claude/settings.json`) mi yoksa **tüm projeler için** (`~/.claude/settings.json`) mi kurmak istediğini?
  
  ### 2. Hook script'ini kopyalayın
  
  Paketlenmiş script şurada bulunur: [scripts/block-dangerous-git.sh](https://github.com/mattpocock/skills/blob/HEAD/scripts/block-dangerous-git.sh)
  
  Kapsamı temel alarak hedef konuma kopyalayın:
  
  - **Proje**: `.claude/hooks/block-dangerous-git.sh`
  - **Global**: `~/.claude/hooks/block-dangerous-git.sh`
  
  `chmod +x` ile çalıştırılabilir hale getirin.
  
  ### 3. Hook'u ayarlara ekleyin
  
  İlgili ayarlar dosyasına ekleyin:
  
  **Proje** (`.claude/settings.json`):
  
  ```json
  {
    "hooks": {
      "PreToolUse": [
        {
          "matcher": "Bash",
          "hooks": [
            {
              "type": "command",
              "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/block-dangerous-git.sh"
            }
          ]
        }
      ]
    }
  }
  ```
  
  **Global** (`~/.claude/settings.json`):
  
  ```json
  {
    "hooks": {
      "PreToolUse": [
        {
          "matcher": "Bash",
          "hooks": [
            {
              "type": "command",
              "command": "~/.claude/hooks/block-dangerous-git.sh"
            }
          ]
        }
      ]
    }
  }
  ```
  
  Ayarlar dosyası zaten mevcutsa, hook'u mevcut `hooks.PreToolUse` array'ine birleştirin — diğer ayarları üzerine yazmayın.
  
  ### 4. Özelleştirme hakkında sorun
  
  Kullanıcıya engellenen listeden herhangi bir pattern'i eklemek veya çıkarmak isteyip istemediğini sorun. Kopyalanan script'i buna göre düzenleyin.
  
  ### 5. Doğrulayın
  
  Hızlı bir test çalıştırın:
  
  ```bash
  echo '{"tool_input":{"command":"git push origin main"}}' | <path-to-script>
  ```
  
  2 çıkış koduyla çıkmalı ve stderr'e bir BLOCKED mesajı yazdırmalıdır.
---

# Setup Git Guardrails

Sets up a PreToolUse hook that intercepts and blocks dangerous git commands before Claude executes them.

## What Gets Blocked

- `git push` (all variants including `--force`)
- `git reset --hard`
- `git clean -f` / `git clean -fd`
- `git branch -D`
- `git checkout .` / `git restore .`

When blocked, Claude sees a message telling it that it does not have authority to access these commands.

## Steps

### 1. Ask scope

Ask the user: install for **this project only** (`.claude/settings.json`) or **all projects** (`~/.claude/settings.json`)?

### 2. Copy the hook script

The bundled script is at: [scripts/block-dangerous-git.sh](https://github.com/mattpocock/skills/blob/HEAD/scripts/block-dangerous-git.sh)

Copy it to the target location based on scope:

- **Project**: `.claude/hooks/block-dangerous-git.sh`
- **Global**: `~/.claude/hooks/block-dangerous-git.sh`

Make it executable with `chmod +x`.

### 3. Add hook to settings

Add to the appropriate settings file:

**Project** (`.claude/settings.json`):

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/block-dangerous-git.sh"
          }
        ]
      }
    ]
  }
}
```

**Global** (`~/.claude/settings.json`):

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "~/.claude/hooks/block-dangerous-git.sh"
          }
        ]
      }
    ]
  }
}
```

If the settings file already exists, merge the hook into the existing `hooks.PreToolUse` array. Don't overwrite other settings.

### 4. Ask about customization

Ask if user wants to add or remove any patterns from the blocked list. Edit the copied script accordingly.

### 5. Verify

Run a quick test:

```bash
echo '{"tool_input":{"command":"git push origin main"}}' | <path-to-script>
```

Should exit with code 2 and print a BLOCKED message to stderr.
