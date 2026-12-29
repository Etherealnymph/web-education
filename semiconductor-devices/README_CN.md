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

[原项目说明](#reference)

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
└─ README_CN.md / README_EN.md / README_CN.md
```

原详细说明：[工程参考 · Implementation notes](#reference)。

## 边界与说明

- 原卷没有答案，这里的解答是为复习补齐的，建议与课程材料对照。

</details>

<a name="children"></a>

## 子项目与独立入口

| 项目 | 用途 | README | 入口 |
| --- | --- | --- | --- |
| **器件习题公式排版<br>`vendor/katex`** | 查阅半导体题目放映页随附的公式排版资源。 | [中文](vendor/katex/README_cn.md) · [EN](vendor/katex/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/semiconductor-devices/vendor/katex) |
| **半导体物理与器件 · 器件课程资料** | 按章节编号查找器件课程的原始页面数据，在课程网站对照阅读。 | [中文](data/README_cn.md) · [EN](data/README_en.md) | [打开](https://etherealnymph.github.io/web-education/semiconductor-devices/) |

<a name="reference"></a>

<details>
<summary>工程参考与历史实现 · Implementation notes</summary>

# 半导体物理 · 期末总复习（一页一题式放映）

把本学期的**全部题目**（期末复习要点 9 条 × 基础练习 210 个小问 × 作业一～六 31 道大题）汇总成一个
**一页一屏、可离线放映**的复习页：每题给出 **答案 / 解答 / 关联知识点 / 评析**，另附**常用物理参数**与**考前速查**。

> 原卷（`基础练习.pdf`）只有题面、没有答案；六次作业里的部分小问只画了图没写数——
> **这次全部补齐**，并对图题给出读图方法与典型读数。

## 打开方式

双击 `index.html`（Chrome / Edge / Firefox 均可）。

- **必须保持 `index.html` 与 `vendor/`、`data/` 两个文件夹在同一目录**：`vendor/katex/` 是公式字体，`data/*.js` 是题目数据。
- 完全离线：不联网也能渲染公式（KaTeX 已随包内置）。
- 想直接看某一页，可在地址后加锚点，例如 `index.html#p040`（对应作业五第 2 题）。

## 页面结构（共 69 页 / 16 个分区）

| 分区 | 内容 | 页码 |
|:--|:--|:--|
| 0 | 导读：怎么用、符号与数值约定 | P001 |
| 1 | **常用物理参数**：普适常数、Si/Ge/GaAs 材料参数、SiO₂ 与金属功函数、公式总表、判据与速查 | P002–P005 |
| 2 | **期末复习要点**：按复习提纲的 9 条拆成 8 页（要点 → 必背结论 → 常考题型 → 对应题号） | P006–P013 |
| 3–8 | **作业一～六**：31 道大题全解（晶体结构、能带与有效质量、热平衡载流子、输运与复合、金半接触、MIS） | P014–P044 |
| 9–14 | **基础练习**：按章节分成 24 个题组、210 个小问，逐题给答案与知识点 | P045–P067 |
| 15 | **附录**：28 条易错清单 + 二十条必背结论（考前 10 分钟看这几页） | P068–P069 |

每页的固定版式：`题目 → 答案 → 解答 → 关联知识点（标签）→ 评析`。

## 快捷键

| 键 | 作用 |
|:--|:--|
| `→` `Space` | 下一页 |
| `←` | 上一页 |
| `↓` `↑` `PgDn` `PgUp` | 内容较长时先滚动，滚到底再翻页 |
| `Home` / `End` | 第一页 / 最后一页 |
| `M` | **目录**（16 个分区一览，点一行跳转） |
| `O` | **总览**（可按「肖特基 / 有效质量 / 迁移率 / 复合 …」筛选，回车跳第一个） |
| `G` | 输入页码跳转（`40` 或 `P040`） |
| `A` | **自测模式**：把答案与解答模糊掉，鼠标移上去才显示（复习时先自己想） |
| `D` | 深色 / 浅色主题 |
| `F` | 全屏 |
| `+` `-` `0` | 放大 / 缩小字号、复位 |
| `P` | 排版全部并调用打印（可「另存为 PDF」当讲义） |
| `!` | 全文公式自检（正常显示「未识别 0 处」） |
| `?` | 快捷键帮助 |
| `Esc` | 关闭浮层 |

鼠标：底部按钮翻页；屏幕左右边缘可点击翻页；内容未溢出时滚轮也能翻页。手机 / 平板可左右滑动。

## 数据文件

题目数据按分区拆成若干 JS 文件（`window.__DATA__` 数组），改完刷新即可，无需构建：

| 文件 | 内容 |
|:--|:--|
| `data/00.js` | 导读 + 常用物理参数（4 页） |
| `data/01.js` | 期末复习要点（8 页） |
| `data/02.js` | 作业一（6 题）+ 作业二（5 题） |
| `data/03.js` | 作业三（6 题）+ 作业四（8 题） |
| `data/04.js` | 作业五（2 题）+ 作业六（4 题） |
| `data/05.js` | 基础练习 · 晶体结构与能带（5 页） |
| `data/06.js` | 基础练习 · 热平衡载流子与杂质（7 页） |
| `data/07.js` | 基础练习 · 漂移散射 / 扩散与连续性方程（4 页） |
| `data/08.js` | 基础练习 · 金半接触（4 页）/ MIS（3 页） |
| `data/10.js` | 附录（2 页） |

新增一页的写法：

```js
A.push({
  pid:P(), sec:3, secTitle:'03 · 作业一 · 晶体结构',
  label:'作业一 · 1', title:'页面标题（可用 $公式$）',
  statement:String.raw`<p>题目……</p>`,
  answer:String.raw`<p>答案……</p>`,
  solution:String.raw`<p class="lead"><b>一、…</b> 推导……</p>`,
  kp:['知识点一','知识点二'],
  comment:String.raw`<p>评析……</p>`
});
```

`String.raw` 里可以直接写 LaTeX：行内用 `$...$`，独立公式用 `$$...$$`。

## 说明

- 数值口径：`T=300 K`、`k₀T=0.0259 eV`；Si `nᵢ=1.5×10¹⁰ cm⁻³`、`E_g=1.12 eV`、`ε_r=11.9`（题给 12 时用 12）。
  不同教材的 `nᵢ`、有效质量略有差别，会让末位数字变动，不影响结论与量级。
- 个别图题（原卷附 $E\!-\!k$ 图、MIS 能带图、MOS C–V 图）在原 PDF 中无法直接取数，
  页面给出**读图方法 + 典型读数 + 与题给数值的自洽性检验**；作业六第 4 题还指出了示意图自身的不自洽之处。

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
