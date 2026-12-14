# Junshi Blog

第一次自己维护博客，可先看[文章编辑与上线指南](BLOG_EDITING_GUIDE.md)；想系统补充内容，可按[博客内容充实清单](BLOG_CONTENT_CHECKLIST.md)逐项推进。

本站使用Hexo和仓库内的Blue Hour主题，由GitHub Pages自动构建。写文章可以使用[本机写作台](VISUAL_EDITOR_GUIDE.md)，也可以直接编辑Markdown。

首页按日期列出文章。项目页从文章的`project`、`role`和`topic`字段生成。全文搜索支持标题、正文、分类和标签。

> **内容状态**：目前公开GNSS授时、电赛G题、51单片机交通灯和2025年数模B题四篇实际经历文章；排版示例文章已移除。具体待办见[博客内容充实清单](BLOG_CONTENT_CHECKLIST.md)。

## 目录

| 路径 | 用途 |
| --- | --- |
| `_config.yml` | Hexo站点配置 |
| `themes/bluehour/_config.yml` | 首页、导航、头像和社交链接 |
| `scaffolds/post.md` | 新文章模板 |
| `themes/bluehour/layout/` | 各页面的EJS模板 |
| `source/_posts/` | Markdown文章 |
| `source/about/` | 关于与联系方式 |
| `source/projects/` | 项目展示 |
| `source/categories/` | 分类页 |
| `source/tags/` | 标签页 |
| `source/css/custom.css` | 本站附加样式 |
| `source/images/` | 头像、favicon和可选图片素材 |
| `public/` | 构建结果，不提交 |

## 1. 安装与启动

安装Node.js 20及以上版本和Git。本项目用Node.js 24验证，自动部署也固定为24。

```bash
npm ci
npm run dev
```

在浏览器打开 `http://localhost:4000/`。修改配置或文章后，本地服务通常会自动更新；如果没有更新，重启服务。

构建正式静态文件：

```bash
npm run clean
npm run build
```

生成结果在 `public/`。命令以零退出码结束后，还应浏览首页、文章和项目页。

## 2. 写文章

使用`npm run new -- "文章标题"`创建文章，也可以直接在`source/_posts/`新增`.md`文件。文件名建议用英文短语，标题可写中文。每篇文章的Front Matter至少填写标题、日期、分类和标签：

```yaml
---
title: 示例标题
date: 2026-09-29 10:00:00
categories:
  - 科研
tags:
  - GNSS
  - PPP
description: 一句摘要
mathjax: true
---
```

推荐分类：科研、项目、学习笔记、随笔。`mathjax: true`只在需要公式的文章中启用；行内公式可写`$x$`，独立公式用`$$...$$`。代码块用Markdown围栏并指定语言。图片放入`source/images/`，在文章里写`![说明](/images/文件名.webp)`。尽量压缩图片并保留说明文字。

## 3. 修改页面

- 修改首页标题、背景、导航、头像和联系方式，编辑`themes/bluehour/_config.yml`。
- 项目列表自动读取文章信息。页面标题和简介在`source/projects/index.md`。
- 关于页正文在`source/about/index.md`。
- 颜色和布局在`source/css/custom.css`，搜索和互动功能在`source/js/site.js`。
- 站点标题、首页副标题、作者、网址和文章链接格式在`_config.yml`。

填写文章的`project`字段即可将它加入项目页，具体写法见[编辑与上线指南](BLOG_EDITING_GUIDE.md)。

## 4. GitHub Pages发布

1. 仓库[https://github.com/junshi0227/junshi0227.github.io](https://github.com/junshi0227/junshi0227.github.io)和GitHub Pages已经配置完成。不要提交`.env`、密钥、`node_modules/`、`public/`或`.gh-auth/`；`.gitignore`已排除这些路径。
2. 本工作目录的`origin`已指向该仓库。使用完整的Git for Windows登录后，检查`git status`并推送：

   ```bash
   git push -u origin main
   ```

   这一步前应先`git add`和`git commit`。本机若使用便携Git时遇到HTTPS组件错误，可改用GitHub网页编辑或完整的Git for Windows，详见[编辑与上线指南](BLOG_EDITING_GUIDE.md)。
3. 仓库的**Settings → Pages → Build and deployment → Source**已选择**GitHub Actions**。`.github/workflows/pages.yml`会在每次推送到`main`后执行`npm ci`和`npm run build`，并发布`public/`。
4. 在仓库的**Actions**标签页查看部署状态。成功后打开[https://junshi0227.github.io/](https://junshi0227.github.io/)；若稍有延迟，稍后刷新。
5. 后续更新文章：本地预览、构建检查、提交并推送`main`。如需自定义域名，先在仓库Settings → Pages中添加域名，再按GitHub提示配置DNS，最后把两个配置文件的`url`改成正式域名。

GitHub Pages不需要提交`public/`。自动部署参考[Hexo官方说明](https://hexo.io/docs/github-pages)和[GitHub Pages自定义工作流说明](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。

## 5. 日常维护

```text
新建Markdown → 写文章与添加图片 → npm run dev本地预览
→ npm run build检查 → git add/commit/push → GitHub Pages自动上线
```

本项目已生成`404.html`、`robots.txt`和随文章自动更新的`sitemap.xml`。RSS、评论和访问统计可按需要增加；绑定自定义域名时，同步更新`_config.yml`中的网址与`source/robots.txt`中的站点地图地址。
