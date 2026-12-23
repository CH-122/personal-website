# 占位内容替换清单

网站中所有照片、邮箱、品牌名和域名目前均为占位值，上线前请将以下位置替换为自己的信息。

## 照片

### 首页

- `app/page.tsx` 中 `featured` 数组：
  - 首页首屏下方的 3 张精选作品图
  - 当前占位：Unsplash 风景、人像、纪实图片

### 作品页

- `app/portfolio/page.tsx` 中 `photos` 数组：
  - 全部 9 张画廊图片
  - 包含人像、风景、纪实、旅行四个分类，分类名称可调整

## 邮箱 / 品牌 / 域名

所有站点级文案集中管理在 `lib/site.ts`，请一并修改：

- `SITE_BRAND`：站点品牌名（如 `Lumière`），用于页头 Logo、首页自我介绍、页面标题后缀
- `SITE_NAME`：完整站点名称（如 `Lumière Photography`），用于页脚版权与 Open Graph
- `SITE_EMAIL`：联系邮箱（如 `hello@lumiere.photo`），用于联系页和页脚邮件链接
- `SITE_URL`：站点域名（如 `https://lumiere.photo`），用于 `app/sitemap.ts` 与 `app/layout.tsx` 的 Open Graph URL

## 建议尺寸

- 首页精选图：4:5 竖图，宽度 800px 以上
- 作品页竖图：3:4，作品页横图：4:3
- 优先使用 WebP/AVIF 格式，并在 `next.config.ts` 中配置远程域名

## 替换步骤

1. 将自己的照片放入 `public/images/` 目录
2. 修改对应组件中的 `src` 为 `/images/your-photo.webp`
3. 更新 `alt` 与 `title` 文案
4. 在 `lib/site.ts` 中替换邮箱、品牌名和域名
5. 删除或清空本文件
