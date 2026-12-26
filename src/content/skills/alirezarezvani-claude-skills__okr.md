---
name: "okr"
description_en: "Generate OKR cascades from company strategy to team objectives. Usage: /okr generate <strategy>"
category: "Development"
repo: "alirezarezvani/claude-skills"
stars: 31644
url: "https://github.com/alirezarezvani/claude-skills/blob/HEAD/.gemini/skills/okr/SKILL.md"
path: ".gemini/skills/okr/SKILL.md"
is_collection: false
body_length: 849
has_scripts: false
has_references: false
has_examples: false
related_files: []
---

# /okr

Generate cascaded OKR frameworks from company-level strategy down to team-level key results.

## Usage

```
/okr generate <strategy>                                     Generate OKR cascade
```

Supported strategies: `growth`, `retention`, `revenue`, `innovation`, `operational`

## Input Format

Pass a strategy keyword directly. The generator produces company, department, and team-level OKRs aligned to the chosen strategy.

## Examples

```
/okr generate growth
/okr generate retention
/okr generate revenue
/okr generate innovation
/okr generate operational
/okr generate growth --json
```

## Scripts
- `product-team/skills/product-strategist/scripts/okr_cascade_generator.py` — OKR cascade generator (`<strategy> [--teams "A,B,C"] [--contribution 0.3] [--json]`)

## Skill Reference
> `product-team/skills/product-strategist/SKILL.md`
