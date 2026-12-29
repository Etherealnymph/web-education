<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/semiconductor-devices/"><img src="../.github/readme/guanlan.svg" alt="半导体物理与器件" width="106"></a>
</p>

<h1 align="center">半导体物理与器件</h1>

<p align="center">
  <strong>从一张特性曲线出发，回查器件参数与解题过程。</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/semiconductor-devices/"><img src="../.github/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/semiconductor-devices/"><img src="https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-%E8%A7%81%E8%AF%B4%E6%98%8E-8653a4" alt="见说明"></a>
</p>

<div align="center">

[本仓目录](../README_CN.md) &nbsp;·&nbsp; [四站总览](https://github.com/Etherealnymph/web-projects/blob/main/README_CN.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [工程文件](https://github.com/Etherealnymph/web-education/tree/main/semiconductor-devices) &nbsp;·&nbsp; [子项目](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/semiconductor-devices/"><img src="docs/screenshot.png" alt="半导体物理与器件 · 界面预览" width="860"></a><br>
  <sub>半导体物理与器件 · 界面预览</sub>
</p>

## 从这里开始

选一道 PN 结或 MOSFET 读图题，先估计典型读数，再看答案与知识点。标出自己判断工作区时用到的线索。

[原项目说明](README.md)

<details>
<summary>详细说明、操作与工程结构</summary>

## 项目简介

把本学期全部题目汇总到一起：210 个基础练习小问与 31 道作业大题，每题给出答案、完整解答、关联知识点与评析。公式使用随包 KaTeX 渲染，断网也能复习。

## 功能

- 69 页、16 个分区：常用参数、复习要点、作业一至六、24 个练习组（210 个小问）与附录。
- 每题都有答案、完整解答、关联知识点与评析；图题给出读图方法与典型读数。
- 离线 KaTeX 渲染——`index.html`、`data/` 与 `vendor/` 必须保持在同一目录。
- 快捷键：A 遮住答案自测、O 总览、M 内容地图、D 主题、End 跳到必背结论、Home 返回。
- 28 条易错清单与 20 条必背结论，供考前十分钟快速过一遍。
- 支持可分享的页面锚点，例如 `index.html#p040`。

## 项目结构

```text
semiconductor-devices/
├─ index.html              # one-page-per-question viewer
├─ data/                   # question bank (KaTeX-ready JS data)
├─ vendor/katex/           # bundled formula rendering
├─ docs/screenshot.png
└─ README.md / README_EN.md / README_CN.md
```

原详细说明：[工程参考 · Implementation notes](README.md#reference)。

## 边界与说明

- 原卷没有答案，这里的解答是为复习补齐的，建议与课程材料对照。

</details>

<a name="children"></a>

## 子项目与独立入口

| 项目 | 用途 | README | 入口 |
| --- | --- | --- | --- |
| **器件习题公式排版<br>`vendor/katex`** | 查阅半导体题目放映页随附的公式排版资源。 | [中文](vendor/katex/README_cn.md) · [EN](vendor/katex/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/semiconductor-devices/vendor/katex) |
| **半导体物理与器件 · 器件课程资料** | 按章节编号查找器件课程的原始页面数据，在课程网站对照阅读。 | [中文](data/README_cn.md) · [EN](data/README_en.md) | [打开](https://etherealnymph.github.io/web-education/semiconductor-devices/) |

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
