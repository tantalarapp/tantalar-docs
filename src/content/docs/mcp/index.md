---
title: AI agents
description: What an AI agent can see on your server when you connect it, and what it cannot do.
---

You can connect an AI agent, such as Claude, to your server and ask it questions such as "Is every plugin working?" or "Which ports does my server use?" It connects through MCP, a standard way for AI agents to use other programs.

An agent can only read. It cannot search for movies, start downloads, delete files or change settings.

## What an agent can see

| Tool | What it returns |
| --- | --- |
| `dev.tantalar.mcp.health` | Whether the server and each plugin work. Every key can ask for this. |
| `dev.tantalar.mcp.operation.status` | The state of each plugin and how often it restarted. |
| `dev.tantalar.mcp.activity.query` | The events in **Control → Audit → Trace**: downloads, imports, scans, playback and errors. |
| `dev.tantalar.mcp.config.inspect` | The server's settings, such as its ports, folders and plugins. Passwords and keys are hidden. |
| `dev.tantalar.mcp.capability.discovery` | A list of what the tools can read: the events, the state of the plugins and the settings. |

The company that runs the AI may receive everything the agent reads. No tool lists your library, but the events can contain movie titles, folder names and when someone watched. To keep that private, [leave out the events](/mcp/setup/#make-a-key).

An agent reads the events from the oldest one, at most 200 at a time. On a server that has run for months, it needs many requests to reach today.

## Follow what an agent does

Each request appears in **Control → Audit → MCP calls**. Select one, then **Raw**, to see which tool the agent used. Requests with a wrong key appear there too.

Next, [connect an agent](/mcp/setup/).
