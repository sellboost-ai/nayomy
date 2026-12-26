---
name: "persona"
description_en: "Generate data-driven user personas for UX research and product design. Usage: /persona generate [options]"
category: "Design"
repo: "alirezarezvani/claude-skills"
stars: 31644
url: "https://github.com/alirezarezvani/claude-skills/blob/HEAD/.gemini/skills/persona/SKILL.md"
path: ".gemini/skills/persona/SKILL.md"
is_collection: false
body_length: 902
has_scripts: false
has_references: false
has_examples: false
related_files: []
---

# /persona

Generate structured user personas with demographics, goals, pain points, and behavioral patterns.

## Usage

```
/persona generate                                            Generate persona (interactive)
/persona generate json                                       Generate persona as JSON
```

## Input Format

Interactive mode prompts for product context. Alternatively, provide context inline:

```
/persona generate
> Product: B2B project management tool
> Target: Engineering managers at mid-size companies
> Key problem: Cross-team visibility
```

## Examples

```
/persona generate
/persona generate json
/persona generate json > persona-eng-manager.json
```

## Scripts
- `product-team/skills/ux-researcher-designer/scripts/persona_generator.py` — Persona generator (positional `json` arg for JSON output)

## Skill Reference
> `product-team/skills/ux-researcher-designer/SKILL.md`
