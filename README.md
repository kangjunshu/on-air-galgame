# 走进演播室 · On Air Galgame

双男主绿色纯爱视觉小说：滑动视差叙事 + Galgame 对话分支，实时背景模糊与全开动画。

## 结构

- `index.html` 入口
- `src/main.js` 十二幕滚动叙事/视差/交互
- `src/components/galgame.js` 对话、分支、结局、存档
- `src/components/video-loader.js` 首页视频装载
- `src/data/video-*.js` 三段动态视频（base64 数据模块，适配 GitHub 文本推送）
- `src/styles/main.css` 样式（含实时 blur）
- `assets/img-*.svg` 动漫 CG 图（SVG 外壳内嵌 WebP，独立文件）

本地预览：`python3 -m http.server 8000` 后打开 http://localhost:8000/
