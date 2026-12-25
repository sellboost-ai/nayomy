---
name: "MifBlender"
description: "Free MCP server and Blender add-on with 700+ typed tools that read each result back."
category: "Art & Culture"
repo: "mifsopo1/MifBlender"
stars: 410
url: "https://github.com/mifsopo1/MifBlender"
body_length: 16115
license: "NOASSERTION"
language: "Python"
homepage: "https://mifshowcase.store/mifblender"
---

<!-- mcp-name: io.github.mifsopo1/mifblender -->
<p align="center">
  
</p>

<p align="center">
  <a href="https://pypi.org/project/mifblender-mcp/"></a>
  
  <a href="https://registry.modelcontextprotocol.io/v0/servers?search=io.github.mifsopo1/mifblender"></a>
  
  
  
  
  <a href="https://ccgather.com/leaderboard?u=mifsopo1"></a>
  <br>
  <a href="https://pypi.org/project/mifblender-mcp/"></a>
  <a href="https://pypi.org/project/mifblender-mcp/"></a>
  <a href="https://github.com/mifsopo1/MifBlender/stargazers"></a>
  <a href="https://glama.ai/mcp/servers/mifsopo1/MifBlender"></a>
  <a href="https://mcpservers.org/servers/mifsopo1/mifblender"></a>
  <a href="https://ko-fi.com/mifsopo"></a>
  <a href="https://mcprush.com/mifsopo1/mifblender-mcp"></a>
  <a href="https://lobehub.com/mcp/mifsopo1-mifblender"></a>
  <a href="https://allmcps.com/mcp/mifblender?verify=28ee448f-232f-4cb8-8958-60a1aa1416da"></a>
  <a href="https://hookmcp.com"></a>
</p>

<p align="center">
  <a href="#install"><b>Install</b></a> ·
  <a href="#or-let-your-ai-install-it"><b>Let your AI install it</b></a> ·
  <a href="#connect-your-ai-app"><b>Connect</b></a> ·
  <a href="#what-it-does"><b>What it does</b></a> ·
  <a href="https://github.com/mifsopo1/MifBlender/blob/main/GALLERY.md"><b>Gallery</b></a> ·
  <a href="#settings-and-safety"><b>Settings and safety</b></a> ·
  <a href="#license"><b>License</b></a>
</p>

<p align="center">
  
</p>
<p align="center">
  
</p>
<p align="center"><sub>A subway station and train built through MifBlender, rendered in Blender's EEVEE. <a href="https://github.com/mifsopo1/MifBlender/blob/main/GALLERY.md">More in the gallery.</a></sub></p>

<p align="center">
  
</p>
<p align="center"><sub>A game jam monster made game-ready through MifBlender: 248,728 triangles in 1,660 shells down to 34,000 in one, with the detail baked into its maps.</sub></p>

**MifBlender lets your AI assistant work inside a running Blender**, through 759 typed, checked tools. Free for any use,
including commercial work. No account. Everything runs on your computer.

Working in Unreal Engine too? [MifBridge](https://mifshowcase.store/mifbridge?ref=mifblender-readme), its paid sibling,
adds Unreal Engine 5.3 to 5.8 and moves your models between Blender and Unreal.

## Install

With [uv](https://docs.astral.sh/uv/) installed and Blender closed:

```
uvx mifblender-mcp setup
```

Or `pip install mifblender-mcp`, then `mifblender-mcp setup`. It finds your Blender installs and AI apps, shows its plan and
asks first, then installs and enables the add-on and connects the apps you pick.

<p align="center"></p>

### Or: let your AI install it

In Claude Code, or any AI app that can run commands, paste this:

```
Install and connect MifBlender for me, and show me the output of each step.
1. Run: uv --version. If uv is missing, install it from
   https://docs.astral.sh/uv/getting-started/installation/ and open a new terminal.
2. Run: uvx mifblender-mcp setup --json
   It changes nothing. It lists my AI apps under "clients", and my Blender installs
   under "blenders" or "candidates". Ask me which Blender and which apps to use. If no
   Blender is listed, ask me for the path to its executable.
3. Ask me to save my work and close Blender. Don't close it yourself.
4. Run setup with my answers, for example:
   uvx mifblender-mcp setup --blender 5.2 --clients claude-code,cursor --yes
5. Run: uvx mifblender-mcp setup --check --blender 5.2 (with my Blender version).
   It should say "enabled True" and "matches this package: True".
Then tell me to quit and reopen my AI app, open Blender, and ask you to call bl_status.
```

`--yes` skips setup's own questions, which an AI app can't answer, so the prompt has the AI ask you first.

### After setup

Fully quit and reopen your AI app (MCP servers load at start; on Windows also quit from the tray icon, on a Mac use
**Cmd+Q**), open Blender, and ask:

> Call bl_status, then add a rounded cube with a brushed metal material and render a preview.

Every MifBlender tool starts with `bl_`. If your AI shows tools such as `execute_blender_code`, that is a different
Blender connector.

- **Setup options:** `--dry-run` changes nothing, `--check` reports what is set up, `--upgrade` moves the add-on and apps
  to this version, `--uninstall` removes them, `--no-addon` only connects the apps, `--no-clients` only installs the add-on.
- **macOS:** needs Python 3.10+, so let uv bring its own (`brew install uv`). `setup` looks in `/Applications`,
  `~/Applications` and Steam; elsewhere, use `uvx mifblender-mcp setup --blender /path/to/Blender.app`. For GIF and WebP
  previews, `brew install ffmpeg`.
- **By hand:** download `MifBlender-1.5.7.zip` from the [latest release](https://github.com/mifsopo1/MifBlender/releases/latest)
  (leave it zipped). In Blender: **Edit > Preferences > Add-ons**, the **⌄** menu, **Install from Disk...**, pick the zip and
  tick **MifBlender**. Press **N** in the 3D viewport; the **MifBridge** tab says **Listening** with the port. Then connect
  your AI app with `uvx mifblender-mcp setup --no-addon`, or as below.
- **Another AI add-on in Blender?** Keep it. MifBlender listens on its own port (8792 by default).
- **The book:** [Building Games With AI Agents: The MifBridge Field Manual](https://github.com/mifsopo1/MifBridge-Field-Manual/releases/latest)
  is free (CC BY-NC-ND 4.0) and covers MifBlender.

### Claude Code plugin

Adds the connection and a short skill on working with the tools. It runs the same server, locked to this release, and
needs [uv](https://docs.astral.sh/uv/). Inside Claude Code:

```
/plugin marketplace add mifsopo1/MifBlender
/plugin install mifblender@mifblender
```

The plugin does not install the Blender add-on: with Blender closed, run `uvx mifblender-mcp==1.5.7 setup --no-clients`,
then quit Claude Code fully and start it again. If you already connected Claude Code with `setup` or `claude mcp add`, run
`claude mcp remove --scope user mifblender` so the tools are not listed twice.

## Connect your AI app

`setup` does this for you. These are the same steps by hand. A desktop app may not see your `PATH`, so `setup` writes uvx's
full path; if the app cannot start `uvx`, do the same.

**Claude Code:** `claude mcp add --scope user mifblender -- uvx mifblender-mcp`, then check with `claude mcp list` or `/mcp`.
The entry holds no token: the server reads it from `~/.mifbridge/blender_token`, which the add-on writes.

**Claude Desktop:** add this to `claude_desktop_config.json` (Windows `%APPDATA%\Claude\`, macOS
`~/Library/Application Support/Claude/`), then quit and restart it:

```json
{
  "mcpServers": {
    "mifblender": { "command": "uvx", "args": ["mifblender-mcp"] }
  }
}
```

**Cursor:** add the same `mifblender` entry to `~/.cursor/mcp.json`.

**Anything else:** `setup` also knows Windsurf, VS Code and Codex. For other MCP clients, run `uvx mifblender-mcp` as a stdio server.

## What it does

<p align="center"></p>

- **Checked before it runs.** Unknown keys and bad values are refused with the reason.
- **Read back after it runs.** Each tool answers with what it reads from the scene, so a miss shows.
- **One call, one undo step.** Ctrl+Z or the `undo` tool takes a call back. Files written to disk are not undone.
- **Look at the result.** Renders and viewport captures come back as images, and `bl_compare_to_reference` scores a render against a reference picture.

Modeling, materials and UVs, rigging and animation, simulation, rendering and compositing, and mesh quality checks. A lean
default loads only `find_tools`, `mif_call` and `run_python` and finds the rest on demand; set `MIF_TOOL_PACKS=blender` to
load all 759 tools, or name the packs you want (there are 33).

## Settings and safety

Set these in the client's `env` block when you need them:

| variable | default | |
|---|---|---|
| `MIF_BLENDER_PORT` | `8792` | the port the add-on listens on |
| `MIF_BLENDER_TOKEN` | set by `setup` | must match the add-on's **Token** preference. Claude Code's entry has none: the server reads `~/.mifbridge/blender_token` (`MIF_BLENDER_TOKEN_FILE` moves it) |
| `MIF_TOOL_PACKS` | `lean` | `lean`, `blender`, or a list of packs |
| `MIF_BLENDER_TIMEOUT` | `180` | seconds one call may take |
| `MIF_HINTS` | on | `off` stops the MifBridge pointers described below |

- Everything stays on your computer. The add-on listens on `127.0.0.1` only, and `setup` generates a private token that links
  it to your AI apps. Neither makes any network call of its own.
- **`run_python` is on by default and runs any Python inside Blender.** Untick **Allow run_python** in the add-on's preferences
  to limit the assistant to the typed tools.
- The `bl_gen_*` tools are generative: they send a prompt to a ComfyUI you run yourself, and do nothing without one. Every other
  tool builds from explicit parameters. Set `MIF_GENERATIVE=off`, or untick **Allow generative tools**, to switch them off.
- **Pointers to MifBridge.** When an export or check for Unreal, Unity or Roblox succeeds, the reply can carry one extra field,
  `alsoInMifBridge`: a sentence on what [MifBridge](https://mifshowcase.store/mifbridge?ref=mifblender-readme) can do next, with its link. The link
  carries a fixed label such as `?ref=mifblender-unreal-export`; nothing about you or your computer is in it. It appears at
  most once per kind in a session and never beside an error. Set `MIF_HINTS=off`, or untick **Mention MifBridge where it does
  the next step** in the add-on's preferences, to switch it off.

**Platforms:** tested on Windows with Blender 3.6.23, 4.2.17, 4.4.0, 5.0.1, 5.2.1 and 5.3.0. macOS (from 1.5.1) was checked by
a contributor on Apple Silicon with Blender 5.3: the add-on answers an authenticated ping and the memory watchdog stops a runaway
job; the full suites have not been run there. Linux is community-tested: a user ran the add-on headless on a Linux
distribution (issue #3), and from 1.5.6 setup looks for Blender from packages, Snap, Steam, a tarball and Flatpak, which has been
tested with simulated installs only. If your distribution's package manager installs `mcp` 2.x, install MifBlender with pip or
uvx into its own environment: the package still asks for `mcp` 1.x.

**Known Blender bug, every tested version:** a rigid body left at its default `deform` mesh source that also has a collision or
particle modifier can crash Blender on the next frame change. MifBlender's own tools hold it off; code you run with `run_python`
has to set the mesh source to `base` itself.

### Reporting a problem

Ask your assistant to run `bl_error_report`. It writes one JSON file on your computer, beside the call journal (on Windows
`%LOCALAPPDATA%\MifBridge\Blender\`), and names the file in its reply. **Nothing is sent anywhere.** It holds your failed calls
from the last 30 days grouped by operation and error shape, how often each operation ran, the calls Blender was inside when it
closed or crashed, and the Blender and add-on versions. Folder paths, user and computer names, email addresses and anything
that looks like a token or key are replaced; argument values (including object and material names) are left out unless you
pass `include_args=True`. Read the file, then attach it to [an issue](https://github.com/mifsopo1/MifBlender/issues) if you
want to share it.

## License

**Free, source available.** The add-on is MIT. The server is free for any use, including commercial work, and you may share it
unchanged through the channels its license names; you may not sell it or publish changed copies. It is not an open source
license. See [LICENSE.txt](https://github.com/mifsopo1/MifBlender/blob/v1.5.7/LICENSE.txt).

MifBlender is the Blender half of [MifBridge](https://mifshowcase.store/mifbridge?ref=mifblender-readme), a paid product that adds Unreal Engine 5.3 to
5.8 and the tools that move models between the two. MifBlender stands on its own and needs neither. Questions and bug reports:
[open an issue](https://github.com/mifsopo1/MifBlender/issues).
