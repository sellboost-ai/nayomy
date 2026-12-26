---
name: "pipeline"
description_en: "Detect stack and generate CI/CD pipeline configs. Usage: /pipeline <detect|generate> [options]"
category: "Development"
repo: "alirezarezvani/claude-skills"
stars: 31644
url: "https://github.com/alirezarezvani/claude-skills/blob/HEAD/.gemini/skills/pipeline/SKILL.md"
path: ".gemini/skills/pipeline/SKILL.md"
is_collection: false
body_length: 874
has_scripts: false
has_references: false
has_examples: false
related_files: []
---

# /pipeline

Detect project stack and generate CI/CD pipeline configurations for GitHub Actions or GitLab CI.

## Usage

```
/pipeline detect [--repo <project-dir>]               Detect stack, tools, and services
/pipeline generate --platform github|gitlab [--repo <project-dir>]  Generate pipeline YAML
```

## Examples

```
/pipeline detect --repo ./my-project
/pipeline generate --platform github --repo .
/pipeline generate --platform gitlab --repo .
```

## Scripts
- `engineering/skills/ci-cd-pipeline-builder/scripts/stack_detector.py` — Detect stack and tooling (`--repo <path>`, `--format text|json`)
- `engineering/skills/ci-cd-pipeline-builder/scripts/pipeline_generator.py` — Generate pipeline YAML (`--platform github|gitlab`, `--repo <path>`, `--input <stack.json>`, `--output <file>`)

## Skill Reference
→ `engineering/skills/ci-cd-pipeline-builder/SKILL.md`
