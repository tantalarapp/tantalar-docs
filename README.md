# Tantalar documentation

The source of the public Tantalar documentation. The site uses Astro, Starlight and Pagefind.

To fix a mistake, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Run the site on your computer

You need Node 22.12 or later and pnpm 10.33.0.

```sh
pnpm install
pnpm dev
```

Open the address that the last command prints.

## Check your changes

```sh
pnpm build
pnpm check:links
pnpm check:spelling
pnpm test --workers=2
```

The tests use the built site, so build first. They also need a browser: the first time, run `pnpm exec playwright install chromium`.

To test analytics too, build with a test key. This build talks only to a fake address:

```sh
PUBLIC_POSTHOG_KEY=phc_test_fixture PUBLIC_POSTHOG_HOST=https://analytics.example.test pnpm build
DOCS_ANALYTICS_TEST=1 pnpm test --workers=2
```

Nothing in this repository publishes the site. Each Tantalar release publishes it from the commit of this repository that the release names. The **Production build artifact** workflow only builds the files.

## Analytics

A normal build contains no analytics. Only the **Production build artifact** workflow has the real `PUBLIC_POSTHOG_KEY` and `PUBLIC_POSTHOG_HOST`. Never put these values, or any secret, in a local file or another workflow.

On the public site, analytics use no cookies, session recordings or user profiles. They record page views without the search part of the address, and how many results a search returned. They never record what someone searched for.

## Licence

The text, code samples and configuration use CC BY 4.0. See [LICENSE](LICENSE). The licence does not cover the Tantalar name and logo.

The screenshots in `public/screens` show Tantalar with a sample library of invented people. The posters, film pictures and descriptions in them belong to their owners and are not under this licence. Posters and descriptions come from [TMDB](https://www.themoviedb.org/). Tantalar uses the TMDB API but is not endorsed or certified by TMDB.

Films: [Sintel](https://durian.blender.org/), © Blender Foundation, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), and [Cosmos Laundromat](https://studio.blender.org/projects/cosmos-laundromat/), © Blender Foundation, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
