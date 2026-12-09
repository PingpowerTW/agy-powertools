<div align="center">
  <img src="assets/logo.svg" width="72" height="72" alt="Agy Powertools Logo" />
  <h1>Agy Powertools</h1>
  <p><strong>Antigravity 2.0 Local Enhancement Plugin (Traditional Chinese / English)</strong></p>
  <p>Clean zh-TW &amp; English UI, context and usage telemetry, multi-account switching, quota estimation, no-TUN proxy, multi-device sync, SSH &amp; WSL2 support, and external model subagents</p>
  <!-- plugin-badges:start -->
  <p>
    <a href="https://github.com/PingpowerTW/agy-powertools/releases"><img src="https://img.shields.io/github/v/release/PingpowerTW/agy-powertools?label=Release&color=2563eb" height="20" alt="Release" /></a>
    <a href="https://github.com/PingpowerTW/agy-powertools/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/PingpowerTW/agy-powertools/ci.yml?label=CI" height="20" alt="CI" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/github/license/PingpowerTW/agy-powertools?label=License&color=16a34a" height="20" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/Antigravity-2.33--2.39%2B-0f172a" height="20" alt="Antigravity 2.33-2.39+" />
    <img src="https://img.shields.io/badge/Node.js-%3E%3D22.13-339933" height="20" alt="Node.js >= 22.13" />
    <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux%20%7C%20WSL2-475569" height="20" alt="Platform" />
    <img src="https://img.shields.io/badge/Language-%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87%20%7C%20English-0284c7" height="20" alt="Language: 繁體中文 | English" />
  </p>
  <!-- plugin-badges:end -->
  <p><a href="README.md">繁體中文</a> | <strong>English</strong></p>
  <p>
    <a href="#fork-highlights">Fork Highlights</a> |
    <a href="#screenshots">Screenshots</a> |
    <a href="#features">Features</a> |
    <a href="#installation">Installation</a> |
    <a href="#configuration">Configuration</a> |
    <a href="#development">Development</a> |
    <a href="#changelog">Changelog</a>
  </p>
</div>

<p align="center">
  <img src="docs/images/hero-workspace.png" alt="Agy Powertools workspace" width="100%" />
</p>

> Attaches to Antigravity 2.0 over the local debugging interface and reads local session databases and logs in read-only mode. It does not modify client installation files or open external web pages.

---

## Fork Highlights

Forked from [WhiteBr1ck/agy-powertools](https://github.com/WhiteBr1ck/agy-powertools), this repository focuses on Traditional Chinese (`zh-TW`) / English simplicity, security hardening, and startup/runtime efficiency:

1. **Streamlined Bilingual Experience (`zh-TW` + `en`)**
   - Removed Simplified Chinese (`zh-CN`) and 10 other foreign locale packs to keep only **Traditional Chinese (`zh-TW`)** and **English (`en`)**, trimming bundle size and translation overhead.
   - Expanded Taiwan Traditional Chinese terminology and residual-character conversions in [lib/zh-tw.mjs](lib/zh-tw.mjs), normalized legacy `zh-CN`/other saved language settings to `zh-TW` at runtime, and cleaned up countdowns, sidecar notices, and validation errors.
2. **Security Hardening**
   - Hardened the local HTML preview server (`lib/local-html-preview.mjs`) with `Cross-Origin-Resource-Policy: same-origin`, strict CSP, and tokenized loopback binding.
   - Tightened local Claude Code CLI bridge probing (`lib/claude-bridge.mjs`) and path/credential boundaries while keeping account secrets isolated inside native OS credential vaults.
3. **Bundle & Runtime Performance**
   - Added esbuild minified native bundle (`lib/native-scripts.min.js`, ~12.86% smaller) with LF-normalized `srcHash` checks so Windows CRLF checkouts never trigger cache misses.
   - Refined auto-allow cooldown locking, background timer intervals, and streaming UI observer overhead.

---

## Screenshots

<table>
  <tr>
    <th width="50%">Composer Indicators, Dual-Ring Quota &amp; Git Bar</th>
    <th width="50%">Overview Progress, Quota &amp; Subagents</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-composer.png" alt="Composer context, speed, quota popovers and Git bar" width="100%" />
      <p>Inspect context breakdown, recent speed and cache-hit dual curves, and 5-hour plus weekly quotas (with a 7-day pace marker) next to the composer, with an optional Git branch tray above the input.</p>
    </td>
    <td>
      <img src="docs/images/card-overview-panel.png" alt="Overview task progress, quota and subagents" width="100%" />
      <p>View live step progress, task checklists, tool metrics, active account quota, and linked subagents in the Overview pane, with narrow-window pinning.</p>
    </td>
  </tr>
  <tr>
    <th>Usage Overview (Light)</th>
    <th>Usage Overview (Dark)</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-dashboard-light.png" alt="Usage dashboard light theme" width="100%" />
      <p>Aggregates requests, tokens, cache hit rate, reference cost, activity heatmap, and model health for the active weekly cycle, with source and account filters.</p>
    </td>
    <td>
      <img src="docs/images/card-dashboard-dark.png" alt="Usage dashboard dark theme" width="100%" />
      <p>Automatically tracks client light and dark themes while breaking down model share, estimated cost share, cache hit ratio, and time to first token.</p>
    </td>
  </tr>
  <tr>
    <th>Request Log &amp; Source Filters</th>
    <th>Multi-Account Switcher &amp; Burn Curves (Off by Default)</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-requests.png" alt="Request history and source filters" width="100%" />
      <p>Filter individual requests by account, source, model, conversation, and outcome, highlighting short-gap cache drops, context compaction, and resolved model routing.</p>
    </td>
    <td>
      <img src="docs/images/card-accounts.png" alt="Multi-account switcher and burn curves" width="100%" />
      <p>Isolate and switch multiple Google accounts through native OS credential vaults, inspect 5h/weekly limits, reset countdowns, and plot local burn curves.</p>
    </td>
  </tr>
  <tr>
    <th>Layered Settings, zh-TW / EN &amp; Custom Themes</th>
    <th>Account Options, No-TUN Proxy &amp; Update Settings</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-settings.png" alt="Layered settings and custom themes" width="100%" />
      <p>Six categorized settings tabs with cross-category search, Traditional Chinese / English language switching, local font weights, compact layout, user bubble tinting, and custom CSS themes.</p>
    </td>
    <td>
      <img src="docs/images/card-proxy.png" alt="Account controls and no-TUN proxy settings" width="100%" />
      <p>Configure a dedicated HTTP/SOCKS5/HTTPS proxy for Antigravity (no system-wide TUN needed), with local port auto-detection, connectivity testing, and Windows direct-launch shortcuts.</p>
    </td>
  </tr>
  <tr>
    <th>Advanced AI &amp; External Subagents (Off by Default)</th>
    <th>Multi-Device Sync, WebDAV &amp; Update Channels</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-ai-assist.png" alt="Advanced AI features and multi-column model picker" width="100%" />
      <p>Enable thinking/activity translation, title translation, ghost-text intent prediction, prompt enhancement, and MCP-backed Codex, Claude Code CLI, or custom-model subagents.</p>
    </td>
    <td>
      <img src="docs/images/card-channels.png" alt="Multi-device sync and update channels" width="100%" />
      <p>Merge telemetry across machines via shared directory or SSH, sync non-sensitive settings over WebDAV, and switch between Stable and Beta channels under About.</p>
    </td>
  </tr>
</table>

---

## Features

- **Traditional Chinese (`zh-TW`) & English (`en`) UI**: Localizes menus, sidebars, dialogs, settings, and Swarm panels without touching chat prose or code blocks; supports live `custom-i18n.json` overrides and an independent toggle to keep Antigravity's native UI in English.
- **Context, Speed & Quota Telemetry**: Inspect context breakdowns, cache reuse, compaction counts, throughput curves, and an optional dual-ring `5h + Weekly` quota indicator next to the composer.
- **Usage Dashboard & Multi-Device Sync**: View App, `agy` CLI, T3 Code, and Orca ACP usage with 16 live currency conversions, shared-folder / SSH aggregation, and WebDAV non-sensitive config sync.
- **Layout, Full-Text Search & Overview**: Compact spacing, message bubble tinting, local font weights, 4 built-in CSS theme presets, extended conversation search (prose, code blocks, terminal commands), live step progress, and taskbar unread counters.
- **Session Controls & Input Helpers**: Branch from any turn, edit sent messages in place, export conversations to Markdown, file context menu "Open with >", drag-and-drop folder projects, auto-file references for large pastes, offline Office preview, and tokenized local HTML preview.
- **Multi-Account Isolation & No-TUN Proxy (Off by Default)**: Native Credential Manager / Keychain / Secret Service account isolation, quota auto-switch, privacy redaction, and per-app HTTP / SOCKS5 proxy support.
- **SSH Remote & WSL2 Support**: Reads remote sessions and telemetry when connected over SSH without installing server-side plugins; seamless Windows + WSL2 bridging.
- **Experimental AI & External Subagents (Off by Default)**: Thinking/step/title translation, `Tab` ghost-text prediction, `Alt+Shift+E` prompt enhancement, 4-protocol custom providers (OpenAI, OpenAI Responses, Anthropic, Gemini), and MCP external subagents (Codex, Claude Code CLI, custom models).

### Optional Visual Motion

<p align="center">
  <img src="docs/images/card-border-beam.webp" alt="Composer working border beam preview" width="100%" />
</p>

<p align="center">
  <img src="docs/images/card-sidebar-beam.webp" alt="Sidebar running border beam preview" width="100%" />
</p>

<p align="center">
  <img src="docs/images/card-progress-orb.webp" alt="3D progress particle orb preview" width="100%" />
</p>

- **Composer Working Beam / Sidebar Running Beam (Off by Default)**: Lightweight WebGL border animations that fade out when idle and switch to amber when awaiting approval.
- **3D Progress Orb (Toggleable)**: Real-time 5-state 3D particle indicator in Overview, automatically paused when the window loses focus.

---

## Stable vs Beta

| Comparison | Stable | Beta |
| --- | --- | --- |
| Default | Default for fresh installs | Opt-in via Settings -> About |
| Cadence | Verified fixes and client updates | Early access to upcoming features |
| Switch Back | Keeps current version without forced downgrade; merges on next higher Stable release | Preserves all settings, accounts, and usage history |

---

## Installation

> Requirements: Install and launch Antigravity at least once first. Uses system Node.js `>= 22.13` or falls back to Antigravity's bundled `agy-node`; no `npm install` or admin privileges required.

### Option 1: Let an Agent Install It (Recommended)

Send this prompt to Antigravity or any local coding agent:

> Please install Agy Powertools from https://github.com/PingpowerTW/agy-powertools . Read README and docs/INSTALL_AGENT.md first, use the unified installer, prefer existing Node.js or Antigravity's bundled runtime, keep other plugins, account settings, and chat history intact, and do not force-close the running client. Report the verified version and let me know if a restart is needed.

See [Agent Installation Guide](docs/INSTALL_AGENT.md) for details.

### Option 2: Command Line

Download and extract the latest archive from [Releases](https://github.com/PingpowerTW/agy-powertools/releases) (or clone the repository) and run:

```powershell
# Windows (PowerShell)
powershell -NoProfile -ExecutionPolicy Bypass -File .\install.ps1
```

```sh
# macOS / Linux / WSL2
sh ./install.sh
```

Restart Antigravity after installing to load the **Powertools** panel.

### Updates & Uninstall

- **In-app Updates**: Open **Powertools -> Settings -> About -> Check for updates**; downloads are SHA-256 verified and roll back automatically if startup verification fails.
- **Uninstall**: Run `powershell -NoProfile -ExecutionPolicy Bypass -File .\uninstall.ps1` (Windows) or `sh ./uninstall.sh` (macOS / Linux / WSL2). Append `--keep-settings` to preserve preferences.

---

## Configuration

<details>
<summary><strong>Expand to view environment variables and local data paths</strong></summary>

| Path / Variable | Description |
| --- | --- |
| `ANTIGRAVITY_USER_DATA_DIR` | Custom Antigravity user data directory |
| `ANTIGRAVITY_CLI_DATA_DIR` | Custom `agy` CLI data directory (default `~/.gemini/antigravity-cli`) |
| `ANTIGRAVITY_CDP_PORT_FILE` | Explicit `DevToolsActivePort` path (`AGY_BROWSER_ACTIVE_PORT_FILE` supported) |
| `~/.gemini/config/plugins/agy-powertools/` | Installed plugin directory |
| `~/.gemini/antigravity/plugin_data/agy-powertools/` | User settings, account metadata, quota logs, and pricing cache |

</details>

---

## Development

Requires Node.js `>= 22.13`:

| Command | Purpose |
| --- | --- |
| `npm run build:native` | Rebuild minified `lib/native-scripts.min.js` and LF-normalized `srcHash` |
| `npm test` | Run all `tests/*.test.mjs` suites |
| `npm run build:release` | Build `.bundle.gz`, `.sha256`, and `.zip` under `dist/` |
| `npm run install:local` | Install working tree directly to `~/.gemini/config/plugins/agy-powertools` |
| `npm run uninstall:local` | Uninstall local plugin files and registration |

---

## Companion Plugins

Community-maintained companion plugins live in separate repositories and run alongside Powertools under `~/.gemini/config/plugins/`:

- **[agy-supplier-models](https://github.com/holoiallo/agy-supplier-models)** ([`@holoiallo`](https://github.com/holoiallo)) - Exposes Powertools custom providers in the native model selector.
- **[agy-colab-panel](https://github.com/cyscjl/agy-colab-panel)** ([`@cyscjl`](https://github.com/cyscjl)) - Displays Google Colab CU balance and RAM/GPU telemetry.
- **[agy-powertools-mods-windows-tray](https://github.com/Arcueid77/agy-powertools-mods-windows-tray)** ([`@Arcueid77`](https://github.com/Arcueid77)) - Windows x64 minimize-to-tray utility.
- **[agy-powertools-mods-agent-commander](https://github.com/buguoshixc/agent-commander)** ([`@buguoshixc`](https://github.com/buguoshixc)) - Bridges DSH, Qoder, OpenCode, and Gemini CLI agents over ACP/CLI.

See [Companion Plugin Guide](docs/COMPANION_PLUGINS.md) to build your own.

---

## Changelog

### v2.20.0

**Fork Streamlining & Hardening (PingpowerTW)**
- **zh-TW & English Only** Removed Simplified Chinese (`zh-CN`) and 10 other foreign locale packs, keeping Traditional Chinese (`zh-TW`) and English (`en`) only; expanded Taiwan Traditional Chinese conversions in `lib/zh-tw.mjs`, fixed remaining UI/countdown/error strings, and added automatic runtime normalization from legacy locale settings to `zh-TW`.
- **Security Hardening** Added `Cross-Origin-Resource-Policy: same-origin` and stricter CSP protections on local HTML preview (`lib/local-html-preview.mjs`), plus hardened Claude Code CLI probing (`lib/claude-bridge.mjs`).
- **Bundle & Runtime Efficiency** Integrated esbuild minified native bundle (`lib/native-scripts.min.js`) with LF-normalized cross-platform `srcHash` checks, and reduced background timer and auto-allow overhead.

**Upstream v2.20.0 Stable Merge**
- **Features** Antigravity 2.39.0 compatibility and quota sync, local Claude Code CLI subagent + native auto-wakeup (#437), external ACP usage attribution, composer Git branch bar, offline Office & local HTML preview, multi-theme CSS manager, WebDAV non-sensitive config sync, prompt enhancer, 7-day weekly quota pace marker, account privacy redaction (PR #433), independent host UI localization toggle (#470, PR #471), border beam thickness (PR #445), and companion plugin registry updates (PR #466).
- **Fixes** Lower streaming localization overhead (#452), Windows non-ASCII home update/rollback fixes (#454, PR #456, #461), reasoning compaction truncation fix (#472, PR #473), stable sidebar running group ordering (PR #450), and SSH retry backoff (#463).

---

## License & Links

- **License**: [MIT License](LICENSE) (Forked from [WhiteBr1ck/agy-powertools](https://github.com/WhiteBr1ck/agy-powertools))
- **Issues**: [GitHub Issues](https://github.com/PingpowerTW/agy-powertools/issues)
