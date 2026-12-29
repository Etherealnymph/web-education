<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/bilingual-dictionary/"><img src="../.github/readme/guanlan.svg" alt="中英专业词典" width="106"></a>
</p>

<h1 align="center">中英专业词典</h1>

<p align="center">
  <strong>从一个缩写找到电子、电气和计算机专业语境里的词义。</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/bilingual-dictionary/"><img src="../.github/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/bilingual-dictionary/"><img src="https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-%E8%A7%81%E8%AF%B4%E6%98%8E-8653a4" alt="见说明"></a>
</p>

<div align="center">

[本仓目录](../README_CN.md) &nbsp;·&nbsp; [四站总览](https://github.com/Etherealnymph/web-projects/blob/main/README_CN.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [工程文件](https://github.com/Etherealnymph/web-education/tree/main/bilingual-dictionary) &nbsp;·&nbsp; [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/bilingual-dictionary/"><img src="docs/screenshot.png" alt="中英专业词典 · 界面预览" width="860"></a><br>
  <sub>中英专业词典 · 界面预览</sub>
</p>

## 从这里开始

用中英文分别检索同一个术语，按领域和词性筛选。对照相关词，再听英美两种发音。

[原项目说明](README_CN.md)

<details>
<summary>详细说明、操作与工程结构</summary>

## 项目简介

词典把常用核心词汇和电子工程 / IC 专业术语放在一起：详细中英对照释义、词形变化与相关词、例句、美式 / 英式音标与真人发音。星标词条的例句取自电影台词或名人名言，并注明出处。

## 功能

- 1,684 个主词条、4,711 个变形 / 相关词、479 个专业领域词条、48 条名言 / 台词，以及美式 / 英式双发音。
- 支持英文或中文检索，按词性和领域（数字、模拟、器件工艺、EDA、嵌入式、电源）筛选。
- 词形变化可点击跳转同族词，支持随机查词复习。
- 完全离线：直接打开 `index.html`，词库按需从本地数据分片加载。
- 数据校验脚本与冒烟测试保证发布前各分片一致。

## 项目结构

```text
bilingual-dictionary/
├─ index.html
├─ data-common-1.js … data-common-13.js   # shared core vocabulary
├─ data-eecs.js                           # EE / IC terminology
├─ data-validator.js                      # entry-schema validation
├─ smoke-test.js                          # Node smoke test
├─ docs/                                  # notes + screenshot
└─ README_CN.md / README_EN.md / README_CN.md
```

## 边界与说明

- 发音使用浏览器内置的语音合成，音质取决于操作系统。

</details>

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
