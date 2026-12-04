# AGENTS.md

Personal blog and course showcase. Nuxt 4 + Vue 3 + Tailwind CSS 4, with daisyUI 5 and Inspira UI as component libraries. Statically built and deployed to Cloudflare Pages.

## Project structure

```
personal-blog-nuxt/
├── app/
│   ├── app.vue                    # root layout: navbar + <NuxtPage /> + footer
│   ├── assets/css/main.css        # the only global style entry (Tailwind + daisyUI + theme tokens + animations)
│   ├── components/
│   │   ├── Navbar.vue             # top navigation (daisyUI navbar / dropdown / menu / btn)
│   │   ├── DockNav.vue            # bottom dock navigation (daisyUI tooltip + Iconify)
│   │   ├── Footer.vue             # footer (daisyUI footer)
│   │   ├── ThemeSwap.vue          # light/dark toggle (three states: system / light / dark)
│   │   └── ui/                   # reusable UI components, grouped by feature
│   │       ├── Spinner.vue
│   │       ├── animate-grid/AnimateGrid.vue
│   │       ├── aurora-background/AuroraBackground.vue
│   │       ├── border-beam/BorderBeam.vue        # animated 1px border segment (Inspira UI)
│   │       ├── card-spotlight/CardSpotlight.vue  # pointer-following radial glow (Inspira UI)
│   │       ├── dock/              # Dock.vue / DockIcon.vue / DockSeparator.vue / types.ts / injectionKeys.ts
│   │       ├── expandable-gallery/ExpandableGallery.vue
│   │       ├── home/              # Profile / CourseGrid / CourseGallery / Paragraph / SocialLinks
│   │       └── link-preview/LinkPreview.vue
│   ├── composables/useTheme.ts    # three-state theme: applyMode / nextMode / previewMode / isDark
│   ├── data/courses.ts           # course catalog source: courseGroups (by track, in learning order) + roadmap
│   ├── lib/utils.ts              # cn() = twMerge(clsx(...))
│   ├── pages/                    # file-based routing
│   └── plugins/theme.client.ts    # client-side theme init + prefers-color-scheme listener
├── docs/                         # per-topic constraints, indexed below
├── public/                       # favicon.ico / robots.txt / imgs
├── .github/workflows/deploy-cloudflare-pages.yml   # build and deploy on push to main
├── components.json               # shadcn-vue CLI config (aliases @/components, @/lib, ...)
├── nuxt.config.ts                # modules, Vite plugins, anti-flash inline script, Nitro preset
├── tsconfig.json                 # extends ./.nuxt/tsconfig.json
└── package.json
```

## Component naming

Components under `app/components/ui/` are auto-imported by Nuxt, with a prefix derived from the directory path:

- `ui/Spinner.vue` → `<UiSpinner />`
- `ui/home/Profile.vue` → `<UiHomeProfile />`
- `ui/dock/DockIcon.vue` → `<UiDockIcon />`

Do **not** add an `index.ts` inside `ui/<name>/` that re-exports the same-named component: it collides with the `.vue` auto-import and triggers a `NUXT_B3011` warning (this already happened with `UiAuroraBackground`; the `index.ts` was removed).

## Hard rules

1. **Use an existing component before writing one.** If daisyUI has it, use daisyUI. For motion/display components, check whether `app/components/ui/` already has an Inspira UI implementation. See [`docs/styling-rules.md`](docs/styling-rules.md).
2. **Never put `index.ts` re-exports in `ui/<name>/`** (see above).
3. **Theme icon state is driven by CSS** (`html[data-theme-mode='...']`), never by Vue `v-if`, to avoid hydration mismatches. See [`docs/theme-system.md`](docs/theme-system.md).

## Reference docs

Read only what the task needs; do not read them all.

| File                                                     | Contents                                        | When to read                           |
| -------------------------------------------------------- | ----------------------------------------------- | -------------------------------------- |
| [`docs/tech-stack.md`](docs/tech-stack.md)               | dependency list and choices, package manager    | adding/removing deps, judging upgrades |
| [`docs/routing.md`](docs/routing.md)                     | current route table, navigation conventions     | adding pages, changing navigation      |
| [`docs/component-library.md`](docs/component-library.md) | **daisyUI + Inspira UI**, icon library limits   | before writing any UI                  |
| [`docs/styling-rules.md`](docs/styling-rules.md)         | hard frontend style requirements                | templates, class names, styling        |
| [`docs/theme-system.md`](docs/theme-system.md)           | three-state theme, View Transitions, anti-flash | changing theme code                    |
| [`docs/development.md`](docs/development.md)             | dev/build/deploy commands, pnpm notes, oxfmt    | running commands, build failures       |
| [`docs/conventions.md`](docs/conventions.md)             | commit style, ignored files, and localized copy | committing code, editing site copy     |

All documentation and code comments in this repository are written in English.
