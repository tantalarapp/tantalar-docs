---
title: Frequently asked questions
description: Short answers about cost, privacy, your files, downloads and accounts.
---

## Is Tantalar free?

Yes. Tantalar is open-source software under the MIT licence. Usenet providers, indexers and VPN services may charge their own fees, and you need them only if you use those features.

## Do I need Usenet, torrents or a VPN?

No. You can point Tantalar at the movies and series you have and watch them. Choose **Not now** when the setup asks about downloads. You can [set them up](/use/acquisition/) later.

## Can I keep qBittorrent or SABnzbd?

Yes, but this is experimental. Tantalar can [hand its downloads to them](/use/download-apps/). You do not need them, because Tantalar has its own downloader.

## Can I watch on my TV or phone?

Yes. Open [the address of your Tantalar computer](/install/#open-tantalar) in a web browser, or use [a Jellyfin app](/use/jellyfin-clients/). Tantalar has no app of its own for TVs or phones.

## Is it stable?

Not yet. Tantalar is in alpha, so an update can break something. [Make a backup](/install/backups/) before each one, and keep a second copy of any media you cannot replace.

## Does Tantalar track me?

No. It has no usage tracking and no adverts. It does contact outside services to do its work:

- To find titles, posters and descriptions, it sends the names of your movies and series to Tantalar's metadata service, which passes them to TMDB. That service also sees your server's IP address. If you [enter your own TMDB key](/use/libraries/#choose-where-titles-and-posters-come-from), it asks TMDB directly. With or without your own key, it downloads posters and other pictures directly from TMDB, which sees your server's IP address.
- When it starts for the first time, it downloads from GitHub the tools that unpack your downloads. Outside Docker, it also downloads the tool that converts video.
- Once a day, it reads one file from GitHub to see whether there is a new version of Tantalar. GitHub sees your server's IP address, and nothing about your library or your version. You can [turn this off](/install/update/#turn-off-the-daily-check). When you select **Update now**, it downloads the new version from GitHub.
- It contacts the indexers, torrent sites and Usenet servers that you add. A torrent also connects it to trackers, to the public DHT network of torrent users and to other people who share the same torrent.
- If you use a VPN, it connects to the VPN server in your WireGuard file and looks up `example.com` through it, to test the connection. In Docker, it also downloads the VPN tools from Debian when the container is new.
- If you connect Trakt or Simkl, it sends them what you watch.

## I forgot my password. What now?

Ask an administrator to [set a new one](/use/users/#reset-a-password).

If you are the only administrator, nobody can reset it. You must remove Tantalar with its data ([on a computer](/install/#remove-tantalar), [in Docker](/install/docker/#see-the-log-stop-or-remove)) and install it again. Your movies stay, but you lose the accounts, the watch history and the settings. To prevent this, give one other person you trust an administrator account.

## Does a backup include my movies?

No. A [backup](/install/backups/) holds your settings, accounts and watch history. Copy your media files yourself.

## Can an AI agent change my server?

Not at first. An agent that you connect can only read. If you [allow changes](/mcp/setup/#let-an-agent-make-changes), it can add titles, control downloads and scan libraries. It can never delete files, change settings or manage accounts. See [AI agents](/mcp/).

## Where do I ask for a feature?

In [GitHub Discussions](https://github.com/tantalarapp/tantalar/discussions).
