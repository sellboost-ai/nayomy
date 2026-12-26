---
name: "user-story"
description_en: "Generate user stories with acceptance criteria and sprint planning. Usage: /user-story <generate|sprint> [options]"
category: "Development"
repo: "alirezarezvani/claude-skills"
stars: 31644
url: "https://github.com/alirezarezvani/claude-skills/blob/HEAD/.gemini/skills/user-story/SKILL.md"
path: ".gemini/skills/user-story/SKILL.md"
is_collection: false
body_length: 1008
has_scripts: false
has_references: false
has_examples: false
related_files: []
---

# /user-story

Generate structured user stories with acceptance criteria, story points, and sprint capacity planning.

## Usage

```
/user-story generate                                         Generate user stories (interactive)
/user-story sprint <capacity>                                Plan sprint with story point capacity
```

## Input Format

Interactive mode prompts for feature context. For sprint planning, provide capacity as story points:

```
/user-story generate
> Feature: User authentication
> Persona: Engineering manager
> Epic: Platform Security

/user-story sprint 21
> Stories are ranked by priority and fit within 21-point capacity
```

## Examples

```
/user-story generate
/user-story sprint 34
/user-story sprint 21
```

## Scripts
- `product-team/agile-product-owner/skills/agile-product-owner/scripts/user_story_generator.py` — User story generator (positional args: `sprint <capacity>`)

## Skill Reference
> `product-team/agile-product-owner/skills/agile-product-owner/SKILL.md`
