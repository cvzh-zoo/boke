+++
title = "用 Hugo 和 yinyang 主题搭好这个博客"
date = 2026-12-10T10:00:00+08:00
draft = false
categories = ["建站"]
tags = ["Hugo", "建站"]
+++

这是站点自带的第一篇文章，用来演示主题的排版效果，也可以直接删掉换成你自己的内容。

## 怎么加新文章

在站点根目录执行：

```bash
hugo new content posts/文章文件名.md
```

会在 `content/posts/` 下生成一个带 title、date、draft 三个字段的 Markdown 文件。**`draft = true` 时本地预览能看到、正式构建不会输出**，写完把 draft 改成 false 就是正式文章。

## 首页是怎么排的

首页按年份分组、只列 `mainSections` 里指定的 section（本站在 `hugo.toml` 里设为 `posts`）下的文章。所以文章要放进 `content/posts/`，否则不会出现在列表里。

## 本地预览与构建

```bash
hugo server -D        # 带草稿预览，改动自动刷新
hugo --gc --minify    # 生成正式站点到 public/
```

> 站点是纯静态的：构建产物 `public/` 只有 HTML、CSS、字体和图片，丢到任何静态托管上就能访问，不需要数据库和后台进程。

更多写法示例见 [排版示例](/posts/markdown-demo/)。