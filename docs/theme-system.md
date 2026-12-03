# 主题系统

> 何时读：改 `ThemeSwap.vue`、`useTheme.ts`、`main.css` 里的主题相关规则，或遇到明暗闪烁 / hydration 警告时。

三态模式：`system`（默认，跟随系统）→ `light` → `dark` 循环。

- **首屏**：`nuxt.config.ts` 的 `app.head.script` 内联 IIFE 在首次绘制前设置 `html.dark`、`data-theme`、`data-theme-mode`、`color-scheme`，避免闪烁。
- **运行时**：`app/composables/useTheme.ts`（`applyMode` / `nextMode` / `previewMode`）配合 `app/plugins/theme.client.ts`。
- **图标状态由 CSS 驱动**（`html[data-theme-mode='...']` 选择器），不用 Vue 的 `v-if`，避免 hydration mismatch。
- **切换动画**：`ThemeSwap.vue` 先让图标滑动落位（`ICON_DELAY = 340ms`），再用 View Transitions API 做从按钮扩散的圆形揭示（`::view-transition-new(root)` + `clip-path: circle()`）。
- 必须保留 `prefers-reduced-motion` 分支。
- `.dark` 变体由 `@custom-variant dark (&:is(.dark *));` 定义，所以 `dark:` 前缀依赖 `html.dark` 类，而不是 `data-theme`。
