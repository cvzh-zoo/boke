# 拾光笔记 · Hugo + yinyang 博客站

用本地 Hugo 0.171.2 生成的静态博客工程，主题为 [yinyang](https://github.com/joway/hugo-theme-yinyang)（黑白极简，MIT）。

## 一、目录里有什么

| 路径 | 说明 |
|---|---|
| `hugo.toml` | 全站配置：站名、语言、主题参数、导航链接 |
| `content/posts/` | 文章，只有这里的文章会进首页列表 |
| `content/about.md` | 关于页（不属于 posts，所以不进文章列表） |
| `themes/yinyang/` | 主题源码，**不要直接改这里** |
| `layouts/` | 放同名模板即可覆盖主题，用于自定义 |
| `static/` | 原样复制的文件（logo.png、图片、favicon 等） |
| `archetypes/default.md` | `hugo new` 新建文章时的 front matter 模板 |
| `public/` | 构建产物，每次 `hugo` 都会重新生成（已列入 .gitignore） |

## 二、每天要用的三条命令

在 PowerShell 7 或 Git Bash 里，进入本目录（`blog/`）执行：

```bash
# 1. 本地预览，改文件浏览器自动刷新（-D 表示连草稿一起显示）
hugo server -D

# 2. 新建文章
hugo new content posts/我的新文章.md

# 3. 生成正式站点，产物在 public/
hugo --gc --minify
```

Hugo 可执行文件在上一级目录：`..\hugo_0.171.2_windows-amd64\hugo.exe`。
想在任何目录直接敲 `hugo`，把这个目录加进系统 PATH 即可。

> 注意：**不要用 cmd 和 Windows PowerShell 5.1** 操作本工程，官方明确不支持（`>>` 追加配置会写成 UTF-16 导致 TOML 解析失败）。用 PowerShell 7、Git Bash 或 WSL。

## 三、写一篇新文章

`hugo new content posts/xxx.md` 会按 `archetypes/default.md` 生成：

```toml
+++
title = 'Xxx'
date = '2026-12-10T11:00:00+08:00'
draft = true
categories = []
tags = []
+++
```

- `draft = true`：本地 `-D` 能看到，正式构建不输出。**发布前改成 `false`**，否则线上没有这篇。
- `categories` / `tags`：填了才会在文章页底部出标签、在首页出分类，同时生成 `/tags/xxx/` 列表页。
- 文件名建议用英文/拼音，它会成为 URL；中文标题写在 `title` 里。

## 四、改站点信息

全部集中在 `hugo.toml`：

| 键 | 作用 |
|---|---|
| `baseURL` | 正式域名，必须以 `/` 结尾；部署到子路径要带上路径 |
| `title` | 浏览器标题与 RSS 名称 |
| `params.headTitle` | 页面左上角显示的站名 |
| `params.description` | 首页副标题 |
| `params.mainSections` | 首页列哪个 section 的文章，默认 `["posts"]` |
| `params.author.name` / `homepage` | 文章页的 `@作者` 与跳转链接 |
| `[[params.socials]]` | 右上角导航，一对 `name` + `link`，可加多条 |
| `params.disqus` | 填 Disqus 短名才开评论区，留空关闭 |
| `params.favicon` | 图标，文件放 `static/` 下 |
| `params.postFooterContent` | 每篇文章末尾追加的 HTML（版权、订阅等） |

## 五、改样式

主题文件位于 `themes/yinyang/`，升级或重新拉取会被覆盖。要改样式/结构，在本工程 `layouts/` 下建同名文件覆盖，例如：

```
layouts/_default/single.html   →  覆盖文章页模板
layouts/partials/head.html     →  覆盖 <head>
assets/css/index.css           →  覆盖主样式表（UglyURL 见下）
```

主题的 CSS 在 `themes/yinyang/assets/css/index.css`，被模板内联进每个页面。要覆盖，在工程根建 `assets/css/index.css`（Hugo 会优先用工程内的资源），或在 `hugo.toml` 的 `params.extraCSSFiles = ["css/foo.css"]` 里追加，文件放 `static/css/`。

## 六、部署

站点是纯静态的，`public/` 整个目录就是网站。

**Cloudflare Pages**（推荐，跟你之前那套一样）
- 仓库推到 GitHub 后在 Pages 里连仓库
- 构建命令：`hugo --gc --minify`
- 输出目录：`public`
- 环境变量：`HUGO_VERSION` = `0.171.2`（不设会用平台默认旧版导致构建失败）

**GitHub Pages**
- Actions 里 checkout 后运行 `hugo --gc --minify`，把 `public` 作为 Pages 产物发布
- 仓库 Settings → Pages → Source 选 GitHub Actions
- 注意 `baseURL` 要写成 `https://用户名.github.io/仓库名/`

**Netlify / Vercel**：同样是构建命令 `hugo --gc --minify`、发布目录 `public`。

## 七、常见问题

1. **构建报模板错误**：先确认在 `blog/` 根目录执行，且 `hugo.toml` 里 `theme = "yinyang"` 与 `themes/` 下目录名一致。
2. **首页不显示文章**：文章必须在 `content/posts/` 下（对应 `mainSections = ["posts"]`），且 `draft` 为 `false` 才进正式构建。
3. **中文标签 404**：浏览器会自动编码 URL，正常；用 curl 手测时要写成 `%E5%BB%BA%E7%AB%99` 这种形式。
4. **主题要求的 extended 版**：那是 0.170 之前的要求。从 v0.170.0 起 extended 已合并进标准版，图片 WebP 编码、Sass 编译都不再需要单独版本，本工程用的 0.171.2 标准版足够。
5. **图片**：放 `assets/images/` 会被自动转 WebP 加 srcset；放 `static/` 则原样输出。

## 八、版本

- Hugo v0.171.2 (windows/amd64)
- yinyang 主题 master 分支（2026-12-10 拉取）