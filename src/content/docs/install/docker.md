---
title: Docker Compose
sidebar:
  order: 1
---

Use Docker Engine with the Compose plugin. Allow storage for the database, downloads, media and converted streams. Check free disk space before you start.

These examples use the public image. Verify that your selected release tag exists on the [releases page](https://github.com/tantalarapp/tantalar/releases). Container startup with this image has not yet been verified for this guide.

## SQLite

Create a dedicated directory. Save [compose.sqlite.yml](/examples/compose.sqlite.yml) there as `compose.yml`. Named volumes preserve application data and host configuration. The media bind mount makes the local `media` folder available at `/media` in the container.

```sh
mkdir tantalar
cd tantalar
mkdir media
export TANTALAR_IMAGE_TAG=0.0.1-alpha.1
docker compose config --quiet
docker compose pull
docker compose up -d
```

The example binds host port **8788** to loopback only. Open `http://127.0.0.1:8788` on the Docker host. On a remote host, use an authenticated HTTPS reverse proxy or a private SSH tunnel. Do not expose an unfinished installation to the internet.

## PostgreSQL

Use a new install directory. Save [compose.postgres.yml](/examples/compose.postgres.yml) there as `compose.yml`. Do not switch an existing SQLite installation by changing its dialect.

```sh
mkdir tantalar-postgres
cd tantalar-postgres
mkdir media
export TANTALAR_IMAGE_TAG=0.0.1-alpha.1
read -r -s -p 'Database password (use letters and digits): ' POSTGRES_PASSWORD
export POSTGRES_PASSWORD
printf '\n'
docker compose config --quiet
docker compose pull
docker compose up -d
```

Use Bash for the password prompt. Use a long random alphanumeric password. Other characters need URL encoding in the database connection URL. Keep the password in protected local configuration for future Compose commands. Never commit it.

PostgreSQL stores its data in a separate named volume. Tantalar also keeps volumes for `/data` and `/config`. They preserve runtime state and host configuration. The database port is not published.

## Check startup

Run these commands from the installation directory:

```sh
docker compose ps
docker compose logs --tail=100 tantalar
curl --fail http://127.0.0.1:8788/healthz
curl --fail http://127.0.0.1:8788/readyz
```

Readiness can fail while startup is in progress. If it continues to fail, inspect the logs. Complete [first run](/install/first-run/) when the app is ready.

To stop the installation without removing its data:

```sh
docker compose down
```

Do not add `--volumes` unless you intend to delete the named data volumes.
