# 用 Markdown 写个人主页

Fork 后，日常更新只需编辑根目录的 [profile.md](profile.md)。页面根据板块标题生成导航，根据项目分类生成筛选按钮。支持中文、英文和双语，无需安装依赖或构建。

| 文件 | 用途 |
| --- | --- |
| [profile.md](profile.md) | 姓名、方向、联系方式、配色、项目、奖项和其他板块。没有简介时，姓名下面直接显示联系方式。 |
| [static/assets/](static/assets/) | 可选的项目插图。删掉对应的图片行，卡片就会自动变成纯文字。 |
| [index.html](index.html) · [main.css](static/css/main.css) · [scripts.js](static/js/scripts.js) | 页面结构、样式和交互。日常更新无需修改。 |

## 三步上线

1. **写内容**　Fork 后可直接在 GitHub 编辑，也可下载 ZIP 解压后修改。用下方示例替换 `profile.md` 全文，填入自己的资料。删除或替换仓库中用不到的 PDF 和图片。只删链接，原文件仍可被访问。
2. **本地预览（可选）**　双击 `index.html`，按提示选择同目录的 `profile.md`。也可在根目录运行 `python -m http.server 8000`，打开 [本地预览](http://localhost:8000/)。
3. **发布**　将改动提交到 `main`，保留 `.nojekyll`。进入 **Settings → Pages**，选择 **Deploy from a branch → main → / (root)**，保存后打开 Pages 显示的网址。

## 最小示例

```md
# 林小满

> 前端开发与数据可视化

- 邮箱：hello@example.com
- 主题色：#3859D8
- 简历：自动

## 作品

### 阅读日历

- 分类：数据可视化
- 技术：JavaScript, SVG

把阅读记录绘成日历热力图，点击日期即可回看当天的笔记。
```

## 常用写法

页面解析下列 Markdown 写法，保留普通文本，不执行嵌入的 HTML。换行会另起一段。

| 想改什么 | 在 `profile.md` 里这样写 |
| --- | --- |
| 个人信息 | `# 姓名` 下用 `> 方向`，用 `- GitHub：账号` 填用户名。主题色用 `#` 加六位十六进制数。简介可在这些字段后另起一段，省略即可隐藏。 |
| 简历按钮 | `- 简历：自动` 打开浏览器打印，可另存为 PDF。也可填写 `resume.pdf` 或完整 HTTPS 地址，留空隐藏按钮。 |
| 板块 | 用 `## 标题` 新增或改名，按文件顺序排列。正文可写段落或 `- 名称：内容`。 |
| 项目 | 用 `### 项目名` 开始一项。可单独一行写 `![封面](images/demo.png)`，再分行写分类、技术、时间，接着写正文和列表。链接另起一行，如 `[演示](https://example.com) · [源码](https://example.org)`。 |
| 奖项 | 使用年份、竞赛、奖项三列的 Markdown 表格。年份可留空，重要奖项用 `**一等奖**` 加粗。 |
| 双语 | 用独占一行的 `---` 分隔两版，各自从 `# 姓名` 开始。第二版沿用第一版的邮箱、GitHub 和主题色，简历需单独指定。只用一种语言时，保留相应内容并删掉分隔线。 |

英文版可用 `Email`、`GitHub`、`Color`、`CV`（可填 `auto`）、`Category`、`Tags`、`Date`。可在同一个文件里写两版，中文和英文的项目按相同顺序排列，切换语言时可保留筛选和展开状态。

自动打印会包含所有项目与详情。已有 PDF 由你单独维护，修改 Markdown 不会改写它。

仓库内的图片和 PDF 请使用相对路径，如 `images/demo.png`，开头不要加 `/`，这样部署到 GitHub Pages 的仓库子目录时也能加载。

[MIT License](LICENSE)
