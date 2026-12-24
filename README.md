# Bryce · 个人作品集

[浏览线上网站](https://bryce-border.github.io/portfolio/)

React + Vite 构建的中文作品集。六段内容共用一幅分层山水背景；滚动时切换建筑、景色和天气。右上角的暂停按钮可关闭动效，初始状态尊重系统的“减少动态效果”设置。

## 本地开发

使用 Node.js 22.12+ 和 npm，在仓库根目录运行：

```sh
npm ci
npm run dev
```

开发入口是 `/site.html`，Vite 会自动打开它。根目录 `index.html` 是构建产物，直接编辑它会在下次构建时被覆盖。

## 更新内容

- `data/content.js`：个人信息、比赛与开源记录、技术栈、作品和开发笔记。项目的 `story` 按自然段显示；COOKer 的《象形运动》是该项目的 `promo`，不单独计作作品。
- `data/essays.js`：个人随笔，按数组顺序显示。没有内容时会显示占位提示。发布第一篇时，把对象放在方括号内即可：

```js
export const essays = [
  { title: '随笔标题', date: '2026-12-24', body: ['第一段。', '第二段。'] },
];
```

- `src/main.jsx`：页面、导航、作品详情和文章阅读器；`src/style.css`：排版、过渡和响应式布局。
- `src/Garden.jsx`：阅读进度、图层与湖面视频；`src/Breeze.jsx`：风、粒子、鼠标轨迹和水波。
- `assets/garden/`：题字、山水、建筑与无声视频；`assets/poster/` 和 `assets/video/`：作品素材。资源路径相对于站点根目录，不以 `/` 开头。

## 发布

运行 `npm run build`。Vite 先输出到 `.build/release/`，随后 `publish.mjs` 将入口和带哈希的资源同步到根目录 `index.html` 与 `app/`。可用 `py -m http.server 8123 --bind 127.0.0.1` 从项目根目录预览构建结果。

将修改过的源码、内容、素材和 `index.html`、`app/` 一起提交并推送到 `main`。GitHub Pages 直接发布分支根目录，无需服务器端 Node.js。提交前检查文件列表，不要提交简历、原始照片、临时样板或本地配置。
