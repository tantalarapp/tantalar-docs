---
title: Plugins
description: See the plugins on your server, check that they work, and add more.
---

A plugin adds a feature to Tantalar, such as a new place to search for downloads. Tantalar's own features are plugins too, and they come with the server.

To see them, open **Control → Plugins**.

[![The Plugins page with the health of each active plugin](/screens/plugins.webp)](/screens/plugins.webp)

## Built-in plugins

| Plugin | What it does |
| --- | --- |
| Library | Adds finished downloads to your libraries. |
| Media Serving | Shows your libraries and plays your files. |
| Movies | Looks after managed movies. |
| Series | Looks after managed series. |
| TMDB & TVDB Metadata | Fetches titles, posters and descriptions from TMDB. It does not use TVDB. |
| Native Usenet | Downloads from Usenet. |
| Native Torrent | Downloads torrents. |
| VPN Manager | Sends built-in Usenet and torrent downloads through your VPN. |
| Torznab & Newznab Indexers | Searches your indexers for releases. |
| Webhook | Sends event notifications to a web address. |
| MCP | Answers [AI agents](/mcp/). |

You can also [connect an external download app](/use/download-apps/). The experimental plugins support SABnzbd, NZBGet, qBittorrent, Transmission and Deluge. These apps use their own network connection.

## Check a plugin's health

The **Health** column shows the state of each plugin.

| Health | Meaning |
| --- | --- |
| Healthy | The plugin works. |
| Degraded | The plugin does not answer. Select **Details** to see why and what to do. |
| Starting, Restarting | Tantalar is starting the plugin. Wait a minute. |
| Failed | The plugin crashed too often, so Tantalar stopped starting it. Restart it. |
| Disabled | An administrator turned the plugin off. |

If **Details** on a failed plugin shows a **Last failure** with the words **package verification failed**, its files have changed. Uninstall it and [install it again](/plugins/install/).

To restart a built-in plugin, select **More → Restart**. This stops its work in progress, including downloads. For a plugin that you installed, select **More → Disable**, then **More → Enable**.

If you select **More → Disable**, the plugin's feature stops and stays off, even after a restart. To get it back, select **More → Enable**.

## Add a plugin

[Install a plugin](/plugins/install/) from a file. Read [what the trust tiers mean](/plugins/trust/) first, because every plugin gets the same access to your server as Tantalar itself.

To make your own, start with [Build a plugin](/develop/sdk/).
