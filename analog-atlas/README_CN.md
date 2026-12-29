<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/analog-atlas/"><img src="favicon.svg" alt="硅海图谱" width="106"></a>
</p>

<h1 align="center">硅海图谱</h1>

<p align="center">
  <strong>把振荡器、基准源和锁相环放在同一张拓扑图谱上。</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/analog-atlas/"><img src="../.github/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/analog-atlas/"><img src="https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-%E8%A7%81%E8%AF%B4%E6%98%8E-8653a4" alt="见说明"></a>
</p>

<div align="center">

[本仓目录](../README_CN.md) &nbsp;·&nbsp; [四站总览](https://github.com/Etherealnymph/web-projects/blob/main/README_CN.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [工程文件](https://github.com/Etherealnymph/web-education/tree/main/analog-atlas) &nbsp;·&nbsp; [子项目](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/analog-atlas/"><img src="docs/screenshot.png" alt="硅海图谱 · 界面预览" width="860"></a><br>
  <sub>硅海图谱 · 界面预览</sub>
</p>

## 从这里开始

先对照两种环形振荡器的拓扑与参数，选定一组设计值后导出网表。

[原项目说明](README.md) · [芯片工作台](https://etherealnymph.github.io/web-projects/portal/workbench.html)

<details>
<summary>详细说明、操作与工程结构</summary>

## 项目简介

硅海图谱把九种解析式模拟拓扑变成可探索的设计空间。拖动一个参数，频率、延迟、功耗、增益与相位裕度会在浏览器内重新计算，并用权衡与局部敏感性图说明这次改动的代价。

## 功能

- 九种拓扑：CMOS 环振、电流饥饿环振、交叉耦合 LC、恒流张弛、带隙、PTAT、CTAT、β 倍增基准与 Type-II 电荷泵 PLL。
- 拓扑浏览器支持分类筛选、搜索、原创原理图，以及最多四项设计的并排对比。
- 带单位的参数滑块、目标反算、81 点真实重算扫描，以及权衡与局部敏感性图。
- PLL 工作台：C₁∥(R+C₂) 无源滤波器综合、开环增益与相位、闭环相位传递、RK4 相位阶跃响应，并给出超调与 2% 稳定时间。
- 可导出 SPICE 网表、扫描 CSV 与 JSON 设计快照；支持明暗主题、键盘图表读数与手机布局。
- 通过同源 `ethereal.workspace.handoff.v1` 把通用教学网表交给观澜电路，资料不会上传。

## 项目结构

```text
analog-atlas/
├─ index.html              # entry, native ES modules, no build step
├─ app.mjs                 # UI shell and routing
├─ catalog.mjs             # topology registry
├─ models.mjs              # the nine analytical models
├─ netlists.mjs            # SPICE netlist generation
├─ chart-scale.mjs
├─ process.schema.json     # process-configuration schema
├─ style.css / favicon.svg
├─ examples/               # teaching process + example design snapshots
├─ docs/screenshot.png
└─ tests/                  # node:test suites for models and UI
```

原详细说明：[工程参考 · Implementation notes](README.md#reference)。

## 边界与说明

- 没有载入任何代工厂 PDK。`tsmc180nmrf` 只是预留的接入目标；默认供电、µnCox、阈值与温度系数是教学参数，不是工艺数据。
- 用户提供的工艺配置会标记为 `mode: user-supplied`，只表示由用户提供，不代表已验证或已授权。

</details>

<a name="children"></a>

## 子项目与独立入口

| 项目 | 用途 | README | 入口 |
| --- | --- | --- | --- |
| **Analog Atlas · 示例数据** | 从样例文件理解工程使用的数据格式。 | [中文](examples/README_cn.md) · [EN](examples/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/analog-atlas/examples) |
| **Analog Atlas · 验证与回归<br>`tests`** | 按文件名查找界面、交互或数据验证用例，结合所属工程的运行说明查看测试前提。 | [中文](tests/README_cn.md) · [EN](tests/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/analog-atlas/tests) |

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
