# Development, build and deploy

> When to read: running commands, changing dependencies, or debugging a build/deploy failure.

```bash
pnpm install      # postinstall runs nuxt prepare
pnpm dev          # dev server
pnpm build        # output in dist/ (cloudflare-pages preset)
pnpm preview
pnpm format       # format with oxfmt
pnpm format:check # check only, no writes
```

## Browser tests

```bash
pnpm exec playwright install chromium
pnpm test          # Open Chromium with the Vitest UI and keep it open
pnpm test:run      # Run once in headless Chromium
pnpm test:watch    # Watch for changes in headless Chromium
pnpm test:coverage # Run headless and generate a coverage report
```

In VS Code, run `test` from NPM Scripts to open the same Chromium window as
`pnpm test`. Select a test in the Vitest sidebar to inspect its result and
recorded browser steps. Press Ctrl+C in the terminal to close the runner.

The browser tests use the real course catalog and locale messages. The coverage
report focuses on the course page, card flipping, and cover loading. The line
coverage threshold is 90% for those files. Open `coverage/index.html` to inspect
the report.

## Formatting (oxfmt)

Configured in `.oxfmtrc.json`, migrated from `.prettierrc` with `oxfmt --migrate=prettier`. `printWidth` stays at 80 to match the existing code.

Tailwind class sorting is enabled through `sortTailwindcss`, using `app/assets/css/main.css` as the stylesheet so daisyUI component classes are ordered correctly, and treating `cn`, `clsx`, `cva` and `twMerge` as class-holding functions.

## Editor setup

`.vscode/settings.json` sets the Oxc extension (`oxc.oxc-vscode`) as the default formatter with format-on-save. `.vscode/extensions.json` recommends the Oxc and Vue (Volar) extensions.

The extension shells out to the locally installed `oxfmt` via `oxfmt --lsp`, so it only works after `pnpm install`.

## Deploy

Push to `main` → GitHub Actions (`.github/workflows/deploy-cloudflare-pages.yml`) → `wrangler pages deploy dist` into the `personal-blog` Pages project.

The repository needs the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets; without them the deploy step fails while the build step still succeeds.

## pnpm notes

- **Version**: `packageManager` is `pnpm@12.23.0`. In pnpm 12, settings live in `pnpm-workspace.yaml`, not `.npmrc`.
- **Reinstalling dependencies: use `pnpm ci`** (clean, then install from the frozen lockfile). Use `pnpm install` only when the lockfile needs to be regenerated.
- **Do not use `pnpm install --offline`.** In practice it deletes `node_modules` first and then fails because the store is missing a tarball, leaving the project broken.
- **`ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION`**: pnpm 12 defaults to `minimumReleaseAge: 1440` (nothing published in the last 24 hours is installed). The current policy is to **roll versions back** rather than exempt them: the `overrides` in `pnpm-workspace.yaml` pin too-new transitive dependencies outside the window, and `vue` is pinned to exactly `3.5.46` in `package.json`. After upgrading dependencies, re-check and update those pins if the error returns (or set `minimumReleaseAge: 0` temporarily). CI is subject to the same policy, so the config files must be committed together.
- `pnpm outdated` needs a writable store; add `--store-dir` if necessary.
- Always verify dependency changes with `pnpm build`, not just `pnpm dev`.
