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

## Icon caveat

`iconLibrary` in `components.json` only accepts what the shadcn-vue CLI supports: `lucide` / `tabler` / `hugeicons` / `phosphor` / `remixicon` (see the CLI's `ICON_LIBRARIES` constant). **There is no `iconify` option.**

This project actually uses `@iconify/vue`, so `iconLibrary` stays `lucide` (the registry's source library, which makes the CLI skip icon transformation). After pulling an Inspira UI component, replace the `lucide` icon imports with `<Icon icon="..." />` by hand.
