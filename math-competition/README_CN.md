<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/math-competition/web/"><img src="https://raw.githubusercontent.com/Etherealnymph/web-projects/main/portal/assets/downloads/paper.png" alt="大学生数学竞赛" width="106"></a>
</p>

<h1 align="center">大学生数学竞赛</h1>

<p align="center">
  <strong>从题目原图出发，逐步对照公式、解答和评注。</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/math-competition/web/"><img src="../.github/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://github.com/Etherealnymph/web-projects/releases"><img src="https://img.shields.io/github/downloads/Etherealnymph/web-projects/total?color=13866f" alt="主站 Releases 总下载量"></a>
  <a href="https://etherealnymph.github.io/web-education/math-competition/web/"><img src="https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web%20%2B%20PDF-067998" alt="Web + PDF"></a>
  <a href="#license"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-%E8%A7%81%E8%AF%B4%E6%98%8E-8653a4" alt="见说明"></a>
</p>

<div align="center">

[本仓目录](../README_CN.md) &nbsp;·&nbsp; [四站总览](https://github.com/Etherealnymph/web-projects/blob/main/README_CN.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [工程文件](https://github.com/Etherealnymph/web-education/tree/main/math-competition) &nbsp;·&nbsp; [下载文件](#packages) &nbsp;·&nbsp; [子项目](#children) · [⭐ Star](#stars)

</div>

<a name="packages"></a>

## 下载

[PDF 1](https://etherealnymph.github.io/web-education/math-competition/docs/%E6%95%B0%E5%AD%A6%E7%AB%9E%E8%B5%9B%E6%A8%A1%E6%8B%9F%E6%B5%8B%E8%AF%95%E4%B8%80.pdf) · [PDF 4](https://etherealnymph.github.io/web-education/math-competition/docs/%E6%95%B0%E5%AD%A6%E7%AB%9E%E8%B5%9B%E6%A8%A1%E6%8B%9F%E6%B5%8B%E8%AF%95%E5%9B%9B.pdf) · [PDF 5](https://etherealnymph.github.io/web-education/math-competition/docs/%E6%95%B0%E5%AD%A6%E7%AB%9E%E8%B5%9B%E6%A8%A1%E6%8B%9F%E6%B5%8B%E8%AF%95%E4%BA%94.pdf) · [PDF 6](https://etherealnymph.github.io/web-education/math-competition/docs/%E6%95%B0%E5%AD%A6%E7%AB%9E%E8%B5%9B%E6%A8%A1%E6%8B%9F%E9%A2%98%E5%85%AD.pdf)

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/math-competition/web/"><img src="docs/screenshot.png" alt="大学生数学竞赛 · 界面预览" width="860"></a><br>
  <sub>大学生数学竞赛 · 界面预览</sub>
</p>

## 从这里开始

先按专题选题，独立做完再展开解答。放映页按 M 查看目录，也可以下载四份模拟卷离线练习。

[第 28 题](https://etherealnymph.github.io/web-education/math-competition/web/#p028) · [放映快捷键](web/README_cn.md) · [原项目说明](README_CN.md)

<details>
<summary>详细说明、操作与工程结构</summary>

## 项目简介

全部内容来自 22 个场次、295 张照片，去重后整理为 208 道题。放映页把它们做成 230 页幻灯片，用 KaTeX 排版公式，附完整解答与评注，既能自己复习也能直接当课件放。

## 功能

- 295 张照片、22 个场次，去重后得到 208 道题（254 条页面记录）。
- 230 页放映内容，含 KaTeX 题面、完整解答、评注与原照片链接。
- 快捷键：→/空格下一题、← 上一题、M 目录、O 总览、G 跳题号、T 评注、D 主题、F 全屏。
- 24 个分区（含模拟卷）；每道题都有可分享的锚点，例如 `#p028`。
- 复习文档包含赛制、考点分布、8 周计划、14 天冲刺与公式速查。
- 完全离线；`index.html` 与 `vendor/katex/` 必须放在同一目录。

## 项目结构

```text
math-competition/
├─ web/index.html            # projector entry (230 slides)
├─ web/README_cn.md             # slide shortcuts and usage
├─ 00_照片时间排序清单.md      # photo timeline
├─ 01_题目全集.md              # all 208 problems + solutions
├─ 02_大学生数学竞赛复习文档.md  # revision plan
├─ docs/                     # mock papers, photos and screenshot
├─ _work/                    # rename map and intermediate artefacts
└─ README_CN.md / README_EN.md / README_CN.md
```

## 边界与说明

- 有 34 张照片偏模糊 / 反光，题面中不确定的字符用 `[?]` 标注，建议对照原图复核。

</details>

<a name="children"></a>

## 子项目与独立入口

| 项目 | 用途 | README | 入口 |
| --- | --- | --- | --- |
| **University Mathematics Competition · 工程工具** | 根据脚本名称找到资源准备、构建与检查入口。运行前核对输入文件和输出目录。 | [中文](_work/README_cn.md) · [EN](_work/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/math-competition/_work) |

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

[↑ 回到顶部](#top)
