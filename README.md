# [随手记](https://nevvbeans.github.io/)

new beans 的个人博客。使用 GitHub Pages 和 Jekyll 构建。

## 写一篇文章

在 [`_posts`](https://github.com/nevvbeans/nevvbeans.github.io/tree/main/_posts) 目录里新建 `YYYY-MM-DD-short-title.md`，用实际日期替换年月日，短标题建议使用英文小写和连字符。将下面的内容填在文件开头。

```markdown
---
title: "文章标题"
category: 学习记录
---

从这里开始写正文。
```

分类可选 `学习记录` 和 `播客`，省略时归入学习记录。提交到 `main` 后 GitHub Pages 会更新首页、分类、归档和 [Atom 订阅](https://nevvbeans.github.io/feed.xml)。

发布播客时，把分类改成 `category: 播客`。可在同一段元数据中加入 `audio: "/assets/audio/episode.mp3"`，改为站内音频文件路径或可公开访问的 HTTPS 音频直链。文章页会显示播放器。只写节目笔记时可以省略此项。

这是公开仓库，文件和提交记录公开可见。请将私人草稿保留在仓库以外。

## 站点

- 站名、署名和简介在 `_config.yml`，自我介绍在 `about.html`。
- 首页的豆芽插画由 AI 生成。点一下即可切换颜色。
