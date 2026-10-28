# Contribute to Tantalar documentation

Open a pull request against `main`. Small corrections are welcome.

## Style

- Use plain English and short sentences.
- Give one action per step.
- Match labels in the current application.
- Explain prerequisites and expected results.
- Test commands before publishing them.
- Mark commands that have not been tested.
- Describe features without comparisons to other applications.
- State that every plugin runs with full access.
- Use invented values in examples.
- Never include secrets or private infrastructure details.

## Checks

Use Node 22.12 or later and pnpm 10.33.0. From the repository root:

```sh
pnpm install
pnpm build
pnpm check:links
pnpm check:spelling
pnpm test --workers=2
```

The link check verifies built local links, including fragments and downloaded examples. It does not check external services. The spell checker reads all documentation pages. Add only product names and necessary technical terms to its dictionary.

The tests use a built static site and a loopback server. CI does not deploy the site. Do not add tokens or production credentials to a pull request.

Contributions use CC BY 4.0, including code samples and configuration. See [LICENSE](LICENSE).

To check TypeScript samples against a built Tantalar source checkout, run:

```sh
pnpm check:samples /path/to/tantalar
```

Build that checkout with `pnpm install` and `pnpm typecheck` first. This optional check uses its SDK declarations and TypeScript compiler.
