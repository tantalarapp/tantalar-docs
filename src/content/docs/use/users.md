---
title: People and accounts
description: Give each person their own account, choose what they can watch, and look after your own.
---

Each person can have their own account, with their own watch history, favourites and theme. Administrators manage accounts in **Control → People**.

There are two access levels. A **Viewer** can use Media and watch the libraries that you select. An **Administrator** can watch everything and change everything on the server, including other people's accounts. Make at least two administrator accounts. If an administrator forgets the password, only another administrator can set a new one.

## Add a person

For a child, first put the children's movies in a folder of their own and [add it as a library](/use/libraries/#add-a-library). Make that folder beside your movie folder, not inside it. Otherwise everyone who can open both libraries sees those movies twice.

1. Open **Control → People** and select **Add person**.
2. Enter a **Username** and a **Temporary password** of at least 8 characters.
3. Keep **Access level** on **Viewer**, unless this person helps you to run the server.
4. Select **Create account**. The new account opens.
5. Select the **Access** tab and tick each library that this person may watch. For a child, tick only the children's library.
6. Select **Save library access**.

[![The Access tab of a viewer, with a tick beside each library that this person may watch](/screens/person-edit.webp)](/screens/person-edit.webp)

Until you finish the last step, the person sees **You do not have access to a library yet**. When you add a library later, come back and tick it for each viewer who needs it.

Give the person [the address of Tantalar](/install/#open-tantalar), the username and the temporary password. They can change both on their account page.

People can watch in a browser only while **Tantalar Media** is on in **Control → Playback**. When it is off, they need a [Jellyfin app](/use/jellyfin-clients/) or an [Emby app](/use/emby-clients/).

## Reset a password

1. In **Control → People**, select **Manage profile** on the person.
2. Select the **Security** tab.
3. Enter a **New password** and select **Reset password**.

This also signs the person out everywhere. To do only that, for example after a lost phone, select **Sign out all sessions** and confirm.

## Stop somebody's access

On the **Security** tab, select **Deactivate account** and confirm. The person is signed out at once and cannot sign in again. Tantalar keeps their watch history and settings, and **Reactivate account** lets them sign in again.

You cannot delete an account or deactivate your own.

## Change somebody's picture

In **Control → People**, select **Manage profile** on the person. On the **Picture** tab, choose a picture from the **Shared album** or select **Upload photo**, then select **Save picture**.

Administrators can also change the album that everyone chooses from. **Import pictures** adds JPEG, PNG or WebP files of up to 2 MB each. To remove a picture, select it, then **Delete**, then **Remove from album**. People who already use that picture keep it.

## Change what somebody can do

On the **Access** tab, change **Access level** and select **Save access level**. A person who becomes a viewer is signed out and sees only the libraries that you tick. The last administrator cannot become a viewer.

## Your own account

Everybody has this page. Select your name in the menu to open **Your account**.

- **Picture:** Choose one from the **Shared album** or select **Upload photo**, then select **Save picture**. A photo can be a JPEG, PNG or WebP file of up to 2 MB. Your own photo does not go into the album.
- **Change username:** Enter the new name and select **Save username**. Use it the next time you sign in. Your browsers and apps stay signed in. Two people cannot have the same name, also not with other capital letters.
- **Change password:** You need your current password. Your other browsers and connected apps are signed out.
- **Sign out others:** Signs out every other browser and app, for example a Jellyfin app on a TV.
- **Theme** and **Colour mode:** Change how Tantalar looks for you only. See [themes](/use/themes/).
- **Start page:** For administrators. Choose whether Tantalar opens in **Control** or **Media**.
- **Watch history:** Connect Trakt or Simkl. See [watch history](/use/watch-history/).

Tantalar signs you out when you close the browser, and at the latest after 7 days. A browser that reopens your last tabs when it starts keeps you signed in until then. If you tick **Remember me** when you sign in, you stay signed in for 30 days.
