<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/field-drift/"><img src="art/icon.svg" alt="场海 · Field Drift" width="106"></a>
</p>

<h1 align="center">场海 · Field Drift</h1>

<p align="center">
  <strong>把正负粒子从同一点发射，看它们怎样穿过电磁场。</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/field-drift/"><img src="../.github/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/field-drift/"><img src="https://img.shields.io/badge/%E5%8F%91%E5%B8%83%E7%89%88-v2.0.0-296bd7" alt="2.0.0"></a>
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://github.com/Etherealnymph/web-projects/releases"><img src="https://img.shields.io/github/downloads/Etherealnymph/web-projects/total?color=13866f" alt="主站 Releases 总下载量"></a>
  <a href="https://etherealnymph.github.io/web-education/field-drift/"><img src="https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web%20%2B%20Windows-067998" alt="Web + Windows"></a>
  <a href="#license"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-%E8%A7%81%E8%AF%B4%E6%98%8E-8653a4" alt="见说明"></a>
</p>

<div align="center">

[本仓目录](../README_CN.md) &nbsp;·&nbsp; [四站总览](https://github.com/Etherealnymph/web-projects/blob/main/README_CN.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [工程文件](https://github.com/Etherealnymph/web-education/tree/main/field-drift) &nbsp;·&nbsp; [下载文件](#packages) &nbsp;·&nbsp; [子项目](#children) · [⭐ Star](#stars)

</div>

<a name="packages"></a>

## 下载

[ZIP](https://etherealnymph.github.io/web-projects/tools/FieldDrift-2.0.0.zip)

[ZIP SHA-256](https://etherealnymph.github.io/web-projects/tools/SHA256SUMS) · [APK / MSI SHA-256](https://etherealnymph.github.io/web-projects/portal/assets/downloads/SHA256SUMS)

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/field-drift/"><img src="docs/spatial.jpg" alt="在空间中观察电磁场" width="860"></a><br>
  <sub>在空间中观察电磁场</sub>
</p>

## 从这里开始

先固定观察截面，再叠加场线与矢量。保持初速度相同，比较两种电荷的轨迹，到物理实验室复现现象。

[物理实验室](https://etherealnymph.github.io/web-education/field-drift/lab.html) · [原项目说明](README_CN.md) · [芯片工作台](https://etherealnymph.github.io/web-projects/portal/workbench.html)

<details>
<summary>详细说明、操作与工程结构</summary>

[开始三维漫游](index.html) · [Windows 与离线网页 2.0.0](https://etherealnymph.github.io/web-projects/tools/FieldDrift-2.0.0.zip) · [原版物理实验室](lab.html)

2026-12-27 更新。打开后可以停在原地观察，或把探针移动到任意采样点。拖动旋转、滚轮缩放，WASD 或方向键移动，Q 下降，E 升高，Shift 加速。V 在全局、跟随和第一视角之间切换。触屏用左侧摇杆移动、右侧按钮升降，拖动空白处看向不同方向，两指缩放。

**第一次测量**　点击金色采样站靠近，按下方的 E、D、B、H 切换显示，按 F 执行当前操作。点「测量」记录当前位置。移动后再记录两次，可比较 A、B、C 三处的读数，点记录能回到该处。切面可以取 XZ、XY、YZ，既能跟随探针，也能固定。

**对照粒子轨迹**　打开「粒子束」，设置初速度，在同一点发射红色正粒子和蓝色负粒子。也可直接按 J 发射。切换到「仅 B」再原位重放，可看到两条轨迹向相反方向弯曲，两个速率读数保持不变。按 T 慢放。

**七组任务**　从双极引航开始，先调介电常数和磁导率，再用洛伦兹力改变粒子弹道、捕捉波峰、联合校准场量。最后一关要追上移动信标。按 M 可直接选关或进入自由探索，按 C 回到全局，H 隐藏界面，R 重来。

**读数的物理意义**　底部四个数值为探针处的矢量模。电场强度 E 用 V/m，电位移 D 用 nC/m²，磁感应强度 B 用 μT，磁场强度 H 用 A/m。在线性、均匀、各向同性介质中，D = ε₀εᵣE，B = μ₀μᵣH。同向的场线会重合。切换介质时，对比两个点的数值比只看场线更有用。

三维模型对点电荷和磁偶极子中心做了有限化处理。色标采用非线性映射，波速和弹道时间按交互需要缩放。定量轨道实验见下方实验室。运行时从本机加载 Three.js 和着色器，三维画面需支持 WebGL。

[正负粒子轨迹](docs/beam.jpg) · [波峰与切面](docs/wave.jpg) · [手机视图](docs/mobile.jpg) · [模型与测试](DESIGN.md)

## 物理实验室

**电磁场沙盒：在 q(E+v×B) 场中漂流，做九个物理直觉实验，并搭建自己的场源。**

<a href="docs/screenshot.png"><img src="docs/screenshot.png" alt="场海 截图" width="880"></a>

## 项目简介

[三维漫游](index.html)提供七组任务与自由探索。另可打开[原版实验室](lab.html)，进行九个物理实验、查看电势和磁矢势，或重玩旧版关卡。

## 功能

- 九个引导实验：磁场回旋、速度选择器、阻力与霍耳漂移、单摆、受迫共振、带阻力抛体、圆轨道到逃逸、磁通感应与驻波。
- 七关漂流战役使用相对论 Boris 积分器、固定 1/120 秒步长、0.93c 速度上限，门的计时按实际完成的物理步长计算。
- 场实验室：放置电荷、偶极子、线 / 面 / 体电流与螺线管，实时查看 φ 电势与 A 磁矢势切面。
- 给出轨迹、受力、能量与功率读数，每个案例都显示方程与适用范围。
- 支持鼠标、键盘与触屏；预测提示只保留在当前页面。

## 项目结构

```text
field-drift/
├─ index.html              # 3D exploration and missions
├─ model.js, world.js, game.js
├─ shared/                 # controls, camera and progress
├─ lab.html                # original experiments and field studio
├─ css/
├─ js/                     # integrators, field sources, rendering, UI
├─ docs/screenshot.png
├─ DESIGN.md               # physics models, units and boundaries
└─ tests/                  # node:test physics and UI tests
```

## 边界与说明

- 力学实验使用 SI 单位；电磁轨迹采用 c = m = 1。每个实验页都写有自己的约定。
- 矢量箭头使用压缩长度映射——方向可靠，大小应以读数为准。

</details>

<a name="children"></a>

## 子项目与独立入口

| 项目 | 用途 | README | 入口 |
| --- | --- | --- | --- |
| **场海 · 物理实验室** | 从回旋运动和速度选择器实验入手，对照粒子轨迹。 | [中文](guides/lab/README_cn.md) · [EN](guides/lab/README_en.md) | [打开](https://etherealnymph.github.io/web-education/field-drift/lab.html) |
| **场海 · 三维飞行** | 从探针视角观察矢量场和采样位置，核对场景模块。 | [中文](flight/README_cn.md) · [EN](flight/README_en.md) | [打开](https://etherealnymph.github.io/web-education/field-drift/) |
| **场海 · 共享资源** | 查看漫游场景与物理实验室使用的公用脚本。 | [中文](shared/README_cn.md) · [EN](shared/README_en.md) | [打开](https://etherealnymph.github.io/web-education/field-drift/) |
| **Field Drift · 验证与回归<br>`tests`** | 按文件名查找界面、交互或数据验证用例，结合所属工程的运行说明查看测试前提。 | [中文](tests/README_cn.md) · [EN](tests/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/field-drift/tests) |
| **场海 · Field Drift · 电磁场求解与渲染** | 从受力计算追踪带电粒子的轨迹，再查看场缓存与渲染结果。 | [中文](js/README_cn.md) · [EN](js/README_en.md) | [打开](https://etherealnymph.github.io/web-education/field-drift/) |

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

[vendor/LICENSE.txt](vendor/LICENSE.txt)

[↑ 回到顶部](#top)
