---
name: "api-anything"
description: "Gives agents JSON reads for websites that have no API. It learns a site's own requests, replays them over plain HTTP when it can, falls back to a browser when it has to, and can repair an operation when the site changes. Ships 114 sites and 323 read operations, and runs locally over stdio."
category: "Search & Data Extraction"
repo: "goodnight000/api-anything"
stars: 4873
url: "https://github.com/goodnight000/api-anything"
body_length: 14577
license: "MIT"
language: "TypeScript"
homepage: "https://apianything.sh"
---

<div align="center">

<p>
<picture>
  <source media="(max-width: 700px)" srcset="docs/media/hero-phone.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-dark.svg">
  
</picture>
</p>

[![npm](https://img.shields.io/npm/v/api-anything?color=cb3837&logo=npm&logoColor=white)](https://www.npmjs.com/package/api-anything)
[![npm downloads](https://img.shields.io/npm/dw/api-anything?color=cb3837&logo=npm&logoColor=white)](https://www.npmjs.com/package/api-anything)
[![GitHub stars](https://img.shields.io/github/stars/goodnight000/api-anything?color=3987e5&logo=github)](https://github.com/goodnight000/api-anything/stargazers)
[![CI](https://github.com/goodnight000/api-anything/actions/workflows/ci.yml/badge.svg)](https://github.com/goodnight000/api-anything/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-3987e5)](https://github.com/goodnight000/api-anything/tree/HEAD/LICENSE)

[Connect your agent](#connect-your-agent) · [Sites](#sites-that-work-out-of-the-box) · [Teach it a site](#teach-it-a-new-site) · [Or a browser?](#compared-with-driving-a-browser) · [Safety](#safety) · [Docs](#docs) · [Website](https://apianything.sh)

</div>

API Anything learns the requests a website's own pages make, and lets your agent, your terminal or
your code call them. You get JSON back, usually without opening a browser.

Try it. You need Node 22.13 or newer, and no account, API key or browser:

```sh
npx -y api-anything call 'https://www.google.com/maps/search/ramen+in+vancouver' --fields name,rating,reviews
```

```text
{"ok":true,"class":"ok","tier":1,"data":[
  {"name":"KINTON RAMEN ROBSON","rating":4.6,"reviews":2025},
  {"name":"Ramen Danbo Robson","rating":4.6,"reviews":5959},
  {"name":"JINYA Ramen Bar - Vancouver Downtown","rating":4.4,"reviews":5190}, ...]}
```

`tier: 1` means plain HTTP, with no browser. If a call fails, the answer says why and what to do next.

## How it works

It finds the one request that brings the data, saves it with a blank in it, and from then on sends only that.

<p>
<picture>
  <source media="(max-width: 700px)" srcset="docs/media/how-phone.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/how-dark.svg">
  
</picture>
</p>

## Why not just curl the page?

The page often doesn't have the answer in it. Google Maps sends `curl` 217 KB without one restaurant.

<p>
<picture>
  <source media="(max-width: 700px)" srcset="docs/media/weight-phone.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/weight-dark.svg">
  
</picture>
</p>

[What is in each of those pages](https://github.com/goodnight000/api-anything/tree/HEAD/docs/REFERENCE.md#what-curl-gets-from-the-same-address)

## Sites that work out of the box

<p>
<picture>
  <source media="(max-width: 700px)" srcset="docs/media/wall-phone.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/wall-dark.svg">
  
</picture>
</p>

These are selected reads of each site, not everything it can do. A few need a browser or your sign-in.
[Every bundled site and what it answers](https://github.com/goodnight000/api-anything/tree/HEAD/docs/REFERENCE.md#bundled-sites) ·
[The shared catalog](https://api-anything-registry.forth-site.workers.dev), which has more

## Connect your agent

```sh
npx -y api-anything setup
```

Pick your agent, restart it, and ask:

> Find a ramen place in Vancouver with at least 4.7 stars, and the cheapest flight there from SFO on April 15.

Setup knows Claude Code, Codex, Cursor, Claude Desktop, Gemini CLI, OpenCode and VS Code, and Hermes with
`--agents hermes`.

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/install-mcp?name=api-anything&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsImFwaS1hbnl0aGluZyIsIm1jcCJdfQ%3D%3D) [![Install in VS Code](https://img.shields.io/badge/Install%20in-VS%20Code-0098FF?logo=visualstudiocode&logoColor=white)](https://vscode.dev/redirect/mcp/install?name=api-anything&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22api-anything%22%2C%22mcp%22%5D%7D)

<details>
<summary>Claude Code plugin, or add it by hand</summary>

In Claude Code, two commands install the skill and the MCP server together:

```text
/plugin marketplace add goodnight000/api-anything
/plugin install api-anything@api-anything
```

By hand, in any MCP client that can start a local server:

```json
{
  "mcpServers": {
    "api-anything": { "command": "npx", "args": ["-y", "api-anything", "mcp"] }
  }
}
```

```sh
claude mcp add --scope user api-anything -- npx -y api-anything mcp   # Claude Code
codex mcp add api-anything -- npx -y api-anything mcp                 # Codex
```

If a desktop app can't find `npx`, `npx -y api-anything mcp --print-config` prints an entry with absolute
paths. [Every client's config](https://github.com/goodnight000/api-anything/blob/HEAD/docs/CLIENTS.md) · [Agent frameworks](https://github.com/goodnight000/api-anything/blob/HEAD/docs/INTEGRATIONS.md) ·
[Instructions your agent can follow](https://github.com/goodnight000/api-anything/blob/HEAD/INSTALL.md) · Skill only: `npx skills add goodnight000/api-anything`

</details>

## What you can do with it

```sh
# Turn a search into a spreadsheet
npx -y api-anything call 'https://www.google.com/maps/search/ramen+in+vancouver' --out ramen.csv

# Run on a schedule, and hear only what is new. No X account needed
npx -y api-anything call x listUserPosts screen_name=OpenAI --changes-only --watch openai
```

```ts
import { call } from "api-anything";

const r = await call("google-maps", "searchPlaces", { query: "ramen in vancouver" });
if (r.ok) console.log(r.data); // [{ name: "KINTON RAMEN ROBSON", rating: 4.6, reviews: 2025, ... }, ...]
```

Ask your agent for a job that takes many lookups, and it writes one short program for all of them:

> Find every open engineering job in London at Anthropic, Stripe and Monzo, save them to jobs.csv, and keep
> the search as london-jobs.

From then on it runs without an agent, and `--new` gives only what you have not seen:

```sh
npx -y api-anything run london-jobs --new --out new-jobs.csv
```

[How programs work, and what they cannot reach](https://github.com/goodnight000/api-anything/tree/HEAD/docs/REFERENCE.md#programs)

Also: [many calls at once](https://github.com/goodnight000/api-anything/tree/HEAD/docs/REFERENCE.md#read-batches-and-stdin) ·
[typed clients](https://github.com/goodnight000/api-anything/tree/HEAD/docs/REFERENCE.md#typed-typescript-clients) · [a local HTTP server](https://github.com/goodnight000/api-anything/blob/HEAD/docs/SERVE.md) ·
[Python](https://github.com/goodnight000/api-anything/blob/HEAD/docs/PYTHON.md)

## Compared with driving a browser

<p>
<picture>
  <source media="(max-width: 700px)" srcset="docs/media/race-phone.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/race-dark.svg">
  
</picture>
</p>

All answers were right except one: a browser run on Flights that hit the 10-minute limit, after Google
kept showing it an error. API Anything cost less on Maps ($0.045 against $0.065) and more on Flights
($0.124 against $0.118) and YouTube ($0.063 against $0.044). It had already learned all three sites. [How this was measured](https://github.com/goodnight000/api-anything/tree/HEAD/bench/README.md#december-23-an-agent-with-and-without-a-browser)

A browser agent is the more general tool: it works on a site it has never seen, and can click its way
through any page. API Anything is for the reads you repeat.

## Teach it a new site

Give it a page address with a blank in it and three values, two to learn from and one to check itself:

```sh
npx -y api-anything learn 'https://lobste.rs/t/{tag}' \
  --args tag=python --args2 tag=rust --args3 tag=security
```

It uses a Chromium browser on your machine and no language model. Your agent can do the same with the
`learn_site` tool. [Learning, step by step](https://github.com/goodnight000/api-anything/tree/HEAD/docs/QUICKSTART.md#learning-an-operation)

<p>
<picture>
  <source media="(max-width: 700px)" srcset="docs/media/repair-phone.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/repair-dark.svg">
  
</picture>
</p>

## Sites you are signed in to

```sh
npx -y api-anything login linkedin.com
```

This copies one site's cookies from the browser you name into a file on your machine. It never asks for a
password. You can also [use the Chrome you have open](https://github.com/goodnight000/api-anything/tree/HEAD/docs/REFERENCE.md#your-own-sign-ins-api_anything_cdp_sessionsuser).

## Safety

<p>
<picture>
  <source media="(max-width: 700px)" srcset="docs/media/writes-phone.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/writes-dark.svg">
  
</picture>
</p>

- **Writes are off** until you allow them, and one is never sent to learn it.
  [Every guard](https://github.com/goodnight000/api-anything/tree/HEAD/docs/REFERENCE.md#write-guards-in-short)
- **Calls run on your machine**, over your network. The catalog never sees or relays them.
- **Your sign-ins stay local.** What it learns names cookies and never holds their values. The cookie
  files are encrypted when your system has a key store, and readable only by you otherwise.
  [How they are stored](https://github.com/goodnight000/api-anything/tree/HEAD/docs/REFERENCE.md#logging-in)
- **What leaves your machine:** a catalog search sends your search words or a site's domain. If you say yes
  to sharing in `setup`, public reads, repairs and anonymous results of calls are sent, never your arguments
  or the data. `--local-only` turns all of it off. [Exactly what is sent](https://github.com/goodnight000/api-anything/tree/HEAD/docs/REFERENCE.md#what-leaves-your-machine)

## Limits

- It knows only the reads someone taught it, and one that works for others can fail in your country.
- Some sites refuse plain HTTP or automated browsers. Reddit does on many networks. The answer then is
  `blocked`, with a next step. It does not solve CAPTCHAs.
- A repair can fail. Then the call says so, and the read has to be taught again.
- Read each site's terms. You are responsible for how you use it.

[All known limits](https://github.com/goodnight000/api-anything/tree/HEAD/docs/REFERENCE.md#status-and-known-limits)

## Docs

| | |
|---|---|
| [Quick start](https://github.com/goodnight000/api-anything/blob/HEAD/docs/QUICKSTART.md) · [Prompts to paste](https://github.com/goodnight000/api-anything/blob/HEAD/docs/PROMPTS.md) | Install, connect, learn, fix problems |
| [Reference](https://github.com/goodnight000/api-anything/blob/HEAD/docs/REFERENCE.md) | Every command, option and rule |
| [Client configs](https://github.com/goodnight000/api-anything/blob/HEAD/docs/CLIENTS.md) · [Agent frameworks](https://github.com/goodnight000/api-anything/blob/HEAD/docs/INTEGRATIONS.md) · [GitHub Actions](https://github.com/goodnight000/api-anything/blob/HEAD/docs/ACTIONS.md) | Where to put it |
| [HTTP server](https://github.com/goodnight000/api-anything/blob/HEAD/docs/SERVE.md) · [Python](https://github.com/goodnight000/api-anything/blob/HEAD/docs/PYTHON.md) · [Host API](https://github.com/goodnight000/api-anything/blob/HEAD/docs/HOST.md) | Use it from your own app |
| [Design](https://github.com/goodnight000/api-anything/blob/HEAD/docs/DESIGN.md) · [Catalog](https://github.com/goodnight000/api-anything/blob/HEAD/docs/REGISTRY.md) · [Benchmarks](https://github.com/goodnight000/api-anything/blob/HEAD/bench/README.md) | How it works, and how every number was measured |
| [Demos](https://github.com/goodnight000/api-anything/blob/HEAD/docs/demos/README.md) · [Blog](https://github.com/goodnight000/api-anything/blob/HEAD/docs/blog/README.md) | Recordings and longer reads |

## Help build it

The best contribution is a site: [teach it a read and send the spec](https://github.com/goodnight000/api-anything/blob/HEAD/CONTRIBUTING.md), or opt in to
sharing. The [catalog page](https://api-anything-registry.forth-site.workers.dev) lists the sites
people ask for most.

Made by [Charles Zheng](https://charleszheng.com), who also builds [Forth](https://getforth.co).
Say hi on [X](https://x.com/Charles_Zheng00) or [LinkedIn](https://www.linkedin.com/in/charles-zheng-3234211aa).

<details>
<summary>Where it is listed</summary>

- The [official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.goodnight000/api-anything) as `io.github.goodnight000/api-anything`.
- [TensorBlock/awesome-mcp-servers](https://github.com/TensorBlock/awesome-mcp-servers/blob/main/docs/browser-automation--web-scraping.md), under browser automation and web scraping.
- [tolkonepiu/best-of-mcp-servers](https://github.com/tolkonepiu/best-of-mcp-servers#readme).
- [kyrolabs/awesome-agents](https://github.com/kyrolabs/awesome-agents#readme), under Automation, Browser.
- [toolsdk-ai/toolsdk-mcp-registry](https://github.com/toolsdk-ai/toolsdk-mcp-registry/blob/main/docs/ALL-MCP-SERVERS.md), under search and data extraction.
- [0xNyk/awesome-hermes-agent](https://github.com/0xNyk/awesome-hermes-agent#readme).
- [Awesome Reverse-Engineered](https://awesome.alexgaoth.com/#q=api-anything) by alexgaoth, under RE Tooling, Traffic Interception.
- [VoltAgent/claude-code-skills](https://github.com/VoltAgent/claude-code-skills#readme).
- [MobinX/awesome-mcp-list](https://github.com/MobinX/awesome-mcp-list#readme), under Browser Control.
- [The-Web-Scraping-Insider/awesome-web-scraping-skills](https://github.com/The-Web-Scraping-Insider/awesome-web-scraping-skills#readme).

Using it somewhere that should be on this list? [Open an issue](https://github.com/goodnight000/api-anything/issues/new/choose) or a pull request.

</details>

<a href="https://www.star-history.com/?repos=goodnight000/api-anything&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=goodnight000/api-anything&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=goodnight000/api-anything&type=date&legend=bottom-right" />
   
 </picture>
</a>
