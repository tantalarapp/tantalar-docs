---
title: Sync with Trakt and Simkl
description: Link your Trakt or Simkl account, so that what you watch in one place counts in the other.
---

Trakt and Simkl keep a list of everything you watch. Link your account, and each time you select **Sync now**, Tantalar adds what you finished to that list. What the list has as watched becomes watched in Tantalar too. Tantalar cannot read watched titles from a file or from another service.

## Set up a service

An administrator does this once for the whole server. If you already see **Link account** in **Watch history**, go to [Link your account](#link-your-account).

1. Register an application with the service:
   - **Trakt:** open [developer.trakt.tv/apps](https://developer.trakt.tv/apps), select **Connect GitHub** and sign in to a verified GitHub account. Then create an application, with `urn:ietf:wg:oauth:2.0:oob` under **Redirect URIs**. Add everyone else who wants to link a Trakt account under **Members**, up to 16 people. Trakt deletes an application that nobody uses for 30 days.
   - **Simkl:** open [simkl.com/settings/developer](https://simkl.com/settings/developer/) and create an **AUTH V2** application of the type **TV, devices & command line**.
2. Copy the client ID that the service gives you.
3. In Tantalar, select your name at the bottom of the menu and go to **Watch history**. Under the service you see the name of the setting that takes the client ID.
4. [Set an environment variable](/install/manage/#set-an-environment-variable) with that name and the client ID as its value. Then restart Tantalar, as shown there.

The service now says **Not linked**, and everyone can link their own account.

## Link your account

1. Select your name at the bottom of the menu and go to **Watch history**.
2. Beside **Trakt** or **Simkl**, select **Link account**. The service opens in a new tab. If it does not, select **Open Trakt** or **Open Simkl**.
3. Sign in there. Check that you see the same code as in Tantalar, or type the code if the service asks for it. Then approve.
4. Go back to Tantalar. It now says **Linked as** with your name.

A free Trakt account can connect to only two apps from other makers, such as Tantalar. If Trakt says that you have reached the limit, open [Apps](https://app.trakt.tv/settings/apps/connected) in its settings and select **Revoke access** beside one that you no longer use.

## Sync

Select **Sync now**. Tantalar never syncs by itself. A line below shows how many titles changed on each side.

- **Sent:** the movies and episodes that you finished, and when, unless the service already has them.
- **Received:** what the service lists as watched, if you have it in Tantalar. This changes your account only.

Tantalar never sends your files, your place in a movie or your ratings. It never deletes anything from your list on the service.

Some titles stay out:

- Files without [a match](/use/matching/) are skipped.
- If you mark a title as unwatched in Tantalar, a sync does not mark it as watched again, unless you watched it again after that.
- Anime episodes that you marked on Simkl are not received.

## Unlink

Select **Unlink**. Tantalar deletes its access to your account. What is already marked as watched stays, in both places.
