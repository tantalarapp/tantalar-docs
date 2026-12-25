---
title: Frequently asked questions
description: Short answers about cost, privacy, your files, downloads and accounts.
---

## Is Tantalar free?

Yes. Tantalar is open-source software under the MIT licence. Usenet providers, indexers and VPN services may charge their own fees, and you need them only if you use those features.

## Do I need Usenet, torrents or a VPN?

No. You can point Tantalar at the movies and series you have and watch them. Choose **Not now** when the setup asks about downloads. You can turn them on later.

## Can I keep qBittorrent or SABnzbd?

Yes, but this is experimental. Tantalar can [hand its downloads to them](/use/download-apps/). You do not need them, because Tantalar has its own downloader.

## Can I watch on my TV or phone?

Yes. Open [the address of your Tantalar computer](/install/#open-tantalar) in a web browser, or use [a Jellyfin app](/use/jellyfin-clients/). Tantalar has no app of its own for TVs or phones.

## Is it stable?

Not yet. Tantalar is in alpha, so an update can break something. [Make a backup](/install/backups/) before each one, and keep a second copy of any media you cannot replace.

## Does Tantalar track me?

No. It has no usage tracking and no adverts. It does contact outside services to do its work:

- To find titles, posters and descriptions, it sends the names of your movies and series to Tantalar's metadata service, which passes them to TMDB. That service also sees your server's IP address. If you enter your own TMDB key, it asks TMDB directly. Posters come from TMDB.
- When it starts for the first time, it downloads from GitHub the tools that unpack your downloads. Outside Docker, it also downloads the tool that converts video.
- It contacts the indexers and Usenet servers that you add. A torrent also connects it to trackers and to other people who share the same torrent.
- If you use a VPN, it asks `api.ipify.org` which address the outside world sees.
- If you connect Trakt or Simkl, it sends them what you watch.

## I forgot my password. What now?

Ask an administrator to [set a new one](/use/users/#reset-a-password).

If you are the only administrator, nobody can reset it. You must remove Tantalar with its data ([on a computer](/install/#remove-tantalar), [in Docker](/install/docker/#see-the-log-stop-or-remove)) and install it again. Your movies stay, but you lose the accounts, the watch history and the settings. To prevent this, give one other person you trust an administrator account.

## Does a backup include my movies?

No. A [backup](/install/backups/) holds your settings, accounts and watch history. Copy your media files yourself.

## Can an AI agent change my server?

No. An agent that you connect can read your server's settings and events, but it cannot change anything. See [AI agents](/mcp/).

## Where do I ask for a feature?

In [GitHub Discussions](https://github.com/tantalarapp/tantalar/discussions).
