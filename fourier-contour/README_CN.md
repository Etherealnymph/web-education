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

[早期实验](https://etherealnymph.github.io/web-education/fourier-contour/legacy.html) · [原项目说明](README.md)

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
└─ README.md / README_EN.md / README_CN.md
```

原详细说明：[工程参考 · Implementation notes](README.md#reference)。

</details>

<a name="children"></a>

## 子项目与独立入口

| 项目 | 用途 | README | 入口 |
| --- | --- | --- | --- |
| **早期傅里叶实验** | 将早期实验的旋转分量与新版多轮廓绘图放在一起看。 | [中文](guides/legacy/README_cn.md) · [EN](guides/legacy/README_en.md) | [打开](https://etherealnymph.github.io/web-education/fourier-contour/legacy.html) |
| **Fourier Contour · 工程工具<br>`tools`** | 根据脚本名称找到资源准备、构建与检查入口。运行前核对输入文件和输出目录。 | [中文](tools/README_cn.md) · [EN](tools/README_en.md) | [文件](https://github.com/Etherealnymph/web-education/tree/main/fourier-contour/tools) |
| **圆上之圆 · 傅里叶轮廓 · 轮廓重建引擎** | 从示例曲线查看傅里叶计算，在演示中改变分量数比较轮廓。 | [中文](assets/README_cn.md) · [EN](assets/README_en.md) | [打开](https://etherealnymph.github.io/web-education/fourier-contour/) |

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
