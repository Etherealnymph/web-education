<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/silicon-notes/"><img src="favicon.svg" alt="硅间札记" width="106"></a>
</p>

<h1 align="center">硅间札记</h1>

<p align="center">
  <strong>把失败的实验、下一次改动和论文线索连在一起。</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/silicon-notes/"><img src="../.github/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/silicon-notes/"><img src="https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-%E8%A7%81%E8%AF%B4%E6%98%8E-8653a4" alt="见说明"></a>
</p>

<div align="center">

[本仓目录](../README_CN.md) &nbsp;·&nbsp; [四站总览](https://github.com/Etherealnymph/web-projects/blob/main/README_CN.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [工程文件](https://github.com/Etherealnymph/web-education/tree/main/silicon-notes) &nbsp;·&nbsp; [子项目](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/silicon-notes/"><img src="docs/screenshot.png" alt="硅间札记 · 界面预览" width="860"></a><br>
  <sub>硅间札记 · 界面预览</sub>
</p>

## 从这里开始

从失败复盘模板记下一次测量，双链到实验记录。用对照视图找出变量，再做一张回忆卡。

[原项目说明](README.md) · [芯片工作台](https://etherealnymph.github.io/web-projects/portal/workbench.html)

<details>
<summary>详细说明、操作与工程结构</summary>

## 项目简介

硅间札记面向芯片设计学习：读一篇论文、做一次实验、记一次失败，再把三者连起来。草稿默认留在本机，只有明确发布才会上传；每条主张都带适用边界、来源与证据类型。

## 功能

- 课程书架与五种模板：学习札记、实验、论文、失败复盘、想法；支持正文与来源的多关键词搜索。
- 安全 Markdown 与本地 LaTeX 公式预览；输入约 700 毫秒后自动保存，Ctrl/Cmd+S 立即保存。
- 明确的发布边界：草稿与本机记录存在 IndexedDB，只有明确发布才会进入 Supabase 或静态目录。
- 证据结构：问题、主张、适用边界、下一步；每项结果记录证据类型、条件与来源。
- `[[双链]]`、并排比较，以及始终标记为待验证的规则式提纲。
- 温故卡片（10 分钟 → 1 → 3 → 7 … 180 天）与事务式 JSON 备份导入。

## 项目结构

```text
silicon-notes/
├─ index.html
├─ js/                     # router, editor, storage, publishing
├─ styles.css
├─ data/library.json       # static public catalogue
├─ supabase/               # schema and SQL
├─ tests/                  # frontend and data tests
├─ tools/
├─ vendor/                 # pinned local SDKs
├─ docs/                   # guides + screenshot
└─ README.md / README_EN.md / README_CN.md
```

原详细说明：[工程参考 · Implementation notes](README.md#reference)。

## 边界与说明

- “本机”表示不上传，不代表加密。能访问浏览器配置或设备的人可能读到本机记录。

</details>

<a name="children"></a>

## 子项目与独立入口

| 项目 | 用途 | README | 入口 |
| --- | --- | --- | --- |
| **Silicon Notes · 数据结构** | 查阅数据表、访问策略和数据维护脚本的定义。 | [中文](supabase/README_cn.md) · [EN](supabase/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/silicon-notes/supabase) |
| **Silicon Notes · 验证与回归<br>`tests`** | 按文件名查找界面、交互或数据验证用例，结合所属工程的运行说明查看测试前提。 | [中文](tests/README_cn.md) · [EN](tests/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/silicon-notes/tests) |
| **Silicon Notes · 工程工具<br>`tools`** | 根据脚本名称找到资源准备、构建与检查入口。运行前核对输入文件和输出目录。 | [中文](tools/README_cn.md) · [EN](tools/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/silicon-notes/tools) |
| **Silicon Notes · 运行库<br>`vendor/katex`** | 核对本地依赖的入口、版本与许可说明。 | [中文](vendor/katex/README_cn.md) · [EN](vendor/katex/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/silicon-notes/vendor/katex) |
| **硅间札记 · 笔记编辑与存储** | 从笔记入口查看公式渲染、本地状态与存储逻辑。 | [中文](js/README_cn.md) · [EN](js/README_en.md) | [打开](https://etherealnymph.github.io/web-education/silicon-notes/) |

<a name="stars"></a>

## ⭐ Star 趋势与认可

如果这个项目对你有用，欢迎[⭐ 给 web-education 点 Star](https://github.com/Etherealnymph/web-education)。

下图和头像来自主站 web-projects，统计范围为整个仓库。 [本仓库趋势](https://www.star-history.com/#Etherealnymph/web-education&Date) · [本仓库贡献者](https://github.com/Etherealnymph/web-education/graphs/contributors)

<p align="center">
  <a href="https://www.star-history.com/#Etherealnymph/web-projects&amp;Date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Etherealnymph/web-projects&amp;type=Date&amp;theme=dark">
      <img src="https://api.star-history.com/svg?repos=Etherealnymph/web-projects&amp;type=Date" width="660" alt="主站仓库 Star 历史">
    </picture>
  </a>
</p>

### 感谢贡献者

<p align="center">
  <a href="https://github.com/Etherealnymph/web-projects/graphs/contributors"><img src="https://contrib.rocks/image?repo=Etherealnymph/web-projects" alt="观澜主站贡献者"></a>
</p>

[贡献记录](https://github.com/Etherealnymph/web-projects/graphs/contributors) · [提交反馈](https://github.com/Etherealnymph/web-education/issues) · [项目维护者](https://github.com/Etherealnymph)

<a name="license"></a>

## 📄 许可证

本目录未声明统一的开源许可证。复用前请核对各文件的授权，未注明的部分请先联系作者。

[vendor/katex/LICENSE](vendor/katex/LICENSE)

[↑ 回到顶部](#top)
