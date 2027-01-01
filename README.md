# [随手记](https://nevvbeans.github.io/)

new beans 的个人博客。使用 GitHub Pages 和 Jekyll 构建。[English home](https://nevvbeans.github.io/en/) · [Minimal view](https://nevvbeans.github.io/en/v2/)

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

## 给文章加英文版

把译文放在 [`_english`](_english) 目录，使用与中文原文相同的文件名。若手动指定发文时间或 `slug`，中英文也要一致。示例见[中文原文](_posts/2027-01-01-two-views.md)与[英文译文](_english/2027-01-01-two-views.md)。

- 翻译标题和正文。两份文件的 `category` 都填写同一个中文分类名，英文页面会显示为 Learning Notes 或 Blog。
- 英文站内链接加上 `/en` 前缀，例如 `/en/v2/`。访问同一篇文章的另一种排版时可以用 `{{ page.url }}?view=v2`。
- 只有存在对应译文时，文章页才显示语言切换链接。中英文分别有自己的归档和 [Atom 订阅源](https://nevvbeans.github.io/en/feed.xml)。
- 导航、搜索、关于页和分类的中英文文案集中在 [`_data/ui.yml`](_data/ui.yml)。

## 两种排版，一份文章

[插画版](https://nevvbeans.github.io/)和[极简版 V2](https://nevvbeans.github.io/v2/)按语言共用同一份文章，每种语言只写一遍。V2 的[博客](https://nevvbeans.github.io/v2/blog/)和[学习记录](https://nevvbeans.github.io/v2/learning/)按分类显示文章。在文章地址后加上 `?view=v2` 可以直接分享极简版正文。

每次改版，在「学习记录」里写下为什么改、改了哪里、从中学到了什么，并附上可以对照的链接。文件头使用 `category: 学习记录` 和 `tags: [网站改版]`。第一篇示例是[《给博客加一个极简版》](_posts/2027-01-01-two-views.md)。

## 机器学习笔记

[中文目录](/ml/)和[英文目录](/en/ml/)按 `_data/ml.yml` 中的章节顺序排列。新章节用普通文章发布，在文件头加入 `series: ml`、带引号的 `lesson: "02"` 和 `permalink: /ml/02/`。译文使用 `/en/ml/02/`。两种语言各自按已发布的文章生成链接，尚未写的章节只显示题目。

系列默认使用极简版，地址加 `?view=v1` 可切到插画版。第一课的 `demo: ink` 加载订单实验和笔迹切换脚本。概念图在 `_includes/ml-context.html`，模拟订单见 `_includes/orders.html` 和 `assets/orders.js`，笔迹数据在 `_data/ink.json`。

[配套学习仓库](https://github.com/nevvbeans/ml-notes)按课放置可编辑的 Markdown 笔记、Python 和 Notebook。修改第一课时，同步核对两个仓库的 `orders.py` 和 `digits.py`、网页实验与 Notebook 的输出。公开仓库只放课件和实验，学习进度单独保存。

每一课在 `_data/ml.yml` 的 `project` 字段写明最终能保存或演示的作品。第 01 课的 `ml/01/reader.html` 是配套仓库 `01-supervised-learning/reader_build.py` 生成的空白练习页，含完整的手写板和固定样本，可离线打开。更新时复制该脚本生成的 `build/reader.html`。最近一次试跑成绩只在当前浏览器保存。

## 站点

- 站名、署名和简介在 `_config.yml`，自我介绍在 `about.html`。
- 首页的豆芽插画由 AI 生成。点一下即可切换颜色。
