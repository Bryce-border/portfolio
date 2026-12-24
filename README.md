# Bryce · 个人作品集

[访问网站](https://bryce-border.github.io/portfolio/)

静态 HTML、CSS 和 JavaScript，无需安装依赖或构建。根目录执行 `py -m http.server 8123 --bind 127.0.0.1`，在浏览器打开 `http://127.0.0.1:8123/` 即可本地预览。

- `index.html`：导航、首页、自我介绍、联系方式。
- `data/content.js`：项目 STAR 案例、笔记、技术栈与比赛经历。
- `assets/poster` 和 `assets/video`：作品预览、现场照片、演示视频及三个 3D 循环场景。首页按需加载当前场景，开启减少动态效果时默认显示静帧。
- `styles/`、`scripts/main.js`：响应式样式与交互。

GitHub Pages 从 `main` 分支根目录发布。推送前请检查暂存文件，避免提交个人简历、原始照片及本地配置。
