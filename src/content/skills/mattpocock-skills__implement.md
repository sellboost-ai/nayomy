---
name: "implement"
description_en: "Implement a piece of work based on a spec or set of tickets."
category: "Development"
repo: "mattpocock/skills"
stars: 357430
url: "https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/implement/SKILL.md"
path: "skills/engineering/implement/SKILL.md"
is_collection: false
body_length: 566
has_scripts: false
has_references: false
has_examples: false
related_files: []
---

Implement the work described by the user in the spec or tickets.

If the user passes a ticket reference, fetch it (and its spec, if any) from the issue tracker and state its title before starting. If the reference is ambiguous, ask.

Call the Skill tool with "tdd" where possible, at pre-agreed seams.

Run typechecking regularly, single test files regularly, and the full test suite once at the end.

Once done, commit your work to the current branch.

Then call the Skill tool with "code-review" to review all commits made in this session. Commit any fixes on top.
