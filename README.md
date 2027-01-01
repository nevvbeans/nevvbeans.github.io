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

写个人博客时填写 `category: 博客`，写学习笔记时填写 `category: 学习记录`。省略分类时默认归入学习记录。提交到 `main` 后 GitHub Pages 会更新首页、分类、归档和 [Atom 订阅](https://nevvbeans.github.io/feed.xml)。

这是公开仓库，文件和提交记录公开可见。请将私人草稿保留在仓库以外。

## 两种排版，一份文章

[插画版](https://nevvbeans.github.io/)和[极简版 V2](https://nevvbeans.github.io/v2/)共用 `_posts`。V2 的[博客](https://nevvbeans.github.io/v2/blog/)和[学习记录](https://nevvbeans.github.io/v2/learning/)按分类显示文章。在文章地址后加上 `?view=v2` 可以直接分享极简版正文。

每次改版，在「学习记录」里写下为什么改、改了哪里、从中学到了什么，并附上可以对照的链接。文件头使用 `category: 学习记录` 和 `tags: [网站改版]`。第一篇示例是[《给博客加一个极简版》](_posts/2027-01-01-two-views.md)。

## 站点

- 站名、署名和简介在 `_config.yml`，自我介绍在 `about.html`。
- 首页的豆芽插画由 AI 生成。点一下即可切换颜色。
