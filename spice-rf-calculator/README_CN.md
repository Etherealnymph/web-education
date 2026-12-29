<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/spice-rf-calculator/spice-rf-calculator.html"><img src="../.github/readme/guanlan.svg" alt="SPICE RF 器件计算器" width="106"></a>
</p>

<h1 align="center">SPICE RF 器件计算器</h1>

<p align="center">
  <strong>从工作点一路看到小信号、射频与噪声参数。</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/spice-rf-calculator/spice-rf-calculator.html"><img src="../.github/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/spice-rf-calculator/spice-rf-calculator.html"><img src="https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-%E8%A7%81%E8%AF%B4%E6%98%8E-8653a4" alt="见说明"></a>
</p>

<div align="center">

[本仓目录](../README_CN.md) &nbsp;·&nbsp; [四站总览](https://github.com/Etherealnymph/web-projects/blob/main/README_CN.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [工程文件](https://github.com/Etherealnymph/web-education/tree/main/spice-rf-calculator) &nbsp;·&nbsp; [子项目](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/spice-rf-calculator/spice-rf-calculator.html"><img src="docs/screenshot.png" alt="SPICE RF 器件计算器 · 界面预览" width="860"></a><br>
  <sub>SPICE RF 器件计算器 · 界面预览</sub>
</p>

## 从这里开始

选定器件尺寸和温度，记录默认工艺角的结果。只切换工艺角，对照工作点和小信号参数。

[原项目说明](README_CN.md) · [芯片工作台](https://etherealnymph.github.io/web-projects/portal/workbench.html)

<details>
<summary>详细说明、操作与工程结构</summary>

## 项目简介

选择器件与工艺角，设定尺寸和偏置，就能在浏览器里读出工作点、小信号参数与 RF 指标。计算引擎按 BSIM3v3 实现，并解析 `rf018.scs` 的 Spectre 段落。

## 功能

- 8 种器件、24 个工艺角，可调温度、VDD 与几何尺寸。
- 七个页签：工作点、设计反算（W/Vgs/L）、gm/Id 设计曲线、小信号 / RF / 噪声、电流镜与失配、运放设计、模型参数与公式。
- 给出 Vth、Vov、Vdsat、Id、gm、gds、gm·ro、gmbs、Leff/Weff、Cgg 与 fT，并判定工作区。
- 解析 `rf018.scs` 的 Spectre 段落与 BSIM3v3.24 参数；引擎按 Eldo Device Equations Manual 实现。
- 支持每指宽度与倍数（nf、m），便于按版图定尺寸。
- 纯本地文件：无需服务端，也无需构建。

## 项目结构

```text
spice-rf-calculator/
├─ spice-rf-calculator.html   # entry
├─ spice-models.js            # model data / parameter tables
├─ spice-engine.js            # BSIM3v3 equations
├─ spice-ui.js                # controls and readouts
├─ spice-device.js            # device and corner selection
├─ spice-app.js               # tabs and wiring
├─ spice-tool.css
└─ docs/screenshot.png
```

## 边界与说明

- 模型参数属于其来源模型卡。再次分发前请确认授权；计算结果仅供估算与教学。

</details>

<a name="children"></a>

## 子项目与独立入口

| 项目 | 用途 | README | 入口 |
| --- | --- | --- | --- |
| **RF 计算器 · 独立页** | 在同一温度下切换工艺角，记录器件和射频参数的变化。 | [中文](guides/calculator/README_cn.md) · [EN](guides/calculator/README_en.md) | [打开](https://etherealnymph.github.io/web-education/spice-rf-calculator/spice-rf-calculator.html) |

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
