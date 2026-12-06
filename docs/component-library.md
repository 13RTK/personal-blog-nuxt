# Component libraries

> When to read: before writing any UI. This is the most error-prone part of the project.

**The project has two component libraries: daisyUI (general UI) and Inspira UI (motion/display components). Tailwind is the only styling language.**

## daisyUI (primary library)

Loaded via `@plugin "daisyui";` (line 2 of `app/assets/css/main.css`); no configuration beyond `data-theme` is needed.

Components already in use: `navbar` (with `navbar-start/center/end`), `dropdown` + `dropdown-content`, `menu` / `menu-sm`, `btn` / `btn-ghost`, `tooltip` / `tooltip-bottom` / `tooltip-content`, `footer` / `footer-horizontal`, `link`, `rounded-box`.

Component list: https://daisyui.com/components/

## Inspira UI (second library)

https://inspira-ui.com

`AuroraBackground`, `Dock` (`DockIcon` / `DockSeparator`), `AnimateGrid`, `LinkPreview`, `ExpandableGallery`, `BorderBeam`, `CardSpotlight` and others come from it.

It is not an npm package: components are pulled from the registry into `app/components/ui/` with the shadcn-vue CLI, so the source can be edited directly. `components.json` configures that CLI (aliases `@/components`, `@/lib`, `@/components/ui`). Before editing a component, check whether anything else references it.

Component list: https://inspira-ui.com/components

## Icons

Icons are compiled from local collections by `unplugin-icons` (Vite plugin in `nuxt.config.ts`). The collections are npm packages: `@iconify-json/mdi`, `@iconify-json/ic`, `@iconify-json/material-symbols`. Import each icon explicitly:

```ts
import MdiRss from '~icons/mdi/rss';
```

Only imported icons are bundled, and nothing is fetched from the Iconify API at runtime. Never pass icon names as runtime strings (`<Icon icon="mdi:rss" />`): when data needs an icon (course groups, table of contents), store the imported component (`Component` from `vue`) and render it with `<component :is="..." />`.

Custom platform marks in `app/assets/icons/social-platforms.json` are raw SVG bodies, rendered by `UiSocialIcon`, not by an icon library.

## Icon caveat for the CLI

`iconLibrary` in `components.json` only accepts what the shadcn-vue CLI supports: `lucide` / `tabler` / `hugeicons` / `phosphor` / `remixicon` (see the CLI's `ICON_LIBRARIES` constant). **There is no `iconify` option.** `iconLibrary` therefore stays `lucide` (the registry's source library, which makes the CLI skip icon transformation). After pulling an Inspira UI component, replace the `lucide` icon imports with explicit `~icons/...` imports by hand.
