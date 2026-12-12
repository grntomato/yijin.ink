+++
date = '2026-12-01T20:42:09+08:00'
draft = false
title = 'Hugo：新建文章与设置默认作者、Slug'
author = 'Yijin Wang'
slug = 'hugo-new-post-and-archetypes'
tags = ['Hugo']
categories = ['学习录']
+++

## 新建文章命令

```
hugo new content posts/my-first-post.md
```

## 为文章模板添加作者和 Slug

新建一篇文章后在 `archetypes/default.md` 下可看到：

```toml
+++
date = '{{ .Date }}'
draft = true
title = '{{ replace .File.ContentBaseName "-" " " | title }}'
+++
```

再添加 `author` 和 `slug` 配置：

```toml
+++
date = '{{ .Date }}'
draft = true
title = '{{ replace .File.ContentBaseName "-" " " | title }}'
author = 'Yijin Wang'
slug = '{{ .File.ContentBaseName}}'
+++
```

## 参考

[Archetypes](https://gohugo.io/content-management/archetypes/)

[hugo new content](https://gohugo.io/commands/hugo_new_content/)

[原型・内容管理・Hugo 中文文档](https://hugozh.cn/content-management/archetypes/)
1