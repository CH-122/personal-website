# 摄影师作品集网站

基于 Next.js 16 + Tailwind CSS 4 + shadcn/ui 搭建的静态摄影作品集网站。

## 技术栈

- [Next.js](https://nextjs.org) 16（App Router、静态导出）
- [React](https://react.dev) 19
- [Tailwind CSS](https://tailwindcss.com) 4
- [shadcn/ui](https://ui.shadcn.com) 组件（Sheet、Button、Card）
- 字体：Inter（正文）+ Cormorant Garamond（标题，衬线）

## 目录

- `app/`：页面路由与元数据
- `components/`：站点头部、页脚与 UI 组件
- `lib/site.ts`：站点级常量（品牌名、邮箱、域名）
- `PHOTO_REPLACEMENTS.md`：上线前替换清单

## 本地开发

```bash
pnpm install
pnpm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看网站。

## 构建

```bash
pnpm run build
```

输出目录为 `dist`，可直接部署到支持 clean URL 的静态托管平台。

## 上线前检查

1. 阅读 `PHOTO_REPLACEMENTS.md`，替换占位照片、邮箱、品牌名和域名
2. 确认 `next.config.ts` 中的 `trailingSlash` 设置与托管平台匹配
3. 将真实照片放入 `public/images/` 并更新组件引用

## 部署

支持任何静态托管服务。若托管平台不会自动将 `/portfolio` 映射到 `portfolio.html`，请保持 `next.config.ts` 中 `trailingSlash: true`（生成 `portfolio/index.html`）。
