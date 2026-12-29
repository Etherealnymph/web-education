<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/circuit-lab/"><img src="../.github/readme/guanlan.svg" alt="观澜电路" width="106"></a>
</p>

<h1 align="center">观澜电路</h1>

<p align="center">
  <strong>在浏览器里改一只电阻，观察真实 ngspice 算出的波形。</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/circuit-lab/"><img src="../.github/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/circuit-lab/"><img src="https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-%E8%A7%81%E8%AF%B4%E6%98%8E-8653a4" alt="见说明"></a>
</p>

<div align="center">

[本仓目录](../README_CN.md) &nbsp;·&nbsp; [四站总览](https://github.com/Etherealnymph/web-projects/blob/main/README_CN.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [工程文件](https://github.com/Etherealnymph/web-education/tree/main/circuit-lab) &nbsp;·&nbsp; [子项目](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/circuit-lab/"><img src="docs/screenshot.png" alt="观澜电路 · 界面预览" width="860"></a><br>
  <sub>观澜电路 · 界面预览</sub>
</p>

## 从这里开始

从 RC 案例开始，运行一次瞬态分析。把电阻改为原来的两倍，用上一次的虚线对照充电曲线。

[原项目说明](#reference) · [芯片工作台](https://etherealnymph.github.io/web-projects/portal/workbench.html)

<details>
<summary>详细说明、操作与工程结构</summary>

## 项目简介

观澜电路把原理图编辑器、网表编辑器和波形观察窗接到真实的 ngspice 46 WebAssembly 引擎上。模型与文件都留在本机：计算在 Web Worker 内完成，运行时不访问任何第三方 CDN。

## 功能

- 30 个内置案例：分压、电桥、RC/RL/RLC、整流、电流镜、差分对、运放、环振 / LC 振荡、PLL 滤波与变压器。
- 拖动器件布局、点选引脚连线、修改参数与节点名、增删器件、编辑原始网表、撤销 / 重做。
- 可导入 `.cir/.sp/.spice/.net` 网表、`.lib/.mod/.inc` 模型，以及 LTspice `.asy` 符号和带引用符号的 `.asc` 原理图。
- 支持 OP、TRAN、AC、DC 分析；波形取样、AC 幅度 / 相位、以虚线对照上一次结果，并可导出完整复数 CSV。
- 全部在浏览器内完成：模型与文件在 Worker 中本地处理，运行时不依赖第三方 CDN。

## 项目结构

```text
circuit-lab/
├─ index.html
├─ js/                     # editor, netlist, analysis and waveform modules
├─ style.css
├─ vendor/                 # ngspice 46 WebAssembly + worker
├─ examples/               # example projects and models
├─ tools/                  # conversion helpers (.asc/.asy → netlist)
├─ docs/screenshot.png
└─ tests/                  # node:test + browser smoke tests
```

原详细说明：[工程参考 · Implementation notes](#reference)。

## 边界与说明

- 通用器件模型仅用于教学。真实设计需要获得授权的工艺模型。

</details>

<a name="children"></a>

## 子项目与独立入口

| 项目 | 用途 | README | 入口 |
| --- | --- | --- | --- |
| **Guanlan Circuit Lab · 运行库** | 核对本地依赖的入口、版本与许可说明。 | [中文](vendor/README_cn.md) · [EN](vendor/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/circuit-lab/vendor) |
| **Guanlan Circuit Lab · 示例数据** | 从样例文件理解工程使用的数据格式。 | [中文](examples/README_cn.md) · [EN](examples/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/circuit-lab/examples) |
| **Guanlan Circuit Lab · 工程工具<br>`tools`** | 根据脚本名称找到资源准备、构建与检查入口。运行前核对输入文件和输出目录。 | [中文](tools/README_cn.md) · [EN](tools/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/circuit-lab/tools) |
| **Guanlan Circuit Lab · 验证与回归<br>`tests`** | 按文件名查找界面、交互或数据验证用例，结合所属工程的运行说明查看测试前提。 | [中文](tests/README_cn.md) · [EN](tests/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/circuit-lab/tests) |
| **观澜电路 · 电路编辑与仿真** | 从原理图到 SPICE 描述，查看后台线程如何调用计算引擎。 | [中文](js/README_cn.md) · [EN](js/README_en.md) | [打开](https://etherealnymph.github.io/web-education/circuit-lab/) |

<a name="reference"></a>

<details>
<summary>工程参考与历史实现 · Implementation notes</summary>

# 观澜电路 · Circuit Lab

纯静态电路仿真工作台，在浏览器 Worker 内运行真实 **ngspice 46 WebAssembly**。模型与文件在本机处理，运行时没有第三方 CDN 依赖。用 HTTP 服务打开 `circuit-lab/index.html`，GitHub Pages 可直接托管。

## 使用

从 30 个内置案例开始，或导入自己的工程。可拖动器件布局、点选引脚连接网络、修改节点与参数、添加/删除器件、编辑原始网表、撤销/重做。右侧选择 OP、TRAN、AC 或 DC，点击运行。支持波形取样、AC 幅度/相位、前一次结果虚线对照和完整复数 CSV 导出。

涵盖分压、电桥、分流、RC/RL/RLC、低通/高通/谐振/陷波、二极管、整流/保持、BJT/MOS 放大、电流镜、反相器、差分对、运放、积分器、环振、LC 振荡、PLL 滤波、PTAT、子电路和变压器。通用器件模型用于教学。

## 文件支持

| 输入 | 行为 |
| --- | --- |
| `.cir .sp .spice .net` | ngspice 网表，可选为运行入口 |
| `.lib .mod .inc` | 作为工程文件导入，由 `.include/.lib` 引用 |
| `.asy` | LTspice 文本符号的线段、矩形、圆、引脚、SpiceOrder 与属性解析，可查看并放置编号端口实例 |
| `.asc` | 与全部引用 `.asy` 一起导入，转换导线、FLAG、R/M 方向、器件属性与 SPICE TEXT 为网表 |
| `.theme.json` | 七种可替换界面颜色，格式见 examples/paper.theme.json |
| 工程 `.json` | 完整文件、设置、符号与布局的导出/恢复 |

标准 SPICE 文件的首行默认按标题处理；无标题器件片段需取消右侧相应选项，避免第一只器件被视为标题。导入时读取最后一条 `.op/.tran/.ac/.dc` 作为当前分析，多个分析可在面板中分别运行。

文件夹导入保留目录结构。ASC 导线在端点或引脚处连接，纯交叉线不自动相连。转换后应核查节点与引脚顺序。examples/ 提供可复现的 ASC+ASY 分压器及样式样本。

原始 `.control/.endc` 需要移除，分析通过右侧面板设置。加密厂商模型、动态库/OSDI、Spectre 原生语法、KiCad 原生原理图、LTspice 专有行为器件、任意 CSS 样式文件尚未提供兼容转换。支持范围内的图形仍是顶层连接表示，复杂模型以完整网表为仿真依据。符号图形本身不会替代器件模型。

## 保存与互通

当前工程自动保存至本机 IndexedDB。存储失败会显示错误，导出工程仍可备份。浏览器清理会丢失本机保存，建议定期导出。最多 100 个文件，单文件 5 MB、工程 15 MB，结果 48 MB，最多读取 100000 点/1000 变量，单次运行 45 秒。

“记入札记”把当前网表、分析类型与运行状态交给 `../silicon-notes/`，由用户确认保存。`../analog-atlas/` 可发送设计网表，本页会展示待接收提示。交接不包含工艺库，私有模型仍需本机显式导入。

## 验证与引擎

`node --test circuit-lab/tests/*.test.mjs` 会真实运行全部内置案例，并检查分压、带负载分压、RC 解析解、AC 复数幅相、嵌套模型引用和 ASC 引脚转换。输入边界、路径、主题、符号和截断结果有独立检查。

参考引擎使用固定 npm 包。可重复的封装修改与许可证见 vendor/README_cn.md。初次加载引擎约 7.2 MB，后续运行复用浏览器资源缓存，每次仿真的运行状态彼此隔离。

[ngspice 官方文档](https://ngspice.sourceforge.io/docs.html) · [交互参考 CircuitJS](https://github.com/sharpie7/circuitjs1)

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
