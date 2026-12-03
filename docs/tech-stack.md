# 技术栈

> 何时读：判断某个依赖该不该用、能不能删、要不要升级时。

| 层 | 选型 | 说明 |
| --- | --- | --- |
| 框架 | Nuxt `^4.7.1` / Vue `^3.5.47` | SSR 默认，`nitro.preset = 'cloudflare-pages'` |
| 路由 | `vue-router` `^4.5.1` | 由 Nuxt 文件路由自动生成，无需手写 |
| **样式底座** | **Tailwind CSS `^4.3.5`** + `@tailwindcss/vite` | 无 `tailwind.config.js`，配置全部写在 CSS 里 |
| **组件库** | **daisyUI `^5.8.3`** | 通过 `@plugin "daisyui";` 引入，见 `app/assets/css/main.css` |
| UI 组件 | `app/components/ui/**` | **Inspira UI**（基于 shadcn-vue 的 Vue 组件库）的**本地源码**组件，不是 npm 依赖 |
| 动画 | `motion-v` `^2.13.0` | Nuxt 模块 `motion-v/nuxt`，组件 `<Motion>` |
| 图标 | `@iconify/vue` `^5.0.5` | 显式 `import { Icon } from '@iconify/vue'`，使用 `ic:baseline-*` 等图标名 |
| 通知 | `nuxt-toast` `1.4.0` + `izitoast` | `izitoast` 是 `nuxt-toast` 的 peerDependency，不能删 |
| 类名合并 | `clsx` + `tailwind-merge` | 统一走 `app/lib/utils.ts` 的 `cn()` |

包管理器：**pnpm**（`packageManager` 字段锁定 `pnpm@10.13.1`）。不要用 npm / yarn 生成 lockfile。
