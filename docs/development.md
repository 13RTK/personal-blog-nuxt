# Development, build and deploy

> When to read: running commands, changing dependencies, or debugging a build/deploy failure.

```bash
pnpm install      # postinstall runs nuxt prepare
pnpm dev          # dev server
pnpm build        # output in dist/ (cloudflare-pages preset)
pnpm preview
pnpm format       # format with oxfmt
pnpm format:check # check only, no writes
pnpm lint         # lint with oxlint (no writes)
pnpm lint:fix     # lint and apply auto-fixes
pnpm typecheck    # vue-tsc via `nuxt typecheck`
pnpm images       # regenerate responsive WebP cover variants + manifest
```

Run `format:check`, `lint` and `typecheck` before pushing; they are the three
checks a change should pass. Tests are the fourth (`pnpm test:run`).

## Linting (oxlint)

Configured in `.oxlintrc.json`. Enabled plugins: `typescript`, `unicorn`, `oxc`,
`import`, `promise`, `vue`, `vitest`. `correctness` is an error; `suspicious`
and `perf` are warnings. Generated and build output (`.nuxt`, `dist`,
`coverage`, ...) is ignored.

File-scoped exceptions are expressed as `overrides`, never as inline disables:
`CourseGrid.vue` imports public assets with absolute `/imgs/...` paths (a Nuxt
convention) and maps a static array with object spread.

## Type checking

`pnpm typecheck` runs `nuxt typecheck`, which uses `vue-tsc` against the
generated `.nuxt/tsconfig.json`. It requires TypeScript 5.x: `vue-tsc` resolves
`typescript/lib/tsc`, which the TypeScript 7 native port no longer exports.

## Tests

Two Vitest projects, configured in `vitest.config.ts`:

| Project   | Environment     | Files              | Use for                                       |
| --------- | --------------- | ------------------ | --------------------------------------------- |
| `node`    | plain Node      | `tests/node/**`    | pure logic, data integrity, RSS, locale files |
| `browser` | Nuxt + Chromium | `tests/browser/**` | rendering, interaction, real DOM APIs         |

```bash
pnpm exec playwright install chromium
pnpm test                 # Open Chromium with the Vitest UI and keep it open
pnpm test:run             # Run both projects once
pnpm test:watch           # Watch both projects
pnpm test:coverage        # Run once and generate a coverage report
pnpm exec vitest run --project node   # Only the fast project
```

Put a test in `tests/node` unless it needs a real browser: the node project
starts in milliseconds, the browser project boots Chromium. The node project
resolves `~/...` and compiles `~icons/...` through the same Vite plugins, so
`app` modules can be imported directly.

In VS Code, run `test` from NPM Scripts to open the same Chromium window as
`pnpm test`. Select a test in the Vitest sidebar to inspect its result and
recorded browser steps. Press Ctrl+C in the terminal to close the runner.

The coverage report includes `app/lib/course-sections.ts`,
`app/lib/images.ts`, `shared/utils/rss.ts`, the course page, card flipping and
cover loading. The line coverage threshold is 90% for those files. Open
`coverage/index.html` to inspect the report.

## Images

Covers in `public/imgs/courses` and `public/imgs/blogs` get responsive WebP
variants (480w and 960w, only when the source is wide enough) from
`pnpm images`. The script uses `sharp` and also writes
`app/data/image-variants.json`, which `srcsetFor()` reads to build `srcset`.

Commit the variants and the manifest: the Cloudflare Pages build does not run
the script. Re-run `pnpm images` whenever a cover is added or replaced, and
always give `<img>` a `width`/`height`, `loading="lazy"` and
`decoding="async"` (the hero image, if any, is the only exception to lazy).

## Formatting (oxfmt)

Configured in `.oxfmtrc.json`, migrated from `.prettierrc` with `oxfmt --migrate=prettier`. `printWidth` stays at 80 to match the existing code.

Tailwind class sorting is enabled through `sortTailwindcss`, using `app/assets/css/main.css` as the stylesheet so daisyUI component classes are ordered correctly, and treating `cn`, `clsx`, `cva` and `twMerge` as class-holding functions.

## Editor setup

`.vscode/settings.json` sets the Oxc extension (`oxc.oxc-vscode`) as the default formatter with format-on-save. `.vscode/extensions.json` recommends the Oxc and Vue (Volar) extensions.

The extension shells out to the locally installed `oxfmt` via `oxfmt --lsp`, so it only works after `pnpm install`.

## Deploy

Push to `main` → GitHub Actions (`.github/workflows/deploy-cloudflare-pages.yml`) → `checks` job (format:check, lint, typecheck, browser tests) → `deploy` job → `wrangler pages deploy dist` into the `personal-blog` Pages project.

The `deploy` job has `needs: checks`, so a failing check blocks the deployment. The checks job installs Chromium with `playwright install --with-deps chromium` before running the browser tests.

The repository needs the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets; without them the deploy step fails while the build step still succeeds.

## pnpm notes

- **Version**: `packageManager` is `pnpm@12.23.0`. In pnpm 12, settings live in `pnpm-workspace.yaml`, not `.npmrc`.
- **Reinstalling dependencies: use `pnpm ci`** (clean, then install from the frozen lockfile). Use `pnpm install` only when the lockfile needs to be regenerated.
- **Do not use `pnpm install --offline`.** In practice it deletes `node_modules` first and then fails because the store is missing a tarball, leaving the project broken.
- **`ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION`**: pnpm 12 defaults to `minimumReleaseAge: 1440` (nothing published in the last 24 hours is installed). First choice: **wait** until the version ages out of the window. Only add an `override` when a version must stay fixed regardless of age, and remove it once it is no longer needed: stale pins silently freeze transitive patch releases. `pnpm-workspace.yaml` currently has no overrides. CI is subject to the same policy, so the config files must be committed together.
- `pnpm outdated` needs a writable store; add `--store-dir` if necessary.
- Always verify dependency changes with `pnpm build`, not just `pnpm dev`.
