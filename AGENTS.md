# AGENTS.md

个人博客与课程展示站点。Nuxt 4 + Vue 3 + Tailwind CSS 4，组件库用 daisyUI 5 与 Inspira UI，静态输出后部署到 Cloudflare Pages。

**约束按主题拆分在 `docs/` 下，按需读取对应文件，不要一次性全读。**

| 文件 | 内容 | 何时读 |
| --- | --- | --- |
| [`docs/tech-stack.md`](docs/tech-stack.md) | 依赖清单与选型、包管理器 | 增删依赖、判断能否升级 |
| [`docs/structure.md`](docs/structure.md) | 目录树、组件自动导入前缀规则 | 新增/移动文件、新建组件 |
| [`docs/routing.md`](docs/routing.md) | 现有路由表与跳转约定 | 新增页面、改导航 |
| [`docs/component-library.md`](docs/component-library.md) | **daisyUI + Inspira UI 两个组件库**、图标库限制 | 写任何 UI 之前 |
| [`docs/styling-rules.md`](docs/styling-rules.md) | 前端样式硬性要求（优先用现成组件） | 写模板、加类名、调样式 |
| [`docs/theme-system.md`](docs/theme-system.md) | 三态明暗模式、View Transitions、防闪烁 | 改主题相关代码 |
| [`docs/development.md`](docs/development.md) | 开发/构建/部署命令、pnpm 注意事项 | 跑命令、排查构建失败 |
| [`docs/conventions.md`](docs/conventions.md) | Commit 规范、不提交的文件 | 提交代码 |

最常踩的两条红线（细节见对应文档）：

1. **先找现成组件，再考虑自己写**：daisyUI 有的用 daisyUI，动效/展示型组件看 `app/components/ui/` 里是否已有 Inspira UI 实现。详见 `docs/styling-rules.md`。
2. **不要在 `app/components/ui/<name>/` 里放 `index.ts` 重导出同名组件**，会触发 `NUXT_B3011` 自动导入撞名。详见 `docs/structure.md`。
