<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/courses/"><img src="../.github/readme/guanlan.svg" alt="课程中心" width="106"></a>
</p>

<h1 align="center">课程中心</h1>

<p align="center">
  <strong>把七个学科的词汇、课件、题库与实验放在同一条学习路径上。</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/courses/"><img src="../.github/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/courses/"><img src="https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-%E8%A7%81%E8%AF%B4%E6%98%8E-8653a4" alt="见说明"></a>
</p>

<div align="center">

[本仓目录](../README_CN.md) &nbsp;·&nbsp; [四站总览](https://github.com/Etherealnymph/web-projects/blob/main/README_CN.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [工程文件](https://github.com/Etherealnymph/web-education/tree/main/courses) &nbsp;·&nbsp; [子项目](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/courses/"><img src="../.github/readme/view-courses.jpg" alt="课程中心 · 界面预览" width="860"></a><br>
  <sub>课程中心 · 界面预览</sub>
</p>

## 从这里开始

选一门课程，从术语进入相应实验。返回后从上次进度继续。新建课程和上传课件需要本地课程服务。

[原项目说明](#reference) · [芯片工作台](https://etherealnymph.github.io/web-projects/portal/workbench.html)

在工程目录中运行

```sh
python serve.py --port 8123
```

[返回观澜首页](https://etherealnymph.github.io/web-projects/)

<details>
<summary>详细说明、操作与工程结构</summary>

[课程中心](https://etherealnymph.github.io/web-education/courses/)汇集课程、题库和实验。可从以下学科的页面源码查看各自入口。

[数学与数感](math/index.html) · [电路与 EDA](circuits/index.html) · [半导体与模拟集成电路](semiconductor/index.html) · [信号、测量与控制](signals/index.html) · [物理与自然科学](physics/index.html) · [数字逻辑与嵌入式](computing/index.html) · [技术英语与双语词汇](english/index.html)

## 本机启动

从仓库根目录运行 `python courses/serve.py`，然后打开 [本地课程中心](http://127.0.0.1:8123/web-education/courses/)。可用 `--port` 指定端口。服务只监听本机。

## 课程与 PPT

- 课程中心的「新建课程」会创建网页入口和 `courses/materials/<课程编号>/ppt/`。课程页可以上传 `.ppt` 和 `.pptx`、下载课件以及编辑专业词汇。
- 也可以直接复制课件到该课程的 `ppt/`，本地网页会自动更新列表。「刷新课件列表」可立即检查文件夹。
- 自定义课程的标题、简介和补充词汇保存在同级 `course.json`。专业词汇是一组 `[中文术语, 英文或缩写, 解释]` 三列记录。
- 静态发布前运行 `python courses/serve.py --build-catalog` 更新[课件目录](materials/catalog.json)，并随站点一起发布对应课件。静态页面提供课程浏览、词汇查询和课件下载。本地上传和新建课程使用上述本地服务。

## 复习与实验

- 两套题库的「错题与复习」支持标记结果、按知识点或分区筛选，以及按日期复习。门户和课程中心可打开最近的题页，导出或合并学习记录。
- 在[观澜电路](../circuit-lab/)运行仿真后，选择「保存实验并记入札记」。在[硅间札记](../silicon-notes/)确认接收，再用「在观澜电路重开实验」载入工程和基准。修改参数、再次运行，即可比较波形。
- 「导出课程进度」备份浏览器中的课程进度、收藏、当前电路工程和保存的实验。硅间札记正文可通过其自身的私有备份另存。课件保存在材料文件夹中，可直接复制。

## 迁移与发布

使用同一个浏览器和站点地址打开课程、电路与札记，方便它们共享本地记录。从本机切换到 GitHub Pages 前先导出进度，再到新地址导入。发布前请检查课件的公开范围与授权。

[页面源码](index.html) · [本地服务](serve.py) · [学习记录](progress.js) · [实验记录](experiments.mjs)

</details>

<a name="children"></a>

## 子项目与独立入口

| 项目 | 用途 | README | 入口 |
| --- | --- | --- | --- |
| **电路与 EDA** | 从原理图和网表出发，完成分析、测量和实验复跑。 | [中文](circuits/README_cn.md) · [EN](circuits/README_en.md) | [打开](https://etherealnymph.github.io/web-education/courses/circuits/index.html) |
| **数字逻辑与嵌入式** | 从逻辑门到时序电路，用开发板面板理解硬件接口。 | [中文](computing/README_cn.md) · [EN](computing/README_en.md) | [打开](https://etherealnymph.github.io/web-education/courses/computing/index.html) |
| **技术英语与双语词汇** | 结合专业上下文查词、理解缩写并练习回忆。 | [中文](english/README_cn.md) · [EN](english/README_en.md) | [打开](https://etherealnymph.github.io/web-education/courses/english/index.html) |
| **数学与数感** | 从数感训练到竞赛题，练习估算、推导和证明。 | [中文](math/README_cn.md) · [EN](math/README_en.md) | [打开](https://etherealnymph.github.io/web-education/courses/math/index.html) |
| **物理与自然科学** | 通过模型观察电磁场、光、天体演化和生态系统。 | [中文](physics/README_cn.md) · [EN](physics/README_en.md) | [打开](https://etherealnymph.github.io/web-education/courses/physics/index.html) |
| **半导体与模拟集成电路** | 把器件物理、模型和模拟电路的设计指标联系起来。 | [中文](semiconductor/README_cn.md) · [EN](semiconductor/README_en.md) | [打开](https://etherealnymph.github.io/web-education/courses/semiconductor/index.html) |
| **信号、测量与控制** | 在时域和频域读波形，用实验观察反馈系统。 | [中文](signals/README_cn.md) · [EN](signals/README_en.md) | [打开](https://etherealnymph.github.io/web-education/courses/signals/index.html) |
| **单课程阅读页** | 通过课程中心选择课程，查看该课的术语和课件。 | [中文](guides/course/README_cn.md) · [EN](guides/course/README_en.md) | [打开](https://etherealnymph.github.io/web-education/courses/index.html) |

<a name="reference"></a>

<details>
<summary>工程详解与使用记录</summary>

从七个学科进入课程、题库和实验。要新建课程、上传课件或编辑术语，请在仓库根目录启动本地服务。

Explore seven subject areas, review exercises and reopen saved experiments. To add courses, upload slides or edit terminology, start the local server from the repository root.

```bash
python courses/serve.py
```

[本地课程中心 / Local course center](http://127.0.0.1:8123/courses/) · [网页源码 / Page source](index.html) · [本地服务 / Server](serve.py) · [课件清单 / Catalog](materials/catalog.json)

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
