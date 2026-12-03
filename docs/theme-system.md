# Theme system

> When to read: changing `ThemeSwap.vue`, `useTheme.ts` or the theme rules in `main.css`, or debugging a light/dark flash or hydration warning.

Three-state mode: `system` (default, follows the OS) → `light` → `dark`, cycling.

- **First paint**: the inline IIFE in `app.head.script` of `nuxt.config.ts` sets `html.dark`, `data-theme`, `data-theme-mode` and `color-scheme` before the first paint to avoid a flash.
- **Runtime**: `app/composables/useTheme.ts` (`applyMode` / `nextMode` / `previewMode`) together with `app/plugins/theme.client.ts`.
- **Icon state is driven by CSS** (`html[data-theme-mode='...']` selectors), not by Vue `v-if`, to avoid hydration mismatches.
- **Switch animation**: `ThemeSwap.vue` first slides the icon into place (`ICON_DELAY = 340ms`), then uses the View Transitions API for a circular reveal expanding from the button (`::view-transition-new(root)` + `clip-path: circle()`).
- The `prefers-reduced-motion` branch must be kept.
- The `.dark` variant is defined by `@custom-variant dark (&:is(.dark *));`, so the `dark:` prefix depends on the `html.dark` class, not on `data-theme`.
