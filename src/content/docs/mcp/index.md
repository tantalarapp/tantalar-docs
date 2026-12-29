---
title: AI agents
description: What an AI agent can see and do on your server when you connect it, and what it can never do.
---

You can connect an AI agent, such as Claude, to your server and ask it questions such as "Is every plugin working?" or "Which ports does my server use?" It connects through MCP, a standard way for AI agents to use other programs.

At first, an agent can only read. It can also add titles, start downloads and scan libraries, but only after you [allow changes](/mcp/setup/#let-an-agent-make-changes). It can never delete files, change settings, install plugins or manage accounts.

## What an agent can see

| Tool | What it returns |
| --- | --- |
| `dev.tantalar.mcp.health` | Whether the server and each plugin work. Every key can ask for this. |
| `dev.tantalar.mcp.operation.status` | The state of each plugin and how often it restarted. |
| `dev.tantalar.mcp.activity.query` | The events in **Control → Audit → Trace**: downloads, imports, scans, playback and errors. |
| `dev.tantalar.mcp.config.inspect` | The server's settings, such as its ports, folders and plugins. Passwords and keys are hidden. |
| `dev.tantalar.mcp.capability.discovery` | A list of what the tools can read and change. |
| `dev.tantalar.mcp.library.…` | Your libraries and their files, without the folders on your server. |
| `dev.tantalar.mcp.acquisition.…` | Your managed titles, the wanted ones, and search results for new titles and releases. |
| `dev.tantalar.mcp.queue.list` | The downloads and their state. |
| `dev.tantalar.mcp.serving.…` | What a person watched, where they stopped and what comes out soon. |

A new key gets only the first five tools. For the others, tick more boxes when you [make a key](/mcp/setup/#make-a-key).

The company that runs the AI may receive everything the agent reads. The events can contain movie titles, folder names and when someone watched. To keep that private, [leave out the events](/mcp/setup/#make-a-key).

An agent reads the events from the oldest one, at most 200 at a time. On a server that has run for months, it needs many requests to reach today.

## Follow what an agent does

Each request appears in **Control → Audit → MCP calls**. Select one, then **Raw**, to see which tool the agent used. Requests with a wrong key appear there too.

Next, [connect an agent](/mcp/setup/).
