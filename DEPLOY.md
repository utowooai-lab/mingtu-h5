# 云端部署

这个项目是纯静态 H5。生产环境只需要部署 `dist/`，不要上传整个项目目录。

## 推荐流程

```bash
npm ci
npm run build
```

构建完成后，将 `dist/` 设置为云服务的发布目录：

- 构建命令：`npm run build`
- 发布目录：`dist`
- Node.js：20 或更高版本

若云平台支持直接上传压缩包，也可以上传项目根目录生成的 `mingtu-h5-dist.zip`。

## 不应上传

- `node_modules/`：本地依赖，可由 `npm ci` 重建。
- `.npm-cache/`：npm 下载缓存。
- `src/`：若使用静态文件托管，只需要构建后的 `dist/`。
- 截图与 QA 文档：不属于线上运行文件。

## 缓存建议

- `index.html`：短缓存或不缓存。
- `assets/*`：文件名带内容哈希，可设置长期缓存。
- `icons.svg`：可设置长期缓存，并在文件更新后主动刷新 CDN。
