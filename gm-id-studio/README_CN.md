<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/gm-id-studio/dist/GM-ID-Studio.html"><img src="../.github/readme/guanlan.svg" alt="GM/ID Studio" width="106"></a>
</p>

<h1 align="center">GM/ID Studio</h1>

<p align="center">
  <strong>给一个晶体管选工作点，同时读出效率和本征增益。</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/gm-id-studio/dist/GM-ID-Studio.html"><img src="../.github/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/gm-id-studio/dist/GM-ID-Studio.html"><img src="https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-%E8%A7%81%E8%AF%B4%E6%98%8E-8653a4" alt="见说明"></a>
</p>

<div align="center">

[本仓目录](../README_CN.md) &nbsp;·&nbsp; [四站总览](https://github.com/Etherealnymph/web-projects/blob/main/README_CN.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [工程文件](https://github.com/Etherealnymph/web-education/tree/main/gm-id-studio) &nbsp;·&nbsp; [子项目](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/gm-id-studio/dist/GM-ID-Studio.html"><img src="docs/screenshot.jpg" alt="GM/ID Studio · 界面预览" width="860"></a><br>
  <sub>GM/ID Studio · 界面预览</sub>
</p>

## 从这里开始

在 VGS 扫描中找一个工作点，记下 gm/Id。保持这个值不变，比较不同沟道长度的 gm·ro。

[原项目说明](README.md) · [芯片工作台](https://etherealnymph.github.io/web-projects/portal/workbench.html)

<details>
<summary>详细说明、操作与工程结构</summary>

## 项目简介

GM/ID Studio 画出 CMOS 设计真正用来定尺寸的几条关系：VGS → gm/Id、gm/Id → 本征增益、L 扫描与电流密度。点击曲线即可锁定工作点，读出背后的全部小信号量。

## 功能

- VGS → gm/Id：左轴 gm/Id、右轴 ID，按截止 / 亚阈值 / 线性 / 饱和着色。
- GM/ID → GM·RO（本征增益）、L 扫描，以及 GM/ID → ID/W 电流密度设计图。
- 六组辅助曲线：ID–VGS、gm–VGS、gds–VGS、fT–GM/ID、ID–VDS 输出族与 GM/ID–VOV。
- 任选 X / Y 指标、L 或 VDS 曲线族，并支持 `gm/Id*1e3`、`gm*ro` 之类的 Y 表达式。
- 工作点探针：锁定一点即可读 VTH、VOV、VDSAT、ID、gm、gds、ID/W、SS 与 fT。
- 模型卡检查器：匹配的 BSIM3 BIN、全部 16 个 BIN 与来源 SHA-256；最终以单文件离线 HTML 交付。

## 项目结构

```text
gm-id-studio/
├─ dist/GM-ID-Studio.html   # single-file offline build (entry)
├─ src/                      # application source and TSMC model parsing
├─ tools/                    # model checks, sweeps, build scripts
├─ vendor/
├─ model-data.json
├─ preview.jpg
├─ docs/screenshot.jpg
├─ Start-GM-ID-Studio.bat    # Windows launcher
└─ README.md / README_EN.md / README_CN.md
```

原详细说明：[工程参考 · Implementation notes](README.md#reference)。

## 边界与说明

- 设计曲线由随包的 `rf018.scs` 模型数据计算。再次分发模型参数前请确认模型卡授权。

</details>

<a name="children"></a>

## 子项目与独立入口

| 项目 | 用途 | README | 入口 |
| --- | --- | --- | --- |
| **GM/ID 单文件工作台** | 打开打包后的单页，读取晶体管工作点并查看本征增益。 | [中文](dist/README_cn.md) · [EN](dist/README_en.md) | [打开](https://etherealnymph.github.io/web-education/gm-id-studio/dist/GM-ID-Studio.html) |
| **GM/ID 源码版** | 对照模型解析、计算引擎和界面，跟踪一条扫描曲线的来源。 | [中文](src/README_cn.md) · [EN](src/README_en.md) | [打开](https://etherealnymph.github.io/web-education/gm-id-studio/src/index.html) |
| **GM/ID Studio · 工程工具<br>`tools`** | 根据脚本名称找到资源准备、构建与检查入口。运行前核对输入文件和输出目录。 | [中文](tools/README_cn.md) · [EN](tools/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/gm-id-studio/tools) |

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
