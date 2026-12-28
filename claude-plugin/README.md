# Dayglass plugin for Claude

[Dayglass](https://dayglass.io) is a Mac app that records your Zoom, Google Meet and Microsoft Teams calls without a bot joining, transcribes them on your Mac, and reads the text on your screen with Apple Vision. This plugin connects Claude to that memory, so you can ask Claude what was decided in your last meeting, what is being said in the call you are on right now, what happened today, or what you still owe people, and get answers quoted from your own transcripts.

## What you need

- The Dayglass app, installed in Applications and opened at least once. Download it from [dayglass.io](https://dayglass.io). Dayglass has a free trial; see [dayglass.io/pricing](https://dayglass.io/pricing) for plans.
- macOS 14 or later on Apple silicon.
- Claude Code, or Cowork running on the same Mac. The plugin starts a local server on your Mac, so it does not work in Claude chat on the web or on a phone.

## Install

In Claude Code, add this repository as a plugin marketplace and install the plugin:

```
/plugin marketplace add IgorGanapolsky/dayglass-mac
/plugin install dayglass@dayglass
```

Then restart Claude Code. If Dayglass is open, ask "what did we decide in my last meeting?"

## What's included

- A local MCP server named `dayglass`. It is the server that ships inside the Dayglass app; this plugin only starts it.
- A skill, `dayglass-memory`, that tells Claude which Dayglass tool fits which question.

The server lists these tools by default:

| Tool | What it does |
| --- | --- |
| `dayglass_status` | Whether Dayglass is recording and what it can see |
| `dayglass_get_live_meeting` | The transcript of the call happening now |
| `dayglass_get_last_meeting` | The transcript and notes of your most recent meeting |
| `dayglass_whats_new_since` | What was said and on screen since a given time |
| `dayglass_search_audio` | Search meeting transcripts |
| `dayglass_search_screen` | Search text that was on your screen |
| `dayglass_get_open_todos` | To-dos Dayglass found in your meetings |
| `dayglass_meeting_prep` | A prep brief for an upcoming meeting |
| `dayglass_meeting_followup` | A follow-up draft for you to edit and send |
| `dayglass_watch`, `dayglass_watches` | Ask Dayglass to watch for a phrase or the end of a meeting; you approve each request in Dayglass Settings |
| `dayglass_discover_tools` | Finds Dayglass's other tools by what you want done |

The exact list depends on the Dayglass version you have installed.

## What this plugin runs, reads and sends

- **Runs:** `scripts/dayglass-mcp.sh`. It finds `Dayglass.app` in `/Applications`, `/Applications/Setapp` or `~/Applications`, then starts `python3 -m dayglass mcp` from inside the app, using the Python that Dayglass installed (or the system Python if that is missing). The script downloads nothing, installs nothing and changes no settings.
- **Reads:** the Dayglass database on your Mac, `~/.dayglass/dayglass.sqlite` (or the Mac App Store app's container). If you use the Mac App Store version, macOS may ask once whether Claude may read another app's data.
- **Sends:** nothing over the network. The server talks to Claude only over stdin and stdout on your Mac. What Claude then does with a tool's answer is covered by your Claude plan's terms.
- **Writes:** `dayglass_meeting_prep` and `dayglass_meeting_followup` save the brief or draft they make under `~/.dayglass`, replacing an earlier one for the same meeting (the follow-up also updates its copy in `~/Documents/AI-Agent-Sync/Email-Drafts` if you have that folder). `dayglass_watch` adds a pending request that does nothing until you approve it in Dayglass. No tool deletes your recordings, transcripts or screen history.

## Privacy policy

Dayglass's privacy policy is at [dayglass.io/privacy](https://dayglass.io/privacy). In short: recordings, transcripts and screen text are processed and stored on your Mac, and Dayglass has no server that receives them. This plugin adds no data collection, analytics or network access of its own. Questions: igor@igorganapolsky.com.

## Support

Email igor@igorganapolsky.com or open an issue at [github.com/IgorGanapolsky/dayglass-mac](https://github.com/IgorGanapolsky/dayglass-mac/issues).

## License

The files in this plugin folder are MIT licensed (see `LICENSE`). The Dayglass app itself is separate software with its own terms.
