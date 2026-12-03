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

## Formatting (oxfmt)

Configured in `.oxfmtrc.json`, migrated from `.prettierrc` with `oxfmt --migrate=prettier`. `printWidth` stays at 80 to match the existing code.

Tailwind class sorting is enabled through `sortTailwindcss`, using `app/assets/css/main.css` as the stylesheet so daisyUI component classes are ordered correctly, and treating `cn`, `clsx`, `cva` and `twMerge` as class-holding functions.

- **Never format `pnpm-workspace.yaml`**: oxfmt treats it as JSON, strips the comments and even drops `minimumReleaseAge`. The file is excluded explicitly in `ignorePatterns` (the `**/*.yaml` glob does not match it).
- Markdown and YAML are excluded entirely so documentation tables are not reflowed.

## Editor setup

`.vscode/settings.json` sets the Oxc extension (`oxc.oxc-vscode`) as the default formatter with format-on-save. YAML and Markdown keep format-on-save disabled on purpose: an editor save on `pnpm-workspace.yaml` would repeat the damage described above. `.vscode/extensions.json` recommends the Oxc and Vue (Volar) extensions.

The extension shells out to the locally installed `oxfmt` via `oxfmt --lsp`, so it only works after `pnpm install`.

## Deploy

Push to `main` → GitHub Actions (`.github/workflows/deploy-cloudflare-pages.yml`) → `wrangler pages deploy dist`.

The repository needs the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets; without them the deploy step fails while the build step still succeeds.

## pnpm notes

- **Version**: `packageManager` is `pnpm@12.23.0`. In pnpm 12, settings live in `pnpm-workspace.yaml`, not `.npmrc`.
- **Reinstalling dependencies: use `pnpm ci`** (clean, then install from the frozen lockfile). Use `pnpm install` only when the lockfile needs to be regenerated.
- **Do not use `pnpm install --offline`.** In practice it deletes `node_modules` first and then fails because the store is missing a tarball, leaving the project broken.
- **`ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION`**: pnpm 12 defaults to `minimumReleaseAge: 1440` (nothing published in the last 24 hours is installed). The current policy is to **roll versions back** rather than exempt them: the `overrides` in `pnpm-workspace.yaml` pin too-new transitive dependencies outside the window, and `vue` is pinned to exactly `3.5.46` in `package.json`. After upgrading dependencies, re-check and update those pins if the error returns (or set `minimumReleaseAge: 0` temporarily). CI is subject to the same policy, so the config files must be committed together.
- `pnpm outdated` needs a writable store; add `--store-dir` if necessary.
- Always verify dependency changes with `pnpm build`, not just `pnpm dev`.
