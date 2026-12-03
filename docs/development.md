# 开发、构建与部署

> 何时读：跑命令、改依赖、排查构建或部署失败时。

```bash
pnpm install      # postinstall 会执行 nuxt prepare
pnpm dev          # 开发服务器
pnpm build        # 产物在 dist/（cloudflare-pages preset）
pnpm preview
```

## 部署

push 到 `main` → GitHub Actions（`.github/workflows/deploy-cloudflare-pages.yml`）→ `wrangler pages deploy dist`。

仓库 Secrets 需要 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`，缺失时部署步骤会失败（构建步骤仍会成功）。

## pnpm 注意事项

- **重新安装依赖用 `pnpm ci`**（= 先 clean 再按 frozen lockfile 安装，pnpm 10 起支持）。需要重新生成 lockfile 时才用 `pnpm install`。
- **不要用 `pnpm install --offline`。** 实测会先删掉 `node_modules` 再因 store 缺 tarball 而报错，等于把依赖装坏。
- `pnpm outdated` 需要可写的 store，必要时加 `--store-dir`。
- 依赖改动后必须 `pnpm build` 验证，不要只看 `pnpm dev`。
