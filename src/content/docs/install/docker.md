---
title: Docker
description: Run Tantalar with Docker Compose, choose your media folder, and use PostgreSQL if you want it.
---

Run Tantalar with Docker on a NAS, a home server or a Raspberry Pi 4 or 5. You need a 64-bit system and Docker 23 or later with Docker Compose. `docker version` shows yours. The `docker.io` package of Debian 12 is too old, so [install Docker from its own site](https://docs.docker.com/engine/install/debian/) there. If a command answers `permission denied` on Linux, [let your user run Docker](https://docs.docker.com/engine/install/linux-postinstall/) first.

On a Windows PC, use the [Windows installer](/install/#windows) instead. Some commands on this page do not work in PowerShell.

## Start Tantalar

1. Make a folder called `tantalar` and save [compose.yml](https://github.com/tantalarapp/tantalar/releases/latest/download/compose.yml) in it.
2. In `compose.yml`, change `./media` to the folder that holds your movies and series. For example, with media in `/srv/media`:

   ```yaml
         - /srv/media:/media
   ```

3. **Only on a server with a public address:** change `"8790:8790"` to `"127.0.0.1:8790:8790"`. The first person to open Tantalar creates the administrator account, and this keeps strangers out.
4. Open a terminal in the `tantalar` folder and run:

   ```sh
   docker compose up -d
   ```

5. Open `http://localhost:8790` on the same computer, or use its address, such as `http://192.168.1.20:8790`, from another device. If you did step 3, [connect through SSH](#connect-to-a-server-with-a-public-address) first.
6. [Set up Tantalar](/install/first-run/). In Tantalar, your media folder is called `/media`.

If Tantalar does not open, see [Troubleshooting](/help/troubleshooting/).

### Connect to a server with a public address

Run this command on your own computer, with your user name on the server and its address, and leave it open:

```sh
ssh -L 8790:localhost:8790 YOU@YOUR-SERVER
```

Then open `http://localhost:8790` on your own computer. To open Tantalar without SSH later, see [Watch away from home](/use/remote-playback/#on-a-server-with-a-public-address).

## Start it without a Compose file

Use one command instead only if you do not want PostgreSQL, the [download VPN](/install/vpn/) or [a graphics card](/use/playback/#convert-with-a-graphics-card). Their steps use the Compose file. If you change to it later, Tantalar starts empty, because Compose makes new volumes.

Change `$HOME/Media` to your media folder. On a server with a public address, also change `8790:8790` to `127.0.0.1:8790:8790`, and [connect through SSH](#connect-to-a-server-with-a-public-address).

```sh
docker run -d --name tantalar --restart unless-stopped \
  -p 8790:8790 \
  -v tantalar-data:/data -v tantalar-config:/config \
  -v "$HOME/Media:/media" \
  ghcr.io/tantalarapp/tantalar
```

- **Settings on this page:** give each one its own line, such as `-e TZ=Europe/London \` or `-e PUID=1000 \`, below the `-p` line. To change one later, run `docker stop tantalar` and `docker rm tantalar`, then run the whole command again. Your data stays.
- **Commands on other pages:** in a `restart`, `stop`, `logs`, `exec` or `cp` command, leave out the word `compose`, as in `docker restart tantalar`. In place of `docker compose up -d`, stop and remove the container, then run the whole command again.

## Run Tantalar as your own user

In Docker, Tantalar runs as root, so root owns the files that it downloads into your media folder. To make them yours, add your user and group numbers to the `tantalar` service in `compose.yml`, with as many spaces in front as `ports:`. The commands `id -u` and `id -g` show them. If `environment:` is already in the file, add only the two lines below it.

```yaml
    environment:
      PUID: "1000"
      PGID: "1000"
```

Then run `docker compose up -d`. Your user must be able to read your media folder, and to write to it if you use downloads. Files that Tantalar put there before this change still belong to root. To make them yours, run `sudo chown -R 1000:1000 /srv/media` with your own numbers and folder.

## Set your time zone

In Docker, Tantalar uses UTC. With your own [time zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones), the days in the download chart start at your midnight, and a new episode counts as out on the right day. If `environment:` is already in your file, add only the second line below it:

```yaml
    environment:
      TZ: "Europe/London"
```

Then run `docker compose up -d`. Times that Tantalar labels as UTC stay in UTC.

## Skip the Usenet tools

When it first starts, Tantalar downloads two tools that repair and unpack Usenet downloads. If you do not use Usenet, add this to `compose.yml` before the first start:

```yaml
    environment:
      TANTALAR_INSTALL_USENET_TOOLS: "0"
```

## See the log, stop or remove

Run these in the folder with `compose.yml`:

| Command | What it does |
| --- | --- |
| `docker compose logs tantalar` | Shows the log. |
| `docker compose restart tantalar` | Restarts Tantalar. |
| `docker compose down` | Stops Tantalar and keeps its data. `docker compose up -d` starts it again. |
| `docker compose down --volumes` | Stops Tantalar and **deletes** its database, settings and downloads. Your media folder stays. |

Without a Compose file, run `docker rm -f tantalar` to stop Tantalar, then `docker volume rm tantalar-data tantalar-config` to delete its data.

To get a new version, see [Update Tantalar](/install/update/).

## Stay on one version

`docker compose pull` normally gets the newest version. To choose the version yourself, save [compose.sqlite.yml](/examples/compose.sqlite.yml) as `compose.yml` instead, and make your changes in it again. The first command below writes the version into `.env`, a hidden text file in the same folder. Put the version that you want in place of `0.0.1-alpha.1`:

```sh
(export TANTALAR_IMAGE_TAG=0.0.1-alpha.1 && echo "TANTALAR_IMAGE_TAG=$TANTALAR_IMAGE_TAG" >> .env)
docker compose up -d
```

Tantalar now stays on this version. [Update Tantalar](/install/update/) shows how to change it.

## PostgreSQL

Tantalar keeps its data in SQLite, a database in a single file, and most homes need nothing else. If you already look after PostgreSQL databases, you can use one from the start. An existing install cannot switch.

1. Make a new folder and save [compose.postgres.yml](/examples/compose.postgres.yml) in it as `compose.yml`.
2. Change `./media` to your media folder.
3. In that folder, create a database password and start Tantalar:

   ```sh
   (export TANTALAR_IMAGE_TAG=0.0.1-alpha.1 && echo "TANTALAR_IMAGE_TAG=$TANTALAR_IMAGE_TAG" > .env)
   echo "POSTGRES_PASSWORD=$(openssl rand -hex 24)" >> .env
   docker compose up -d
   ```

Keep the `.env` file. Without its password, Tantalar cannot open the database.

Tantalar's own backups do not cover PostgreSQL. [Back it up](/install/backups/#back-up-postgresql) with PostgreSQL's tools.
