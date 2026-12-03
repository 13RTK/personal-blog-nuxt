# 开发、构建与部署

> 何时读：跑命令、改依赖、排查构建或部署失败时。

```bash
pnpm install      # postinstall 会执行 nuxt prepare
pnpm dev          # 开发服务器
pnpm build        # 产物在 dist/（cloudflare-pages preset）
pnpm preview
pnpm format       # oxfmt 格式化
pnpm format:check # 只检查，不写入
```

## 格式化（oxfmt）

配置在 `.oxfmtrc.json`（由 `oxfmt --migrate=prettier` 从 `.prettierrc` 迁移而来，`printWidth` 沿用 80 以贴合既有代码）。

- **不要格式化 `pnpm-workspace.yaml`**：oxfmt 会把它当作 JSON 处理，删掉注释甚至丢掉 `minimumReleaseAge`。该文件已在 `ignorePatterns` 中显式排除（`**/*.yaml` 通配对它无效）。
- Markdown、YAML 一律排除，避免文档表格被重排。

## 部署

push 到 `main` → GitHub Actions（`.github/workflows/deploy-cloudflare-pages.yml`）→ `wrangler pages deploy dist`。

仓库 Secrets 需要 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`，缺失时部署步骤会失败（构建步骤仍会成功）。

## pnpm 注意事项

- **版本**：`packageManager` 为 `pnpm@12.23.0`（作者本机版本）。pnpm 12 的配置写在 `pnpm-workspace.yaml`，不再是 `.npmrc`。
- **重新安装依赖用 `pnpm ci`**（= 先 clean 再按 frozen lockfile 安装）。需要重新生成 lockfile 时才用 `pnpm install`。
- **不要用 `pnpm install --offline`。** 实测会先删掉 `node_modules` 再因 store 缺 tarball 而报错，等于把依赖装坏。
- **`ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION`**：pnpm 12 默认 `minimumReleaseAge: 1440`（24 小时内发布的新版本不安装）。当前策略是**回退版本**而不是放行：`pnpm-workspace.yaml` 的 `overrides` 把太新的传递依赖钉在窗口之外的版本，`vue` 在 `package.json` 中精确钉为 `3.5.46`。升级依赖后如果再次报错，需要重新核对并更新这些钉子（或临时设 `minimumReleaseAge: 0`）。CI 同样受此策略约束，配置文件必须一起提交。
- `pnpm outdated` 需要可写的 store，必要时加 `--store-dir`。
- 依赖改动后必须 `pnpm build` 验证，不要只看 `pnpm dev`。
