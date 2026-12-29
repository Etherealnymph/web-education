<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/fourier-contour/"><img src="../.github/readme/guanlan.svg" alt="圆上之圆 · 傅里叶轮廓" width="106"></a>
</p>

<h1 align="center">圆上之圆 · 傅里叶轮廓</h1>

<p align="center">
  <strong>把一条线拆成旋转的小圆，再看它们把图画回来。</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/fourier-contour/"><img src="../.github/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/fourier-contour/"><img src="https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-%E8%A7%81%E8%AF%B4%E6%98%8E-8653a4" alt="见说明"></a>
</p>

<div align="center">

[本仓目录](../README_CN.md) &nbsp;·&nbsp; [四站总览](https://github.com/Etherealnymph/web-projects/blob/main/README_CN.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [工程文件](https://github.com/Etherealnymph/web-education/tree/main/fourier-contour) &nbsp;·&nbsp; [子项目](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/fourier-contour/"><img src="docs/screenshot.png" alt="圆上之圆 · 傅里叶轮廓 · 界面预览" width="860"></a><br>
  <sub>圆上之圆 · 傅里叶轮廓 · 界面预览</sub>
</p>

## 从这里开始

打开一幅多轮廓示例，放慢速度观察每条链的末端。再换一张有孔洞的图，查看提取到的轮廓。

[早期实验](https://etherealnymph.github.io/web-education/fourier-contour/legacy.html) · [原项目说明](#reference)

<details>
<summary>详细说明、操作与工程结构</summary>

## 项目简介

一个双向工具：传入傅里叶系数参数文档，就能看到笔尖一笔画出整条轮廓；传入图片，则会把全部轮廓（含内部孔洞）做傅里叶展开，导出一份可读、可编辑、可版本管理的参数文档。

## 功能

- 参数文档 → 动图：播放经典的“圆上之圆”动画，多轮廓时多条链条同时作画。
- 图像 → 参数文档：提取全部轮廓（包括孔洞），做傅里叶展开，导出可编辑的参数文档。
- 速度可调：每圈 0.5 秒到 60 秒，或 0.5×–20× 预设；支持滚轮缩放、拖动平移与双击复位。
- 空格、方向键等快捷键；内置三个示例。
- 零依赖、零构建、零后端：双击 `index.html` 即可使用。

## 项目结构

```text
fourier-contour/
├─ index.html              # both directions of the tool
├─ assets/                 # example images and parameter documents
├─ docs/                   # screenshot, previews and parameter-format spec
├─ tools/                  # helper scripts
├─ package.json
└─ README_CN.md / README_EN.md / README_CN.md
```

原详细说明：[工程参考 · Implementation notes](#reference)。

</details>

<a name="children"></a>

## 子项目与独立入口

| 项目 | 用途 | README | 入口 |
| --- | --- | --- | --- |
| **早期傅里叶实验** | 将早期实验的旋转分量与新版多轮廓绘图放在一起看。 | [中文](guides/legacy/README_cn.md) · [EN](guides/legacy/README_en.md) | [打开](https://etherealnymph.github.io/web-education/fourier-contour/legacy.html) |
| **Fourier Contour · 工程工具<br>`tools`** | 根据脚本名称找到资源准备、构建与检查入口。运行前核对输入文件和输出目录。 | [中文](tools/README_cn.md) · [EN](tools/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/fourier-contour/tools) |
| **圆上之圆 · 傅里叶轮廓 · 轮廓重建引擎** | 从示例曲线查看傅里叶计算，在演示中改变分量数比较轮廓。 | [中文](assets/README_cn.md) · [EN](assets/README_en.md) | [打开](https://etherealnymph.github.io/web-education/fourier-contour/) |

<a name="reference"></a>

<details>
<summary>工程参考与历史实现 · Implementation notes</summary>

# 圆上之圆 · 轮廓傅里叶绘图工具

一个纯前端的双向工具：

- **参数文档 → 动图**：传入描述轮廓傅里叶系数的 JSON 参数文档，播放经典的「圆上之圆」动画，笔尖一笔画出整条轮廓（多轮廓时多条链条同时作画）。
- **图像 → 参数文档**：传入图片，自动提取**全部轮廓**（外轮廓 + 图像内部的孔洞），做傅里叶展开，导出一份可读、可编辑、可版本管理的参数文档。

速度可调（0.5 s – 60 s 一圈，或 0.5×–20× 预设），画布支持**滚轮缩放 / 拖动平移 / 双击复位**，
也支持空格、↑↓、←→ 快捷键。

零依赖、零构建、零后端：双击 `index.html` 即可使用。

![参数文档 → 动图](docs/preview-1-doc-to-animation.png)

![图像 → 参数文档](docs/preview-2-image-to-doc.png)

![多轮廓（内部孔洞）](docs/preview-3-multi-contour.png)

> 第二张是数字「8」的提取结果：1 个外轮廓 + 2 个内部孔洞，三条轮廓分色叠加。
> 第三张是多轮廓动画：同心圆环的 5 条轮廓同时作画。

```
fourier-contour/
├─ index.html                  ← 双击打开这个
├─ assets/
│  ├─ style.css
│  ├─ fourier-core.js          数学核心（DFT/FFT、重采样、轮廓提取、文档解析；浏览器 + Node 双用）
│  ├─ app.js                   界面逻辑（动画渲染、图像处理、交互）
│  └─ examples.js              内置示例文档（由 tools/gen-examples.mjs 生成）
├─ examples/                   示例参数文档（8 份，可直接拖进工具）
├─ docs/参数文档格式.md         参数文档格式规范
└─ tools/
   ├─ gen-examples.mjs         生成示例文档 + 核心库自检（44 项断言）
   └─ smoke-test.mjs           用最小 DOM 垫片在 Node 里跑通整个界面（30 项断言）
```

## 快速开始

1. 双击 `index.html`（Chrome / Edge / Firefox 均可）。
2. **视图一**：从「内置示例文档」里挑一个，拖动「绘制的圆数量」看低频圆搭形、高频圆补细节的过程。
   也可以把自己的 JSON 直接拖进文本框，或点「打开文件」。
3. **视图二**：点「选择图片」或把图片拖进预览区，或用「内置示例图」（不需要任何外部文件）。
   调好阈值后点「生成参数文档」，再点「在动图中播放」即可看到自己图片的圆上之圆。

> 直接用 `file://` 打开时，个别浏览器会阻止读取本地图片的像素（安全限制）。此时界面会给出提示：
> 要么用「内置示例图」，要么在该目录起一个静态服务（例如 `npx serve` 或 `python -m http.server`）再访问。

## 参数文档长什么样

完整规范见 [`docs/参数文档格式.md`](docs/参数文档格式.md)。最短的可用文档只有两项：

```json
{
  "format": "fourier-contour",
  "version": 1,
  "description": "最小示例：一个半径为 100、圆心在 (200, 150) 的圆。",
  "terms": [
    { "n": 0, "amp": 250, "phase": 0.6435011 },
    { "n": 1, "amp": 100, "phase": 1.5707963 }
  ]
}
```

约定：轮廓是复平面上的闭合曲线，`z(t) = Σ amp·e^{i(2π·n·t + phase)}`，`t∈[0,1)`。
每一项就是一个圆：**半径 `amp`、初相 `phase`、角速度 `2π·n`**（`n` 为整数、可为负，表示反向旋转）。

有内部孔洞或多个形状的图形，用多轮廓结构（version 2）——每条轮廓一组 `terms`：

```json
{
  "format": "fourier-contour",
  "version": 2,
  "description": "圆环：外圈半径 100、内孔半径 50。",
  "contours": [
    { "role": "outer", "name": "外轮廓",   "terms": [ { "n": 0, "amp": 250, "phase": 0.6435 }, { "n": 1, "amp": 100, "phase": 1.5708 } ] },
    { "role": "hole",  "name": "内部孔洞", "terms": [ { "n": 0, "amp": 250, "phase": 0.6435 }, { "n": 1, "amp": 50,  "phase": 1.5708 } ] }
  ]
}
```

`examples/` 里的示例（都已通过自检）：

| 文件 | 内容 | 轮廓 | 项数 |
| --- | --- | --- | --- |
| `minimal-circle.json` | 手写最小示例：一个圆 | 1 | 2 |
| `heart.json` | 心形参数方程 | 1 | 128 |
| `star.json` | 五角星（尖角需要大量高频项） | 1 | 160 |
| `rose.json` | 玫瑰线 r=cos5θ | 1 | 96 |
| `cardioid.json` | 心形线 r=1−cosθ | 1 | 96 |
| `butterfly.json` | 蝴蝶曲线 | 1 | 160 |
| `epitrochoid.json` | 外摆线（与圆上之圆同源） | 1 | 160 |
| `lemniscate.json` | 双纽线 | 1 | 96 |
| `nested-rings.json` | **同心圆环：3 个外轮廓 + 2 个内部孔洞** | **5** | 410 |

## 界面上的可调项

**视图一（文档 → 动图）**

- 绘制的圆数量：只画每个轮廓中振幅最大的前 K 项（多轮廓时小轮廓按 √面积比自动减少），
  并实时给出「与全部项的偏差」。
- 速度：一圈用时 0.5–60 s 滑块 + 0.5×/1×/2×/4×/8×/20× 预设 + ↑↓ 快捷键。
- **视图缩放**：画布上**滚轮缩放（以光标为中心，0.05×–12×）**、**按住拖动平移**、**双击或点「复位视图」按钮复位**；
  左侧「缩放」滑块为对数刻度，与滚轮双向同步，画布徽标实时显示当前倍率。
- 轨迹线宽、Y 轴翻转、按振幅排序、网格、完整轨迹幽灵线。
- 空格键播放/暂停，←→ 逐步前进后退；进度条可拖动定位到任意 `t`。
- 参数表可在多个轮廓之间切换；图例按轮廓分色。
- 「导出当前项」把当前屏幕上的项数另存为 JSON（便于精简文档体积）。

**视图二（图像 → 文档）**

- 前景判定：深色 / 浅色 / 透明通道；阈值可自动（Otsu）或手动，支持反相。
- 轮廓范围：**仅最大外轮廓**，或 **全部轮廓（外轮廓 + 内部孔洞）**；可设最小轮廓面积、最多轮廓数。
- 处理分辨率、闭运算次数、轮廓采样点数 N、轮廓平滑窗口。
- 保留项数 K，并实时显示轮廓数量、振幅覆盖率、重建最大偏差与 RMS 偏差。
- 预览区叠加显示：掩膜、提取的轮廓（多轮廓分色）、K 项重建轨迹（同色虚线）。

## 开发与自检

```bash
npm test              # 核心库自检 + 生成示例 + 界面冒烟测试
npm run examples      # 只重新生成 examples/*.json 与 assets/examples.js
npm run smoke         # 只跑界面冒烟测试
```

- `tools/gen-examples.mjs`：55 项断言，覆盖 FFT/朴素 DFT 一致性、全项重建精度（误差 ~1e-12）、
  项数增加误差单调下降、JSON 往返、中文键名与角度制容错、错误提示、图像轮廓提取（面积/包围盒/最大连通域）、
  多轮廓与内部孔洞提取（含 `includeHoles` / `minAreaRatio` / `maxContours`）、多轮廓文档构造与往返、
  Otsu 阈值与形态学闭运算，以及「圆链末端 = 笔尖位置」这类动画几何自洽性。
- `tools/smoke-test.mjs`：61 项断言，用最小 DOM 垫片在 Node 里真正执行 `assets/app.js`，
  静态校验 73 个元素 id、跑通「载入示例 → 解析 → 采样 → 渲染 → 调参 → 导出」、
  「示例图 → 提取轮廓 → 生成文档 → 送入动图」以及「同心圆环 → 5 条轮廓 → 多链条动画 → 分轮廓查看参数」
  三条完整链路、滚轮缩放与拖动平移（含「以光标为锚点缩放时锚点不漂移」的像素级校验），以及坏文档的报错路径。

## 实现要点

- **傅里叶变换**：N 为 2 的幂时走迭代基 2 FFT（`O(N log N)`），否则退化为朴素 DFT，两条路径结果一致（有断言覆盖）。
- **轨迹采样**：`samplePath` 用复数递推代替逐点三角函数，1440 点 × 512 项也能在每帧拖动时重算。
- **轮廓提取**：Otsu 自动阈值（取两类灰度均值的中点，避免严格双峰时切不开）→ 可选闭运算 →
  前景/背景双向连通域标注（不与边框相连的背景域即内部孔洞，并归属到相邻最多的前景域）→
  对每个前景域与孔洞域做 Moore 邻域边界跟踪（Jacob 停止准则）→ 按面积排序与过滤 →
  等弧长重采样 → Hann 窗环形平滑。
- **多轮廓动画**：每条轮廓一条独立的圆链，项数按 √面积比分配，配色循环使用 8 色调色板。
- **误差指标**：既报告「同参数化下的逐点误差」，也提供与参数化无关的曲线偏差（点到折线最短距离，双向取最大）。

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
