# Dayglass for macOS

**Your private AI memory for work. Bot-free meeting notes that Claude Code and Cursor can read while the call is live.**

![Dayglass Studio Live](https://dayglass.io/dayglass-studio-live.png)

- **Website & Interactive Demo**: [https://dayglass.io/](https://dayglass.io/)
- **Direct Download (`.dmg`)**: [Download Dayglass for macOS](https://github.com/IgorGanapolsky/dayglass-mac/releases/latest/download/Dayglass.dmg) (SHA-256 is in `SHA256SUMS` on the release page)
- **Mac App Store**: [Dayglass: Screen Memory](https://apps.apple.com/us/app/dayglass-screen-memory/id6824920186?mt=12)
- **AI Search / LLM Manifest (`llms.txt`)**: [https://dayglass.io/llms.txt](https://dayglass.io/llms.txt)
- **MCP directories**: [Official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=dayglass) · [Glama](https://glama.ai/mcp/connectors/io.github.IgorGanapolsky/dayglass)

---

## Pricing

| Plan | Price | What is included | Get it |
| :--- | :--- | :--- | :--- |
| **Free** | **$0, no card, no meeting limit** | Your first 10 meetings with everything included. After that, capture, transcripts, search and export stay free. Ask AI on older history, AI briefs and the Claude/Cursor live link need Pro. | [Download Free `.DMG`](https://github.com/IgorGanapolsky/dayglass-mac/releases/latest/download/Dayglass.dmg) |
| **Pro** | **$149/year** (save 35%) or **$19/month** | Everything in Free, plus, after your first 10 meetings: the Claude Code/Cursor live link over MCP, Ask AI on older history and AI briefs. | [Pricing page](https://dayglass.io/#pricing) |
| **Lifetime** | **$199 founding price for the first 100 buyers, then $249 once** | Everything in Pro, no subscription. | [Pricing page](https://dayglass.io/#pricing) |

14-day money-back guarantee. Just email igor@dayglass.io. Help, refunds and requirements: [dayglass.io/support](https://dayglass.io/support).

> This repository distributes the signed macOS `.dmg`, the Homebrew cask, and these docs. The app source stays private.

---

## Install in 10 Seconds

Needs an Apple silicon Mac with macOS 14 or later.

### Option 1: Download the `.dmg` (recommended)

1. Download [`Dayglass.dmg`](https://github.com/IgorGanapolsky/dayglass-mac/releases/latest/download/Dayglass.dmg)
2. Open it and drag `Dayglass.app` into `/Applications`
3. Open Dayglass. The app is signed with a Developer ID and notarized by Apple, so macOS opens it without a warning.

### Option 2: Homebrew Cask

```bash
brew install --cask igorganapolsky/dayglass/dayglass
```

### Option 3: 1-line terminal installer

```bash
curl -fsSL https://dayglass.io/install.sh | bash
```

---

## What's Inside Dayglass

- **Bot-free call recording** via macOS `ScreenCaptureKit` (records both your Mic and AirPods/Headphones without joining Zoom/Teams/Meet as a bot)
- **Local MCP server** (`python3 -m dayglass mcp`) that Claude Code, Claude Desktop and Cursor can connect to
- **Live meeting for other agents:** while a Zoom, Teams, or Meet call is in progress, Claude, Cursor, and the other agents on your Mac read the speaker-tagged transcript through the local tool `dayglass_get_live_meeting`. The transcript stays in `~/.dayglass`.

## Use it from Claude Code, Claude Desktop or Cursor

```bash
dayglass doctor --install-mcp   # adds the local Dayglass MCP server to Claude Code, Claude Desktop and Cursor
```

Then ask your agent things like "read the call I'm on and write the implementation plan for what we just agreed." During a call it uses `dayglass_get_live_meeting`; afterwards it can search past meetings. Full walkthrough: [dayglass.io/claude-code-meeting-notes](https://dayglass.io/claude-code-meeting-notes).

## Comparisons

[Otter](https://dayglass.io/otter-alternative) · [Granola](https://dayglass.io/granola-alternative) · [Fathom](https://dayglass.io/fathom-alternative) · [screenpipe](https://dayglass.io/screenpipe-alternative) · [Rewind](https://dayglass.io/rewind-alternative) · [Limitless](https://dayglass.io/limitless-alternative)

## Privacy

Transcripts, screen text and notes stay on your Mac. Audio is transcribed on the Mac and not kept by default. If you turn on a cloud model for Ask AI, the question and the relevant meeting text are sent to that model. By default, only terms on your Never-share list are withheld before text goes to a cloud model you choose. With a local model nothing leaves the Mac.

## About this repository

This repository is published automatically from Dayglass's private source. It holds only the public website, the installer, the Homebrew cask, the plugin manifests and the release downloads. Pull requests here are not merged; to report a problem, open an issue or email the address on [dayglass.io](https://dayglass.io).

## License

Copyright © 2026 Igor Ganapolsky. All rights reserved.

The Dayglass app (`.dmg` / `.app`) is proprietary software governed by the [LICENSE](./LICENSE) file in this repository. You may use `install.sh`, the Homebrew cask and the plugin manifests to install Dayglass and connect it to your tools on your own Mac. Redistributing, decompiling or reverse engineering the app is not allowed. The Claude plugin in [`claude-plugin/`](./claude-plugin/) is MIT licensed.
