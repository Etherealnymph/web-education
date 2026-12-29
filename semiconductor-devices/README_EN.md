<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/semiconductor-devices/"><img src="../.github/readme/guanlan.svg" alt="Semiconductor Physics &amp; Devices" width="106"></a>
</p>

<h1 align="center">Semiconductor Physics &amp; Devices</h1>

<p align="center">
  <strong>Read a device curve, check its parameters and follow the worked solution.</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-off.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-on.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/semiconductor-devices/"><img src="../.github/readme/open-en.svg" alt="Open website"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/semiconductor-devices/"><img src="https://img.shields.io/badge/Platform-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-See%20notes-8653a4" alt="See notes"></a>
</p>

<div align="center">

[Site index](../README_EN.md) &nbsp;·&nbsp; [All sites](https://github.com/Etherealnymph/web-projects/blob/main/README_EN.md) &nbsp;·&nbsp; [Download center](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [Files](https://github.com/Etherealnymph/web-education/tree/main/semiconductor-devices) &nbsp;·&nbsp; [Subprojects](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/semiconductor-devices/"><img src="docs/screenshot.png" alt="Semiconductor Physics &amp; Devices · Preview" width="860"></a><br>
  <sub>Semiconductor Physics &amp; Devices · Preview</sub>
</p>

## Start here

Choose a PN junction or MOSFET plot. Estimate the readings before revealing the solution and note which clues identify the operating region.

[Project notes](README_CN.md#reference)

<details>
<summary>Detailed guide and project structure</summary>

## Overview

All of this semester's questions in one place: 210 basic-practice sub-questions and 31 assignment problems, each with an answer, a full solution, linked knowledge points and commentary. Pages render with bundled KaTeX, so the review works without a network.

## Features

- 69 pages in 16 sections: constants, revision points, assignments 1–6, 24 practice groups (210 sub-questions) and an appendix.
- Every question has an answer, a full solution, linked knowledge points and commentary; graph questions explain how to read the figure and give typical values.
- Offline KaTeX rendering — `index.html`, `data/` and `vendor/` must stay together.
- Shortcuts: A hides answers for self-testing, O overview, M content map, D theme, End to must-know conclusions, Home back.
- A 28-item error checklist and 20 must-know conclusions for the last ten minutes before the exam.
- Shareable page anchors such as `index.html#p040`.

## Project structure

```text
semiconductor-devices/
├─ index.html              # one-page-per-question viewer
├─ data/                   # question bank (KaTeX-ready JS data)
├─ vendor/katex/           # bundled formula rendering
├─ docs/screenshot.png
└─ README_EN.md / README_EN.md / README_CN.md
```

Original detailed notes (Chinese): [工程参考 · Implementation notes](README_CN.md#reference).

## Boundaries and notes

- The original exam papers had no answer key; the answers here were completed for revision and should be checked against the course material.

</details>

<a name="children"></a>

## Subprojects and entry points

| Project | Description | README | Entry |
| --- | --- | --- | --- |
| **Device Exercise Formula Renderer<br>`vendor/katex`** | Find local equation rendering assets for semiconductor exercises. | [中文](vendor/katex/README_cn.md) · [EN](vendor/katex/README_en.md) | [Files](https://github.com/Etherealnymph/web-education/tree/main/semiconductor-devices/vendor/katex) |
| **Semiconductor Physics & Devices · Device lesson data** | Match each numbered lesson file to its presentation in the device course. | [中文](data/README_cn.md) · [EN](data/README_en.md) | [Open](https://etherealnymph.github.io/web-education/semiconductor-devices/) |

<a name="stars"></a>

## ⭐ Star history & acknowledgements

If this project helped you, [⭐ Star web-education on GitHub](https://github.com/Etherealnymph/web-education).

The chart and portraits below cover the main web-projects repository. [This repository’s history](https://www.star-history.com/#Etherealnymph/web-education&Date) · [Local contributors](https://github.com/Etherealnymph/web-education/graphs/contributors)

<p align="center">
  <a href="https://www.star-history.com/#Etherealnymph/web-projects&amp;Date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Etherealnymph/web-projects&amp;type=Date&amp;theme=dark">
      <img src="https://api.star-history.com/svg?repos=Etherealnymph/web-projects&amp;type=Date" width="660" alt="Star history of the main repository">
    </picture>
  </a>
</p>

### Thanks to the contributors

<p align="center">
  <a href="https://github.com/Etherealnymph/web-projects/graphs/contributors"><img src="https://contrib.rocks/image?repo=Etherealnymph/web-projects" alt="Guanlan contributors"></a>
</p>

[Contributors](https://github.com/Etherealnymph/web-projects/graphs/contributors) · [Report an issue](https://github.com/Etherealnymph/web-education/issues) · [Maintainer](https://github.com/Etherealnymph)

<a name="license"></a>

## 📄 License

This directory has no blanket open-source license. Check individual file notices and ask the author before reusing material without stated terms.

[↑ Back to top](#top)
