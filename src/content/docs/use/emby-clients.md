---
title: Watch in an Emby app
description: Play your Tantalar library on a phone or TV with an app made for Emby.
---

Apps made for Emby, another media server, can play your Tantalar library. You do not need to install Emby itself. Emby apps and [Jellyfin apps](/use/jellyfin-clients/) can connect at the same time, each kind on its own port.

Some official Emby apps play only a short part of a movie until you unlock the app or have Emby Premiere. Emby sells both, and Tantalar cannot change this.

Emby for Android and Emby for Android TV work, and so does the web client of an Emby server. Other Emby apps, such as those for iPhone, Apple TV and smart TVs, may not work. Emby makes its apps for its own server, so a later version of an app can stop working with Tantalar.

## Turn it on

Emby apps can connect after you add two lines to the settings file.

:::caution
Never open port 8097 on your router. Passwords and movies cross this connection without encryption, so keep it on your home network. To watch from elsewhere, [use a private connection](/use/remote-playback/).
:::

1. Open the settings file as shown in [Change the settings file](/install/manage/#change-the-settings-file). Add these lines at the end:

   ```yaml
   emby:
     enabled: true
   ```

2. Save the file and restart Tantalar, as shown there.
3. With Docker Compose, also open the port. In `compose.yml`, add this line under `ports`:

   ```yaml
         - "8097:8097"
   ```

   On a server with a public address, or without a Compose file, do as for [Jellyfin apps](/use/jellyfin-clients/#turn-it-on) instead, with 8097 in place of 8096.

   Otherwise, run `docker compose up -d`. On Unraid, select the stack's icon, then **Edit Stack**. Add the line on the **Compose** tab and select **Okay**. Then select the icon and **Compose Up**.

**Control → System → Emby clients** now says **Listening on port 8097**.

[![The Emby clients page, which says Listening on port 8097 and gives the server address](/screens/emby.webp)](/screens/emby.webp)

### If something else uses port 8097

- **Mac, Windows and Linux:** The **Emby clients** page says **Not listening** and **Port 8097 is already in use on this server**. On that page, type `8099` in **Port for apps**, select **Save port** and restart Tantalar.
- **Docker Compose and Unraid:** Docker says `address already in use` or `port is already allocated`. Write `"8099:8097"` in step 3. Then type `8099` in **Port for apps** on the **Emby clients** page and select **Save port**, so that the page shows the right **Server address**.

Then use port 8099 in the app.

## Connect an app

1. In the app, choose to add a server by hand. Emby Connect, the sign-in with an account at Emby, does not work.
2. Type the **Server address** from **Control → System → Emby clients**. If you see `<server address>` in it, type [the address of the computer that runs Tantalar](/install/#open-tantalar) there. The app asks for the address and the port separately, such as `http://192.168.1.20` and `8097`. It cannot find Tantalar by itself.
3. Type your Tantalar username and password.

You see the same libraries as in the browser.

Away from home, [connect your devices with Tailscale](/use/remote-playback/) and use the address from that page with port 8097. The [connection that reaches only the movies](https://github.com/tantalarapp/tantalar/blob/main/docs/guides/private-playback.md#emby-apps-in-place-of-jellyfin-apps) serves Jellyfin apps or Emby apps, not both, unless you add a second proxy.

## What works

Playback is the same as in Jellyfin apps: see [What works](/use/jellyfin-clients/#what-works) on that page.

These parts do not work:

- downloads for watching without a connection
- subtitles inside the movie, in the web client of Emby. Emby for Android shows them.
- the server address in a browser. [Watch in the Tantalar player](/use/player/) instead.

## Sign an app out

1. Open **Control → System → Emby clients** and find the device under **Signed-in devices**. Jellyfin apps are on the **Jellyfin clients** page.
2. Select **Revoke**, then **Sign out app**.

The app is signed out. The person can sign in again with their password. To prevent that, [reset the password](/use/users/#reset-a-password) or [deactivate the account](/use/users/#stop-somebodys-access).

## If the app cannot connect

- **Off** on the **Emby clients** page means that Tantalar did not read the setting. Check the `emby` lines and restart Tantalar.
- **Not listening** means that the port did not open. The page shows the reason, for example that [something else uses the port](#if-something-else-uses-port-8097).
- **Listening** means that Tantalar is ready. Check the points for [Jellyfin apps](/use/jellyfin-clients/#if-the-app-cannot-connect), with port 8097 in place of 8096.
