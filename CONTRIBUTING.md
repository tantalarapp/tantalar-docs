# Contribute to the Tantalar documentation

Small corrections are welcome. Open a pull request against `main`.

Every commit in this repository has the author and the committer `Tantalar <noreply@tantalar.app>`, and the checks fail when a commit has another one.
In your own fork, use any identity: a maintainer applies your change under the project identity.

## Write for someone at home

The reader runs a media server at home. They know what a folder, a password and a web address are. They do not know how Tantalar works inside.

- Say what the reader can do, then how.
- Use short, plain sentences and the active voice. Address the reader as "you".
- Leave out every word and fact that does not help with the task.
- Give one action in each step, and say what the reader sees when it worked.
- Copy button and page names exactly as Tantalar shows them, and make them **bold**.
- Give real values: the default, the limit, the unit.
- Explain a technical word where you first use it.
- Put a warning before the step it protects.
- Describe Tantalar without comparing it to other applications.
- Say that every plugin has full access to the server wherever someone could install one.

Do every step in the current version of Tantalar before you publish it. If you could not test something, leave it out.

Use made-up names, addresses and keys in examples. Never include secrets, personal data or private addresses.

## Screenshots

A screenshot helps when it shows what the reader sees after a step. One for each guide is usually enough.

- Use the sample library, never your own server. A picture must not show a real name, address, key or library.
- Save it as WebP, 1920 × 1280 pixels, in `public/screens`.
- Link it to itself, so that a reader can open the full size. In the alternative text, say what the picture shows.

```md
[![The Libraries page with three libraries](/screens/libraries.webp)](/screens/libraries.webp)
```

## The menu

`src/sidebar.mjs` holds the menu. If you add a page, add it there too.

## Check your work

You need Node 22.12 or later and pnpm 10.33.0. From the top folder:

```sh
pnpm install
pnpm build
pnpm check:links
pnpm check:spelling
pnpm test --workers=2
```

- `check:links` checks links within the site, not links to other websites.
- `check:spelling` reads every page. Add a word to `cspell.json` only if it is a product name or a necessary technical term.
- `test` needs a browser. The first time, run `pnpm exec playwright install chromium`.

If you change a TypeScript sample, also check it against Tantalar's source code. Run `pnpm install` and `pnpm typecheck` in that copy first:

```sh
pnpm check:samples /path/to/tantalar
```

## When you update Starlight

The site replaces two Starlight components, `src/components/ThemeProvider.astro` and `src/components/ThemeSelect.astro`, so that it stores nothing in the browser until a reader picks a theme. Compare them with the new versions in `node_modules/@astrojs/starlight/dist/components/`. Keep `window.StarlightThemeProvider` and the `starlight-theme-select` element.

## Licence

Your contribution uses CC BY 4.0, including code samples and configuration. See [LICENSE](LICENSE).
