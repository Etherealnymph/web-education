<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/number-sense-trainer/"><img src="../.github/readme/guanlan.svg" alt="数感训练场" width="106"></a>
</p>

<h1 align="center">数感训练场</h1>

<p align="center">
  <strong>用还原算式、24 点和心算冲刺练习数感。</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/number-sense-trainer/"><img src="../.github/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/number-sense-trainer/"><img src="https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-%E8%A7%81%E8%AF%B4%E6%98%8E-8653a4" alt="见说明"></a>
</p>

<div align="center">

[本仓目录](../README_CN.md) &nbsp;·&nbsp; [四站总览](https://github.com/Etherealnymph/web-projects/blob/main/README_CN.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [工程文件](https://github.com/Etherealnymph/web-education/tree/main/number-sense-trainer) &nbsp;·&nbsp; [子项目](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/number-sense-trainer/"><img src="docs/screenshot.png" alt="数感训练场 · 界面预览" width="860"></a><br>
  <sub>数感训练场 · 界面预览</sub>
</p>

## 从这里开始

先不计时做一道还原原式，换一种思路试第二遍，再进每日挑战。记录由当前浏览器保存。

[原项目说明](README_CN.md)

<details>
<summary>详细说明、操作与工程结构</summary>

**从 1.5708 猜出 π/2，试着用四张牌凑出 24，再去山径收集 36 颗星。**

<a href="docs/screenshot.png"><img src="docs/screenshot.png" alt="数感训练场 截图" width="880"></a>

## 先玩一题

在「原式还原」里看到 `1.5708`，可以输入 `pi/2` 或点键盘上的 `π`、`/`、`2`，按回车提交。想试一试别的答案，可以在验算区输入小数、分数和函数。正式答案里请把小数写成分数。

[手机界面](docs/mobile.png) · [夜间地图](docs/trail.png) · [试听音乐和音效（WAV）](docs/preview.wav)

## 七种训练

| 模式 | 玩法 |
| --- | --- |
| 原式还原 | 每局 10 题。可选 4、6、8、10 位小数或自适应难度。与原值相差不超过显示精度的半个末位单位即通过。 |
| 比大小 | 每题 15 秒，点击较大的式子或按左右方向键。答完可对照两个式子的数值。 |
| 估数挑战 | 每局 8 题，相对误差不超过 3% 算正确。 |
| 24 点 | 每局 6 手。依次选择数牌、运算符和另一张数牌。每手都有解，可撤销、重置或查看下一步。 |
| 数轴定位 | 每局 6 题，拖动滑块或用方向键微调。提交后对照正确位置，偏差在全长 8% 以内算正确。 |
| 心算冲刺 | 选择 30、60 或 90 秒，按数字键 1 到 4 抢答，连击加分。 |
| 山径闯关 | 共 12 站，每站 5 道混合题。答对 3、4、5 题分别得 1、2、3 星。拿到 1 星即可解锁下一站。 |

- **每日挑战**按本机日期生成 5 道题。当天首次结算答对至少 3 题，额外获得 150 XP。重玩可继续练习。
- **错题重练**保留最近 60 道错题或看过答案的题。每次最多练 10 道，答对后移出错题本。
- **进度**每 1000 XP 升一级。点击头像旁的奖章查看 8 项成就，结算时可把成绩记入本机排行榜。
- **声音**在首次操作后启用。设置里可分别调节音效和营地音乐，音乐默认关闭。顶部扬声器可一键静音。
- **暂停**可点击计时器，或在输入框外按 `P`。切换训练或页面进入后台时暂停原题计时。设置里还可以减少动效，或关闭前三种模式的自动换题。

## 构建与测试

进入 `number-sense-trainer/` 后运行以下命令。构建和前两组测试使用 Node.js。浏览器测试另外需要 Python、Playwright 和本机 Google Chrome。

```sh
node build.js
node test-core.js
node --test test-puzzles.js
python test-browser.py
```

| 文件 | 用途 |
| --- | --- |
| `shell.html`、`styles.css`、`landscape.svg` | 页面、明暗主题和山景插画 |
| `core.js`、`puzzles.js` | 常数库、表达式解析、计分、分数运算与闯关出题 |
| `ui.js`、`minigames.js`、`arcade.js` | 训练流程、计时、进度与错题本 |
| `sound.js` | Web Audio 实时合成、立体声定位和音量控制 |
| `build.js` | 内联上述资源和共用的 `../courses/glossary.js`，覆盖生成 `index.html` |
| `test-core.js`、`test-puzzles.js`、`test-browser.py`、`e2e-driver.js` | 核心逻辑、题目生成、浏览器交互、音频与存档回归测试 |
| `docs/` | 实机截图和试听录音。游戏运行时无需加载这些文件。 |

## 存档与离线使用

生成的 HTML 可单独打开。请修改本目录的源码后重新构建。浏览器沿用原来的 `ns.profile.v1`、`ns.log.v1`、`ns.rank.v1` 保存进度、最近 200 条记录和排行榜。切换模式可继续当前练习，刷新后重新开局。

本地文件、网站和不同浏览器的存档相互独立。换设备前，在「记录」中导出 JSON。导入并确认后会替换当前浏览器中的数据。

</details>

<a name="children"></a>

## 子项目与独立入口

| 项目 | 用途 | README | 入口 |
| --- | --- | --- | --- |
| **数感训练场 · 界面模板** | 对照训练模式、计分区和计时控件的布局。运行时请使用构建好的首页。 | [中文](guides/shell/README_cn.md) · [EN](guides/shell/README_en.md) | [打开](https://etherealnymph.github.io/web-education/number-sense-trainer/index.html) |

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
