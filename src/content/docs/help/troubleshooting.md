---
title: Troubleshooting
sidebar:
  order: 1
---

## The server does not start

Check `docker compose ps` and `docker compose logs --tail=100 tantalar` from the installation directory. Check disk space, data permissions and database credentials. Readiness remains unavailable until boot completes.

## Media is missing

Confirm the container mount, library path and scan result. Check the user's library permissions. A host path without a bind mount is not visible in the container.

## Download completed but no media appeared

Check download, repair, extraction and import separately. Confirm an enabled destination library. Native Usenet repair and extraction need external tools. Read [acquisition setup](/use/acquisition/).

## Plugin upload fails

Check size, manifest compatibility and signature details. An invalid signature rejects the package. Expired or consumed uploads need another upload. Read [installation](/plugins/install/).

## VPN is blocked

Refresh the runtime check. Verify Linux capabilities, kernel support, provider profile and DNS. Do not choose direct access unless that is your intended policy.

## MCP works on the server but not on my desktop

Check client reachability, the HTTPS endpoint and header support. The server-side protocol test does not test the desktop network. Read [MCP setup](/mcp/setup/).

## Ask for help

Use [GitHub Discussions](https://github.com/tantalarapp/tantalar/discussions). Include the app version, database type, relevant error and reproduction steps. Remove keys, passwords, personal paths and private media details.
