+++
title = "排版示例"
date = 2026-11-28T09:30:00+08:00
draft = false
categories = ["示例"]
tags = ["Markdown", "排版"]
+++

这一篇用来预览主题对各种正文元素的样式。不需要时整篇删除即可。

## 标题层级

正文用二级、三级标题，主题的字号与间距已经调好。

### 三级标题的样子

这是一段普通正文，包含**加粗**、*斜体*、`行内代码`、[链接](https://gohugo.io/) 和脚注式说明。

## 列表

无序列表：

- 第一项
- 第二项
  - 嵌套项
- 第三项

有序列表：

1. 先装 Hugo
2. 再建项目
3. 最后选主题

## 引用

> 简单是一种力量。
>
> —— 某位极简主义者

## 代码块

```go
package main

import "fmt"

func main() {
    fmt.Println("Hello, Hugo")
}
```

## 表格

| 命令 | 作用 |
|---|---|
| `hugo server -D` | 本地预览（含草稿） |
| `hugo --gc --minify` | 构建正式站点 |
| `hugo new content posts/x.md` | 新建文章 |

## 结语

排版元素齐了，剩下的就是持续写。