---
name: "rea"
description: "Local CLI and MCP server for evidence-backed analysis of shipped native, managed, and JavaScript/Electron applications. Deep native analysis requires separately installed Hopper, Ghidra, or IDA."
category: "Security"
repo: "morluto/rea"
stars: 510716
url: "https://github.com/morluto/rea"
body_length: 13425
license: "MIT"
language: "TypeScript"
homepage: "https://rea.tools"
---

<div align="center">



# REA: Reverse Engineer Anything

**See a feature you like. Understand how it works, down to the binary level.**

Ask your coding agent about an app, a game or a website. REA lets it look inside,<br />
explain how a feature works, show the evidence, and build a version for your project.

[![GitHub stars](https://img.shields.io/github/stars/morluto/rea?style=flat-square&logo=github)](https://github.com/morluto/rea/stargazers)
[![Monthly npm downloads](https://img.shields.io/npm/dm/rea-agents?style=flat-square&label=npm%20downloads)](https://www.npmjs.com/package/rea-agents)
[![MIT license](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](https://github.com/morluto/rea/tree/HEAD/LICENSE)
[![skills.sh](https://skills.sh/b/morluto/rea?style=flat-square)](https://skills.sh/morluto/rea/reverse-engineer-anything)

<sub>**English** · [简体中文](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_zh.md) · [繁體中文](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_zh-TW.md) · [日本語](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_ja.md) · [한국어](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_ko.md) · [Türkçe](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_tr.md) · [Русский](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_ru.md) · [Tiếng Việt](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_vi.md) · [ไทย](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_th.md) · [Deutsch](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_de.md) · [Español](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_es.md) · [Français](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_fr.md) · [Українська](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_uk.md) · [Polski](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_pl.md) · [Português (Brasil)](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_pt-BR.md) · [العربية](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_ar.md) · [فارسی](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_fa.md) · [Bahasa Indonesia](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_id.md) · [Italiano](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_it.md) · [Ελληνικά](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_el.md) · [മലയാളം](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_ml.md) · [Roman Urdu](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_ur-Latn.md) · [Română](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_ro.md) · [Български](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_bg.md) · [हिन्दी](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_hi.md) · [Nederlands](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_nl.md) · [বাংলা](https://github.com/morluto/rea/blob/HEAD/docs/readme/README_bn.md)</sub>

<a href="https://rea.tools/get-started/"></a> <a href="https://discord.gg/GkcryMnJDM"></a> <a href="https://x.com/intent/follow?screen_name=reatools"></a>

<br />



<sub>REA opening a real program in Hopper for an agent. The answer comes with the instructions behind it.</sub>

</div>

## What REA does

REA lets your coding agent inspect software locally when you have the built
artifact or a recording. It returns evidence such as functions, module
relationships, or network requests, along with the limits of what it examined.
Use it through MCP or run an individual analysis from your terminal.

## Get started

**[Follow the setup guide at rea.tools](https://rea.tools/get-started/)**. It
walks through each step for your computer and agent, and gives you a prompt
you can paste so your agent sets REA up for you.

Never used an AI agent? Start with the
[beginner's guide](https://rea.tools/guides/new-to-ai-agents/). New to the
term? Read [what reverse engineering is](https://rea.tools/guides/what-is-reverse-engineering/).

With [Node.js](https://rea.tools/get-started/#install-node) installed, run this
from a trusted folder outside the project you plan to analyze:

```bash
npx rea-agents setup
```

Choose your agent, approve the setup plan, then restart your agent. Setup
backs up your existing configuration first. Native analysis can use Hopper,
Ghidra, IDA or Kuna if you have one; setup can install Hopper for you after
asking. Then try [your first investigation](https://rea.tools/first-investigation/).

To update later, run `npx rea-agents@latest setup` again, or ask your agent to
update REA. Get REA only from this repository, [rea.tools](https://rea.tools/)
or the [rea-agents npm package](https://www.npmjs.com/package/rea-agents).

Setup works with the [supported agents](https://github.com/morluto/rea/tree/HEAD/docs/getting-started/installation.md#supported-agents);
other agents that support local MCP servers can use
[manual registration](https://github.com/morluto/rea/tree/HEAD/docs/getting-started/installation.md#mcp-registry). The
[installation guide](https://github.com/morluto/rea/blob/HEAD/docs/getting-started/installation.md) also covers NixOS,
updates and troubleshooting. The Nix package includes Node.js.

## Showcases

Each example starts with one question to an agent. Read the case study to see
the evidence REA returned and how the result was checked.

### Dinosaur game: change how fast it runs

<a href="https://rea.tools/examples/dino-lab/"></a>

Find the rule that makes the game speed up, then rebuild it with a speed slider.
[Play the rebuilt game](https://rea.tools/examples/dino-lab/)

### Notion: follow a copy from the page to the clipboard

<a href="https://rea.tools/showcase/notion/"></a>

Trace how Notion's desktop app copies text and HTML, step by step, with the
code at each step. [Read the case study](https://rea.tools/showcase/notion/)

### Aegis: rebuild an Android app's login codes

<a href="https://rea.tools/showcase/aegis/"></a>

Find how the Aegis authenticator makes its six-digit login codes, then rebuild
the calculation with a clock you can move. [Read the case study](https://rea.tools/showcase/aegis/)

### DX-Ball: recover a game's sound panning

<a href="https://rea.tools/showcase/dx-ball/"></a>

Recover how a brick's position sets where you hear the hit, and check the
rebuilt C against the original in 3,205 cases.
[Read the case study](https://rea.tools/showcase/dx-ball/) ·
[Reconstruction repository](https://github.com/N0zoM1z0/dx-ball)

### CTF: solve a flag checker

<a href="https://rea.tools/showcase/ctf/"></a>

Find the checks in DownUnderCTF's masked squares challenge, turn them into
equations, and confirm the flag with the original program.
[Read the case study](https://rea.tools/showcase/ctf/)

### TH04: recover a DOS game's bullet rings

<a href="https://rea.tools/showcase/th04/"></a>

Find how the PC-98 game spaces a ring of bullets and aims it at the player.
[Read the case study](https://rea.tools/showcase/th04/) ·
[Reconstruction repository](https://github.com/N0zoM1z0/th04)

[See all case studies](https://rea.tools/showcase/)

Used REA on something interesting? Share it in an
[issue](https://github.com/morluto/rea/issues) or a
[pull request](https://github.com/morluto/rea/pulls) with the target, your
question, and what you found.

## How REA works

Give your agent a specific target and question, such as which module sends a
request. The agent selects the tools, reads their results, and decides what to
examine next. Ask it to cite the observations it used and call out what remains
unknown. Each CLI invocation runs one command. Save its Evidence to use it in a
later command.

<a id="current-status"></a>

## What you can analyze

REA covers native binaries, JavaScript and Electron apps, websites, .NET
assemblies, Android apps, firmware, and recorded runtime and network activity.
See [supported targets and requirements](https://github.com/morluto/rea/blob/HEAD/docs/reference/supported-targets.md)
and the [guides](https://rea.tools/guides/).

Your agent can also look inside a program while it runs, for example to read its
memory, with Frida, or with GDB or Rizin on Linux.

<a id="choosing-a-deep-analysis-provider"></a>

For native decompilation, choose a provider that supports your target format
and host OS. See [choosing a deep analysis provider](https://github.com/morluto/rea/tree/HEAD/docs/reference/supported-targets.md#choosing-a-deep-analysis-provider).
Already use Ghidra or IDA? See [use Ghidra or IDA with an AI agent](https://rea.tools/guides/ghidra-ida-ai-agent/).

## Also in the box

- **A command-line tool.** Run the same analysis from your terminal, for
  example `npx -y rea-agents@latest analyze-javascript-application /path/to/app --json`.
  See the [CLI and Evidence guide](https://github.com/morluto/rea/blob/HEAD/docs/getting-started/cli.md).
- **Practice environments for agents.** Build a local copy of a recorded web
  session or a Linux desktop app so an agent can practice a task and check its
  result. See [Build an RL environment](https://rea.tools/guides/rl-environments/).

## Questions

Wondering whether you need Hopper, whether your app gets uploaded, or what to
do when something breaks? The [FAQ](https://rea.tools/faq/) has answers, and
you're always welcome to ask on [Discord](https://discord.gg/GkcryMnJDM).

## Documentation

Start with the website's [worked guides](https://rea.tools/guides/).
For exact options, prerequisites and result contracts:

- [Installation and setup](https://github.com/morluto/rea/blob/HEAD/docs/getting-started/installation.md): agent registration, provider configuration, updates and uninstall.
- [Readiness and troubleshooting](https://github.com/morluto/rea/tree/HEAD/docs/getting-started/installation.md#check-readiness-for-your-task): diagnose one agent or analysis engine.
- [CLI and Evidence](https://github.com/morluto/rea/blob/HEAD/docs/getting-started/cli.md): commands, provider selection, snapshots, import/export and exit statuses.
- [MCP contracts](https://github.com/morluto/rea/blob/HEAD/docs/reference/mcp-contracts.md) and [agent prompts](https://github.com/morluto/rea/blob/HEAD/docs/getting-started/mcp-prompts.md): tool results, sessions and guided investigations.
- [Tool catalog](https://github.com/morluto/rea/tree/HEAD/docs/reference/mcp-contracts.md#generated-catalog): generated inventory of tools, providers and CLI commands.

Report vulnerabilities through [SECURITY.md](https://github.com/morluto/rea/blob/HEAD/SECURITY.md).

## Community

- **[Discord](https://discord.gg/GkcryMnJDM)**: ask questions and share what you're investigating.
- **[X (@reatools)](https://x.com/reatools)**: releases and new showcases.
- **[GitHub issues](https://github.com/morluto/rea/issues)**: report a bug or ask for a feature or file format.

## Contributing

We'd love your help with REA! [Open an issue](https://github.com/morluto/rea/issues) to
report a bug or suggest a feature, or [send a pull request](https://github.com/morluto/rea/pulls)
to improve the code or docs. See [CONTRIBUTING.md](https://github.com/morluto/rea/blob/HEAD/CONTRIBUTING.md) for
development setup and checks, and the [testing guide](https://github.com/morluto/rea/blob/HEAD/docs/development/testing.md)
for verification lanes.

Thanks to everyone using REA, reporting bugs, testing builds, and contributing fixes.

<a href="https://rea.tools/contributors/">
  
</a>

<a href="https://www.star-history.com/?repos=morluto%2Frea&amp;type=date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=morluto/rea&amp;type=date&amp;theme=dark&amp;legend=top-left" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=morluto/rea&amp;type=date" />
    
  </picture>
</a>

## Disclaimer

See [DISCLAIMER.md](https://github.com/morluto/rea/blob/HEAD/DISCLAIMER.md) for responsible-use guidance.

The project's position on illegal or unauthorized use covers all REA versions,
distribution channels, and platforms; each copy retains its applicable licenses.

REA is for lawful research, education, interoperability, software preservation,
and analysis of software you own or are authorized to examine.

## License

[MIT](https://github.com/morluto/rea/tree/HEAD/LICENSE)

REA-authored code is licensed under MIT. Third-party material retains its own
licenses and copyright notices; see
[Third-party notices](https://github.com/morluto/rea/blob/HEAD/THIRD_PARTY_NOTICES.md) for the dependency inventory,
preserved license texts, and external-tool terms.

**You must legally obtain and be authorized to use commercial tools**, including
IDA Pro / Hex-Rays decompilers, Hopper, and JEB, under their applicable
licenses. REA grants no tool license, key, or activation entitlement. Trials and
demos remain subject to vendor terms, including user, feature, automation, and
output sharing restrictions. Cracked copies, stolen keys, unauthorized key
sharing, and bypassing license restrictions are not authorized. This guidance
does not amend MIT or third-party licenses.
