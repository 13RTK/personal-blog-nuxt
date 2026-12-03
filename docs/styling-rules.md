# 前端样式硬性要求

> 何时读：写模板、加类名、调样式、做新组件时。

1. **优先使用现成组件库提供的组件，而不是手写一份。** 需要按钮、下拉、菜单、提示、对话框、徽章、骨架屏、加载态时，先用 daisyUI 对应的类（如 `btn`、`dropdown`、`modal`、`badge`、`skeleton`、`loading`、`alert`、`tooltip`、`tabs`、`table`、`join`、`drawer`）；需要动效、背景、画廊、Dock 这类展示型组件时，先看 `app/components/ui/` 里是否已有 Inspira UI 的现成实现。
2. **确实没有现成组件时才自己写**，并且：
   - 先查 daisyUI 组件清单（https://daisyui.com/components/）和 Inspira UI 组件清单（https://inspira-ui.com/components）确认真的没有；
   - 优先从 Inspira UI registry 拉取现成源码（shadcn-vue CLI），而不是从零实现同类效果；
   - 自写组件放到 `app/components/ui/<语义目录>/`，遵循自动导入前缀约定（见 `structure.md`）；
   - 用 `cn()` 合并类名，不要把条件类名拼接成字符串。
3. **不要引入第三套 UI 库**（Element Plus、Naive、Vuetify、Ant Design Vue 等）。需要新组件时优先扩展现有 daisyUI + Inspira UI 组合。
4. **不要为样式问题写全局 hack。** 全局样式只放在 `app/assets/css/main.css`，且必须限定作用域（如 `html[data-theme-mode='dark'] .xxx`）。
5. **图标统一用 Iconify**（`import { Icon } from '@iconify/vue'`），不要内联大段 `<svg>` 路径（`ThemeSwap.vue` 的例外是三态切换需要精确控制图标堆叠）。
6. 明暗两套都要照顾：`dark:` 变体 + daisyUI 语义色，不要只写浅色样式。
