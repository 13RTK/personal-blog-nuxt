# Frontend styling requirements

> When to read: writing templates, adding class names, adjusting styles, or building a component.

1. **Prefer an existing library component over a hand-written one.** For buttons, dropdowns, menus, tooltips, dialogs, badges, skeletons and loading states, reach for the daisyUI class first (`btn`, `dropdown`, `modal`, `badge`, `skeleton`, `loading`, `alert`, `tooltip`, `tabs`, `table`, `join`, `drawer`, ...). For motion, background, gallery or dock style components, first check whether `app/components/ui/` already has an Inspira UI implementation.
2. **Write your own only when nothing exists**, and then:
   - confirm against the daisyUI (https://daisyui.com/components/) and Inspira UI (https://inspira-ui.com/components) catalogues that nothing fits;
   - prefer pulling the existing source from the Inspira UI registry (shadcn-vue CLI) over reimplementing the same effect;
   - place the component in `app/components/ui/<semantic-dir>/`, following the auto-import prefix convention documented in `AGENTS.md`;
   - merge classes with `cn()`; never concatenate conditional class strings.
3. **Do not introduce a third UI library** (Element Plus, Naive, Vuetify, Ant Design Vue, ...). Extend the existing daisyUI + Inspira UI combination instead.
4. **Do not write global hacks for styling problems.** Global styles belong in `app/assets/css/main.css` only, and must be scoped (e.g. `html[data-theme-mode='dark'] .xxx`).
5. **Use Iconify for all icons** (`import { Icon } from '@iconify/vue'`); do not inline long `<svg>` paths. (`ThemeSwap.vue` is the exception: the three-state toggle needs precise control over the stacked icons.)
6. Cover both themes: `dark:` variants plus daisyUI semantic colors; never write light-only styles.
