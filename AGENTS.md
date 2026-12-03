# AGENTS.md

个人博客与课程展示站点。Nuxt 4 + Vue 3 + Tailwind CSS 4，组件库用 daisyUI 5 与 Inspira UI，静态输出后部署到 Cloudflare Pages。

---

## 1. 技术栈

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

---

## 2. 目录结构

```
personal-blog-nuxt/
├── app/
│   ├── app.vue                    # 根布局：导航栏 + <NuxtPage /> + Footer
│   ├── assets/css/main.css        # 唯一的全局样式入口（Tailwind + daisyUI + 主题变量 + 动画）
│   ├── components/
│   │   ├── Navbar.vue             # 顶部导航（daisyUI navbar / dropdown / menu / btn）
│   │   ├── DockNav.vue            # 底部 Dock 导航（daisyUI tooltip + Iconify）
│   │   ├── Footer.vue             # 页脚（daisyUI footer）
│   │   ├── ThemeSwap.vue          # 明暗模式切换按钮（三态：system / light / dark）
│   │   └── ui/                   # 可复用 UI 组件，按功能分子目录
│   │       ├── Spinner.vue
│   │       ├── animate-grid/AnimateGrid.vue
│   │       ├── aurora-background/AuroraBackground.vue
│   │       ├── dock/              # Dock.vue / DockIcon.vue / DockSeparator.vue / types.ts / injectionKeys.ts
│   │       ├── expandable-gallery/ExpandableGallery.vue
│   │       ├── home/              # Profile / CourseGrid / CourseGallery / Paragraph / SocialLinks
│   │       └── link-preview/LinkPreview.vue
│   ├── composables/useTheme.ts    # 三态主题：applyMode / nextMode / previewMode / isDark
│   ├── lib/utils.ts              # cn() = twMerge(clsx(...))
│   ├── pages/                    # 文件路由
│   └── plugins/theme.client.ts    # 客户端初始化主题 + 监听 prefers-color-scheme
├── public/                       # favicon.ico / robots.txt / imgs
├── .github/workflows/deploy-cloudflare-pages.yml   # push 到 main 自动构建并部署
├── components.json               # shadcn-vue 配置（别名 @/components、@/lib 等）
├── nuxt.config.ts                # 模块、Vite 插件、首屏防闪烁内联脚本、Nitro preset
├── tsconfig.json                 # extends ./.nuxt/tsconfig.json
└── package.json
```

### 组件命名约定

`app/components/ui/` 下的组件由 Nuxt 自动导入，前缀取目录路径：

- `ui/Spinner.vue` → `<UiSpinner />`
- `ui/home/Profile.vue` → `<UiHomeProfile />`
- `ui/dock/DockIcon.vue` → `<UiDockIcon />`

**不要**在 `ui/<name>/` 目录里再放 `index.ts` 重新导出同名组件——会和 `.vue` 的自动导入撞名，触发 `NUXT_B3011` 警告（`UiAuroraBackground` 就踩过这个坑，`index.ts` 已删除）。

---

## 3. 路由

| 路径 | 文件 | 状态 |
| --- | --- | --- |
| `/` | `app/pages/index.vue` | 首页：个人简介 + 课程/视频网格 |
| `/blogs` | `app/pages/blogs.vue` | 占位（仅 `<h1>blogs</h1>`），导航里目前用 toast 提示 "Coming soon" |
| `/contact` | `app/pages/contact.vue` | 空文件占位 |
| `/courses` | `app/pages/courses/index.vue` | Aurora 背景 + Motion 入场动画的「建设中」页 |

新增页面只需在 `app/pages/` 下加 `.vue` 文件，路由自动生成。站内跳转用 `<NuxtLink to="...">`，不要用裸 `<a href>`。

---

## 4. 组件库（重点）

**这个项目有两个组件库：daisyUI（通用 UI）+ Inspira UI（动效/展示型组件），样式语言只有 Tailwind。**

- daisyUI 通过 `@plugin "daisyui";` 引入（`app/assets/css/main.css` 第 2 行），无需 `data-theme` 之外的额外配置。
- 已在用的 daisyUI 组件：`navbar`（含 `navbar-start/center/end`）、`dropdown` + `dropdown-content`、`menu` / `menu-sm`、`btn` / `btn-ghost`、`tooltip` / `tooltip-bottom` / `tooltip-content`、`footer` / `footer-horizontal`、`link`、`rounded-box`。
- **Inspira UI**（https://inspira-ui.com）是第二个组件库：`AuroraBackground`、`Dock`（`DockIcon` / `DockSeparator`）、`AnimateGrid`、`LinkPreview`、`ExpandableGallery` 等均来自它。它不是 npm 包，而是通过 shadcn-vue CLI 从 registry 拉取源码到 `app/components/ui/`，所以可以直接改；`components.json` 就是这套 CLI 的配置（别名 `@/components`、`@/lib`、`@/components/ui`）。改动前先确认组件是否被别处引用。
- **图标注意**：`components.json` 的 `iconLibrary` 只能是 shadcn-vue CLI 支持的 `lucide` / `tabler` / `hugeicons` / `phosphor` / `remixicon`（见 CLI 的 `ICON_LIBRARIES` 常量），**没有 `iconify` 选项**。本项目实际用 `@iconify/vue`，所以 `iconLibrary` 保持 `lucide`（registry 的源库，CLI 会跳过图标转换）；拉取 Inspira UI 组件后，手动把 `lucide` 图标 import 换成 `<Icon icon="..." />`。

### 前端样式硬性要求

1. **优先使用现成组件库提供的组件，而不是手写一份。** 需要按钮、下拉、菜单、提示、对话框、徽章、骨架屏、加载态时，先用 daisyUI 对应的类（如 `btn`、`dropdown`、`modal`、`badge`、`skeleton`、`loading`、`alert`、`tooltip`、`tabs`、`table`、`join`、`drawer`）；需要动效、背景、画廊、Dock 这类展示型组件时，先看 `app/components/ui/` 里是否已有 Inspira UI 的现成实现。
2. **确实没有现成组件时才自己写**，并且：
   - 先查 daisyUI 组件清单（https://daisyui.com/components/）和 Inspira UI 组件清单（https://inspira-ui.com/components）确认真的没有；
   - 优先从 Inspira UI registry 拉取现成源码（shadcn-vue CLI），而不是从零实现同类效果；
   - 自写组件放到 `app/components/ui/<语义目录>/`，遵循上面的自动导入前缀约定；
   - 用 `cn()` 合并类名，不要把条件类名拼接成字符串。
3. **不要引入第三套 UI 库**（Element Plus、Naive、Vuetify、Ant Design Vue 等）。需要新组件时优先扩展现有 daisyUI + Inspira UI 组合。
4. **不要为样式问题写全局 hack。** 全局样式只放在 `app/assets/css/main.css`，且必须限定作用域（如 `html[data-theme-mode='dark'] .xxx`）。
5. **图标统一用 Iconify**（`import { Icon } from '@iconify/vue'`），不要内联大段 `<svg>` 路径（`ThemeSwap.vue` 的例外是三态切换需要精确控制图标堆叠）。
6. 明暗两套都要照顾：`dark:` 变体 + daisyUI 语义色，不要只写浅色样式。

---

## 5. 主题系统（改样式前必读）

三态模式：`system`（默认，跟随系统）→ `light` → `dark` 循环。

- **首屏**：`nuxt.config.ts` 的 `app.head.script` 内联 IIFE 在首次绘制前设置 `html.dark`、`data-theme`、`data-theme-mode`、`color-scheme`，避免闪烁。
- **运行时**：`app/composables/useTheme.ts`（`applyMode` / `nextMode` / `previewMode`）配合 `app/plugins/theme.client.ts`。
- **图标状态由 CSS 驱动**（`html[data-theme-mode='...']` 选择器），不用 Vue 的 `v-if`，避免 hydration mismatch。
- **切换动画**：`ThemeSwap.vue` 先让图标滑动落位（`ICON_DELAY = 340ms`），再用 View Transitions API 做从按钮扩散的圆形揭示（`::view-transition-new(root)` + `clip-path: circle()`）。
- 必须保留 `prefers-reduced-motion` 分支。
- `.dark` 变体由 `@custom-variant dark (&:is(.dark *));` 定义，所以 `dark:` 前缀依赖 `html.dark` 类，而不是 `data-theme`。

---

## 6. 开发与构建

```bash
pnpm install      # postinstall 会执行 nuxt prepare
pnpm dev          # 开发服务器
pnpm build        # 产物在 dist/（cloudflare-pages preset）
pnpm preview
```

部署：push 到 `main` → GitHub Actions（`.github/workflows/deploy-cloudflare-pages.yml`）→ `wrangler pages deploy dist`。

仓库 Secrets 需要 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`，缺失时部署步骤会失败（构建步骤仍会成功）。

---

## 7. 其他约定

- Commit message 用 Conventional Commits 风格：`feat(theme): ...`、`fix(navbar): ...`。
- 依赖升级后用 `pnpm build` 验证，不要只看 `pnpm dev`。
- `pnpm outdated` 需要可写的 store，必要时加 `--store-dir`。
- 不要提交 `.nuxt/`、`dist/`、`node_modules/`。
