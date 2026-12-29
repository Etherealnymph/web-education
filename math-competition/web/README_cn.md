<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/math-competition/web/"><img src="https://raw.githubusercontent.com/Etherealnymph/web-projects/main/portal/assets/downloads/paper.png" alt="数学竞赛 · 一题一屏" width="106"></a>
</p>

<h1 align="center">数学竞赛 · 一题一屏</h1>

<p align="center">
  <strong>把 230 页竞赛内容变成可翻页、可检索的课堂放映稿。</strong>
</p>

<p align="center">
  <a href="README_cn.md"><img src="../../.github/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_en.md"><img src="../../.github/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/math-competition/web/"><img src="../../.github/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://github.com/Etherealnymph/web-projects/releases"><img src="https://img.shields.io/github/downloads/Etherealnymph/web-projects/total?color=13866f" alt="主站 Releases 总下载量"></a>
  <a href="https://etherealnymph.github.io/web-education/math-competition/web/"><img src="https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-%E8%A7%81%E8%AF%B4%E6%98%8E-8653a4" alt="见说明"></a>
</p>

<div align="center">

[本仓目录](../../README_CN.md) &nbsp;·&nbsp; [四站总览](https://github.com/Etherealnymph/web-projects/blob/main/README_CN.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [工程文件](https://github.com/Etherealnymph/web-education/tree/main/math-competition/web) &nbsp;·&nbsp; [下载文件](#packages) &nbsp;·&nbsp; [子项目](#children) · [⭐ Star](#stars)

</div>

<a name="packages"></a>

## 下载

[PDF 1](https://etherealnymph.github.io/web-education/math-competition/docs/%E6%95%B0%E5%AD%A6%E7%AB%9E%E8%B5%9B%E6%A8%A1%E6%8B%9F%E6%B5%8B%E8%AF%95%E4%B8%80.pdf) · [PDF 4](https://etherealnymph.github.io/web-education/math-competition/docs/%E6%95%B0%E5%AD%A6%E7%AB%9E%E8%B5%9B%E6%A8%A1%E6%8B%9F%E6%B5%8B%E8%AF%95%E5%9B%9B.pdf) · [PDF 5](https://etherealnymph.github.io/web-education/math-competition/docs/%E6%95%B0%E5%AD%A6%E7%AB%9E%E8%B5%9B%E6%A8%A1%E6%8B%9F%E6%B5%8B%E8%AF%95%E4%BA%94.pdf) · [PDF 6](https://etherealnymph.github.io/web-education/math-competition/docs/%E6%95%B0%E5%AD%A6%E7%AB%9E%E8%B5%9B%E6%A8%A1%E6%8B%9F%E9%A2%98%E5%85%AD.pdf)

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/math-competition/web/"><img src="../docs/screenshot.png" alt="数学竞赛 · 一题一屏 · 界面预览" width="860"></a><br>
  <sub>数学竞赛 · 一题一屏 · 界面预览</sub>
</p>

## 从这里开始

按 F 全屏，用 G 跳到指定题号，T 展开评注与照片。把 #p028 放在网址末尾，就能分享第 28 题。

[原项目说明](#reference)

<a name="children"></a>

## 子项目与独立入口

| 项目 | 用途 | README | 入口 |
| --- | --- | --- | --- |
| **竞赛公式排版<br>`web/vendor/katex`** | 放映页通过本地 KaTeX 渲染题目和解答中的公式。 | [中文](vendor/katex/README_cn.md) · [EN](vendor/katex/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/math-competition/web/vendor/katex) |

<a name="reference"></a>

<details>
<summary>工程详解与使用记录</summary>

把 `../01_题目全集.md` 的 **230 道题**做成**一题一屏**的全屏放映页，可直接当 PPT 用。

> 其中 22 题来自 `../docs/`：4 份模拟卷 PDF（卷一／四／五／六）与「全国赛非数学类·模拟检测卷第三套」的 18 张长图；
> 目录页（`M`）里这些都带「模拟卷」标识。

## 打开方式

双击 `index.html`（用 Chrome / Edge / Firefox 均可）。

- **必须保持 `index.html` 与 `vendor/` 文件夹在同一目录**（公式字体在 `vendor/katex/` 里）。
- 完全离线：不联网也能渲染公式（KaTeX 已随包内置）。
- 想看某一题，可在地址后加 `#p028` 这样的锚点，例如
  `index.html#p028`，可直接定位并分享。

## 快捷键

| 键 | 作用 |
|:--|:--|
| `→` `Space` | 下一题 |
| `←` | 上一题 |
| `↓` `↑` `PgDn` `PgUp` | 内容较长时先滚动，滚到底再翻页 |
| `Home` / `End` | 第一题 / 最后一题 |
| `F` | 全屏 / 退出全屏（也可用 F11） |
| `M` | **目录**：24 个分区一览（模拟卷一/三/四/五/六、模拟检测卷·第三套均有标识），点一行跳到该区第一题 |
| `O` | 题目总览（可按题号、关键字筛选，点卡片跳转） |
| `G` | 输入题号跳转（`28` 或 `P028`） |
| `T` | 展开本题的**评注 / 课堂板书 / 备注 / 原始照片** |
| `D` | 深色 / 浅色主题 |
| `+` `-` `0` | 放大 / 缩小当前题字号，`0` 复位 |
| `P` | 排版全部题目并调用打印（可「另存为 PDF」当讲义） |
| `!` | 全文公式自检（统计未识别公式数，正常为 0） |
| `Esc` | 关闭浮层 |
| `?` | 快捷键帮助 |

鼠标：底部按钮翻页；屏幕左右边缘可点击翻页；内容未溢出时滚轮也能翻页。
手机 / 平板：左右滑动翻页。

## 版式说明

- **一题一屏**：上方是题目（左侧红杠），有答案的题给出「答案」条，下面是「完整解答」。
- 顶栏左侧显示「分区号 · 分区名」（如 `23 · 模拟卷六（模拟测试六）`），右侧是题号徽标。
- 字号**自动适配**：内容少的题自动放大（投影友好），内容长的缩到 14.5px 为止，
  再长则出现「↕ 可滚动」提示，底部有渐隐提示，用 `↓`/滚轮继续看。
- 步骤小标题（`**一、上界.**` 这类）渲染成主题色小标题，便于快速抓结构。

## 重新生成

数据来自 `../01_题目全集.md`。改了 Markdown 之后，在 `math-competition/` 目录下运行：

```bash
python _work/build_web.py
```

会重新生成 `web/index.html`（并刷新 `web/vendor/katex/`）。
生成脚本依赖本机 VS Code 的 Marp 扩展里自带的 KaTeX 字体（路径写在脚本顶部 `KATEX_SRC`），
若换了机器，把该路径改成本地 `katex/dist` 即可。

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
