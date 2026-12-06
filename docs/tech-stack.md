# Tech stack

> When to read: deciding whether a dependency should be used, removed, or upgraded.

| Layer                 | Choice                                          | Notes                                                                                                          |
| --------------------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Framework             | Nuxt `^4.7.1` / Vue `3.5.47`                    | SSR by default, `nitro.preset = 'cloudflare-pages'`                                                            |
| Routing               | `vue-router` `^5.6.1`                           | generated from Nuxt file routes, never hand-written; Nuxt 4.7 requires `^5.5.3`                                |
| TypeScript            | `typescript` `^5.9.3` + `vue-tsc` `^3.4.0`      | `pnpm typecheck` (= `nuxt typecheck`); TypeScript 7 is not supported by vue-tsc yet                            |
| Linting               | `oxlint` `^1.96.0`                              | config in `.oxlintrc.json`; `pnpm lint` / `pnpm lint:fix`                                                      |
| Internationalization  | `@nuxtjs/i18n` `^10.8.0`                        | English and Simplified Chinese messages in `i18n/locales/`                                                     |
| **Style base**        | **Tailwind CSS `^4.3.5`** + `@tailwindcss/vite` | no `tailwind.config.js`; all config lives in CSS                                                               |
| **Component library** | **daisyUI `^5.8.3`**                            | loaded via `@plugin "daisyui";`, see `app/assets/css/main.css`                                                 |
| UI components         | `app/components/ui/**`                          | **local source** components from **Inspira UI** (a shadcn-vue based Vue library), not an npm dependency        |
| Animation             | `motion-v` `^2.13.0`                            | Nuxt module `motion-v/nuxt`, component `<Motion>`                                                              |
| Icons                 | `unplugin-icons` + `@iconify-json/*`            | local collections (`mdi`, `ic`, `material-symbols`); explicit imports such as `~icons/mdi/rss`, no runtime API |
| Toasts                | `nuxt-toast` `1.4.0` + `izitoast`               | `izitoast` is a peerDependency of `nuxt-toast`; do not remove it                                               |
| Class merging         | `clsx` + `tailwind-merge`                       | always through `cn()` in `app/lib/utils.ts`                                                                    |

Package manager: **pnpm** (`packageManager` pins `pnpm@12.23.0`). Do not generate lockfiles with npm or yarn.

Vue is pinned to an exact `3.5.47` so the runtime and the compiler never disagree. There are currently no `overrides` in `pnpm-workspace.yaml`; all `@vue/*` packages resolve to the same version from the pin. See `docs/development.md` for the pnpm release-age policy.
