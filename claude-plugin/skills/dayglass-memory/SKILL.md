---
name: dayglass-memory
description: Answer questions about the person's meetings and workday from Dayglass, the Mac app that records calls without a bot and reads the screen. Use when they ask what was said or decided in a meeting, what happened today, what they were working on, what their open to-dos are, or want help during a live call, a prep brief before a meeting, or a follow-up draft after one.
---

# Dayglass memory

Dayglass keeps a local record of the person's calls (transcripts) and screen text on their Mac. The `dayglass` MCP server in this plugin lets you read it. Everything stays on the Mac; you only see what a tool returns.

## Which tool to use

- "What's happening in this call?", "what did they just ask?": `dayglass_get_live_meeting`.
- "What did we decide in my last meeting?", "summarize the 2 PM call": `dayglass_get_last_meeting`.
- "What happened today?", "what did I miss since lunch?": `dayglass_whats_new_since`.
- A word or phrase someone said: `dayglass_search_audio`. Something that was on screen: `dayglass_search_screen`.
- "What do I owe people?": `dayglass_get_open_todos`.
- Before a meeting: `dayglass_meeting_prep`. After one: `dayglass_meeting_followup` writes a draft for the person to edit and send themselves.
- Not recording, or no results at all: `dayglass_status` says whether Dayglass is running and what it can see.
- Anything else: `dayglass_discover_tools` with a short description of the job.

## How to answer

- Say which meeting or time a fact came from, with the time in 12-hour form (for example 2:15 PM).
- Quote the transcript for decisions and commitments instead of paraphrasing them.
- If a tool returns nothing, say so plainly. Don't fill gaps from memory.
- Follow-up drafts are drafts. Never send email or messages for the person from this plugin.
- `dayglass_watch` only files a request; the person must approve it in Dayglass Settings before it does anything.
