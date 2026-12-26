---
title: Watch away from home
description: Reach your movies from anywhere with Tailscale, a private network between your own devices.
---

To watch away from home, connect your devices with [Tailscale](https://tailscale.com/), a private network between your own devices. It is free for personal use, and you change nothing on your router.

## Connect your devices

1. [Install Tailscale](https://tailscale.com/download) on the computer that runs Tantalar, and sign in. With Docker, install it on the computer itself. For a NAS, [use its package](https://tailscale.com/docs/use-cases/personal-or-at-home-use/access-nas-media-file-servers).
2. Install Tailscale on your phone, tablet or laptop. Sign in with the same account and leave it on.
3. Open Tailscale's [Machines](https://console.tailscale.com/admin/machines) page and find the computer that runs Tantalar. Copy its address, which starts with `100.`.
4. In the menu beside that computer, select **Disable Key Expiry**. Otherwise the connection stops after 180 days, until you sign in there again.
5. To test it from outside your home, turn off Wi-Fi on the phone, so that it uses mobile data.
6. In the phone's browser, open the address from step 3 with `:8790` after it:

   ```text
   http://100.101.102.103:8790
   ```

Sign in as you do at home. When you are back, use your usual address again, because Tantalar converts movies in better quality for people at home.

## Use a Jellyfin app

[Turn on Jellyfin apps](/use/jellyfin-clients/#turn-it-on) first. In the app, add a server with the same address and port 8096, such as `http://100.101.102.103:8096`.

## If the movie keeps stopping

The connection is too slow for it. Choose a smaller **Quality** under **Settings** in the player, or in the Jellyfin app. An app has only one smaller size, usually 720p. If that stops too, watch in the browser, which goes down to 360p.

Findroid always plays the original file. Download the movie at home first, or watch in the browser.

## On a server with a public address

There, Tantalar [answers only on the server itself](/install/#on-a-server-with-a-public-address). Let Tailscale pass the connection on:

```sh
sudo tailscale serve --bg --tcp=8790 tcp://localhost:8790
sudo tailscale serve --bg --tcp=8096 tcp://localhost:8096
```

The second line is for Jellyfin apps. For [Emby apps](/use/emby-clients/), run it again with 8097 in place of 8096. Then use the same addresses as above.

Everybody who connects this way counts as [at home](/use/playback/#settings), so they get the higher quality limit, **Local bitrate ceiling**. If movies stop for them, lower it.

## Let somebody else watch

:::caution
A person that you share with can reach everything that this computer offers on a network, such as shared folders. They can also copy the movies. Share only with people you trust.
:::

1. [Add a viewer account](/use/users/#add-a-person) for each person, with only the libraries that you want to share.
2. On the [Machines](https://console.tailscale.com/admin/machines) page, open the menu beside the computer and select **Share**. Open the **Copy invite link** tab, select **Copy share link** and send the link. Make a new link for each person.
3. The person installs Tailscale, signs in with an account of their own and opens the link. Then they use the same address as you.

With Docker on Linux, you can set up [a connection that reaches only the movies](https://github.com/tantalarapp/tantalar/blob/main/docs/guides/private-playback.md) instead.

To stop somebody's access, open **Share** again and select **Revoke invite** in its menu. Then [turn off their account](/use/users/#stop-somebodys-access).

## If you already use a reverse proxy

Through a reverse proxy of your own, Findroid shows your movies but does not play them. With Docker, you can [register a proxy for Jellyfin apps](https://github.com/tantalarapp/tantalar/blob/main/docs/guides/private-playback.md#use-your-own-private-proxy), but Tantalar then no longer opens in a browser through that proxy. The **Remote playback** panel in **Control → System → Jellyfin clients** shows whether the proxy reaches Tantalar.
