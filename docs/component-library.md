# 组件库

> 何时读：写任何 UI 之前。这是本项目最容易踩坑的部分。

**这个项目有两个组件库：daisyUI（通用 UI）+ Inspira UI（动效/展示型组件），样式语言只有 Tailwind。**

## daisyUI（主组件库）

通过 `@plugin "daisyui";` 引入（`app/assets/css/main.css` 第 2 行），无需 `data-theme` 之外的额外配置。

已在用的组件：`navbar`（含 `navbar-start/center/end`）、`dropdown` + `dropdown-content`、`menu` / `menu-sm`、`btn` / `btn-ghost`、`tooltip` / `tooltip-bottom` / `tooltip-content`、`footer` / `footer-horizontal`、`link`、`rounded-box`。

组件清单：https://daisyui.com/components/

## Inspira UI（第二个组件库）

https://inspira-ui.com

`AuroraBackground`、`Dock`（`DockIcon` / `DockSeparator`）、`AnimateGrid`、`LinkPreview`、`ExpandableGallery` 等均来自它。

它不是 npm 包，而是通过 shadcn-vue CLI 从 registry 拉取源码到 `app/components/ui/`，所以可以直接改。`components.json` 就是这套 CLI 的配置（别名 `@/components`、`@/lib`、`@/components/ui`）。改动前先确认组件是否被别处引用。

组件清单：https://inspira-ui.com/components

## 图标注意

`components.json` 的 `iconLibrary` 只能是 shadcn-vue CLI 支持的 `lucide` / `tabler` / `hugeicons` / `phosphor` / `remixicon`（见 CLI 的 `ICON_LIBRARIES` 常量），**没有 `iconify` 选项**。

本项目实际用 `@iconify/vue`，所以 `iconLibrary` 保持 `lucide`（registry 的源库，CLI 会跳过图标转换）。拉取 Inspira UI 组件后，手动把 `lucide` 图标 import 换成 `<Icon icon="..." />`。
