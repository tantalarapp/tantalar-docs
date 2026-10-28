---
title: Download VPN option
sidebar:
  order: 3
---

Tantalar can route its Native Torrent and Native Usenet clients through one shared WireGuard tunnel. Choose protection for each client. Control, metadata, playback and external download applications keep their existing routes.

## Prepare Docker

Save [compose.vpn.yml](/examples/compose.vpn.yml) beside your existing `compose.yml`. Keep the same project directory and data volumes.

```sh
docker compose -f compose.yml -f compose.vpn.yml config --quiet
docker compose -f compose.yml -f compose.vpn.yml up -d
```

The override grants `NET_ADMIN` and `SYS_ADMIN` and removes the container's AppArmor restriction. These are elevated privileges. It installs runtime tools at startup and needs network access. The Linux host needs kernel WireGuard support and permission to create namespaces.

## Enable protection

1. Open **Administration → Acquisition → VPN** and run the runtime check.
2. Enable the native clients you want to protect.
3. Export a WireGuard profile from your provider.
4. Upload the profile and select the clients.
5. Choose **Enable protection** and check each connection status.

Use a profile with one peer, an IPv4 address, provider DNS and `AllowedIPs = 0.0.0.0/0`. IPv6 also needs an IPv6 address and `::/0`. Custom routing hooks and OpenVPN profiles are not supported.

**Blocked** means a protected client cannot use the direct network. Use **Retry connection** after fixing the profile or host. **Use direct connection** requires confirmation.

Protected clients cannot reach host-local or LAN services. Configure external download clients' VPN protection in their own runtime. Protect exported backups because they include VPN credentials.
