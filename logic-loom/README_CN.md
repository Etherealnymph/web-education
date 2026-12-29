<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/logic-loom/"><img src="../.github/readme/guanlan.svg" alt="逻辑织机" width="106"></a>
</p>

<h1 align="center">逻辑织机</h1>

<p align="center">
  <strong>从一个 NAND 门搭到能执行程序的 LL-8 处理器。</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/logic-loom/"><img src="../.github/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/logic-loom/"><img src="https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-%E8%A7%81%E8%AF%B4%E6%98%8E-8653a4" alt="见说明"></a>
</p>

<div align="center">

[本仓目录](../README_CN.md) &nbsp;·&nbsp; [四站总览](https://github.com/Etherealnymph/web-projects/blob/main/README_CN.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [工程文件](https://github.com/Etherealnymph/web-education/tree/main/logic-loom) &nbsp;·&nbsp; [子项目](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/logic-loom/"><img src="docs/screenshot.png" alt="逻辑织机 · 界面预览" width="860"></a><br>
  <sub>逻辑织机 · 界面预览</sub>
</p>

## 从这里开始

先用 NAND 接出反相器，用输入组合验证输出。把通过测试的模块存起来，搭半加器时继续用。

[原项目说明](README.md) · [芯片工作台](https://etherealnymph.github.io/web-projects/portal/workbench.html)

<details>
<summary>详细说明、操作与工程结构</summary>

## 项目简介

二十个关卡从第一根导线一路搭到 LL-8 CPU，另有自由实验台。编辑器会检查位宽、驱动与组合环路，因此通过验证的电路确实具备它所模拟的硬件行为。

## 功能

- 20 关：连线 → 用 NAND 合成 NOT/AND/OR/XOR → 半加 / 全加 → MUX/DEMUX/奇偶 → 8 位 ALU → PC → 指令译码 → LL-8 CPU。
- SVG 网表编辑器：拖动、平移缩放、按端口连线、删除、撤销 / 重做；输入端单驱动、输出可扇出，并检查位宽与组合环路。
- 实时信号、二进制输出、真值表，以及失败时给出的反例。
- 同步时钟语义：寄存器与 RAM 在边沿同时更新；清零优先于使能。
- 芯片库可保存可复用的组合子电路，并检查递归与缺失依赖。
- 每关自动保存、工程 JSON 导入导出、键盘操作与减少动态效果支持。

## 项目结构

```text
logic-loom/
├─ index.html
├─ app.js                 # editor and level UI
├─ engine.js              # netlist evaluation and timing semantics
├─ levels.js              # 20 level definitions
├─ storage.js             # local saves and project files
├─ style.css
├─ docs/screenshot.png
├─ tests/                 # node:test engine suites
└─ package.json
```

原详细说明：[工程参考 · Implementation notes](README.md#reference)。

## 边界与说明

- 连线上的虚线动画只是信号状态的视觉提示，不是模拟的物理传播延迟。

</details>

<a name="children"></a>

## 子项目与独立入口

| 项目 | 用途 | README | 入口 |
| --- | --- | --- | --- |
| **Logic Loom · 验证与回归<br>`tests`** | 按文件名查找界面、交互或数据验证用例，结合所属工程的运行说明查看测试前提。 | [中文](tests/README_cn.md) · [EN](tests/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/logic-loom/tests) |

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
