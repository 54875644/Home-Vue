# 自定义配置

个人信息集中在 `custom/profile.json`，不要直接改 `src/config/site.json`、`src/config/links.json` 或 `.env`。这样上游更新时不会覆盖自定义内容，也更容易自动合并。

- `userName`：主页显示的名称
- `profileImage`：头像地址；当前使用仓库内置的 `public/avatar.svg`
- `email`：公开邮箱
- `site`：主页上的站点卡片，格式 `{ "name", "url", "icon" }`
- `links`：联系方式，格式与上游 `links.json` 相同
- `icp` / `police`：备案号，留空则不显示

## 构建

Cloudflare Pages 的构建命令应设置为：

```bash
bash scripts/build.sh
```

`scripts/apply-custom.mjs` 会在构建前生成 `.env.local`，并用 `custom/profile.json` 覆盖 `src/config/site.json` 和 `src/config/links.json`。上游的 `.env` 和源码配置无需改动。

## 上游自动同步

`.github/workflows/sync-upstream.yml` 每天检查 `JLinMr/Home-Vue`。上游有新提交时自动合并并推送；如果发生冲突会停止，不会覆盖自定义内容，并在本仓库创建 issue 提醒手动处理。

## 头像

当前 `public/avatar.svg` 是内置占位头像。把头像文件放进 `public/`，再把 `custom/profile.json` 的 `profileImage` 改成对应路径即可；也可以直接填写完整的图片 URL。
