# 目录结构与组件命名

> 何时读：新增/移动文件、新建组件、判断某段代码该放哪里时。

## 目录结构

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
├── docs/                         # 本目录：分主题的约束文档，由 AGENTS.md 索引
├── public/                       # favicon.ico / robots.txt / imgs
├── .github/workflows/deploy-cloudflare-pages.yml   # push 到 main 自动构建并部署
├── components.json               # shadcn-vue 配置（别名 @/components、@/lib 等）
├── nuxt.config.ts                # 模块、Vite 插件、首屏防闪烁内联脚本、Nitro preset
├── tsconfig.json                 # extends ./.nuxt/tsconfig.json
└── package.json
```

## 组件命名约定

`app/components/ui/` 下的组件由 Nuxt 自动导入，前缀取目录路径：

- `ui/Spinner.vue` → `<UiSpinner />`
- `ui/home/Profile.vue` → `<UiHomeProfile />`
- `ui/dock/DockIcon.vue` → `<UiDockIcon />`

**不要**在 `ui/<name>/` 目录里再放 `index.ts` 重新导出同名组件——会和 `.vue` 的自动导入撞名，触发 `NUXT_B3011` 警告（`UiAuroraBackground` 就踩过这个坑，`index.ts` 已删除）。
