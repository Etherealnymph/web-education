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

[原项目说明](#reference) · [芯片工作台](https://etherealnymph.github.io/web-projects/portal/workbench.html)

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
└─ README_CN.md / README_EN.md / README_CN.md
```

原详细说明：[工程参考 · Implementation notes](#reference)。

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

<a name="reference"></a>

<details>
<summary>工程参考与历史实现 · Implementation notes</summary>

# GM/ID Studio

基于 `rf018.scs`（TSMC 0.18 µm RF、BSIM3v3.24）的交互式 CMOS gm/Id 设计工作台。

**直接打开：** 双击 `dist\GM-ID-Studio.html`，或双击 `Start-GM-ID-Studio.bat`。无需安装 Python、Node 或任何服务；页面为单文件离线版。

---

## 功能

- **VGS → GM/ID**：固定 VDS 扫描栅压，左轴 gm/Id，右轴 ID，按截止 / 亚阈值 / 线性 / 饱和着色。
- **GM/ID → GM·RO**：固定 L、W、VDS，观察本征增益与反型程度的关系；点颜色表示工作区。
- **L 扫描**：同一 W / VDS 下绘制多条 L 曲线，查看本征增益随沟道长度的变化。
- **GM/ID → ID/W**：对数纵轴的电流密度设计图，可直接读取单位宽度电流。
- **曲线库**：ID–VGS、gm–VGS、gds–VGS、fT–GM/ID、ID–VDS 输出族、GM/ID–VOV 六组辅助曲线。
- **自定义**：任选 X / Y 指标、L 或 VDS 曲线族，并支持 Y 表达式（如 `gm/Id*1e3`、`gm*ro`）。
- **工作点探针**：点击曲线锁定工作点，显示横纵坐标、VTH、VOV、VDSAT、ID、gm、gds、ID/W、SS、fT；十字线与区域图同步。
- **模型卡检查器**：查看当前 L/W 自动匹配的 BSIM3 BIN、全部 16 个 BIN、原始模型来源与 SHA-256。
- **导出**：PNG、CSV、Spectre DC 测试台、工作点 JSON。

## 模型与仿真方法

页面内嵌原始 `rf018.scs` 的 gzip 数据（SHA-256 `b4092aa94e82163d65264158b9baaef3f16a7363d6f0701ebd4e674a728ded3`），启动时由浏览器解压并解析：

- Spectre `section` / `endsection`
- `parameters` 表达式（逐个求值，支持 `sqrt`、`exp` 等）
- `include "rf018.scs" section=mos` 对应的 binned model card
- `model nch/pch/nch3/pch3 bsim3v3 { 1: ... }`

提取的关键参数包括 `VTH0`、`K1`、`K2`、`TOX`、`U0`、`VSAT`、`RDSW`、`PCLM`、`PDIBLC2`、`CGDO/CGSO`、`DLC`、`WINT` 等，然后用 EKV 型前向电荷 + α-power 饱和 + 串联电阻 + DIBL/CLM 的快速模型计算 ID，gm / gds 由中心差分得到。

> 这是设计空间探索工具，不等同于完整 BSIM3 直流求解。温度、版图寄生、噪声、栅漏电流与高阶短沟道效应未包含。最终签核请用「导出 → Spectre 测试台」在同源 `rf018.scs` 上复核。
>
> 单文件版内嵌了 PDK 模型参数；如需对外分发，请先确认 PDK 授权。

## 操作提示

- 左侧选择工艺角、NMOS/PMOS、1.8 V/3.3 V，设置 L、W、VGS、VDS、VSB。
- 点击任意曲线点锁定工作点；点击「解除锁定」回到实时偏置。
- 滚轮缩放，双击复位；工具栏可切换 LOG X / LOG Y / 网格。
- 右上角「模型卡」可重新载入 / 校验 `.scs` 文件。
- PMOS 使用 `|VGS|`、`|VDS|`、`VSB` 正值坐标；内部按 PMOS 模型卡计算。
- 3.3 V 域使用 `nch3` / `pch3` 模型卡，L 最小 0.35 µm。

## 文件结构

```text
gm-id-studio/
├─ dist/
│  └─ GM-ID-Studio.html      # 单文件离线版（推荐直接用）
├─ src/
│  ├─ index.html             # 开发入口
│  ├─ styles.css
│  ├─ app.js
│  ├─ engine.js              # 参数化 gm/Id 引擎
│  ├─ model-parser.js        # Spectre / BSIM3 binned model 解析器
│  └─ model-b64.js           # 内嵌 rf018.scs（gzip + base64）
├─ vendor/
│  └─ plotly.min.js
├─ tools/
│  ├─ build_single.py        # 重新生成 dist 单文件
│  ├─ extract_model.py       # Python 侧模型参数提取 / 校验
│  └─ test_*.js              # 解析器与引擎自测
└─ Start-GM-ID-Studio.bat
```

## 重新构建单文件

```powershell
python tools\build_single.py
```

会生成 `dist\GM-ID-Studio.html`。开发时可直接用 Chrome/Edge 打开 `src\index.html`（需要保留 `vendor`、`src` 目录结构）。

## 浏览器要求

Chrome / Edge 80+（需要 `DecompressionStream`、Canvas、SVG）。页面不依赖网络。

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
