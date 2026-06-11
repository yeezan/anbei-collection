# 页间拾贝-版画鉴赏

面向 1900 年前西方古董版画鉴赏与收藏分享的纯静态网站。网站直接连接公共博物馆 API，支持检索、筛选、比较、细节放大、欧洲归属地地图和版画家关系网络。

## 功能

- 多馆藏聚合：默认只启用 Cleveland Museum of Art；Art Institute of Chicago 和 The Met 可手动勾选
- 快速加载：按勾选数据源请求，增量渲染结果，并使用浏览器 `localStorage` 做 12 小时缓存
- AIC 图片兜底：AIC 的 IIIF 图片域名可能触发 Cloudflare 拦截，站点会优先使用 API 自带 `thumbnail.lqip`，避免空白图框
- 版画筛选：地域、作家、主题、年代上限、数据源、版画/纸本图像
- 图谱页签：按版画家归属地浏览、关系网络与传承已拆成两个独立 tab 页，便于分别查看地域与脉络
- 欧洲地图：内置 SVG 地图，按版画家归属地可视化，不依赖外部地图瓦片，支持按钮缩放、滚轮缩放、拖拽平移和复位
- 复古地图背景：`assets/vintage-europe-map.svg` 提供本地欧洲古地图风格底图
- 版画家网络：132 位西方版画家，含年代、地域、流派与影响/传承关系；节点显示英文名与中文名，独立大画布支持按钮缩放、滚轮缩放、拖拽平移和复位
- 版画家介绍：悬停节点查看中文生平摘要；点击节点进入中文介绍弹窗，并可检索代表作品
- 本地头像：为 132 位版画家批量生成统一“铜版雕刻/藏书票”风格 SVG 头像，保存在 `assets/avatars/`
- 答题挑战：随机展示馆藏版画，猜作者或年份，10 题总分 100 分
- 手机端访问：布局在窄屏下改为单列，地图和关系网络支持横向查看与触控拖拽
- 收藏比较：最多 4 件作品并排比较
- 细节放大：OpenSeadragon 查看可访问的高分辨率图像
- 公共版权声明：页脚已标明开放数据与原始馆藏权利归属

## 本地运行

推荐使用任意静态 HTTP 服务。例如已安装 Node.js 时：

```powershell
npx serve C:\Users\y02127\Documents\Codex\2026-06-11\ai-1900-es-1-2-3\outputs\print-collector-site
```

也可以直接打开 `index.html`，但浏览器在本地文件模式下对外部接口和图片资源的策略可能更严格。

## 部署

把 `print-collector-site` 目录上传到任意静态托管即可：

- GitHub Pages
- Netlify
- Vercel static site
- 公司内网 Nginx/Apache 静态目录

无需后端和 API key。若未来接入需要密钥的博物馆、拍卖行或私有藏品库，建议增加后端代理，避免密钥暴露在浏览器端。

## 文件结构

```text
print-collector-site/
  index.html   页面结构、站名、页脚版权声明
  styles.css   响应式界面、地图、网络、卡片和弹窗样式
  artists.js   132 位版画家及传承关系数据
  app.js       API 连接、缓存、筛选、比较、地图和网络交互
  assets/      本地视觉资产，如复古欧洲地图 SVG 和版画家头像
  README.md    运行与部署说明
```

## 公共数据源

- The Met Collection API: https://collectionapi.metmuseum.org/public/collection/v1/
- Art Institute of Chicago API: https://api.artic.edu/api/v1/artworks/search
- Cleveland Museum of Art Open Access API: https://openaccess-api.clevelandart.org/api/artworks/
